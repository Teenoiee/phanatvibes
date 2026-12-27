/**
 * PhanatVibes — Luxury Real-Photo Basketry Showcase (Apple Keynote Aesthetic)
 * - Sliding Full-Bag Pure-Black Obsidian Hero Carousel (8 Signature SACIT Masterpieces)
 * - 4K Optical Magnifier Loupe ONLY (No 3D Tilt!) + Visual 8-Bag Real-Photo Selector Grid
 * - Complete Official Real-Photo Archive: SACIT #167 (15 Works) + TBHC 1978 (211 Works) = 226 Photos
 */
(function () {
  "use strict";

  const ARCHIVE = window.PHANAT_BASKETRY_ARCHIVE || { sacit: [], tbhc: [], totalCount: 0 };
  const I18N = window.PHANAT_I18N;
  const getLang = () => (I18N ? I18N.getLang() : "th");
  const pick = (th, en, zh) => (getLang() === "zh" ? zh : getLang() === "en" ? en : th);

  const ALL_WORKS = [...ARCHIVE.sacit, ...ARCHIVE.tbhc];
  const FEATURED_BAGS = ARCHIVE.sacit.filter((x) => x.featured);
  const LOUPE_MAGS = [2.6, 3.2, 4.2];

  const state = {
    heroIdx: 0,
    heroAuto: true,
    activePill: 0,
    activeBagIdx: 0,
    loupeEnabled: true,
    loupeMagIdx: 1,
    hlIndex: 0,
    hlAuto: true,
    archiveFilter: "all",
    visibleCount: 24,
    lbList: ALL_WORKS,
    lbIndex: 0
  };

  function titleOf(item) {
    const l = getLang();
    return (l === "zh" && item.titleZh) || (l === "en" && item.titleEn) || item.titleTh || "";
  }

  function descOf(item) {
    const l = getLang();
    return (l === "zh" && item.descZh) || (l === "en" && item.descEn) || item.descTh || "";
  }

  /* ==========================================================================
     1. Luxury Sliding Full-Bag Black-Background Hero Showcase
     ========================================================================== */
  let heroTimer = null;

  function renderHeroSlider() {
    const slidesHost = document.getElementById("ap-hero-slides");
    const dotsHost = document.getElementById("ap-hero-dots");
    if (!slidesHost || !dotsHost || !FEATURED_BAGS.length) return;

    // Lead with the golden Trapezoid Pikul bag (sacit-02) then Oval Pikul (sacit-12), etc.
    const orderedHero = [
      ...FEATURED_BAGS.filter((b) => b.id === "sacit-02"),
      ...FEATURED_BAGS.filter((b) => b.id !== "sacit-02")
    ];

    slidesHost.innerHTML = orderedHero
      .map(
        (b, idx) => `
        <div class="ap-hero-slide ${idx === state.heroIdx ? "is-active" : ""}" data-hero-slide="${idx}">
          <img
            src="${b.full}"
            alt="${titleOf(b)}"
            data-jump-bag="${b.id}"
            title="${pick("คลิกเพื่อเปิดส่องด้วยแว่นขยาย 4K", "Click to inspect with 4K Loupe", "点击进入 4K 放大镜细赏")}"
          />
        </div>
      `
      )
      .join("");

    dotsHost.innerHTML = orderedHero
      .map(
        (b, idx) => `
        <button
          type="button"
          class="ap-hl-dot ${idx === state.heroIdx ? "active" : ""}"
          data-hero-dot="${idx}"
          aria-label="${titleOf(b)}"
        ></button>
      `
      )
      .join("");

    const capTitle = document.getElementById("ap-hero-cap-title");
    if (capTitle && orderedHero[state.heroIdx]) {
      capTitle.textContent = titleOf(orderedHero[state.heroIdx]);
    }

    dotsHost.querySelectorAll("[data-hero-dot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goHeroSlide(Number(btn.getAttribute("data-hero-dot")), orderedHero);
        resetHeroAuto(orderedHero);
      });
    });

    slidesHost.querySelectorAll("[data-jump-bag]").forEach((img) => {
      img.addEventListener("click", () => {
        const id = img.getAttribute("data-jump-bag");
        const idx = FEATURED_BAGS.findIndex((x) => x.id === id);
        if (idx >= 0) {
          state.activeBagIdx = idx;
          renderBagVisualGrid();
          updateCloserStage(true);
        }
        document.getElementById("closer-look")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    return orderedHero;
  }

  let heroListRef = [];

  function goHeroSlide(nextIdx, list = heroListRef) {
    if (!list.length) return;
    const prevIdx = state.heroIdx;
    state.heroIdx = (nextIdx + list.length) % list.length;

    document.querySelectorAll("#ap-hero-slides .ap-hero-slide").forEach((el, i) => {
      el.classList.remove("is-active", "is-prev");
      if (i === state.heroIdx) el.classList.add("is-active");
      else if (i === prevIdx) el.classList.add("is-prev");
    });
    document.querySelectorAll("#ap-hero-dots .ap-hl-dot").forEach((el, i) => {
      el.classList.toggle("active", i === state.heroIdx);
    });
    const capTitle = document.getElementById("ap-hero-cap-title");
    if (capTitle && list[state.heroIdx]) {
      capTitle.textContent = titleOf(list[state.heroIdx]);
    }
  }

  function resetHeroAuto(list = heroListRef) {
    clearInterval(heroTimer);
    if (!state.heroAuto || !list.length) return;
    heroTimer = setInterval(() => goHeroSlide(state.heroIdx + 1, list), 4600);
  }

  function initHeroSlider() {
    heroListRef = renderHeroSlider() || [];
    const prevBtn = document.getElementById("ap-hero-prev");
    const nextBtn = document.getElementById("ap-hero-next");
    const playBtn = document.getElementById("ap-hero-play");
    const stage = document.getElementById("ap-hero-slider-wrap");

    prevBtn?.addEventListener("click", () => {
      goHeroSlide(state.heroIdx - 1);
      resetHeroAuto();
    });
    nextBtn?.addEventListener("click", () => {
      goHeroSlide(state.heroIdx + 1);
      resetHeroAuto();
    });
    playBtn?.addEventListener("click", () => {
      state.heroAuto = !state.heroAuto;
      playBtn.textContent = state.heroAuto ? "❚❚" : "▶";
      playBtn.setAttribute("aria-pressed", String(state.heroAuto));
      resetHeroAuto();
    });

    // Touch swipe on mobile & tablet
    let touchX = null;
    stage?.addEventListener(
      "touchstart",
      (e) => {
        touchX = e.touches[0]?.clientX ?? null;
      },
      { passive: true }
    );
    stage?.addEventListener(
      "touchend",
      (e) => {
        if (touchX === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
        if (Math.abs(dx) > 42) {
          goHeroSlide(dx < 0 ? state.heroIdx + 1 : state.heroIdx - 1);
          resetHeroAuto();
        }
        touchX = null;
      },
      { passive: true }
    );

    resetHeroAuto();
  }

  /* ==========================================================================
     2. Apple Watch "มาดูกันใกล้ๆ" — 4K Optical Loupe ONLY + 8-Bag Visual Picker
     ========================================================================== */
  const CLOSER_PILLS = [
    {
      id: "overview",
      zoom: 1.0,
      origin: "50% 50%",
      title: {
        th: "ส่องชิ้นงานเต็มใบด้วยแว่นขยาย 4K",
        en: "Inspect Full Piece with 4K Loupe",
        zh: "4K 光学放大镜全包细赏"
      },
      body: {
        th: "เลื่อนเมาส์หรือแตะลากบนภาพถ่ายสตูดิโอจริงเพื่อส่องเส้นตอกและลวดลาย <strong>คมชัดระดับ 3.2×–4.2×</strong> พร้อมกดเลือกชมกระเป๋าทั้ง <strong>8 ทรงเด่น</strong> จากแถบภาพด้านล่างได้ทันที",
        en: "Move your cursor or touch-drag across the studio photograph to magnify genuine woven fibers at <strong>3.2×–4.2× clarity</strong>, and click any of the <strong>8 real bag photos</strong> below.",
        zh: "移动鼠标或手指即可开启 <strong>3.2×–4.2× 光学放大镜</strong>细赏真实竹编肌理，并可点击下方 <strong>8 款典藏实拍缩略图</strong>自由切换。"
      }
    },
    {
      id: "weave-gauge",
      zoom: 1.65,
      origin: "50% 60%",
      title: {
        th: "ตอกแบน 1.5 มม. & ตอกตะแคง 1 มม.",
        en: "1.5 mm Flat & 1.0 mm Edge Strips",
        zh: "1.5 毫米平劈与 1 毫米侧劈竹丝"
      },
      body: {
        th: "ซูมชมผิวสัมผัสจริงของเส้นตอกไผ่นวล <strong>จักตอกแบนแบบจีน</strong> (ต้ม 2 ชม. ใช้เฉพาะผิวลึก 1.5 มม. ผ่า 3 ชั้น) ผสาน <strong>จักตอกตะแคงแบบลาวเวียง–ไทย</strong> ชักเลียดละเอียด 1 มม. ลบเหลี่ยมเม็ดแตง",
        en: "Zoom into genuine Nuan bamboo fibers: <strong>Chinese flat-splitting</strong> (boiled 2 hrs, 1.5 mm outer skin split into 3 layers) paired with <strong>Lao Wiang–Thai 1 mm drawn strips</strong>.",
        zh: "聚焦粉竹精细肌理：融合<strong>华人平劈法</strong>（煮沸2小时取1.5毫米头层竹青分劈三层）与<strong>老挝维昂—泰式 1 毫米精拉细丝</strong>。"
      }
    },
    {
      id: "rattan-arch",
      zoom: 1.55,
      origin: "50% 22%",
      title: {
        th: "โครงหวายหอมถักขอบ & หูหิ้วม้วนห่วง",
        en: "Braided Fragrant Rattan & Curled Arch",
        zh: "精编香藤骨架与优雅卷藤提手"
      },
      body: {
        th: "ชมโครงขอบและหูหิ้วที่ดัดจาก <strong>หวายหอมธรรมชาติ</strong> ถักพันแน่น 3 ชั้นอย่างสมมาตร แข็งแรงรับน้ำหนักได้จริงพร้อมความอ่อนช้อยอันเป็นเอกลักษณ์ของพนัสนิคม",
        en: "Inspect the sculpted <strong>fragrant rattan frame</strong> and triple-wrapped arch handle—combining heirloom structural strength with graceful Phanat Nikhom curves.",
        zh: "细观由<strong>天然香藤</strong>手工弯曲、三道密绕包边的提手与骨架，兼具结构强度与东方曲线之美。"
      }
    },
    {
      id: "gi-pikul",
      zoom: 1.8,
      origin: "50% 56%",
      title: {
        th: "5 ลายดอกพิกุล GI พ.ศ. 2548",
        en: "5 Registered GI Pikul Motifs (2005)",
        zh: "五大 GI 地理标志皮坤花纹（2005）"
      },
      body: {
        th: "ขึ้นทะเบียนสิ่งบ่งชี้ทางภูมิศาสตร์ (GI) วันที่ 26 สิงหาคม 2548 ครบ <strong>5 ลวดลายเอกลักษณ์:</strong> พิกุลร่วง พิกุลลายไทย (แววมยุรา) พิกุลดาวล้อมเดือน พิกุลดอกบัว และพิกุลลายดอกแหน",
        en: "Registered on 26 August 2005 as Thailand's Geographical Indication craft across <strong>5 signature motifs:</strong> Pikul Ruang, Lai Thai, Dao Lom Duan, Lotus, and Duckweed.",
        zh: "2005 年 8 月 26 日获泰国地理标志（GI）认证，涵盖<strong>五大标志纹样：</strong>落花皮坤、泰纹孔雀翎、众星捧月、莲花皮坤与浮萍皮坤。"
      }
    },
    {
      id: "neem-care",
      zoom: 1.32,
      origin: "46% 52%",
      title: {
        th: "แช่น้ำสะเดา 7 วัน & บุผ้าไหมไทย",
        en: "7-Day Neem Soak & Thai Silk Lining",
        zh: "苦楝水浸泡 7 天与泰丝内衬"
      },
      body: {
        th: "เส้นตอกทุกเส้นผ่านการ <strong>แช่น้ำสะเดาธรรมชาติ 1 สัปดาห์</strong> เพื่อป้องกันมอดโดยไร้สารเคมีอันตราย ภายในบุด้วย <strong>ผ้าไหมไทย</strong> และติดตัวล็อกแม่เหล็กพร้อมใช้งานทุกโอกาส",
        en: "Every strip undergoes a traditional <strong>7-day natural neem-water soak</strong> against wood borers before finishing with <strong>Thai silk lining</strong> and concealed magnetic clasps.",
        zh: "每根竹丝均经<strong>天然苦楝水浸泡 7 天</strong>防蛀，内衬高定<strong>泰国真丝</strong>并配隐形磁吸暗扣。"
      }
    }
  ];

  function renderCloserPills() {
    const host = document.getElementById("ap-pill-stack");
    if (!host) return;
    const l = getLang();

    host.innerHTML = CLOSER_PILLS.map((p, idx) => {
      const open = idx === state.activePill;
      return `
        <div class="ap-feature-pill ${open ? "is-expanded" : ""}">
          <button type="button" class="ap-pill-trigger" data-pill-idx="${idx}" aria-expanded="${open}">
            <span class="ap-pill-plus" aria-hidden="true">+</span>
            <span>${p.title[l] || p.title.th}</span>
          </button>
          <div class="ap-pill-body">
            <div>${p.body[l] || p.body.th}</div>
          </div>
        </div>
      `;
    }).join("");

    host.querySelectorAll("[data-pill-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePill = Number(btn.getAttribute("data-pill-idx"));
        renderCloserPills();
        updateCloserStage(false);
      });
    });
  }

  function renderBagVisualGrid() {
    const host = document.getElementById("ap-bag-visual-grid");
    const idxEl = document.getElementById("ap-picker-active-idx");
    if (!host || !FEATURED_BAGS.length) return;

    if (idxEl) {
      idxEl.textContent = `${String(state.activeBagIdx + 1).padStart(2, "0")} / ${String(FEATURED_BAGS.length).padStart(2, "0")}`;
    }

    host.innerHTML = FEATURED_BAGS.map(
      (b, idx) => `
      <button
        type="button"
        class="ap-bag-thumb-card ${idx === state.activeBagIdx ? "active" : ""}"
        role="tab"
        aria-selected="${idx === state.activeBagIdx}"
        data-visual-bag="${idx}"
      >
        <span class="ap-bag-thumb-num">${String(idx + 1).padStart(2, "0")}</span>
        <div class="ap-bag-thumb-media">
          <img src="${b.thumb}" alt="${titleOf(b)}" loading="lazy" />
        </div>
        <span class="ap-bag-thumb-name">${titleOf(b)}</span>
      </button>
    `
    ).join("");

    host.querySelectorAll("[data-visual-bag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = Number(btn.getAttribute("data-visual-bag"));
        if (next === state.activeBagIdx) return;
        state.activeBagIdx = next;
        renderBagVisualGrid();
        updateCloserStage(true);
      });
    });
  }

  function updateCloserStage(animateSwap = false) {
    const img = document.getElementById("ap-stage-img");
    const titleEl = document.getElementById("ap-stage-title");
    const creditEl = document.getElementById("ap-stage-credit");
    const bag = FEATURED_BAGS[state.activeBagIdx] || FEATURED_BAGS[0];
    const pill = CLOSER_PILLS[state.activePill] || CLOSER_PILLS[0];
    if (!img || !bag) return;

    const applyTransform = () => {
      img.style.transformOrigin = pill.origin || "50% 50%";
      img.style.transform = `scale(${pill.zoom || 1})`;
    };

    if (animateSwap || !img.getAttribute("src")?.endsWith(bag.full)) {
      img.classList.add("is-swapping");
      setTimeout(() => {
        img.src = bag.full;
        img.alt = titleOf(bag);
        applyTransform();
        requestAnimationFrame(() => img.classList.remove("is-swapping"));
      }, 170);
    } else {
      applyTransform();
    }

    if (titleEl) titleEl.textContent = titleOf(bag);
    if (creditEl) {
      creditEl.textContent = `• ${pick("ภาพถ่ายชิ้นงานจริง", "Authentic Photo", "官方实拍")} ${bag.sourceLabel}`;
    }
  }

  function initOpticalLoupe() {
    const frame = document.getElementById("ap-real-loupe-frame");
    const img = document.getElementById("ap-stage-img");
    const loupe = document.getElementById("ap-loupe-lens");
    const loupeBtn = document.getElementById("ap-btn-loupe");
    const magBtn = document.getElementById("ap-btn-zoom-level");
    const fullBtn = document.getElementById("ap-btn-fullscreen");

    const updateLoupeBtnLabel = () => {
      if (!loupeBtn) return;
      loupeBtn.textContent = state.loupeEnabled
        ? pick("🔍 แว่นขยาย 4K (เปิดอยู่)", "🔍 4K Loupe (ON)", "🔍 4K 放大镜（已开启）")
        : pick("🔍 เปิดแว่นขยาย 4K", "🔍 Enable 4K Loupe", "🔍 开启 4K 放大镜");
    };

    const moveLoupe = (clientX, clientY) => {
      if (!state.loupeEnabled || !frame || !img || !loupe) return;
      const fr = frame.getBoundingClientRect();
      const ir = img.getBoundingClientRect();
      const inside =
        clientX >= ir.left && clientX <= ir.right && clientY >= ir.top && clientY <= ir.bottom;
      if (!inside) {
        loupe.classList.remove("is-visible");
        return;
      }
      const lx = clientX - fr.left;
      const ly = clientY - fr.top;
      const rx = (clientX - ir.left) / ir.width;
      const ry = (clientY - ir.top) / ir.height;
      const mag = LOUPE_MAGS[state.loupeMagIdx] || 3.2;
      const bgW = ir.width * mag;
      const bgH = ir.height * mag;
      const lensR = 112;

      loupe.style.left = `${lx}px`;
      loupe.style.top = `${ly}px`;
      loupe.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
      loupe.style.backgroundSize = `${bgW}px ${bgH}px`;
      loupe.style.backgroundPosition = `${-(rx * bgW - lensR)}px ${-(ry * bgH - lensR)}px`;
      loupe.classList.add("is-visible");
    };

    if (frame && loupe) {
      frame.addEventListener("pointermove", (e) => moveLoupe(e.clientX, e.clientY));
      frame.addEventListener("pointerleave", () => loupe.classList.remove("is-visible"));
      frame.addEventListener(
        "touchmove",
        (e) => {
          const t = e.touches[0];
          if (t && state.loupeEnabled) moveLoupe(t.clientX, t.clientY);
        },
        { passive: true }
      );
      frame.addEventListener("touchend", () => loupe.classList.remove("is-visible"));
    }

    loupeBtn?.addEventListener("click", () => {
      state.loupeEnabled = !state.loupeEnabled;
      loupeBtn.classList.toggle("active", state.loupeEnabled);
      loupeBtn.setAttribute("aria-pressed", String(state.loupeEnabled));
      frame?.classList.toggle("loupe-active", state.loupeEnabled);
      if (!state.loupeEnabled) loupe?.classList.remove("is-visible");
      updateLoupeBtnLabel();
    });

    magBtn?.addEventListener("click", () => {
      state.loupeMagIdx = (state.loupeMagIdx + 1) % LOUPE_MAGS.length;
      magBtn.textContent = `${LOUPE_MAGS[state.loupeMagIdx]}×`;
    });

    fullBtn?.addEventListener("click", () => {
      const bag = FEATURED_BAGS[state.activeBagIdx] || FEATURED_BAGS[0];
      if (!bag) return;
      const idx = ALL_WORKS.findIndex((x) => x.id === bag.id);
      openLightbox(ALL_WORKS, idx >= 0 ? idx : 0);
    });

    document.getElementById("ap-pill-prev")?.addEventListener("click", () => {
      state.activePill = (state.activePill - 1 + CLOSER_PILLS.length) % CLOSER_PILLS.length;
      renderCloserPills();
      updateCloserStage(false);
    });
    document.getElementById("ap-pill-next")?.addEventListener("click", () => {
      state.activePill = (state.activePill + 1) % CLOSER_PILLS.length;
      renderCloserPills();
      updateCloserStage(false);
    });

    updateLoupeBtnLabel();
    return updateLoupeBtnLabel;
  }

  /* ==========================================================================
     3. Apple Watch "ไฮไลต์เด่น" Horizontal Autoplay Carousel
     ========================================================================== */
  function initHighlightsCarousel() {
    const track = document.getElementById("ap-highlights-track");
    const dots = Array.from(document.querySelectorAll("#ap-hl-dots .ap-hl-dot"));
    const playBtn = document.getElementById("ap-hl-play-btn");
    if (!track || !dots.length) return;

    const cards = Array.from(track.querySelectorAll(".ap-hl-card"));
    let timer = null;

    const goTo = (idx) => {
      state.hlIndex = (idx + cards.length) % cards.length;
      const target = cards[state.hlIndex];
      if (target) {
        track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
      }
      dots.forEach((d, i) => d.classList.toggle("active", i === state.hlIndex));
    };

    const startAuto = () => {
      clearInterval(timer);
      if (!state.hlAuto) return;
      timer = setInterval(() => goTo(state.hlIndex + 1), 5400);
    };

    dots.forEach((d) => {
      d.addEventListener("click", () => {
        goTo(Number(d.getAttribute("data-hl-idx")));
        startAuto();
      });
    });

    playBtn?.addEventListener("click", () => {
      state.hlAuto = !state.hlAuto;
      playBtn.textContent = state.hlAuto ? "❚❚" : "▶";
      playBtn.setAttribute("aria-pressed", String(state.hlAuto));
      if (state.hlAuto) startAuto();
      else clearInterval(timer);
    });

    track.addEventListener(
      "scroll",
      () => {
        const center = track.scrollLeft + track.clientWidth * 0.5;
        let closest = 0;
        let best = Infinity;
        cards.forEach((c, i) => {
          const mid = c.offsetLeft - track.offsetLeft + c.offsetWidth * 0.5;
          const dist = Math.abs(mid - center);
          if (dist < best) {
            best = dist;
            closest = i;
          }
        });
        state.hlIndex = closest;
        dots.forEach((d, i) => d.classList.toggle("active", i === closest));
      },
      { passive: true }
    );

    startAuto();
  }

  /* ==========================================================================
     4. Complete Real-Photo Masterpiece Archive (ALL 15 SACIT + ALL 211 TBHC)
     ========================================================================== */
  function getFilteredArchive() {
    if (state.archiveFilter === "all") return ALL_WORKS;
    return ALL_WORKS.filter((item) => item.category === state.archiveFilter);
  }

  function renderArchiveFilters() {
    const host = document.getElementById("ap-archive-filters");
    if (!host) return;

    const counts = {
      all: ALL_WORKS.length,
      sacit: ARCHIVE.sacit.length,
      "tbhc-gallery": ARCHIVE.tbhc.filter((x) => x.category === "tbhc-gallery").length,
      "tbhc-slides": ARCHIVE.tbhc.filter((x) => x.category === "tbhc-slides").length,
      "tbhc-events": ARCHIVE.tbhc.filter((x) => x.category === "tbhc-events").length
    };

    const tabs = [
      { id: "all", label: `${pick("ทั้งหมด", "All Works", "全部典藏")} (${counts.all})` },
      { id: "sacit", label: `🏛️ SACIT Archive #167 (${counts.sacit})` },
      { id: "tbhc-gallery", label: `🧺 ${pick("แกลเลอรีกระเป๋า TBHC 1978", "TBHC 1978 Gallery", "TBHC 1978 竹编馆藏")} (${counts["tbhc-gallery"]})` },
      { id: "tbhc-slides", label: `✨ ${pick("ภาพหลักศูนย์ฯ TBHC", "TBHC Center Slides", "TBHC 主展图")} (${counts["tbhc-slides"]})` },
      { id: "tbhc-events", label: `🏆 ${pick("กิจกรรม APEC / Go Inter TBHC", "TBHC Events & APEC", "TBHC 活动与奖项")} (${counts["tbhc-events"]})` }
    ];

    host.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="ap-filter-pill ${state.archiveFilter === t.id ? "active" : ""}"
          role="tab"
          aria-selected="${state.archiveFilter === t.id}"
          data-arch-filter="${t.id}"
        >${t.label}</button>
      `
      )
      .join("");

    host.querySelectorAll("[data-arch-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.archiveFilter = btn.getAttribute("data-arch-filter");
        state.visibleCount = state.archiveFilter === "sacit" ? 15 : 24;
        renderArchiveFilters();
        renderArchiveGrid();
      });
    });
  }

  function renderArchiveGrid() {
    const grid = document.getElementById("ap-archive-grid");
    const countEl = document.getElementById("ap-archive-count");
    const moreRow = document.getElementById("ap-archive-more-row");
    if (!grid) return;

    const list = getFilteredArchive();
    const shown = list.slice(0, state.visibleCount);

    if (countEl) {
      countEl.textContent = pick(
        `แสดง ${shown.length} จากทั้งหมด ${list.length} ภาพจริง`,
        `Showing ${shown.length} of ${list.length} real photographs`,
        `已显示 ${shown.length} / 共 ${list.length} 张实拍原图`
      );
    }

    grid.innerHTML = shown
      .map(
        (item, idx) => `
        <button type="button" class="ap-work-card" data-work-idx="${idx}" aria-label="${titleOf(item)}">
          <div class="ap-work-media ${item.source === "sacit" ? "is-sacit" : ""}">
            <span class="ap-work-badge">${item.sourceLabel}</span>
            <img
              src="${item.thumb}"
              alt="${titleOf(item)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              onerror="this.onerror=null;this.src='${item.full}';"
            />
            <span class="ap-work-zoom-dot" aria-hidden="true">🔍</span>
          </div>
          <div class="ap-work-body">
            <h3>${titleOf(item)}</h3>
            <p>${descOf(item)}</p>
          </div>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll("[data-work-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(list, Number(btn.getAttribute("data-work-idx")));
      });
    });

    if (moreRow) {
      const remain = list.length - shown.length;
      if (remain > 0) {
        moreRow.innerHTML = `
          <button type="button" class="ap-btn-blue" id="ap-load-more-btn">
            ${pick(`โหลดภาพเพิ่มอีก ${Math.min(36, remain)} ภาพ`, `Load ${Math.min(36, remain)} More Photos`, `再加载 ${Math.min(36, remain)} 张原图`)}
          </button>
          <button type="button" class="btn btn-outline" id="ap-load-all-btn">
            ${pick(`แสดงครบทั้งหมดทีเดียว (${list.length} ภาพ)`, `Show All ${list.length} Photos`, `一次性展开全部 ${list.length} 张`)}
          </button>
        `;
        document.getElementById("ap-load-more-btn")?.addEventListener("click", () => {
          state.visibleCount += 36;
          renderArchiveGrid();
        });
        document.getElementById("ap-load-all-btn")?.addEventListener("click", () => {
          state.visibleCount = list.length;
          renderArchiveGrid();
        });
      } else {
        moreRow.innerHTML = "";
      }
    }
  }

  /* ==========================================================================
     5. Fullscreen 4K Optical Lightbox + Luxury Scroll Choreography
     ========================================================================== */
  function openLightbox(list, idx) {
    const dlg = document.getElementById("ap-lightbox");
    if (!dlg || !list.length) return;
    state.lbList = list;
    state.lbIndex = (idx + list.length) % list.length;
    renderLightboxItem();
    if (!dlg.open) dlg.showModal();
  }

  function renderLightboxItem() {
    const item = state.lbList[state.lbIndex];
    if (!item) return;
    const img = document.getElementById("ap-lb-img");
    const stage = document.getElementById("ap-lb-stage");
    const titleEl = document.getElementById("ap-lb-title");
    const badgeEl = document.getElementById("ap-lb-badge");
    const descEl = document.getElementById("ap-lb-desc");
    const srcLink = document.getElementById("ap-lb-source-link");
    const zoomBtn = document.getElementById("ap-lb-zoom-btn");

    stage?.classList.remove("is-zoomed");
    zoomBtn?.classList.remove("active");
    if (img) {
      img.style.transformOrigin = "50% 50%";
      img.src = item.full;
      img.alt = titleOf(item);
    }
    if (titleEl) titleEl.textContent = titleOf(item);
    if (badgeEl) badgeEl.textContent = `${item.sourceLabel} • #${state.lbIndex + 1} / ${state.lbList.length}`;
    if (descEl) descEl.textContent = descOf(item);
    if (srcLink) srcLink.href = item.sourceUrl;
  }

  function initLightbox() {
    const dlg = document.getElementById("ap-lightbox");
    const stage = document.getElementById("ap-lb-stage");
    const img = document.getElementById("ap-lb-img");
    const zoomBtn = document.getElementById("ap-lb-zoom-btn");

    const toggleZoom = (e) => {
      if (!stage || !img) return;
      const zoomed = !stage.classList.contains("is-zoomed");
      stage.classList.toggle("is-zoomed", zoomed);
      zoomBtn?.classList.toggle("active", zoomed);
      if (zoomed && e && e.clientX) {
        const r = stage.getBoundingClientRect();
        img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      } else {
        img.style.transformOrigin = "50% 50%";
      }
    };

    stage?.addEventListener("click", toggleZoom);
    stage?.addEventListener("pointermove", (e) => {
      if (!stage.classList.contains("is-zoomed") || !img) return;
      const r = stage.getBoundingClientRect();
      img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });
    zoomBtn?.addEventListener("click", () => toggleZoom());

    document.getElementById("ap-lb-prev")?.addEventListener("click", () => {
      state.lbIndex = (state.lbIndex - 1 + state.lbList.length) % state.lbList.length;
      renderLightboxItem();
    });
    document.getElementById("ap-lb-next")?.addEventListener("click", () => {
      state.lbIndex = (state.lbIndex + 1) % state.lbList.length;
      renderLightboxItem();
    });
    dlg?.querySelectorAll("[data-close-dialog]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    dlg?.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    document.addEventListener("keydown", (e) => {
      if (!dlg?.open) return;
      if (e.key === "ArrowLeft") {
        state.lbIndex = (state.lbIndex - 1 + state.lbList.length) % state.lbList.length;
        renderLightboxItem();
      } else if (e.key === "ArrowRight") {
        state.lbIndex = (state.lbIndex + 1) % state.lbList.length;
        renderLightboxItem();
      }
    });
  }

  function initLuxuryMotion() {
    // Scroll Progress Gold Line
    const bar = document.getElementById("ap-scroll-progress");
    const updateProgress = () => {
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    // Intersection Reveal Choreography
    const reveals = Array.from(document.querySelectorAll(".ap-reveal"));
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-inview");
              obs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-inview"));
    }
  }

  /* ==========================================================================
     6. Universal Left Slide-Out Brand Drawer
     ========================================================================== */
  function initHeader() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu-toggle");
    const brandBtn = document.getElementById("brand-menu-trigger");
    const navList = document.getElementById("primary-nav");
    const backdrop = document.getElementById("nav-backdrop");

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
      e.preventDefault();
      toggleMenu();
    });
    navList?.querySelectorAll("[data-close-nav]").forEach((b) => b.addEventListener("click", () => setMenuOpen(false)));
    backdrop?.addEventListener("click", () => setMenuOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navList?.classList.contains("is-open")) setMenuOpen(false);
    });
    navList?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
  }

  /* Boot */
  window.PHANAT_I18N?.init();
  initHeader();
  initHeroSlider();
  renderCloserPills();
  renderBagVisualGrid();
  updateCloserStage(false);
  const refreshLoupeLabel = initOpticalLoupe();
  initHighlightsCarousel();
  renderArchiveFilters();
  renderArchiveGrid();
  initLightbox();
  initLuxuryMotion();

  window.PHANAT_I18N?.onChange(() => {
    heroListRef = renderHeroSlider() || [];
    renderCloserPills();
    renderBagVisualGrid();
    updateCloserStage(false);
    refreshLoupeLabel?.();
    renderArchiveFilters();
    renderArchiveGrid();
  });
})();

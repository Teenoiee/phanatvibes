/**
 * PhanatVibes — Apple Watch Series 12-Style Real-Photo 3D Showcase & Complete Archive
 * 100% Authentic High-Resolution Studio Photography (Zero CGI)
 * Complete Archive: SACIT Creator #167 (15 Works) + TBHC 1978 (211 Works) = 226 Real Photos
 */
(function () {
  "use strict";

  const ARCHIVE = window.PHANAT_BASKETRY_ARCHIVE || { sacit: [], tbhc: [], totalCount: 0 };
  const I18N = window.PHANAT_I18N;
  const getLang = () => (I18N ? I18N.getLang() : "th");
  const pick = (th, en, zh) => (getLang() === "zh" ? zh : getLang() === "en" ? en : th);

  const ALL_WORKS = [...ARCHIVE.sacit, ...ARCHIVE.tbhc];
  const FEATURED_BAGS = ARCHIVE.sacit.filter((x) => x.featured);

  const state = {
    activePill: 0,
    activeBagIdx: 0,
    tiltEnabled: true,
    loupeEnabled: false,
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
     1. Apple Watch "มาดูกันใกล้ๆ" — 6 Frosted Pills + Real-Photo 3D Tilt & 4K Loupe
     ========================================================================== */
  const CLOSER_PILLS = [
    {
      id: "silhouettes",
      hasSwatches: true,
      zoom: 1.0,
      origin: "50% 50%",
      title: {
        th: "ทรงกระเป๋าและลวดลายจริง (8 ทรงเด่น)",
        en: "8 Real Signature Silhouettes",
        zh: "8 款真实典藏包型与纹样"
      },
      body: {
        th: "เลือกชม <strong>ภาพถ่ายสตูดิโอจริง</strong> จากคลัง SACIT Archive #167 ของคุณคมกฤช บริบูรณ์ กดจุดสีด้านล่างเพื่อสลับทรงกระเป๋า ลายดอกพิกุล คลัทช์ออกงาน และกระเป๋าเดินทางไม้ไผ่",
        en: "Explore <strong>authentic studio photographs</strong> from SACIT Archive #167 by Komkrit Borriboon. Tap any swatch below to switch across iconic Pikul bags, evening clutches, and woven trunks.",
        zh: "欣赏孔克里·波里汶大师 SACIT #167 <strong>官方典藏实拍照片</strong>。点击下方圆点即可切换皮坤花手提包、晚宴手拿包与复古竹编箱。"
      }
    },
    {
      id: "weave-gauge",
      hasSwatches: false,
      zoom: 1.85,
      origin: "50% 62%",
      title: {
        th: "ตอกแบน 1.5 มม. & ตอกตะแคง 1 มม.",
        en: "1.5 mm Flat & 1.0 mm Edge Strips",
        zh: "1.5 毫米平劈与 1 毫米侧劈竹丝"
      },
      body: {
        th: "ซูมชมผิวสัมผัสจริงของเส้นตอกไผ่นวล <strong>จักตอกแบนแบบจีน</strong> (ต้ม 2 ชม. ใช้เฉพาะผิวลึก 1.5 มม. ผ่า 3 ชั้น) ผสาน <strong>จักตอกตะแคงแบบลาวเวียง–ไทย</strong> ชักเลียดละเอียด 1 มม. ลบเหลี่ยมเม็ดแตง",
        en: "Zoom straight into genuine Nuan bamboo fibers: <strong>Chinese flat-splitting</strong> (boiled 2 hrs, 1.5 mm outer skin split into 3 layers) paired with <strong>Lao Wiang–Thai 1 mm drawn strips</strong>.",
        zh: "近距离细赏粉竹纤维：融合<strong>华人平劈法</strong>（煮沸2小时仅取1.5毫米头层竹青分劈三层）与<strong>老挝维昂—泰式 1 毫米精拉细丝</strong>。"
      }
    },
    {
      id: "rattan-arch",
      hasSwatches: false,
      zoom: 1.72,
      origin: "50% 24%",
      title: {
        th: "โครงหวายหอมถักขอบ & หูหิ้วม้วนห่วง",
        en: "Braided Fragrant Rattan & Curled Arch",
        zh: "精编香藤骨架与优雅卷藤提手"
      },
      body: {
        th: "ซูมชมส่วนโครงขอบและหูหิ้วที่ดัดจาก <strong>หวายหอมธรรมชาติ</strong> ถักพันแน่น 3 ชั้นอย่างสมมาตร แข็งแรงรับน้ำหนักได้จริงพร้อมความอ่อนช้อยอันเป็นเอกลักษณ์ของพนัสนิคม",
        en: "Inspect the sculpted <strong>fragrant rattan frame</strong> and triple-wrapped arch handle—combining heirloom structural strength with graceful Phanat Nikhom curves.",
        zh: "聚焦由<strong>天然香藤</strong>手工弯曲、三道密绕包边的提手与骨架，兼具建筑力学强度与优雅东方弧度。"
      }
    },
    {
      id: "gi-pikul",
      hasSwatches: false,
      zoom: 2.05,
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
      hasSwatches: false,
      zoom: 1.38,
      origin: "42% 52%",
      title: {
        th: "แช่น้ำสะเดา 7 วัน & บุผ้าไหมไทย",
        en: "7-Day Neem Soak & Thai Silk Lining",
        zh: "苦楝水浸泡 7 天与泰丝内衬"
      },
      body: {
        th: "เส้นตอกทุกเส้นผ่านการ <strong>แช่น้ำสะเดาธรรมชาติ 1 สัปดาห์</strong> เพื่อป้องกันมอดโดยไร้สารเคมีอันตราย ภายในบุด้วย <strong>ผ้าไหมไทย</strong> และติดตัวล็อกแม่เหล็กพร้อมใช้งานทุกโอกาส",
        en: "Every strip undergoes a traditional <strong>7-day natural neem-water soak</strong> against wood borers before finishing with <strong>Thai silk lining</strong> and concealed magnetic clasps.",
        zh: "每根竹丝均沿袭古法经<strong>天然苦楝水浸泡 7 天</strong>防蛀，内衬高定<strong>泰国真丝</strong>并配隐形磁吸暗扣。"
      }
    }
  ];

  function renderCloserPills() {
    const host = document.getElementById("ap-pill-stack");
    if (!host) return;
    const l = getLang();
    const curBag = FEATURED_BAGS[state.activeBagIdx] || FEATURED_BAGS[0];

    host.innerHTML = CLOSER_PILLS.map((p, idx) => {
      const open = idx === state.activePill;
      const swatchesHtml = p.hasSwatches
        ? `
          <div class="ap-swatch-row" role="radiogroup" aria-label="เลือกกระเป๋าจักสานภาพจริง">
            ${FEATURED_BAGS.map(
              (b, bIdx) => `
              <button
                type="button"
                class="ap-swatch-btn ${bIdx === state.activeBagIdx ? "active" : ""}"
                data-swatch-idx="${bIdx}"
                title="${titleOf(b)}"
                aria-label="${titleOf(b)}"
                aria-checked="${bIdx === state.activeBagIdx}"
              >
                <span class="ap-swatch-fill" style="background:${b.swatch || "#d6ad5c"};"></span>
              </button>
            `
            ).join("")}
          </div>
          <div class="ap-swatch-caption">${curBag ? titleOf(curBag) : ""}</div>
        `
        : "";

      return `
        <div class="ap-feature-pill ${open ? "is-expanded" : ""}">
          <button type="button" class="ap-pill-trigger" data-pill-idx="${idx}" aria-expanded="${open}">
            <span class="ap-pill-plus" aria-hidden="true">+</span>
            <span>${p.title[l] || p.title.th}</span>
          </button>
          <div class="ap-pill-body">
            <div>${p.body[l] || p.body.th}</div>
            ${swatchesHtml}
          </div>
        </div>
      `;
    }).join("");

    host.querySelectorAll("[data-pill-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePill = Number(btn.getAttribute("data-pill-idx"));
        renderCloserPills();
        updateCloserStage();
      });
    });

    host.querySelectorAll("[data-swatch-idx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.activeBagIdx = Number(btn.getAttribute("data-swatch-idx"));
        renderCloserPills();
        updateCloserStage();
      });
    });
  }

  function updateCloserStage() {
    const img = document.getElementById("ap-stage-img");
    const titleEl = document.getElementById("ap-stage-title");
    const creditEl = document.getElementById("ap-stage-credit");
    const bag = FEATURED_BAGS[state.activeBagIdx] || FEATURED_BAGS[0];
    const pill = CLOSER_PILLS[state.activePill] || CLOSER_PILLS[0];
    if (!img || !bag) return;

    if (!img.getAttribute("src")?.endsWith(bag.full)) {
      img.style.opacity = "0.25";
      setTimeout(() => {
        img.src = bag.full;
        img.alt = titleOf(bag);
        img.style.opacity = "1";
      }, 140);
    }

    img.style.transformOrigin = pill.origin || "50% 50%";
    img.style.transform = `scale(${pill.zoom || 1})`;

    if (titleEl) titleEl.textContent = titleOf(bag);
    if (creditEl) {
      creditEl.textContent = `• ${pick("ภาพถ่ายชิ้นงานจริง", "Authentic Photo", "官方实拍")} ${bag.sourceLabel}`;
    }
  }

  function initSpatial3DAndLoupe() {
    // Hero subtle 3D spatial depth tilt on real photo
    const heroStage = document.getElementById("ap-hero-stage");
    const heroTilt = document.getElementById("ap-hero-tilt-card");
    if (heroStage && heroTilt) {
      heroStage.addEventListener("pointermove", (e) => {
        const r = heroStage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        heroTilt.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 10}deg)`;
      });
      heroStage.addEventListener("pointerleave", () => {
        heroTilt.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // Closer-Look Real-Photo 3D Tilt + Dynamic Studio Glint + 4K Optical Magnifier Loupe
    const frame = document.getElementById("ap-real-3d-frame");
    const img = document.getElementById("ap-stage-img");
    const loupe = document.getElementById("ap-loupe-lens");
    const tiltBtn = document.getElementById("ap-btn-tilt");
    const loupeBtn = document.getElementById("ap-btn-loupe");
    const fullBtn = document.getElementById("ap-btn-fullscreen");

    if (frame && img && loupe) {
      const updateLoupe = (clientX, clientY) => {
        const fr = frame.getBoundingClientRect();
        const ir = img.getBoundingClientRect();
        const lx = clientX - fr.left;
        const ly = clientY - fr.top;

        frame.style.setProperty("--mx", `${(lx / fr.width) * 100}%`);
        frame.style.setProperty("--my", `${(ly / fr.height) * 100}%`);

        if (state.tiltEnabled && !state.loupeEnabled) {
          const nx = lx / fr.width - 0.5;
          const ny = ly / fr.height - 0.5;
          frame.style.transform = `rotateY(${nx * 16}deg) rotateX(${-ny * 12}deg)`;
        }

        if (state.loupeEnabled) {
          const insideImg =
            clientX >= ir.left && clientX <= ir.right && clientY >= ir.top && clientY <= ir.bottom;
          if (!insideImg) {
            loupe.classList.remove("is-visible");
            return;
          }
          const rx = (clientX - ir.left) / ir.width;
          const ry = (clientY - ir.top) / ir.height;
          const mag = 3.2;
          const bgW = ir.width * mag;
          const bgH = ir.height * mag;
          const lensR = 105;
          loupe.style.left = `${lx}px`;
          loupe.style.top = `${ly}px`;
          loupe.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
          loupe.style.backgroundSize = `${bgW}px ${bgH}px`;
          loupe.style.backgroundPosition = `${-(rx * bgW - lensR)}px ${-(ry * bgH - lensR)}px`;
          loupe.classList.add("is-visible");
        }
      };

      frame.addEventListener("pointermove", (e) => updateLoupe(e.clientX, e.clientY));
      frame.addEventListener("pointerleave", () => {
        frame.style.transform = "rotateY(0deg) rotateX(0deg)";
        loupe.classList.remove("is-visible");
      });
    }

    tiltBtn?.addEventListener("click", () => {
      state.tiltEnabled = !state.tiltEnabled;
      if (state.tiltEnabled) {
        state.loupeEnabled = false;
        loupeBtn?.classList.remove("active");
        loupeBtn?.setAttribute("aria-pressed", "false");
        frame?.classList.remove("loupe-active");
        loupe?.classList.remove("is-visible");
      } else if (frame) {
        frame.style.transform = "rotateY(0deg) rotateX(0deg)";
      }
      tiltBtn.classList.toggle("active", state.tiltEnabled);
      tiltBtn.setAttribute("aria-pressed", String(state.tiltEnabled));
    });

    loupeBtn?.addEventListener("click", () => {
      state.loupeEnabled = !state.loupeEnabled;
      loupeBtn.classList.toggle("active", state.loupeEnabled);
      loupeBtn.setAttribute("aria-pressed", String(state.loupeEnabled));
      frame?.classList.toggle("loupe-active", state.loupeEnabled);
      if (state.loupeEnabled) {
        state.tiltEnabled = false;
        tiltBtn?.classList.remove("active");
        tiltBtn?.setAttribute("aria-pressed", "false");
        if (frame) frame.style.transform = "rotateY(0deg) rotateX(0deg)";
      } else {
        loupe?.classList.remove("is-visible");
      }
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
      updateCloserStage();
    });

    document.getElementById("ap-pill-next")?.addEventListener("click", () => {
      state.activePill = (state.activePill + 1) % CLOSER_PILLS.length;
      renderCloserPills();
      updateCloserStage();
    });
  }

  /* ==========================================================================
     2. Apple Watch "ไฮไลต์เด่น" Horizontal Autoplay Carousel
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
      timer = setInterval(() => goTo(state.hlIndex + 1), 5200);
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
     3. Complete Real-Photo Masterpiece Archive (ALL 15 SACIT + ALL 211 TBHC)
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
     4. Fullscreen 4K Optical Lightbox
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
    if (zoomBtn) zoomBtn.classList.remove("active");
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

  /* ==========================================================================
     5. Universal Left Slide-Out Brand Drawer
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
  renderCloserPills();
  updateCloserStage();
  initSpatial3DAndLoupe();
  initHighlightsCarousel();
  renderArchiveFilters();
  renderArchiveGrid();
  initLightbox();

  window.PHANAT_I18N?.onChange(() => {
    renderCloserPills();
    updateCloserStage();
    renderArchiveFilters();
    renderArchiveGrid();
  });
})();

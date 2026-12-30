/**
 * PhanatVibes — 3 Days 2 Nights Interactive Trip Planner & Emoji Route Map Engine (v3)
 * Features:
 *  - 36 verified spots (Baan San Jai 4 districts + Lemon8 cafes + Breakfast / Lunch / Dinner + PDF spots)
 *  - 7 full-day lifestyle presets (every day packed 08:00–16:00+ with 3 meals + cafes + sights)
 *  - 100% Bidirectional Day Sync between Master Bar, Map Controls, and Timeline Day Tabs
 *  - Custom Emoji Map Markers (☕ 🍳 🍜 🍽️ 🍧 🛕 🧺 🎨 🏮) + OSM / Esri Street / Satellite switcher
 *  - Real 08:00–16:00+ Schedule Calculator with photo check-in buffers + 3-Meal Completeness Tracker
 *  - Live Search + Meal / District / Source Filtering across all 36 spots
 *  - Full TH / EN / 中文 localization synced with PHANAT_I18N
 */
(function () {
  "use strict";

  const DATA = window.PHANAT_TRIP_3D2N;
  if (!DATA) return;

  const STORAGE_KEY = "phanat_trip_3d2n_v2";
  const DAY_COLORS = { 1: "#C68B3C", 2: "#2E5E44", 3: "#B9312A" };
  const PLACE_MAP = Object.fromEntries(DATA.places.map((p) => [p.id, p]));
  const I18N = window.PHANAT_I18N;
  const getLang = () => (I18N ? I18N.getLang() : "th");
  const pick = (th, en, zh) => (getLang() === "zh" ? zh : getLang() === "en" ? en : th);

  const nameOf = (p) => (getLang() === "zh" && p.nameZh) || (getLang() === "en" && p.nameEn) || p.nameTh;
  const hoursOf = (p) => (getLang() === "zh" && p.hoursTextZh) || (getLang() === "en" && p.hoursTextEn) || p.hoursTextTh;
  const distNameOf = (dKey) => {
    const d = DATA.districts[dKey];
    if (!d) return dKey;
    return pick(d.nameTh, d.nameEn, d.nameZh);
  };

  function mealMetaOf(p) {
    switch (p.mealSlot) {
      case "breakfast":
        return { cls: "is-breakfast", label: pick("🍳 มื้อเช้า", "🍳 Breakfast", "🍳 早餐") };
      case "lunch":
        return { cls: "is-lunch", label: pick("🍜 มื้อกลางวัน", "🍜 Lunch", "🍜 午餐") };
      case "dinner":
        return { cls: "is-dinner", label: pick("🍽️ มื้อเย็น", "🍽️ Dinner", "🍽️ 晚餐") };
      case "dessert":
        return { cls: "is-dessert", label: pick("🍧 ของหวาน", "🍧 Dessert", "🍧 甜品") };
      case "cafe":
        return { cls: "is-cafe", label: pick("☕ คาเฟ่", "☕ Cafe", "☕ 咖啡") };
      default:
        return null;
    }
  }

  function cloneDays(daysObj) {
    return {
      1: [...(daysObj[1] || [])],
      2: [...(daysObj[2] || [])],
      3: [...(daysObj[3] || [])]
    };
  }

  function loadSavedPlan() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.days && Array.isArray(parsed.days[1])) {
          const migrate = (id) =>
            id === "wat-phlab-kokaew" ? "wat-kokaew" : id === "the13-coffee-chill" ? "lumnam-cafe" : id;
          const d1 = parsed.days[1].map(migrate).filter((id) => PLACE_MAP[id]);
          const d2 = (parsed.days[2] || []).map(migrate).filter((id) => PLACE_MAP[id]);
          const d3 = (parsed.days[3] || []).map(migrate).filter((id) => PLACE_MAP[id]);
          if (d1.length + d2.length + d3.length > 0) {
            return {
              days: { 1: d1, 2: d2, 3: d3 },
              activePreset: parsed.activePreset || "custom",
              startMin: Number(parsed.startMin) || 480,
              includeEvening: parsed.includeEvening !== false
            };
          }
        }
      }
    } catch (_) {}
    const def = DATA.presets[0];
    return {
      days: cloneDays(def.days),
      activePreset: def.id,
      startMin: 480, // 08:00 default
      includeEvening: true
    };
  }

  const saved = loadSavedPlan();
  const state = {
    days: saved.days,
    activePreset: saved.activePreset,
    activeDay: 1,
    mapDayFilter: "1", // Synced with activeDay by default (can switch to "all" anytime)
    mapMode: "gps",
    catalogFilter: "all",
    searchQuery: "",
    startMin: saved.startMin,
    includeEvening: saved.includeEvening
  };

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          days: state.days,
          activePreset: state.activePreset,
          startMin: state.startMin,
          includeEvening: state.includeEvening
        })
      );
    } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ==========================================================================
     Unified Bidirectional Day Sync (Master Bar <-> Map <-> Timeline)
     ========================================================================== */
  function setSyncedDay(dayNum, opts) {
    const d = Math.max(1, Math.min(3, Number(dayNum) || 1));
    state.activeDay = d;
    if (!opts || opts.syncMap !== false) {
      state.mapDayFilter = String(d);
    }
    syncDayControlStates();
    renderTimeline();
    renderMap();
  }

  function syncDayControlStates() {
    // Master Sync Bar
    document.querySelectorAll("[data-sync-day]").forEach((btn) => {
      const isAct = Number(btn.getAttribute("data-sync-day")) === state.activeDay;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    // Map Filter Pills
    document.querySelectorAll("[data-map-day]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-map-day") === state.mapDayFilter);
    });
    // Timeline Day Tabs
    document.querySelectorAll(".t3-day-tab").forEach((btn) => {
      const isAct = Number(btn.getAttribute("data-day")) === state.activeDay;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
  }

  /* ==========================================================================
     Math Helpers: Distance, Travel Time & Full-Day 08:00–16:00+ Schedule Engine
     ========================================================================== */
  function haversineKm(a, b) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const s =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)) * 1.32;
  }

  function travelMinutes(a, b) {
    const km = haversineKm(a, b);
    if (km < 0.45) return { km: Math.max(0.2, km), min: 4 };
    if (km < 1.5) return { km, min: 6 };
    return { km, min: Math.max(6, Math.round((km / 42) * 60)) };
  }

  function fmtMin(m) {
    const total = Math.max(0, Math.round(m));
    const hh = Math.floor(total / 60) % 24;
    const mm = total % 60;
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  }

  function computeDaySchedule(dayNum) {
    const rawIds = state.days[dayNum] || [];
    const ids = rawIds.filter((id) => {
      const p = PLACE_MAP[id];
      if (!p) return false;
      if (!state.includeEvening && (p.openMin >= 960 || p.mealSlot === "dinner")) return false;
      return true;
    });

    const items = [];
    let cursor = state.startMin; // 08:00 (480) default
    let prev = null;
    let totalKm = 0;
    let totalTravelMin = 0;
    let totalPhotoMin = 0;
    let daytimeEnd = state.startMin;

    let hasBreakfast = false;
    let hasLunch = false;
    let hasDinner = false;

    ids.forEach((id, idx) => {
      const p = PLACE_MAP[id];
      if (p.mealSlot === "breakfast") hasBreakfast = true;
      if (p.mealSlot === "lunch") hasLunch = true;
      if (p.mealSlot === "dinner") hasDinner = true;

      let legKm = 0;
      let legMin = 0;
      if (prev) {
        const leg = travelMinutes(prev, p);
        legKm = leg.km;
        legMin = leg.min;
        cursor += legMin;
        totalKm += legKm;
        totalTravelMin += legMin;
      }

      let waitedForOpen = false;
      const isEvening = p.openMin >= 960 || p.mealSlot === "dinner";

      // Ensure lunch naturally falls around midday if it's late morning & open, and evening starts >= 16:30 if early
      if (isEvening && cursor < Math.max(p.openMin, 990)) {
        cursor = Math.max(p.openMin, 990); // 16:30+ evening transition
        waitedForOpen = true;
      } else if (cursor < p.openMin) {
        cursor = p.openMin;
        waitedForOpen = true;
      }

      const startMin = cursor;
      const stayMin = (p.visitMin || 35) + (p.photoMin || 20);
      const endMin = startMin + stayMin;
      cursor = endMin;

      totalPhotoMin += p.photoMin || 20;
      if (!isEvening) daytimeEnd = endMin;

      const alerts = [];
      if (waitedForOpen && !isEvening) {
        alerts.push(
          pick(
            `รอร้านเปิดเวลา ${fmtMin(p.openMin)} น.`,
            `Waits for opening at ${fmtMin(p.openMin)}`,
            `等待营业 ${fmtMin(p.openMin)}`
          )
        );
      }
      if (endMin > p.closeMin) {
        alerts.push(
          pick(
            `ร้านปิด ${fmtMin(p.closeMin)} น. — แนะนำสลับลำดับให้เร็วขึ้น`,
            `Closes at ${fmtMin(p.closeMin)} — move earlier`,
            `${fmtMin(p.closeMin)} 打烊，建议提前安排`
          )
        );
      }
      if (p.closedNote) {
        alerts.push(p.closedNote);
      }

      items.push({
        order: idx + 1,
        place: p,
        legKm: Math.round(legKm * 10) / 10,
        legMin,
        startMin,
        endMin,
        isEvening,
        alerts
      });
      prev = p;
    });

    return {
      dayNum,
      items,
      totalKm: Math.round(totalKm * 10) / 10,
      totalTravelMin,
      totalPhotoMin,
      daytimeEnd,
      finalEnd: items.length ? items[items.length - 1].endMin : state.startMin,
      within16: daytimeEnd <= 990, // <= 16:30 daytime grace
      hasBreakfast,
      hasLunch,
      hasDinner
    };
  }

  function buildGoogleMapsDirUrl(dayNum) {
    const sched = computeDaySchedule(dayNum);
    const pts = sched.items.map((x) => `${x.place.lat},${x.place.lng}`);
    if (!pts.length) return "";
    if (pts.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${pts[0]}`;
    }
    const origin = pts[0];
    const dest = pts[pts.length - 1];
    const waypoints = pts.slice(1, -1).join("|");
    const params = new URLSearchParams({
      api: "1",
      origin,
      destination: dest,
      travelmode: "driving"
    });
    if (waypoints) params.set("waypoints", waypoints);
    return `https://www.google.com/maps/dir/?${params.toString()}`;
  }

  function assignedDayOf(placeId) {
    for (const d of [1, 2, 3]) {
      if ((state.days[d] || []).includes(placeId)) return d;
    }
    return 0;
  }

  function assignPlaceToDay(placeId, targetDay) {
    const current = assignedDayOf(placeId);
    for (const d of [1, 2, 3]) {
      state.days[d] = (state.days[d] || []).filter((id) => id !== placeId);
    }
    if (current === targetDay) {
      state.activePreset = "custom";
      persist();
      renderAll();
      showToast(pick("นำออกจากแผนเที่ยวแล้ว", "Removed from your plan", "已从行程中移除"));
      return;
    }
    if (targetDay >= 1 && targetDay <= 3) {
      state.days[targetDay].push(placeId);
      state.activeDay = targetDay;
      if (state.mapDayFilter !== "all") {
        state.mapDayFilter = String(targetDay);
      }
      state.activePreset = "custom";
      persist();
      renderAll();
      const p = PLACE_MAP[placeId];
      showToast(
        pick(
          `เพิ่ม ${p.emoji || "📍"} “${p.nameTh}” ลงวันที่ ${targetDay} แล้ว`,
          `Added ${p.emoji || "📍"} “${p.nameEn}” to Day ${targetDay}`,
          `已将 ${p.emoji || "📍"}“${p.nameZh}”加入第 ${targetDay} 天`
        )
      );
    }
  }

  function moveStop(dayNum, idx, delta) {
    const arr = state.days[dayNum];
    const next = idx + delta;
    if (!arr || next < 0 || next >= arr.length) return;
    [arr[idx], arr[next]] = [arr[next], arr[idx]];
    state.activePreset = "custom";
    persist();
    renderAll();
  }

  /* ==========================================================================
     Live Leaflet Emoji Route Map (OpenStreetMap + Esri Street + Satellite)
     ========================================================================== */
  let map = null;
  let routeLayerGroup = null;

  function initLeafletMap() {
    const host = document.getElementById("t3-leaflet-map");
    if (!host || typeof L === "undefined") return;
    map = L.map(host, {
      center: [13.452, 101.195],
      zoom: 12,
      scrollWheelZoom: false
    });

    const osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    });
    const esriStreet = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri",
        maxZoom: 19
      }
    );
    const esriSat = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics",
        maxZoom: 19
      }
    );

    osmLayer.addTo(map);
    L.control
      .layers(
        {
          "🗺️ แผนที่ถนน (OSM ไทย)": osmLayer,
          "🛣️ Esri Street": esriStreet,
          "🛰️ ดาวเทียม (Satellite)": esriSat
        },
        null,
        { position: "topright" }
      )
      .addTo(map);

    routeLayerGroup = L.layerGroup().addTo(map);
  }

  function renderEmojiLegend() {
    const host = document.getElementById("t3-emoji-legend");
    if (!host || !DATA.mapEmojiLegend) return;
    host.innerHTML = DATA.mapEmojiLegend
      .map(
        (item) => `
      <span class="t3-legend-chip">
        <span aria-hidden="true">${item.emoji}</span>
        <span>${pick(item.labelTh, item.labelEn, item.labelZh)}</span>
      </span>
    `
      )
      .join("");
  }

  function renderMap() {
    if (!map || !routeLayerGroup) return;
    routeLayerGroup.clearLayers();

    const showAll = state.mapDayFilter === "all";
    const daysToDraw = showAll ? [1, 2, 3] : [Number(state.mapDayFilter)];
    const allCoords = [];

    daysToDraw.forEach((d) => {
      const sched = computeDaySchedule(d);
      const color = DAY_COLORS[d];
      const latlngs = [];

      sched.items.forEach((item) => {
        const p = item.place;
        const ll = [p.lat, p.lng];
        latlngs.push(ll);
        allCoords.push(ll);

        const orderLabel = showAll ? `D${d}.${item.order}` : `${item.order}`;
        const icon = L.divIcon({
          className: "t3-leaflet-emoji-icon",
          html: `
            <div class="t3-emoji-pin" style="--pin-color:${color};">
              <span class="t3-emoji-pin-glyph" aria-hidden="true">${p.emoji || "📍"}</span>
              <span class="t3-emoji-pin-order">${orderLabel}</span>
            </div>
          `,
          iconSize: [42, 42],
          iconAnchor: [21, 40],
          popupAnchor: [0, -38]
        });

        const shortName = nameOf(p).split("(")[0].trim();
        const popupHtml = `
          <div class="t3-popup-card">
            <img src="${p.image}" alt="${nameOf(p)}" />
            <div class="t3-popup-body">
              <span style="display:inline-block;padding:0.12rem 0.48rem;border-radius:999px;background:${color};color:#fff;font-size:0.66rem;font-weight:800;margin-bottom:0.25rem;">
                ${p.emoji || "📍"} ${pick(`วันที่ ${d} • จุดที่ ${item.order}`, `Day ${d} • Stop ${item.order}`, `第${d}天 • 第${item.order}站`)} (${fmtMin(item.startMin)}–${fmtMin(item.endMin)})
              </span>
              <strong>${nameOf(p)}</strong>
              <div class="t3-popup-meta">
                🕒 ${hoursOf(p)}<br/>
                📸 ${pick(`เว้นถ่ายรูปเช็คอิน ${p.photoMin} นาที`, `Photo buffer ${p.photoMin} min`, `预留拍照 ${p.photoMin} 分钟`)} • ★ ${p.rating}
              </div>
              <button type="button" class="t3-popup-btn" data-open-bp="${p.id}">🎬 ${pick("ดูแบบร่างถ่ายทำคอนเทนต์", "View Content Script", "查看拍摄脚本")}</button>
            </div>
          </div>
        `;

        const marker = L.marker(ll, { icon })
          .bindTooltip(`${p.emoji || ""} ${orderLabel}. ${shortName}`, {
            direction: "top",
            offset: [0, -34],
            className: "t3-pin-tooltip"
          })
          .bindPopup(popupHtml, { maxWidth: 265 });

        marker.on("popupopen", () => {
          setTimeout(() => {
            document.querySelectorAll("[data-open-bp]").forEach((btn) => {
              btn.onclick = () => openBlueprintModal(btn.getAttribute("data-open-bp"));
            });
          }, 30);
        });
        marker.addTo(routeLayerGroup);
      });

      if (latlngs.length >= 2) {
        L.polyline(latlngs, {
          color,
          weight: 4,
          opacity: 0.85,
          dashArray: "8, 8"
        }).addTo(routeLayerGroup);
      }
    });

    if (allCoords.length >= 2) {
      map.fitBounds(L.latLngBounds(allCoords), { padding: [40, 40], maxZoom: 14 });
    } else if (allCoords.length === 1) {
      map.setView(allCoords[0], 14);
    }

    // Update Google Maps multi-stop navigation links per day
    [1, 2, 3].forEach((d) => {
      const btn = document.getElementById(`t3-gmaps-d${d}`);
      if (!btn) return;
      const url = buildGoogleMapsDirUrl(d);
      const count = computeDaySchedule(d).items.length;
      if (url && count > 0) {
        btn.href = url;
        btn.classList.remove("is-disabled");
        btn.textContent = pick(
          `🧭 นำทาง Google Maps วันที่ ${d} (${count} จุด) ↗`,
          `🧭 Google Maps Day ${d} (${count} stops) ↗`,
          `🧭 第 ${d} 天谷歌导航（${count} 站）↗`
        );
      } else {
        btn.href = "#";
        btn.classList.add("is-disabled");
        btn.textContent = pick(`วันที่ ${d} ยังไม่เลือกจุด`, `Day ${d}: 0 stops`, `第 ${d} 天未选站点`);
      }
    });

    // Render 4-District Cultural Map Legend
    const d4Legend = document.getElementById("t3-4dist-legend");
    if (d4Legend) {
      const counts = { oldtown: 0, engkor: 0, basketry: 0, food: 0 };
      [1, 2, 3].forEach((d) => {
        (state.days[d] || []).forEach((id) => {
          const p = PLACE_MAP[id];
          if (p && counts[p.district] !== undefined) counts[p.district]++;
        });
      });
      d4Legend.innerHTML = ["oldtown", "engkor", "basketry", "food"]
        .map((key) => {
          const dist = DATA.districts[key];
          return `
            <div class="t3-dist-badge-card">
              <strong style="color:${dist.color};">${dist.emoji} ${distNameOf(key)}</strong>
              <span>${pick(`เลือกไว้ในแผนของคุณ ${counts[key]} จุด`, `${counts[key]} selected stops`, `已加入 ${counts[key]} 个站点`)}</span>
            </div>
          `;
        })
        .join("");
    }
  }

  /* ==========================================================================
     Render UI: 7 Presets, KPIs, Synced Day Timeline, 3-Meal Bar & 36-Spot Grid
     ========================================================================== */
  function renderPresetsAndKpis() {
    const pillsHost = document.getElementById("t3-preset-pills");
    const descHost = document.getElementById("t3-preset-desc");
    const inspoHost = document.getElementById("t3-inspo-links");

    if (pillsHost) {
      pillsHost.innerHTML = DATA.presets
        .map(
          (pr) => `
        <button type="button" class="t3-preset-card ${state.activePreset === pr.id ? "active" : ""}" data-preset="${pr.id}">
          <span class="t3-preset-ico" aria-hidden="true">${pr.icon}</span>
          <span class="t3-preset-copy">
            <strong>${pick(pr.nameTh, pr.nameEn, pr.nameZh)}</strong>
            <small>${pr.tagTh}</small>
          </span>
        </button>
      `
        )
        .join("");

      pillsHost.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pr = DATA.presets.find((x) => x.id === btn.getAttribute("data-preset"));
          if (!pr) return;
          state.days = cloneDays(pr.days);
          state.activePreset = pr.id;
          state.activeDay = 1;
          state.mapDayFilter = "1";
          persist();
          renderAll();
          showToast(
            pick(
              `โหลดเทมเพลต “${pr.nameTh}” เต็มวัน 3 วันเรียบร้อยแล้ว`,
              `Loaded full-day preset “${pr.nameEn}”`,
              `已载入全天模板“${pr.nameZh}”`
            )
          );
        });
      });
    }

    if (descHost) {
      const activePr = DATA.presets.find((x) => x.id === state.activePreset);
      descHost.textContent = activePr
        ? pick(activePr.descTh, activePr.descEn, activePr.descZh)
        : pick(
            "แผนเที่ยวแบบกำหนดเอง (Custom Plan) — ปรับเพิ่ม ลด หรือสลับวันได้อิสระ แผนที่อิโมจิและตารางเวลาจะซิงค์อัปเดตทันที",
            "Custom Plan active — add, remove, or reorder freely; emoji map & timings sync live.",
            "当前为自定义行程 — 可自由增删或调整天数，表情符号地图与时刻表实时同步。"
          );
    }

    if (inspoHost) {
      inspoHost.innerHTML = DATA.extraTiktokClips
        .map(
          (c) => `
        <a class="t3-tiktok-chip" href="${c.url}" target="_blank" rel="noopener noreferrer">
          <span>🎵</span><span>${pick(c.labelTh, c.labelEn, c.labelZh)} ↗</span>
        </a>
      `
        )
        .join("");
    }

    // Update Hero KPIs
    const s1 = computeDaySchedule(1);
    const s2 = computeDaySchedule(2);
    const s3 = computeDaySchedule(3);
    const totalStops = s1.items.length + s2.items.length + s3.items.length;
    const totalPhoto = s1.totalPhotoMin + s2.totalPhotoMin + s3.totalPhotoMin;

    const kpiSel = document.getElementById("t3-kpi-selected");
    const kpiTot = document.getElementById("t3-kpi-total-places");
    const kpiPho = document.getElementById("t3-kpi-photo");
    const kpiScr = document.getElementById("t3-kpi-scripts");
    if (kpiSel) kpiSel.textContent = pick(`${totalStops} จุด`, `${totalStops} Stops`, `${totalStops} 站`);
    if (kpiTot) kpiTot.textContent = pick(`${DATA.places.length} พิกัด`, `${DATA.places.length} Spots`, `${DATA.places.length} 处精选`);
    if (kpiPho) kpiPho.textContent = pick(`${totalPhoto} นาที`, `${totalPhoto} min`, `${totalPhoto} 分钟`);
    if (kpiScr) kpiScr.textContent = pick(`${DATA.places.length} บรีฟพูด`, `${DATA.places.length} Briefs`, `${DATA.places.length} 套脚本`);
  }

  function renderTimeline() {
    const dayLabels = {
      1: pick("วันที่ 1 • เมืองเก่า & คาเฟ่", "Day 1 • Old Town & Cafes", "第1天 • 老城与咖啡"),
      2: pick("วันที่ 2 • จักสาน & สวน", "Day 2 • Basketry & Gardens", "第2天 • 竹编与花园"),
      3: pick("วันที่ 3 • วัดสวย & ขนมหวาน", "Day 3 • Temples & Sweets", "第3天 • 寺庙与甜品")
    };
    const shortLabels = {
      1: pick("วันที่ 1", "Day 1", "第 1 天"),
      2: pick("วันที่ 2", "Day 2", "第 2 天"),
      3: pick("วันที่ 3", "Day 3", "第 3 天")
    };

    // Update BOTH Timeline Tabs & Master Sync Bar metadata in lockstep
    [1, 2, 3].forEach((d) => {
      const sched = computeDaySchedule(d);
      const tab = document.querySelector(`.t3-day-tab[data-day="${d}"]`);
      const strong = tab?.querySelector("strong");
      const meta = document.getElementById(`t3-tab-meta-${d}`);
      const syncTitle = document.getElementById(`t3-sync-title-${d}`);
      const syncMeta = document.getElementById(`t3-sync-meta-${d}`);

      const metaText = sched.items.length
        ? pick(
            `${sched.items.length} จุด • ${fmtMin(state.startMin)}–${fmtMin(sched.finalEnd)}`,
            `${sched.items.length} stops • ${fmtMin(state.startMin)}–${fmtMin(sched.finalEnd)}`,
            `${sched.items.length} 站 • ${fmtMin(state.startMin)}–${fmtMin(sched.finalEnd)}`
          )
        : pick("ยังไม่ได้เลือกจุด", "0 stops", "0 站");

      if (strong) strong.textContent = dayLabels[d];
      if (meta) meta.textContent = metaText;
      if (syncTitle) syncTitle.textContent = shortLabels[d];
      if (syncMeta) syncMeta.textContent = metaText;
    });

    syncDayControlStates();

    const sched = computeDaySchedule(state.activeDay);
    const summaryEl = document.getElementById("t3-day-summary");
    const mealEl = document.getElementById("t3-meal-tracker");
    const bodyEl = document.getElementById("t3-timeline-body");

    if (summaryEl) {
      const statusHtml = !sched.items.length
        ? `<span class="t3-status-pill is-warn">${pick("เลือกสถานที่ด้านล่าง", "Pick spots below", "请在下方选择站点")}</span>`
        : sched.within16
        ? `<span class="t3-status-pill is-ok">✓ ${pick("เต็มวันพอดีกรอบ 08:00–16:00+", "Full day fits 08:00–16:00+", "全天节奏刚好 08:00–16:00+")}</span>`
        : `<span class="t3-status-pill is-warn">⏰ ${pick(`ช่วงกลางวันจบ ${fmtMin(sched.daytimeEnd)} น.`, `Daytime ends ${fmtMin(sched.daytimeEnd)}`, `日间行程至 ${fmtMin(sched.daytimeEnd)}`)}</span>`;

      summaryEl.innerHTML = `
        <div>
          <strong>${shortLabels[state.activeDay]}</strong> • ${sched.items.length} ${pick("จุด", "stops", "站")} • ~<strong>${sched.totalKm} ${pick("กม.", "km", "公里")}</strong> • 📸 <strong>${sched.totalPhotoMin} ${pick("นาที", "min", "分钟")}</strong>
        </div>
        ${statusHtml}
      `;
    }

    // Interactive 3-Meal Completeness Bar
    if (mealEl) {
      const meals = [
        { key: "breakfast", has: sched.hasBreakfast, ok: pick("🍳 มื้อเช้า ✓", "🍳 Breakfast ✓", "🍳 早餐 ✓"), miss: pick("🍳 + เพิ่มมื้อเช้า", "🍳 + Add Breakfast", "🍳 + 添加早餐") },
        { key: "lunch", has: sched.hasLunch, ok: pick("🍜 มื้อกลางวัน ✓", "🍜 Lunch ✓", "🍜 午餐 ✓"), miss: pick("🍜 + เพิ่มมื้อกลางวัน", "🍜 + Add Lunch", "🍜 + 添加午餐") },
        { key: "dinner", has: sched.hasDinner, ok: pick("🍽️ มื้อเย็น ✓", "🍽️ Dinner ✓", "🍽️ 晚餐 ✓"), miss: pick("🍽️ + เพิ่มมื้อเย็น", "🍽️ + Add Dinner", "🍽️ + 添加晚餐") }
      ];
      mealEl.innerHTML = `
        <span class="t3-meal-label">${pick("เช็กอาหาร 3 มื้อ:", "3 Meals Check:", "三餐检查:")}</span>
        ${meals
          .map(
            (m) => `
          <button type="button" class="t3-meal-pill ${m.has ? "is-has" : "is-miss"}" data-jump-meal="${m.key}">
            ${m.has ? m.ok : m.miss}
          </button>
        `
          )
          .join("")}
      `;
      mealEl.querySelectorAll("[data-jump-meal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.catalogFilter = btn.getAttribute("data-jump-meal");
          state.searchQuery = "";
          const searchInput = document.getElementById("t3-catalog-search");
          if (searchInput) searchInput.value = "";
          renderCatalogGrid();
          document.getElementById("places-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    if (!bodyEl) return;
    if (!sched.items.length) {
      bodyEl.innerHTML = `
        <div class="t3-empty-day">
          ${pick(
            `ยังไม่มีสถานที่ใน <strong>วันที่ ${state.activeDay}</strong><br/>เลื่อนลงไปกดปุ่ม <strong>“+ วันที่ ${state.activeDay}”</strong> ที่การ์ดสถานที่ คาเฟ่ หรือร้านอาหาร 3 มื้อด้านล่างได้เลยครับ`,
            `No stops in <strong>Day ${state.activeDay}</strong> yet.<br/>Scroll down and tap <strong>“+ Day ${state.activeDay}”</strong> on any spot below.`,
            `<strong>第 ${state.activeDay} 天</strong>暂未选择站点。<br/>请在下方景点与美食卡片上点击 <strong>“+ 第 ${state.activeDay} 天”</strong>。`
          )}
        </div>
      `;
      return;
    }

    const dayColor = DAY_COLORS[state.activeDay];
    let eveningDividerShown = false;

    bodyEl.innerHTML = sched.items
      .map((item, idx) => {
        const p = item.place;
        const meal = mealMetaOf(p);
        let dividerHtml = "";
        if (item.isEvening && !eveningDividerShown) {
          eveningDividerShown = true;
          dividerHtml = `<div class="t3-evening-divider">🌆 ${pick("ช่วงเย็น & มื้อค่ำ (หลัง 16:00 น.)", "Evening & Dinner (After 16:00)", "傍晚与晚餐时段（16:00 后）")}</div>`;
        }

        const legHtml =
          idx > 0
            ? `<div class="t3-travel-leg">🚗 ${pick(`เดินทางประมาณ ${item.legMin} นาที (${item.legKm} กม.)`, `Drive ~${item.legMin} min (${item.legKm} km)`, `车程约 ${item.legMin} 分钟 (${item.legKm} 公里)`)}</div>`
            : "";

        const alertsHtml = item.alerts
          .map((a) => `<div class="t3-stop-alert">ℹ️ ${a}</div>`)
          .join("");

        const brief = (p.content && p.content.brief) || {
          introScript: `“พามาเช็คอินที่ ${p.nameTh} (${p.areaTh}) ครับ!”`,
          storyFacts: p.highlights || [],
          mustMention: p.highlights || [],
          practicalTip: `${p.areaTh} • ${p.hoursTextTh}`,
          outroScript: `“แวะมาเที่ยว ${p.nameTh} พนัสนิคมกันนะครับ! #พนัสนิคม #PhanatVibes”`
        };
        const shots = (p.content && p.content.shots) || [];

        return `
          ${dividerHtml}
          ${legHtml}
          <article class="t3-stop-card">
            <div class="t3-stop-thumb-col">
              <div class="t3-stop-thumb-wrap">
                <img class="t3-stop-thumb" src="${p.image}" alt="${nameOf(p)}" loading="lazy" />
                <span class="t3-stop-emoji-corner" aria-hidden="true">${p.emoji || "📍"}</span>
              </div>
              <span class="t3-stop-num" style="background:${dayColor};">D${state.activeDay}.${item.order}</span>
            </div>
            <div class="t3-stop-main">
              <div class="t3-stop-top">
                <div class="t3-stop-badges-left">
                  <span class="t3-time-badge">🕒 ${fmtMin(item.startMin)} – ${fmtMin(item.endMin)}</span>
                  ${meal ? `<span class="t3-meal-tag ${meal.cls}">${meal.label}</span>` : ""}
                </div>
                <span class="t3-photo-pill">📸 ${pick(`ถ่ายรูป ${p.photoMin} นาที`, `${p.photoMin}m photo`, `拍照 ${p.photoMin}分`)}</span>
              </div>
              <h3 class="t3-stop-name">${nameOf(p)}</h3>
              <div class="t3-stop-hours">${hoursOf(p)} • ★ ${p.rating} (${p.reviewCountText})</div>
              ${alertsHtml}

              <div class="t3-stop-inline-brief">
                <div class="t3-inline-brief-head">
                  <span>🎙️ ${pick("บรีฟพูดหน้ากล้อง & แบบร่างคอนเทนต์", "Ready-to-Speak Brief & Shot Draft", "口播简报与拍摄脚本")}</span>
                  <button type="button" class="t3-inline-copy-btn" data-copy-bp="${p.id}">📋 ${pick("คัดลอกบรีฟ", "Copy Brief", "复制")}</button>
                </div>
                <div class="t3-inline-brief-script">
                  <strong>🗣️ ${pick("บทพูดเปิดคลิป:", "Opening:", "开场白:")}</strong> ${brief.introScript}
                </div>
                ${
                  (brief.mustMention || []).length
                    ? `<div class="t3-inline-pills">${brief.mustMention
                        .slice(0, 3)
                        .map((m) => `<span class="t3-inline-pill">✓ ${m}</span>`)
                        .join("")}</div>`
                    : ""
                }
                <details class="t3-inline-details">
                  <summary>🎬 ${pick("กางดูบรีฟข้อมูลฉบับเต็ม & แบบร่างถ่ายทำ 4 ช็อต", "Expand Full Talking Points & 4-Shot Storyboard", "展开完整口播要点与 4 镜分镜")}</summary>
                  <div class="t3-inline-details-body">
                    ${
                      (brief.storyFacts || []).length
                        ? `<div class="t3-inline-subblock">
                            <strong>📖 ${pick("ข้อมูลและเรื่องเล่าที่ควรพูดถึง:", "Key Story & Facts:", "必讲背景与亮点:")}</strong>
                            <ul>${brief.storyFacts.map((f) => `<li>${f}</li>`).join("")}</ul>
                          </div>`
                        : ""
                    }
                    <div class="t3-inline-subblock t3-inline-tip-line">
                      <strong>📌 ${pick("ทริคย้ำคนดู:", "Viewer Tip:", "实用贴士:")}</strong> ${brief.practicalTip}
                    </div>
                    ${
                      shots.length
                        ? `<div class="t3-inline-subblock">
                            <strong>🎥 ${pick("แบบร่างถ่ายทำ 4 ช็อต:", "4-Shot Plan:", "4 镜分镜:")}</strong>
                            <ol>${shots.map((s) => `<li><strong>${s.step}:</strong> ${s.detail}</li>`).join("")}</ol>
                          </div>`
                        : ""
                    }
                    <div class="t3-inline-outro">
                      <strong>📣 ${pick("ปิดคลิป:", "Outro:", "结尾:")}</strong> ${brief.outroScript}
                    </div>
                  </div>
                </details>
              </div>

              <div class="t3-stop-actions">
                <div style="display:flex;gap:0.32rem;flex-wrap:wrap;">
                  <button type="button" class="t3-mini-btn is-script" data-open-bp="${p.id}">🎬 ${pick("เปิดหน้าต่างเต็ม", "Full Brief Modal", "弹窗详情")}</button>
                  <a class="t3-mini-btn is-map" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">📍 ${pick("พิกัดจริง", "Maps", "地图")} ↗</a>
                </div>
                <div style="display:flex;gap:0.28rem;">
                  <button type="button" class="t3-mini-btn" data-move-up="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="เลื่อนขึ้น">↑</button>
                  <button type="button" class="t3-mini-btn" data-move-down="${idx}" ${idx === sched.items.length - 1 ? "disabled" : ""} aria-label="เลื่อนลง">↓</button>
                  <button type="button" class="t3-mini-btn" data-remove-id="${p.id}" aria-label="นำออก">✕ ${pick("นำออก", "Remove", "移除")}</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    bodyEl.querySelectorAll("[data-open-bp]").forEach((btn) => {
      btn.addEventListener("click", () => openBlueprintModal(btn.getAttribute("data-open-bp")));
    });
    bodyEl.querySelectorAll("[data-copy-bp]").forEach((btn) => {
      btn.addEventListener("click", () => copySinglePlaceBrief(btn.getAttribute("data-copy-bp")));
    });
    bodyEl.querySelectorAll("[data-move-up]").forEach((btn) => {
      btn.addEventListener("click", () => moveStop(state.activeDay, Number(btn.getAttribute("data-move-up")), -1));
    });
    bodyEl.querySelectorAll("[data-move-down]").forEach((btn) => {
      btn.addEventListener("click", () => moveStop(state.activeDay, Number(btn.getAttribute("data-move-down")), 1));
    });
    bodyEl.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => assignPlaceToDay(btn.getAttribute("data-remove-id"), state.activeDay));
    });
  }

  function matchesFilter(p, filterKey) {
    if (filterKey === "all") return true;
    if (filterKey === "breakfast") return p.mealSlot === "breakfast";
    if (filterKey === "lunch") return p.mealSlot === "lunch";
    if (filterKey === "dinner") return p.mealSlot === "dinner";
    if (filterKey === "cafe") return p.mealSlot === "cafe" || p.mealSlot === "dessert";
    if (filterKey === "temple") return p.district === "temple" || p.emoji === "🛕" || p.emoji === "🐉";
    if (filterKey === "sight") return p.mealSlot === "sight" && p.district !== "temple" && p.emoji !== "🛕" && p.emoji !== "🐉";
    if (filterKey === "baansanjai") return (p.sourceTag || "").includes("บ้านสานใจ");
    if (filterKey === "lemon8") return (p.sourceTag || "").includes("Lemon8") || (p.reviewSource || "").includes("Lemon8");
    if (filterKey === "wongnai") return (p.sourceTag || "").includes("Wongnai") || (p.reviewSource || "").includes("Wongnai");
    if (filterKey === "pdf") return (p.sourceTag || "").includes("PDF") || Boolean(p.tiktokUrl);
    if (filterKey === "unassigned") return assignedDayOf(p.id) === 0;
    return true;
  }

  function renderCatalogGrid() {
    const filtersEl = document.getElementById("t3-catalog-filters");
    const gridEl = document.getElementById("t3-places-grid");
    const countEl = document.getElementById("t3-search-count");

    const filterDefs = [
      { key: "all", label: pick("✨ ทั้งหมด", "✨ All", "✨ 全部") },
      { key: "temple", label: pick("🛕 วัดดังทั่วพนัสนิคม", "🛕 Phanat Temples", "🛕 帕那全境古寺") },
      { key: "breakfast", label: pick("🍳 อาหารเช้า", "🍳 Breakfast", "🍳 早餐") },
      { key: "lunch", label: pick("🍜 อาหารกลางวัน", "🍜 Lunch", "🍜 午餐") },
      { key: "dinner", label: pick("🍽️ อาหารเย็น", "🍽️ Dinner", "🍽️ 晚餐") },
      { key: "cafe", label: pick("☕ คาเฟ่ & ขนมหวาน", "☕ Cafes & Sweets", "☕ 咖啡甜品") },
      { key: "sight", label: pick("🎨 4 ย่าน & ตลาด", "🎨 4 Districts & Markets", "🎨 四大街区与集市") },
      { key: "lemon8", label: pick("🍋 รีวิวจาก Lemon8", "🍋 Lemon8 Hits", "🍋 Lemon8 热门") },
      { key: "wongnai", label: pick("🏆 รีวิวจาก Wongnai", "🏆 Wongnai Picks", "🏆 Wongnai 推荐") },
      { key: "baansanjai", label: pick("🏡 แนะนำจากบ้านสานใจ", "🏡 Baan San Jai Picks", "🏡 社区推荐") },
      { key: "pdf", label: pick("📋 ลิสต์ PDF", "📋 PDF List", "📋 PDF 清单") },
      { key: "unassigned", label: pick("➕ ยังไม่ได้เลือก", "➕ Not in Plan Yet", "➕ 尚未加入") }
    ];

    if (filtersEl) {
      filtersEl.innerHTML = filterDefs
        .map((f) => {
          const cnt = DATA.places.filter((p) => matchesFilter(p, f.key)).length;
          return `
            <button type="button" class="t3-filter-pill ${state.catalogFilter === f.key ? "active" : ""}" data-cat-filter="${f.key}">
              ${f.label} (${cnt})
            </button>
          `;
        })
        .join("");

      filtersEl.querySelectorAll("[data-cat-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.catalogFilter = btn.getAttribute("data-cat-filter");
          renderCatalogGrid();
        });
      });
    }

    if (!gridEl) return;
    const q = (state.searchQuery || "").trim().toLowerCase();
    const list = DATA.places.filter((p) => {
      if (!matchesFilter(p, state.catalogFilter)) return false;
      if (!q) return true;
      const hay = [
        p.nameTh,
        p.nameEn,
        p.nameZh,
        p.areaTh,
        p.sourceTag,
        ...(p.badges || []),
        ...(p.highlights || []),
        ...(p.comments || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (countEl) {
      countEl.textContent = pick(
        `แสดง ${list.length} / ${DATA.places.length} พิกัด`,
        `Showing ${list.length} / ${DATA.places.length} spots`,
        `显示 ${list.length} / ${DATA.places.length} 处`
      );
    }

    if (!list.length) {
      gridEl.innerHTML = `
        <div class="t3-empty-search">
          ${pick(`ไม่พบสถานที่ที่ตรงกับคำค้นหา — ลองเปลี่ยนคำค้นหรือกด “✨ ทั้งหมด” เพื่อดูครบทั้ง ${DATA.places.length} พิกัดครับ`, `No matching spots found — clear search or select 'All' to browse all ${DATA.places.length} spots.`, `未找到匹配地点 — 请清空搜索或点击“全部”浏览 ${DATA.places.length} 处精选。`)}
        </div>
      `;
      return;
    }

    gridEl.innerHTML = list
      .map((p) => {
        const assigned = assignedDayOf(p.id);
        const ribbonHtml = assigned
          ? `<span class="t3-card-day-ribbon" style="background:${DAY_COLORS[assigned]};">✓ ${pick(`อยู่ในวันที่ ${assigned}`, `In Day ${assigned}`, `已选第 ${assigned} 天`)}</span>`
          : "";

        return `
          <article class="t3-place-card ${assigned ? "is-selected" : ""}">
            <div class="t3-card-media">
              <img src="${p.image}" alt="${nameOf(p)}" loading="lazy" />
              <span class="t3-card-emoji-badge" aria-hidden="true">${p.emoji || "📍"}</span>
              <div class="t3-card-badges">
                ${p.badges
                  .slice(0, 2)
                  .map((b, i) => `<span class="t3-badge ${i === 0 ? "is-gold" : ""}">${b}</span>`)
                  .join("")}
              </div>
              <span class="t3-rating-chip">★ ${p.rating}</span>
              ${ribbonHtml}
            </div>

            <div class="t3-card-body">
              <div class="t3-card-area">${p.areaTh}</div>
              <h3 class="t3-card-title">${nameOf(p)}</h3>

              <div class="t3-card-meta-list">
                <span>🕒 <strong>${hoursOf(p)}</strong></span>
                <span>📸 ${pick(`เว้นเวลาถ่ายรูปเช็คอิน ${p.photoMin} นาที`, `Photo buffer: ${p.photoMin} min`, `预留拍照 ${p.photoMin} 分钟`)} • ⏱ ${pick(`เที่ยว/ทาน ${p.visitMin} นาที`, `Visit ${p.visitMin} min`, `停留 ${p.visitMin} 分钟`)}</span>
              </div>

              <div class="t3-review-box">
                <div class="t3-review-head">
                  <span>💬 ${p.reviewCountText}</span>
                  <span>${p.reviewSource}</span>
                </div>
                <div>${p.comments[0]}</div>
              </div>

              <div class="t3-content-teaser">
                <strong>🎙️ ${pick("ตัวอย่างบรีฟพูดในคอนเทนต์:", "Ready-to-Speak Creator Brief:", "短视频口播脚本预览:")}</strong>
                <div>${(p.content.brief && p.content.brief.introScript) || p.content.topics[0]}</div>
              </div>

              <div class="t3-card-footer">
                <div class="t3-assign-row" role="group" aria-label="เลือกวันลงแผนเที่ยว">
                  ${[1, 2, 3]
                    .map(
                      (d) => `
                    <button type="button" class="t3-assign-btn is-d${d} ${assigned === d ? "active" : ""}" data-assign-id="${p.id}" data-assign-day="${d}">
                      ${assigned === d ? `✓ ${pick(`วันที่ ${d}`, `Day ${d}`, `第${d}天`)}` : `+ ${pick(`วันที่ ${d}`, `Day ${d}`, `第${d}天`)}`}
                    </button>
                  `
                    )
                    .join("")}
                </div>

                <div class="t3-card-links">
                  <button type="button" class="t3-card-link-btn is-blueprint" data-open-bp="${p.id}">🎙️ ${pick("บรีฟพูด & แบบร่าง", "Speaking Brief & Draft", "口播简报与脚本")}</button>
                  ${
                    p.tiktokUrl
                      ? `<a class="t3-card-link-btn" href="${p.tiktokUrl}" target="_blank" rel="noopener noreferrer">🎵 TikTok ↗</a>`
                      : `<a class="t3-card-link-btn" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">📍 Google Maps ↗</a>`
                  }
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    gridEl.querySelectorAll("[data-assign-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        assignPlaceToDay(btn.getAttribute("data-assign-id"), Number(btn.getAttribute("data-assign-day")));
      });
    });

    gridEl.querySelectorAll("[data-open-bp]").forEach((btn) => {
      btn.addEventListener("click", () => openBlueprintModal(btn.getAttribute("data-open-bp")));
    });
  }

  /* ==========================================================================
     Single-Spot Brief Clipboard Helper (Used by BOTH Inline Timeline & Modal)
     ========================================================================== */
  function copySinglePlaceBrief(placeId) {
    const p = PLACE_MAP[placeId];
    if (!p) return;
    const brief = (p.content && p.content.brief) || {
      introScript: `“พามาเช็คอินที่ ${p.nameTh} (${p.areaTh}) ครับ!”`,
      storyFacts: p.highlights || [],
      mustMention: p.highlights || [],
      practicalTip: `${p.areaTh} • ${p.hoursTextTh}`,
      outroScript: `“ใครมาเที่ยวพนัสนิคม อย่าลืมแวะ ${p.nameTh} นะครับ! #พนัสนิคม #PhanatVibes”`
    };
    const txt = [
      `📍 ${p.emoji || ""} ${p.nameTh} (${p.areaTh})`,
      `🕒 ${p.hoursTextTh}`,
      `⭐ ${p.rating} (${p.reviewCountText})`,
      `📸 เว้นเวลาถ่ายรูปเช็คอิน: ${p.photoMin} นาที`,
      `\n🎙️ บทพูดเปิดคลิป:\n${brief.introScript}`,
      `\n📖 ข้อมูล/เรื่องเล่าที่ควรพูดถึง:`,
      ...(brief.storyFacts || []).map((f) => `  • ${f}`),
      `\n🍽️ เมนูเด็ด/ไฮไลต์ที่ต้องโชว์:`,
      ...(brief.mustMention || []).map((m) => `  ✓ ${m}`),
      `\n📌 ข้อมูลสำคัญที่ต้องย้ำคนดู:\n  ${brief.practicalTip}`,
      `\n📣 บทพูดปิดคลิป & แฮชแท็ก:\n${brief.outroScript}`,
      `\n🔥 หัวข้อคอนเทนต์:`,
      ...(p.content.topics || []).map((t, i) => `  ${i + 1}. ${t}`),
      `☀️ แสงสวย: ${p.content.bestLight}`,
      `👗 การแต่งตัว: ${p.content.outfitTip}`,
      `🎥 แบบร่างถ่ายทำ 4 ช็อต:`,
      ...(p.content.shots || []).map((s) => `  - ${s.step}: ${s.detail}`),
      `🗺️ Google Maps: ${p.mapsUrl}`
    ].join("\n");
    navigator.clipboard?.writeText(txt).then(() => {
      showToast(pick("คัดลอกบรีฟพูด + สคริปต์ถ่ายทำจุดนี้แล้ว!", "Copied full speaking brief & script!", "已复制完整口播简报与脚本！"));
    });
  }

  /* ==========================================================================
     Content Creator Storyboard Modal
     ========================================================================== */
  function openBlueprintModal(placeId) {
    const p = PLACE_MAP[placeId];
    const dlg = document.getElementById("content-blueprint-dialog");
    const content = document.getElementById("t3-bp-content");
    const title = document.getElementById("t3-bp-title");
    if (!p || !dlg || !content) return;

    if (title) {
      title.textContent = `🎙️ ${p.emoji || ""} ${pick("บรีฟพูด & แบบร่างคอนเทนต์:", "Speaking Brief & Content Blueprint:", "口播简报与拍摄脚本:")} ${nameOf(p)}`;
    }

    const assigned = assignedDayOf(p.id);
    const brief = p.content.brief || {
      introScript: `“พามาเช็คอินที่ ${p.nameTh} (${p.areaTh}) ครับ!”`,
      storyFacts: p.highlights || [],
      mustMention: p.highlights || [],
      practicalTip: `${p.areaTh} • ${p.hoursTextTh}`,
      outroScript: `“ใครมาเที่ยวพนัสนิคม อย่าลืมแวะ ${p.nameTh} นะครับ! #พนัสนิคม #PhanatVibes”`
    };

    content.innerHTML = `
      <div class="t3-bp-hero">
        <img src="${p.secondaryImage || p.image}" alt="${nameOf(p)}" />
        <div>
          <div style="font-size:0.75rem;font-weight:700;color:#8f5d1b;margin-bottom:0.2rem;">${p.areaTh} • ${p.sourceTag || ""}</div>
          <h3 style="margin:0 0 0.35rem;font-size:1.05rem;">${p.emoji || ""} ${nameOf(p)}</h3>
          <div style="font-size:0.8rem;color:#555;line-height:1.5;">
            🕒 ${hoursOf(p)}<br/>
            📸 ${pick(`แนะนำเว้นเวลาถ่ายรูปเช็คอิน ${p.photoMin} นาที`, `Recommended photo buffer: ${p.photoMin} min`, `建议预留拍照 ${p.photoMin} 分钟`)} • ★ ${p.rating} (${p.reviewCountText})
          </div>
        </div>
      </div>

      <!-- Ready-to-Speak Creator Brief -->
      <div class="t3-brief-box">
        <div class="t3-brief-head">
          <span class="t3-brief-head-badge">🎙️ ${pick("บรีฟข้อมูล & บทพูดสำหรับเอาไปพูดในคอนเทนต์ได้เลย", "Ready-to-Speak On-Camera Brief", "口播简报与即用台词")}</span>
          <button type="button" class="t3-util-btn" id="t3-bp-copy-top">📋 ${pick("คัดลอกบรีฟพูดทันที", "Copy Brief", "复制口播")}</button>
        </div>

        <div>
          <span class="t3-brief-sublabel">🗣️ ${pick("บทพูดเปิดคลิป (อ่าน/พูดหน้ากล้องได้เลย ~10–15 วิ):", "Opening Spoken Script:", "开场口播台词:")}</span>
          <div class="t3-brief-quote">${brief.introScript}</div>
        </div>

        <div>
          <span class="t3-brief-sublabel">📖 ${pick("ข้อมูลและเรื่องเล่าสำคัญที่ควรพูดในคลิป (Talking Points):", "Key Story & Facts to Mention:", "必讲背景与亮点:")}</span>
          <ul class="t3-brief-list">
            ${(brief.storyFacts || []).map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>

        <div>
          <span class="t3-brief-sublabel">🍽️ ${pick("เมนูเด็ด / ไฮไลต์ที่ต้องชี้ให้คนดูเห็น:", "Must-Show Menu / Highlights:", "必拍招牌与看点:")}</span>
          <div class="t3-brief-pills">
            ${(brief.mustMention || []).map((m) => `<span class="t3-brief-pill">✓ ${m}</span>`).join("")}
          </div>
        </div>

        <div class="t3-brief-tip">
          <strong>📌 ${pick("ข้อมูลสำคัญที่ต้องย้ำคนดู (พิกัด / เวลาเปิด–ปิด / ทริค):", "Practical Info to Tell Viewers:", "实用提醒（地址/营业时间）:")}</strong><br/>
          ${brief.practicalTip}
        </div>

        <div class="t3-brief-outro">
          <strong style="color:#f5c57a;">📣 ${pick("บทพูดปิดคลิป & แฮชแท็ก:", "Outro CTA & Hashtags:", "结尾台词与话题标签:")}</strong><br/>
          ${brief.outroScript}
        </div>
      </div>

      <div class="t3-bp-section">
        <h4>🔥 ${pick("หัวข้อคอนเทนต์แนะนำ (เอาไปตั้งชื่อคลิป / แคปชันได้เลย)", "Suggested Viral Hooks & Titles", "推荐爆款选题与标题")}</h4>
        <div class="t3-bp-topics">
          ${p.content.topics.map((t, i) => `<div class="t3-bp-topic-item">หัวข้อที่ ${i + 1}: ${t}</div>`).join("")}
        </div>
      </div>

      <div class="t3-bp-section">
        <h4>☀️ ${pick("ทิศทางแสงสวย & การแต่งตัวให้เข้าโลเคชันจริง", "Best Lighting & Outfit Guide", "最佳光线与穿搭建议")}</h4>
        <div class="t3-bp-tips">
          <div class="t3-bp-tip-card"><strong>☀️ แสงที่สวยที่สุด:</strong><br/>${p.content.bestLight}</div>
          <div class="t3-bp-tip-card"><strong>👗 แนะนำการแต่งตัว / พร็อพ:</strong><br/>${p.content.outfitTip}</div>
        </div>
      </div>

      <div class="t3-bp-section">
        <h4>🎥 ${pick("แบบร่างถ่ายทำ 4 ช็อต (นึกภาพตามตอนไปสถานที่จริงได้เลย)", "4-Shot Storyboard Plan (On-Location)", "实地 4 镜头分镜清单")}</h4>
        <div class="t3-shots-list">
          ${p.content.shots
            .map(
              (s, i) => `
            <div class="t3-shot-item">
              <span class="t3-shot-idx">${i + 1}</span>
              <div><strong>${s.step}</strong><br/>${s.detail}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="t3-bp-section">
        <h4>💬 ${pick("รีวิว & คอมเมนต์จริงจากผู้ไปเยือน", "Verified Visitor Comments", "真实游客评论参考")}</h4>
        <div style="display:grid;gap:0.45rem;font-size:0.81rem;color:#333;line-height:1.55;">
          ${p.comments.map((c) => `<div style="background:#f9f8f4;padding:0.55rem 0.72rem;border-radius:10px;">${c}</div>`).join("")}
        </div>
      </div>

      <div class="t3-bp-footer-actions">
        <a class="t3-util-btn" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">📍 เปิดพิกัด Google Maps ↗</a>
        ${p.tiktokUrl ? `<a class="t3-util-btn" href="${p.tiktokUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">🎵 ดูคลิปอ้างอิง TikTok ↗</a>` : ""}
        <button type="button" class="t3-util-btn" id="t3-bp-copy-one">📋 คัดลอกบรีฟพูด + สคริปต์ 4 ช็อต</button>
        ${assigned ? `<span style="font-size:0.78rem;font-weight:700;color:#2E5E44;align-self:center;">✓ อยู่ในแผนวันที่ ${assigned} แล้ว</span>` : ""}
      </div>
    `;

    const doCopyOne = () => copySinglePlaceBrief(p.id);

    content.querySelector("#t3-bp-copy-one")?.addEventListener("click", doCopyOne);
    content.querySelector("#t3-bp-copy-top")?.addEventListener("click", doCopyOne);

    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  /* ==========================================================================
     Copy Complete 3-Day Plan + Maps + Storyboard Summary
     ========================================================================== */
  function copyFullPlanToClipboard() {
    const lines = [
      "🗺️ แผนเที่ยวพนัสนิคม 3 วัน 2 คืนแบบเต็มวัน (คาเฟ่ Lemon8 & 4 ย่านบ้านสานใจ) — PhanatVibes",
      "=================================================="
    ];
    [1, 2, 3].forEach((d) => {
      const sched = computeDaySchedule(d);
      lines.push(`\n📅 วันที่ ${d} (${sched.items.length} จุด | ระยะทาง ~${sched.totalKm} กม. | เว้นถ่ายรูป ${sched.totalPhotoMin} นาที)`);
      sched.items.forEach((it) => {
        lines.push(
          `  ${it.order}. ${it.place.emoji || "📍"} [${fmtMin(it.startMin)}–${fmtMin(it.endMin)}] ${it.place.nameTh} (📸 ถ่ายรูป ${it.place.photoMin} นาที)`
        );
        lines.push(`     🕒 ${it.place.hoursTextTh}`);
        if (it.place.content.brief && it.place.content.brief.introScript) {
          lines.push(`     🎙️ บรีฟพูด: ${it.place.content.brief.introScript}`);
          lines.push(`     🍽️ เมนู/ไฮไลต์: ${(it.place.content.brief.mustMention || []).join(" • ")}`);
        } else {
          lines.push(`     🎬 หัวข้อคอนเทนต์: ${it.place.content.topics[0]}`);
        }
      });
      const gUrl = buildGoogleMapsDirUrl(d);
      if (gUrl) lines.push(`  🧭 นำทาง Google Maps วันที่ ${d}: ${gUrl}`);
    });
    lines.push("\n🌐 วางแผนและดูแบบร่างถ่ายทำเพิ่มเติม: https://phanatvibes.com/trip-3d2n.html");

    navigator.clipboard
      ?.writeText(lines.join("\n"))
      .then(() => {
        showToast(pick("คัดลอกแผนเต็มวัน 3 วัน + ลิงก์ Google Maps + สคริปต์แล้ว!", "Copied full 3-day plan!", "已复制完整3天行程与导航链接！"));
      })
      .catch(() => {
        showToast(pick("กรุณากดพิมพ์ / บันทึก PDF แทน", "Please use Print / PDF instead", "请使用打印 / PDF 导出"));
      });
  }

  function renderAll() {
    renderPresetsAndKpis();
    renderEmojiLegend();
    renderTimeline();
    renderCatalogGrid();
    renderMap();
  }

  /* ==========================================================================
     Universal Left Drawer, Synced Controls & Bootstrap
     ========================================================================== */
  function initDrawerAndControls() {
    const header = document.getElementById("site-header");
    const brandBtn = document.getElementById("brand-menu-trigger");
    const toggleBtn = document.getElementById("menu-toggle");
    const navList = document.getElementById("primary-nav");
    const backdrop = document.getElementById("nav-backdrop");

    const setOpen = (open) => {
      navList?.classList.toggle("is-open", open);
      brandBtn?.classList.toggle("is-menu-open", open);
      brandBtn?.setAttribute("aria-expanded", String(open));
      toggleBtn?.setAttribute("aria-expanded", String(open));
      if (backdrop) backdrop.hidden = !open;
      document.body.classList.toggle("drawer-open", open);
    };

    brandBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      setOpen(!navList?.classList.contains("is-open"));
    });
    toggleBtn?.addEventListener("click", () => setOpen(!navList?.classList.contains("is-open")));
    backdrop?.addEventListener("click", () => setOpen(false));
    document.querySelectorAll("[data-close-nav]").forEach((b) => b.addEventListener("click", () => setOpen(false)));
    navList?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener(
      "scroll",
      () => header?.classList.toggle("scrolled", window.scrollY > 18),
      { passive: true }
    );

    // Reset to flagship full-day preset
    document.getElementById("t3-reset-default")?.addEventListener("click", () => {
      const def = DATA.presets[0];
      state.days = cloneDays(def.days);
      state.activePreset = def.id;
      state.startMin = 480;
      state.includeEvening = true;
      state.activeDay = 1;
      state.mapDayFilter = "1";
      const startSel = document.getElementById("t3-start-time");
      if (startSel) startSel.value = "480";
      const eveChk = document.getElementById("t3-include-evening");
      if (eveChk) eveChk.checked = true;
      persist();
      renderAll();
      showToast(pick("รีเซ็ตเป็นแผนแนะนำเต็มวันครบ 3 มื้อแล้ว", "Reset to full-day flagship plan", "已重置为全天经典行程"));
    });

    // Map Mode Toggle (Live Emoji GPS vs 4-District Cultural Map)
    document.querySelectorAll("[data-map-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mapMode = btn.getAttribute("data-map-mode");
        document.querySelectorAll("[data-map-mode]").forEach((b) => {
          const active = b.getAttribute("data-map-mode") === state.mapMode;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        const gpsEl = document.getElementById("t3-leaflet-map");
        const d4El = document.getElementById("t3-4dist-view");
        const gpsCtrl = document.getElementById("t3-gps-controls");
        const legendEl = document.getElementById("t3-emoji-legend");
        if (state.mapMode === "gps") {
          if (gpsEl) gpsEl.style.display = "block";
          d4El?.classList.remove("is-visible");
          if (gpsCtrl) gpsCtrl.style.display = "flex";
          if (legendEl) legendEl.style.display = "flex";
          setTimeout(() => {
            map?.invalidateSize();
            renderMap();
          }, 60);
        } else {
          if (gpsEl) gpsEl.style.display = "none";
          d4El?.classList.add("is-visible");
          if (gpsCtrl) gpsCtrl.style.display = "none";
          if (legendEl) legendEl.style.display = "none";
        }
      });
    });

    // 1. Master Sync Day Bar -> Syncs BOTH Map & Timeline
    document.querySelectorAll("[data-sync-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setSyncedDay(Number(btn.getAttribute("data-sync-day")), { syncMap: true });
      });
    });

    // 2. Map Day Filter Pills -> Clicking Day 1/2/3 ALSO syncs Timeline! Clicking "all" keeps activeDay while showing all 3 days on map!
    document.querySelectorAll("[data-map-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-map-day");
        if (val === "all") {
          state.mapDayFilter = "all";
          syncDayControlStates();
          renderMap();
        } else {
          setSyncedDay(Number(val), { syncMap: true });
        }
      });
    });

    // 3. Timeline Day Tabs -> ALSO syncs Map to that exact day!
    document.querySelectorAll(".t3-day-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        setSyncedDay(Number(btn.getAttribute("data-day")), { syncMap: true });
      });
    });

    document.getElementById("t3-fit-bounds")?.addEventListener("click", () => renderMap());

    // Start Time & Evening Bonus controls
    const startSel = document.getElementById("t3-start-time");
    if (startSel) {
      startSel.value = String(state.startMin);
      startSel.addEventListener("change", () => {
        state.startMin = Number(startSel.value) || 480;
        persist();
        renderAll();
      });
    }

    const eveChk = document.getElementById("t3-include-evening");
    if (eveChk) {
      eveChk.checked = state.includeEvening;
      eveChk.addEventListener("change", () => {
        state.includeEvening = eveChk.checked;
        persist();
        renderAll();
      });
    }

    // Live Search Input across 36 places
    const searchInput = document.getElementById("t3-catalog-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        renderCatalogGrid();
      });
    }

    // Copy & Print
    document.getElementById("t3-copy-plan")?.addEventListener("click", copyFullPlanToClipboard);
    document.getElementById("t3-print-plan")?.addEventListener("click", () => window.print());

    // Dialog close buttons
    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => btn.closest("dialog")?.close());
    });
    const bpDlg = document.getElementById("content-blueprint-dialog");
    bpDlg?.addEventListener("click", (e) => {
      if (e.target === bpDlg) bpDlg.close();
    });

    // Re-render when language switches
    window.PHANAT_I18N?.onChange(renderAll);
    window.addEventListener("phanat:langchange", renderAll);
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.PHANAT_I18N?.init();
    initDrawerAndControls();
    initLeafletMap();
    renderAll();
  });
})();

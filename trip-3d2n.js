/**
 * PhanatVibes — 3 Days 2 Nights Interactive Trip Planner & Live Custom Map Engine
 * Features:
 *  - Check/Assign any of 15 curated spots (4 Districts + PDF list + Lemon8 Cafes) to Day 1 / Day 2 / Day 3
 *  - Live Leaflet GPS Custom Route Map with color-coded numbered pins & dashed route polylines
 *  - Dual View with official 4-District Cultural Map
 *  - Real 08:00–16:00 Schedule Calculator with Haversine travel times, real opening/closing hours,
 *    photo check-in time buffers, and optional post-16:00 evening bonus
 *  - Dynamic real multi-stop Google Maps Directions URLs per day
 *  - Full Content Creator Blueprint Storyboard Modal (Topics + 4-Shot Script + Light/Outfit Tips)
 */
(function () {
  "use strict";

  const DATA = window.PHANAT_TRIP_3D2N;
  if (!DATA) return;

  const STORAGE_KEY = "phanat_trip_3d2n_v1";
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
          return {
            days: {
              1: parsed.days[1].filter((id) => PLACE_MAP[id]),
              2: (parsed.days[2] || []).filter((id) => PLACE_MAP[id]),
              3: (parsed.days[3] || []).filter((id) => PLACE_MAP[id])
            },
            activePreset: parsed.activePreset || "custom",
            startMin: Number(parsed.startMin) || 480,
            includeEvening: parsed.includeEvening !== false
          };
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
    mapDayFilter: "all",
    mapMode: "gps",
    catalogFilter: "all",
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
     Math Helpers: Distance, Travel Time & 08:00–16:00 Schedule Engine
     ========================================================================== */
  function haversineKm(a, b) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const s =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)) * 1.32; // road factor
  }

  function travelMinutes(a, b) {
    const km = haversineKm(a, b);
    if (km < 0.45) return { km: Math.max(0.2, km), min: 4 };
    if (km < 2.0) return { km, min: Math.max(6, Math.round((km / 22) * 60)) };
    return { km, min: Math.max(10, Math.round((km / 42) * 60)) };
  }

  function fmtMin(totalMin) {
    const h = Math.floor(totalMin / 60) % 24;
    const m = Math.round(totalMin % 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function computeDaySchedule(dayNum) {
    const rawIds = state.days[dayNum] || [];
    const places = rawIds
      .map((id) => PLACE_MAP[id])
      .filter((p) => p && (state.includeEvening || !p.isEveningBonus));

    const items = [];
    let cursor = state.startMin;
    let totalKm = 0;
    let totalTravelMin = 0;
    let totalPhotoMin = 0;
    let daytimeEnd = state.startMin;
    let prev = null;

    for (let i = 0; i < places.length; i++) {
      const p = places[i];
      let leg = null;
      if (prev) {
        leg = travelMinutes(prev, p);
        cursor += leg.min;
        totalKm += leg.km;
        totalTravelMin += leg.min;
      }

      let alert = "";
      let arrivedMin = cursor;

      if (p.isEveningBonus && cursor < p.openMin) {
        // Evening bonus starts cleanly at 16:00 (or opening time)
        arrivedMin = p.openMin;
        alert = pick(
          `🌆 โบนัสมื้อเย็นพิเศษ (เปิด ${fmtMin(p.openMin)} น. ต่อจากตารางหลัก 08:00–16:00 น.)`,
          `🌆 Optional evening dinner (opens ${fmtMin(p.openMin)} after 08:00–16:00 daytime plan)`,
          `🌆 晚间加餐推荐（${fmtMin(p.openMin)} 营业，完美衔接 08:00–16:00 白天行程）`
        );
      } else if (cursor < p.openMin) {
        const waitMin = p.openMin - cursor;
        arrivedMin = p.openMin;
        alert = pick(
          `⏳ ร้านเปิด ${fmtMin(p.openMin)} น. (เผื่อเวลาพัก/รอเปิด ~${waitMin} นาที หรือสลับลำดับขึ้น–ลงได้)`,
          `⏳ Opens at ${fmtMin(p.openMin)} (~${waitMin} min wait, or reorder stops)`,
          `⏳ ${fmtMin(p.openMin)} 开门（需稍候约 ${waitMin} 分钟或调整顺序）`
        );
      } else if (cursor >= p.closeMin) {
        alert = pick(
          `⚠️ ถึงหลังเวลาปิด (${fmtMin(p.closeMin)} น.) แนะนำย้ายขึ้นลำดับก่อนหน้า`,
          `⚠️ Arrives after closing (${fmtMin(p.closeMin)}) — try moving earlier`,
          `⚠️ 抵达已过打烊时间（${fmtMin(p.closeMin)}），建议调前顺序`
        );
      }

      const stayMin = p.visitMin + p.photoMin;
      const departMin = arrivedMin + stayMin;

      if (!p.isEveningBonus && departMin > p.closeMin && !alert) {
        alert = pick(
          `⚠️ ร้านปิด ${fmtMin(p.closeMin)} น. แนะนำกระชับเวลาเล็กน้อย`,
          `⚠️ Closes at ${fmtMin(p.closeMin)} — keep visit concise`,
          `⚠️ 店铺于 ${fmtMin(p.closeMin)} 打烊，建议精简停留时间`
        );
      } else if (!p.isEveningBonus && departMin > 975 && !alert) {
        alert = pick(
          `⏰ เลยกรอบ 16:00 น. เล็กน้อย (จบ ${fmtMin(departMin)} น.) สามารถย้ายบางจุดไปวันอื่นได้`,
          `⏰ Slightly past 16:00 target (ends ${fmtMin(departMin)})`,
          `⏰ 略超 16:00 目标时间（${fmtMin(departMin)} 结束）`
        );
      }

      if (p.closedNote && !alert) {
        alert = `ℹ️ ${p.closedNote}`;
      }

      totalPhotoMin += p.photoMin;
      if (!p.isEveningBonus) daytimeEnd = departMin;

      items.push({
        order: i + 1,
        place: p,
        leg,
        startMin: arrivedMin,
        endMin: departMin,
        alert
      });
      cursor = departMin;
      prev = p;
    }

    return {
      dayNum,
      items,
      totalKm: Math.round(totalKm * 10) / 10,
      totalTravelMin,
      totalPhotoMin,
      daytimeEnd,
      finalEnd: items.length ? items[items.length - 1].endMin : state.startMin,
      within16: daytimeEnd <= 975 // <= 16:15 grace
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
    // Remove from all days first
    for (const d of [1, 2, 3]) {
      state.days[d] = (state.days[d] || []).filter((id) => id !== placeId);
    }
    if (current === targetDay) {
      // Clicking the already active day removes it (toggle off)
      state.activePreset = "custom";
      persist();
      renderAll();
      showToast(pick("นำออกจากแผนเที่ยวแล้ว", "Removed from your plan", "已从行程中移除"));
      return;
    }
    if (targetDay >= 1 && targetDay <= 3) {
      state.days[targetDay].push(placeId);
      state.activeDay = targetDay;
      state.activePreset = "custom";
      persist();
      renderAll();
      const p = PLACE_MAP[placeId];
      showToast(
        pick(
          `เพิ่ม “${p.nameTh}” ลงวันที่ ${targetDay} และอัปเดตแผนที่แล้ว`,
          `Added “${p.nameEn}” to Day ${targetDay} & updated map`,
          `已将“${p.nameZh}”加入第 ${targetDay} 天并更新地图`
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
     Live Leaflet Custom Route Map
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

  function renderMap() {
    if (!map || !routeLayerGroup) return;
    routeLayerGroup.clearLayers();

    const daysToDraw =
      state.mapDayFilter === "all" ? [1, 2, 3] : [Number(state.mapDayFilter)];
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

        const icon = L.divIcon({
          className: "t3-leaflet-custom-icon",
          html: `<div class="t3-pin-marker" style="background:${color};"><span>D${d}.${item.order}</span></div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 34],
          popupAnchor: [0, -34]
        });

        const popupHtml = `
          <div class="t3-popup-card">
            <img src="${p.image}" alt="${nameOf(p)}" />
            <div class="t3-popup-body">
              <span style="display:inline-block;padding:0.12rem 0.45rem;border-radius:999px;background:${color};color:#fff;font-size:0.65rem;font-weight:800;margin-bottom:0.25rem;">
                วันที่ ${d} • จุดที่ ${item.order} (${fmtMin(item.startMin)}–${fmtMin(item.endMin)})
              </span>
              <strong>${nameOf(p)}</strong>
              <div class="t3-popup-meta">
                🕒 ${hoursOf(p)}<br/>
                📸 เว้นเวลาถ่ายรูปเช็คอิน ${p.photoMin} นาที • ★ ${p.rating}
              </div>
              <button type="button" class="t3-popup-btn" data-open-bp="${p.id}">🎬 ดูแบบร่างถ่ายทำคอนเทนต์</button>
            </div>
          </div>
        `;

        const marker = L.marker(ll, { icon }).bindPopup(popupHtml, { maxWidth: 260 });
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
      map.fitBounds(L.latLngBounds(allCoords), { padding: [36, 36], maxZoom: 14 });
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

    // Update 4-District Cultural Map summary legend
    const legHost = document.getElementById("t3-4dist-legend");
    if (legHost) {
      const selectedIds = [...state.days[1], ...state.days[2], ...state.days[3]];
      const keys = ["oldtown", "engkor", "basketry", "food", "cafe", "temple"];
      legHost.innerHTML = keys
        .map((k) => {
          const dInfo = DATA.districts[k];
          const chosen = selectedIds
            .map((id) => PLACE_MAP[id])
            .filter((p) => p && p.district === k);
          return `
            <div class="t3-4dist-chip">
              <strong><span class="t3-day-dot" style="background:${dInfo.color};"></span>${distNameOf(k)} (${chosen.length})</strong>
              <span style="color:#5c5c63;">${chosen.length ? chosen.map((p) => nameOf(p)).join(" • ") : pick("ยังไม่ได้เลือกจุดในโซนนี้", "No stops selected yet", "暂未选择该区站点")}</span>
            </div>
          `;
        })
        .join("");
    }
  }

  /* ==========================================================================
     Render Presets, KPIs, Timeline & Catalog
     ========================================================================== */
  function renderPresetsAndKpis() {
    const presetHost = document.getElementById("t3-preset-pills");
    const descEl = document.getElementById("t3-preset-desc");
    const inspoHost = document.getElementById("t3-inspo-links");

    if (presetHost) {
      presetHost.innerHTML =
        DATA.presets
          .map(
            (pr) => `
          <button type="button" class="t3-preset-btn ${state.activePreset === pr.id ? "active" : ""}" data-preset-id="${pr.id}">
            ${pick(pr.nameTh, pr.nameEn, pr.nameZh)}
          </button>
        `
          )
          .join("") +
        `<button type="button" class="t3-preset-btn is-danger" id="t3-clear-all">${pick("🧹 ล้างเลือกใหม่ทั้งหมด", "🧹 Clear All", "🧹 清空自选")}</button>`;

      presetHost.querySelectorAll("[data-preset-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pr = DATA.presets.find((x) => x.id === btn.getAttribute("data-preset-id"));
          if (!pr) return;
          state.days = cloneDays(pr.days);
          state.activePreset = pr.id;
          persist();
          renderAll();
          showToast(pick("โหลดแผนเที่ยวและสร้างแผนที่ใหม่เรียบร้อย!", "Preset loaded & custom map rebuilt!", "已载入行程并生成专属地图！"));
        });
      });

      document.getElementById("t3-clear-all")?.addEventListener("click", () => {
        state.days = { 1: [], 2: [], 3: [] };
        state.activePreset = "custom";
        persist();
        renderAll();
        showToast(pick("ล้างรายการทั้งหมดแล้ว — กดเลือกสถานที่ด้านล่างเพื่อจัดทริปเองได้เลย", "Cleared all stops — pick your own below", "已清空行程，请在下方自由挑选站点"));
      });
    }

    if (descEl) {
      const cur = DATA.presets.find((x) => x.id === state.activePreset);
      descEl.textContent = cur
        ? cur.descTh
        : pick(
            "แผนเที่ยวแบบกำหนดเอง (Custom Plan) — คุณสามารถปรับเพิ่ม ลด หรือสลับวันได้ตามต้องการ แผนที่และเวลาเดินทางจะอัปเดตอัตโนมัติ",
            "Custom Plan active — add, remove, or reorder spots freely; map & timings recalculate live.",
            "当前为自定义行程 — 可随时增删或调整天数，地图与时刻表实时更新。"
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
    const kpiPho = document.getElementById("t3-kpi-photo");
    const kpiScr = document.getElementById("t3-kpi-scripts");
    if (kpiSel) kpiSel.textContent = pick(`${totalStops} จุด`, `${totalStops} Stops`, `${totalStops} 站`);
    if (kpiPho) kpiPho.textContent = pick(`${totalPhoto} นาที`, `${totalPhoto} min`, `${totalPhoto} 分钟`);
    if (kpiScr) kpiScr.textContent = pick(`${DATA.places.length} สคริปต์`, `${DATA.places.length} Scripts`, `${DATA.places.length} 套脚本`);
  }

  function renderTimeline() {
    const dayLabels = {
      1: pick("วันที่ 1 • เมืองเก่า & อาร์ต", "Day 1 • Old Town & Art", "第1天 • 老城与街艺"),
      2: pick("วันที่ 2 • จักสาน & คาเฟ่", "Day 2 • Basketry & Cafes", "第2天 • 竹编与咖啡馆"),
      3: pick("วันที่ 3 • วัดสวย & เรือนกระจก", "Day 3 • Temples & Glasshouse", "第3天 • 寺庙与玻璃房")
    };
    // Update Day tab subtitles & active state
    [1, 2, 3].forEach((d) => {
      const sched = computeDaySchedule(d);
      const tab = document.querySelector(`.t3-day-tab[data-day="${d}"]`);
      const strong = tab?.querySelector("strong");
      const meta = document.getElementById(`t3-tab-meta-${d}`);
      if (tab) {
        tab.classList.toggle("active", state.activeDay === d);
        tab.setAttribute("aria-selected", String(state.activeDay === d));
      }
      if (strong) strong.textContent = dayLabels[d];
      if (meta) {
        meta.textContent = sched.items.length
          ? pick(
              `${sched.items.length} จุด • ${fmtMin(state.startMin)}–${fmtMin(sched.finalEnd)}`,
              `${sched.items.length} stops • ${fmtMin(state.startMin)}–${fmtMin(sched.finalEnd)}`,
              `${sched.items.length} 站 • ${fmtMin(state.startMin)}–${fmtMin(sched.finalEnd)}`
            )
          : pick("ยังไม่ได้เลือกจุด", "0 stops", "0 站");
      }
    });

    const sched = computeDaySchedule(state.activeDay);
    const summaryEl = document.getElementById("t3-day-summary");
    const bodyEl = document.getElementById("t3-timeline-body");

    if (summaryEl) {
      const statusHtml = !sched.items.length
        ? `<span class="t3-status-pill is-warn">เลือกสถานที่ด้านล่าง</span>`
        : sched.within16
        ? `<span class="t3-status-pill is-ok">✓ พอดีกรอบ 08:00–16:00 น.</span>`
        : `<span class="t3-status-pill is-warn">⏰ ช่วงกลางวันจบ ${fmtMin(sched.daytimeEnd)} น.</span>`;

      summaryEl.innerHTML = `
        <div>
          <strong>วันที่ ${state.activeDay}</strong> • ${sched.items.length} จุด • ระยะทาง ~<strong>${sched.totalKm} กม.</strong> • เว้นถ่ายรูป <strong>${sched.totalPhotoMin} นาที</strong>
        </div>
        ${statusHtml}
      `;
    }

    if (!bodyEl) return;
    if (!sched.items.length) {
      bodyEl.innerHTML = `
        <div class="t3-empty-day">
          ยังไม่มีสถานที่ใน <strong>วันที่ ${state.activeDay}</strong><br />
          เลื่อนลงไปกดปุ่ม <strong>“+ วันที่ ${state.activeDay}”</strong> ที่การ์ดสถานที่หรือคาเฟ่ด้านล่างได้เลยครับ
        </div>
      `;
      return;
    }

    const dayColor = DAY_COLORS[state.activeDay];
    bodyEl.innerHTML = sched.items
      .map((item, idx) => {
        const p = item.place;
        const travelHtml = item.leg
          ? `
          <div class="t3-travel-connector">
            <span class="t3-travel-line" aria-hidden="true"></span>
            <span>🚗 เดินทางประมาณ ${item.leg.min} นาที (${item.leg.km.toFixed(1)} กม.)</span>
          </div>
        `
          : "";

        return `
          ${travelHtml}
          <article class="t3-stop-item ${p.isEveningBonus ? "is-evening" : ""}">
            <div class="t3-stop-thumb-col">
              <img class="t3-stop-thumb" src="${p.image}" alt="${nameOf(p)}" loading="lazy" />
              <span class="t3-stop-order-badge" style="background:${dayColor};">D${state.activeDay}.${item.order}</span>
            </div>
            <div class="t3-stop-main">
              <div class="t3-stop-time-row">
                <span class="t3-time-badge">🕒 ${fmtMin(item.startMin)} – ${fmtMin(item.endMin)} น.</span>
                <span class="t3-photo-buffer-pill">📸 ถ่ายรูปเช็คอิน ${p.photoMin} นาที</span>
              </div>
              <h3 class="t3-stop-title">${nameOf(p)}</h3>
              <div class="t3-stop-hours">
                ${hoursOf(p)} • เที่ยว/ชิม ${p.visitMin} นาที + ถ่ายรูป ${p.photoMin} นาที
              </div>
              ${item.alert ? `<div class="t3-stop-alert">${item.alert}</div>` : ""}
              <div class="t3-stop-actions">
                <button type="button" class="t3-mini-btn is-script" data-open-bp="${p.id}">🎬 แบบร่างถ่ายทำ</button>
                <div class="t3-mini-btn-group">
                  <button type="button" class="t3-mini-btn" data-move-up="${idx}" ${idx === 0 ? "disabled" : ""} title="เลื่อนขึ้น">↑</button>
                  <button type="button" class="t3-mini-btn" data-move-down="${idx}" ${idx === sched.items.length - 1 ? "disabled" : ""} title="เลื่อนลง">↓</button>
                  <button type="button" class="t3-mini-btn is-remove" data-remove-id="${p.id}" title="นำออกจากวัน">✕ นำออก</button>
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

  function renderCatalogFilters() {
    const host = document.getElementById("t3-catalog-filters");
    if (!host) return;
    const filters = [
      { id: "all", label: `ทั้งหมด (${DATA.places.length})` },
      { id: "cafe", label: `☕ คาเฟ่ Lemon8 (${DATA.places.filter((p) => p.category === "cafe").length})` },
      { id: "oldtown", label: "🏛️ ย่านเมืองเก่า & สตรีทอาร์ต" },
      { id: "engkor", label: "🏮 ถนนเอ็งกอ" },
      { id: "basketry", label: "🧺 ตลาดจักสาน & TBHC" },
      { id: "food", label: "🍜 พนัสชวนชิม & สเต็ก 80's" },
      { id: "temple", label: "🙏 วัดสวย Unseen" }
    ];

    host.innerHTML = filters
      .map(
        (f) => `
      <button type="button" class="t3-filter-btn ${state.catalogFilter === f.id ? "active" : ""}" data-cat-filter="${f.id}">
        ${f.label}
      </button>
    `
      )
      .join("");

    host.querySelectorAll("[data-cat-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.catalogFilter = btn.getAttribute("data-cat-filter");
        renderCatalogFilters();
        renderCatalogGrid();
      });
    });
  }

  function renderCatalogGrid() {
    const host = document.getElementById("t3-catalog-grid");
    if (!host) return;

    const list = DATA.places.filter((p) => {
      if (state.catalogFilter === "all") return true;
      if (state.catalogFilter === "cafe") return p.category === "cafe";
      return p.district === state.catalogFilter;
    });

    host.innerHTML = list
      .map((p) => {
        const pickedDay = assignedDayOf(p.id);
        const distInfo = DATA.districts[p.district] || { color: "#C68B3C" };
        const pickedCls = pickedDay ? `is-picked-${pickedDay}` : "";

        return `
          <article class="t3-place-card ${pickedCls}" data-place-id="${p.id}">
            <div class="t3-card-media">
              <img src="${p.image}" alt="${nameOf(p)}" loading="lazy" />
              <div class="t3-card-badges">
                <div class="t3-card-badge-group">
                  ${p.badges.map((b, i) => `<span class="t3-badge ${i === 0 ? "is-gold" : ""}">${b}</span>`).join("")}
                </div>
                ${pickedDay ? `<span class="t3-badge" style="background:${DAY_COLORS[pickedDay]};">✓ อยู่ในวันที่ ${pickedDay}</span>` : ""}
              </div>
              <span class="t3-photo-note">${p.imageSourceNote}</span>
            </div>

            <div class="t3-card-body">
              <span class="t3-card-district">
                <span class="t3-day-dot" style="background:${distInfo.color};"></span>
                <span>${distNameOf(p.district)} • ${p.areaTh}</span>
              </span>

              <h3 class="t3-card-title">${nameOf(p)}</h3>

              <div class="t3-card-meta-box">
                <div class="t3-rating-line">
                  <span><span class="t3-stars">★ ${p.rating.toFixed(1)}</span> • ${p.reviewCountText}</span>
                </div>
                <div>🕒 <strong>เวลาเปิด–ปิด:</strong> ${hoursOf(p)}</div>
                <div>📸 <strong>เวลาแนะนำ:</strong> เที่ยว/ชิม ${p.visitMin} นาที + <strong>เว้นถ่ายรูปเช็คอิน ${p.photoMin} นาที</strong></div>
              </div>

              <div class="t3-comments-box">
                ${p.comments.map((c) => `<p class="t3-comment-quote">${c}</p>`).join("")}
              </div>

              <div class="t3-content-box">
                <div class="t3-content-box-head">
                  <span>🎬 ไอเดียหัวข้อคอนเทนต์แนะนำ</span>
                  <span>4-Shot Draft</span>
                </div>
                <p class="t3-content-hook">“${p.content.topics[0]}”</p>
                <button type="button" class="t3-blueprint-btn" data-open-bp="${p.id}">
                  ดูแบบร่างถ่ายทำครบ 4 ช็อต + แสง/การแต่งตัว →
                </button>
              </div>

              <div class="t3-ext-links">
                <a class="t3-ext-link" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">📍 Google Maps ↗</a>
                ${p.reviewUrl ? `<a class="t3-ext-link" href="${p.reviewUrl}" target="${p.reviewUrl.startsWith("http") ? "_blank" : "_self"}" rel="noopener noreferrer">💬 รีวิว (${p.reviewSource}) ↗</a>` : ""}
                ${p.tiktokUrl ? `<a class="t3-ext-link" href="${p.tiktokUrl}" target="_blank" rel="noopener noreferrer">🎵 คลิป TikTok ↗</a>` : ""}
                ${p.extraLinkUrl ? `<a class="t3-ext-link" href="${p.extraLinkUrl}" target="_blank" rel="noopener noreferrer">🎵 ${p.extraLinkLabel}</a>` : ""}
              </div>

              <div class="t3-card-pick-bar">
                <span class="t3-pick-label">กดเลือกเพิ่ม/ย้ายเข้าแผนที่ทริปของคุณ (กดซ้ำเพื่อเอาออก):</span>
                <div class="t3-pick-btns">
                  <button type="button" class="t3-pick-btn ${pickedDay === 1 ? "active" : ""}" data-assign-id="${p.id}" data-assign-day="1">${pickedDay === 1 ? "✓ วันที่ 1" : "+ วันที่ 1"}</button>
                  <button type="button" class="t3-pick-btn ${pickedDay === 2 ? "active" : ""}" data-assign-id="${p.id}" data-assign-day="2">${pickedDay === 2 ? "✓ วันที่ 2" : "+ วันที่ 2"}</button>
                  <button type="button" class="t3-pick-btn ${pickedDay === 3 ? "active" : ""}" data-assign-id="${p.id}" data-assign-day="3">${pickedDay === 3 ? "✓ วันที่ 3" : "+ วันที่ 3"}</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    host.querySelectorAll("[data-assign-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        assignPlaceToDay(btn.getAttribute("data-assign-id"), Number(btn.getAttribute("data-assign-day")));
      });
    });

    host.querySelectorAll("[data-open-bp]").forEach((btn) => {
      btn.addEventListener("click", () => openBlueprintModal(btn.getAttribute("data-open-bp")));
    });
  }

  /* ==========================================================================
     Content Creator Storyboard Modal
     ========================================================================== */
  function openBlueprintModal(placeId) {
    const p = PLACE_MAP[placeId];
    const dlg = document.getElementById("content-blueprint-dialog");
    const titleEl = document.getElementById("t3-bp-title");
    const bodyEl = document.getElementById("t3-bp-content");
    if (!p || !dlg || !bodyEl) return;

    if (titleEl) titleEl.textContent = `🎬 แบบร่างคอนเทนต์: ${nameOf(p)}`;

    bodyEl.innerHTML = `
      <div class="t3-bp-hero">
        <img src="${p.image}" alt="${nameOf(p)}" />
        <div>
          <span style="font-size:0.74rem;font-weight:800;color:#8f5d1b;">${distNameOf(p.district)} • ${p.areaTh}</span>
          <h4 style="margin:0.2rem 0 0.35rem;font-size:1.1rem;">${nameOf(p)}</h4>
          <div style="font-size:0.8rem;color:#5c5c63;line-height:1.55;">
            🕒 ${hoursOf(p)}<br/>
            📸 เว้นเวลาถ่ายรูปเช็คอิน <strong>${p.photoMin} นาที</strong> (รวมอยู่ในสถานที่ ${p.visitMin + p.photoMin} นาที)<br/>
            ⭐ ${p.rating.toFixed(1)} (${p.reviewCountText})
          </div>
        </div>
      </div>

      <div>
        <h5 style="margin:0 0 0.45rem;font-size:0.86rem;">🔥 แนะนำหัวข้อคอนเทนต์ / Hook เปิดคลิป (เลือกใช้ได้เลย)</h5>
        <div class="t3-bp-topics">
          ${p.content.topics.map((t, i) => `<div class="t3-bp-topic-item">หัวข้อที่ ${i + 1}: “${t}”</div>`).join("")}
        </div>
      </div>

      <div class="t3-bp-tips-grid">
        <div class="t3-bp-tip">
          <strong>☀️ ช่วงแสงถ่ายรูปสวยที่สุด</strong>
          ${p.content.bestLight}
        </div>
        <div class="t3-bp-tip">
          <strong>👗 แนะนำการแต่งตัว &amp; พร็อพ</strong>
          ${p.content.outfitTip}
        </div>
      </div>

      <div>
        <h5 style="margin:0 0 0.5rem;font-size:0.86rem;">🎥 แบบร่างลำดับช็อตถ่ายทำจริง (Shot List — ไปถึงแล้วถ่ายอะไร ทำอะไรดี)</h5>
        <div class="t3-shots-list">
          ${p.content.shots
            .map(
              (s) => `
            <div class="t3-shot-row">
              <strong>${s.step}</strong>
              <div>${s.detail}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;padding-top:0.5rem;border-top:1px solid rgba(0,0,0,0.08);">
        <a class="btn btn-outline btn-sm" href="${p.mapsUrl}" target="_blank" rel="noopener noreferrer">📍 เปิดพิกัด Google Maps ↗</a>
        <button type="button" class="btn btn-navy btn-sm" id="t3-copy-single-script">📋 คัดลอกแบบร่างถ่ายทำจุดนี้</button>
      </div>
    `;

    document.getElementById("t3-copy-single-script")?.addEventListener("click", () => {
      const text = [
        `🎬 แบบร่างคอนเทนต์: ${p.nameTh}`,
        `📍 พิกัด: ${p.areaTh} | เวลาเปิด–ปิด: ${p.hoursTextTh}`,
        `📸 เว้นเวลาถ่ายรูปเช็คอิน: ${p.photoMin} นาที`,
        `🔥 หัวข้อแนะนำ:\n- ${p.content.topics.join("\n- ")}`,
        `☀️ ช่วงแสงสวย: ${p.content.bestLight}`,
        `👗 การแต่งตัว: ${p.content.outfitTip}`,
        `🎥 ลำดับช็อตถ่ายทำ:\n${p.content.shots.map((s) => `• ${s.step}: ${s.detail}`).join("\n")}`
      ].join("\n\n");
      navigator.clipboard?.writeText(text);
      showToast("คัดลอกแบบร่างถ่ายทำลงคลิปบอร์ดแล้วครับ!");
    });

    dlg.showModal();
  }

  function copyFullPlanToClipboard() {
    const lines = [
      "🗺️ แผนเที่ยวพนัสนิคม 3 วัน 2 คืน (คาเฟ่ Lemon8 & ภาพรวมเมือง 4 ย่าน) — PhanatVibes",
      `⏰ เวลาเริ่มตั้งต้น: ${fmtMin(state.startMin)} น. (กรอบกลางวัน 08:00–16:00 น.)`,
      ""
    ];
    [1, 2, 3].forEach((d) => {
      const sched = computeDaySchedule(d);
      lines.push(`========== วันที่ ${d} (${sched.items.length} จุด | ~${sched.totalKm} กม. | ถ่ายรูป ${sched.totalPhotoMin} นาที) ==========`);
      sched.items.forEach((it) => {
        lines.push(
          `${it.order}. [${fmtMin(it.startMin)}–${fmtMin(it.endMin)} น.] ${it.place.nameTh} (${it.place.hoursTextTh}) | เว้นถ่ายรูป ${it.place.photoMin} นาที`
        );
        lines.push(`   🎬 หัวข้อคอนเทนต์: ${it.place.content.topics[0]}`);
      });
      const dir = buildGoogleMapsDirUrl(d);
      if (dir) lines.push(`   🧭 เส้นทาง Google Maps วันที่ ${d}: ${dir}`);
      lines.push("");
    });
    navigator.clipboard?.writeText(lines.join("\n"));
    showToast("คัดลอกแผน 3 วัน + ลิงก์เส้นทาง Google Maps + หัวข้อคอนเทนต์เรียบร้อย!");
  }

  function renderAll() {
    renderPresetsAndKpis();
    renderTimeline();
    renderCatalogFilters();
    renderCatalogGrid();
    renderMap();
  }

  /* ==========================================================================
     Universal Left Drawer, Controls & Bootstrap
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

    // Map Mode Toggle (Live GPS vs 4-District Cultural Map)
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
        if (state.mapMode === "gps") {
          if (gpsEl) gpsEl.style.display = "block";
          d4El?.classList.remove("is-visible");
          if (gpsCtrl) gpsCtrl.style.display = "flex";
          setTimeout(() => {
            map?.invalidateSize();
            renderMap();
          }, 60);
        } else {
          if (gpsEl) gpsEl.style.display = "none";
          d4El?.classList.add("is-visible");
          if (gpsCtrl) gpsCtrl.style.display = "none";
        }
      });
    });

    // Map Day Filter Pills
    document.querySelectorAll("[data-map-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mapDayFilter = btn.getAttribute("data-map-day");
        document.querySelectorAll("[data-map-day]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-map-day") === state.mapDayFilter);
        });
        renderMap();
      });
    });

    document.getElementById("t3-fit-bounds")?.addEventListener("click", () => renderMap());

    // Timeline Day Tabs
    document.querySelectorAll(".t3-day-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDay = Number(btn.getAttribute("data-day"));
        renderTimeline();
      });
    });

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

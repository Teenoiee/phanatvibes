/**
 * PhanatVibes — Lossless Data Persistence & Daily Auto-Backup Engine
 * Keeps Admin CMS edits (districts, spots, quiz, reports, gallery, etc.) and
 * Website Visit Analytics statistics continuously preserved across AI updates,
 * deployments, and browser sessions.
 *
 * Layers:
 *  1) Website canonical JSON store: site-data/live-cms.json & site-data/live-analytics.json
 *  2) Website daily snapshot archive: site-data/backups/manifest.json & backup-YYYY-MM-DD.json
 *  3) Local rolling daily snapshots in browser storage + legacy key auto-migration
 *  4) Optional Google Apps Script Cloud Sync (CMS_Store, Visits_Log, Daily_Backups)
 */
(function () {
  "use strict";

  const CFG = window.PHANAT_CONFIG || {};
  const GAS_API_URL = String(CFG.GAS_API_URL || "").trim();

  const DATASET_KEYS = [
    "districts",
    "spots",
    "culinaryDirectory",
    "fieldReports",
    "quizQuestions",
    "gallery",
    "socialHighlights",
    "youthReels"
  ];

  const STORAGE = {
    cms: "phanat_cms_data_v3",
    cmsMeta: "phanat_cms_meta_v1",
    legacyCms: ["phanat_cms_data_v2", "phanat_cms_data_v1"],
    subscribers: "phanat_newsletter_subs_v1",
    analytics: "phanat_visit_analytics_v1",
    dailyBackups: "phanat_daily_backups_v1",
    webBackupMeta: "phanat_web_backup_meta_v1",
    security: "phanat_admin_security_v1"
  };

  function localDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function safeJsonParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function deepClone(obj) {
    return typeof structuredClone === "function" ? structuredClone(obj) : JSON.parse(JSON.stringify(obj));
  }

  function readStorage(key, fallback) {
    try {
      return safeJsonParse(localStorage.getItem(key), fallback);
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  function computeDatasetCounts(datasets) {
    const counts = {};
    DATASET_KEYS.forEach((k) => {
      counts[k] = Array.isArray(datasets?.[k]) ? datasets[k].length : 0;
    });
    return counts;
  }

  /* ========================================================================
     1. Legacy Key Auto-Migration (Prevents Data Loss When Code Versions Bump)
     ======================================================================== */
  function migrateLegacyStorage() {
    try {
      const current = readStorage(STORAGE.cms, null);
      if (!current) {
        for (const oldKey of STORAGE.legacyCms) {
          const oldVal = readStorage(oldKey, null);
          if (oldVal && typeof oldVal === "object") {
            writeStorage(STORAGE.cms, oldVal);
            if (!readStorage(STORAGE.cmsMeta, null)) {
              writeStorage(STORAGE.cmsMeta, {
                updatedAt: new Date().toISOString(),
                source: `migrated:${oldKey}`
              });
            }
            break;
          }
        }
      }
    } catch {
      /* ignore */
    }
  }

  /* ========================================================================
     2. Lossless Analytics Merger (Never Resets Cumulative Visit Stats)
     ======================================================================== */
  function mergeDailyBuckets(baseDaily = {}, incomingDaily = {}) {
    const merged = {};
    const allDates = new Set([...Object.keys(baseDaily || {}), ...Object.keys(incomingDaily || {})]);

    allDates.forEach((date) => {
      const a = baseDaily?.[date] || {};
      const b = incomingDaily?.[date] || {};
      const pickMax = (x, y) => Math.max(Number(x) || 0, Number(y) || 0);

      const pages = {
        index: pickMax(a.pages?.index, b.pages?.index),
        media: pickMax(a.pages?.media, b.pages?.media)
      };
      const langs = {
        th: pickMax(a.langs?.th, b.langs?.th),
        en: pickMax(a.langs?.en, b.langs?.en),
        zh: pickMax(a.langs?.zh, b.langs?.zh)
      };
      const devices = {
        Desktop: pickMax(a.devices?.Desktop, b.devices?.Desktop),
        Mobile: pickMax(a.devices?.Mobile, b.devices?.Mobile),
        Tablet: pickMax(a.devices?.Tablet, b.devices?.Tablet)
      };

      const viewsFromPages = pages.index + pages.media;
      merged[date] = {
        views: Math.max(pickMax(a.views, b.views), viewsFromPages),
        sessions: pickMax(a.sessions, b.sessions),
        pages,
        langs,
        devices
      };
    });

    return merged;
  }

  function mergeAnalyticsStores(localStore, incomingStore) {
    const a = localStore || { totalViews: 0, uniqueSessions: 0, daily: {}, logs: [] };
    const b = incomingStore || { totalViews: 0, uniqueSessions: 0, daily: {}, logs: [] };

    const daily = mergeDailyBuckets(a.daily, b.daily);
    let sumViews = 0;
    let sumSessions = 0;
    Object.values(daily).forEach((d) => {
      sumViews += Number(d.views) || 0;
      sumSessions += Number(d.sessions) || 0;
    });

    // Deduplicate logs by timestamp + sessionId + page
    const seen = new Set();
    const combinedLogs = [];
    [...(Array.isArray(a.logs) ? a.logs : []), ...(Array.isArray(b.logs) ? b.logs : [])].forEach((entry) => {
      if (!entry || !entry.timestamp) return;
      const sig = `${entry.timestamp}|${entry.sessionId || ""}|${entry.page || ""}`;
      if (seen.has(sig)) return;
      seen.add(sig);
      combinedLogs.push(entry);
    });
    combinedLogs.sort((x, y) => String(y.timestamp).localeCompare(String(x.timestamp)));

    return {
      totalViews: Math.max(sumViews, Number(a.totalViews) || 0, Number(b.totalViews) || 0),
      uniqueSessions: Math.max(sumSessions, Number(a.uniqueSessions) || 0, Number(b.uniqueSessions) || 0),
      daily,
      logs: combinedLogs.slice(0, 1500)
    };
  }

  /* ========================================================================
     3. Website Canonical Data & Manifest Fetchers (site-data/)
     ======================================================================== */
  let cachedWebsiteManifest = null;
  let lastWebsiteHydration = {
    cmsLoaded: false,
    analyticsLoaded: false,
    manifestLoaded: false,
    latestBackupDate: null
  };

  async function fetchJsonNoCache(url) {
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(`${url}${sep}t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function fetchWebsiteManifest() {
    try {
      const m = await fetchJsonNoCache("site-data/backups/manifest.json");
      if (m && Array.isArray(m.backups)) {
        cachedWebsiteManifest = m;
        lastWebsiteHydration.manifestLoaded = true;
        lastWebsiteHydration.latestBackupDate = m.latestDate || m.backups[0]?.date || null;
        return m;
      }
    } catch {
      /* offline or local file:// */
    }
    return cachedWebsiteManifest;
  }

  async function hydrateCmsFromWebsite(currentData, onApply) {
    try {
      const remote = await fetchJsonNoCache("site-data/live-cms.json");
      if (!remote || !remote.datasets || typeof remote.datasets !== "object") return false;
      lastWebsiteHydration.cmsLoaded = true;

      const localMeta = readStorage(STORAGE.cmsMeta, null);
      const localSaved = readStorage(STORAGE.cms, null);
      const localTs = localMeta?.updatedAt ? Date.parse(localMeta.updatedAt) : 0;
      const remoteTs = remote.updatedAt ? Date.parse(remote.updatedAt) : 0;

      // Apply website canonical datasets if local browser has no newer admin edits
      const shouldApply = !localSaved || !localTs || (remoteTs && remoteTs > localTs);
      if (shouldApply) {
        const merged = deepClone(currentData || {});
        DATASET_KEYS.forEach((k) => {
          if (Array.isArray(remote.datasets[k])) {
            merged[k] = remote.datasets[k];
          }
        });
        writeStorage(STORAGE.cms, merged);
        writeStorage(STORAGE.cmsMeta, {
          updatedAt: remote.updatedAt || new Date().toISOString(),
          source: "site-data/live-cms.json"
        });
        if (typeof onApply === "function") onApply(merged, remote);
        return true;
      }
    } catch {
      /* fallback cleanly to local/data.js */
    }
    return false;
  }

  async function hydrateAnalyticsFromWebsite(onApply) {
    try {
      const remote = await fetchJsonNoCache("site-data/live-analytics.json");
      if (!remote || typeof remote !== "object") return false;
      lastWebsiteHydration.analyticsLoaded = true;

      const localStore = readStorage(STORAGE.analytics, {
        totalViews: 0,
        uniqueSessions: 0,
        daily: {},
        logs: []
      });
      const merged = mergeAnalyticsStores(localStore, remote);
      writeStorage(STORAGE.analytics, merged);
      if (typeof onApply === "function") onApply(merged);
      return true;
    } catch {
      /* offline or not yet deployed */
    }
    return false;
  }

  /* ========================================================================
     4. Local Rolling Daily Backups + Cloud Sync
     ======================================================================== */
  function readLocalBackupsMap() {
    const map = readStorage(STORAGE.dailyBackups, {});
    return map && typeof map === "object" ? map : {};
  }

  function stripLargeDataUrls(datasets) {
    // Keep snapshots compact if localStorage approaches quota
    const clone = deepClone(datasets);
    const scrub = (val) => {
      if (typeof val === "string" && val.startsWith("data:image/") && val.length > 40000) {
        return "[embedded-image-omitted-in-archive]";
      }
      if (Array.isArray(val)) return val.map(scrub);
      if (val && typeof val === "object") {
        const out = {};
        Object.keys(val).forEach((k) => {
          out[k] = scrub(val[k]);
        });
        return out;
      }
      return val;
    };
    return scrub(clone);
  }

  function writeLocalBackupsMap(map) {
    // Keep max 30 most recent daily snapshots locally
    const dates = Object.keys(map).sort().reverse();
    const trimmed = {};
    dates.slice(0, 30).forEach((d) => {
      trimmed[d] = map[d];
    });
    if (writeStorage(STORAGE.dailyBackups, trimmed)) return true;

    // Fallback: reduce retention to 7 days and scrub huge base64 images
    const compact = {};
    dates.slice(0, 7).forEach((d) => {
      const snap = trimmed[d];
      compact[d] = {
        ...snap,
        datasets: stripLargeDataUrls(snap.datasets || {})
      };
    });
    return writeStorage(STORAGE.dailyBackups, compact);
  }

  function getActiveCmsDatasets() {
    const saved = readStorage(STORAGE.cms, null);
    const base = window.PHANAT_DATA || {};
    const out = {};
    DATASET_KEYS.forEach((k) => {
      out[k] = Array.isArray(saved?.[k]) ? saved[k] : Array.isArray(base[k]) ? base[k] : [];
    });
    return out;
  }

  function buildSnapshotPayload(sourceLabel, includePrivate = true) {
    const today = localDateKey();
    const nowIso = new Date().toISOString();
    const datasets = getActiveCmsDatasets();
    const analytics = readStorage(STORAGE.analytics, {
      totalViews: 0,
      uniqueSessions: 0,
      daily: {},
      logs: []
    });
    const payload = {
      schemaVersion: 1,
      backupDate: today,
      createdAt: nowIso,
      source: sourceLabel || "auto-daily",
      cmsCounts: computeDatasetCounts(datasets),
      datasets,
      analytics: {
        totalViews: analytics.totalViews || 0,
        uniqueSessions: analytics.uniqueSessions || 0,
        daily: analytics.daily || {},
        logs: includePrivate ? (analytics.logs || []).slice(0, 500) : []
      }
    };

    if (includePrivate) {
      payload.subscribers = readStorage(STORAGE.subscribers, []);
      payload.security = readStorage(STORAGE.security, { failedAttempts: 0, locked: false, alertLogs: [] });
    }

    return payload;
  }

  function takeDailySnapshot(reason = "auto-daily", options = {}) {
    const today = localDateKey();
    const map = readLocalBackupsMap();
    const snapshot = buildSnapshotPayload(reason, true);
    map[today] = snapshot;
    writeLocalBackupsMap(map);

    if (options.markCmsUpdated) {
      writeStorage(STORAGE.cmsMeta, {
        updatedAt: snapshot.createdAt,
        source: reason
      });
    }

    // Optional cloud daily backup push to Google Apps Script (if connected & admin authorized)
    if (GAS_API_URL && options.passcode) {
      fetch(GAS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "saveDailyBackup",
          passcode: options.passcode,
          snapshot: buildSnapshotPayload(reason, false)
        }),
        redirect: "follow"
      }).catch(() => {
        /* ignore offline */
      });
    }

    return snapshot;
  }

  function ensureTodayBackup() {
    const today = localDateKey();
    const map = readLocalBackupsMap();
    if (!map[today]) {
      return takeDailySnapshot("auto-daily-boot");
    }
    return map[today];
  }

  function readWebBackupMeta() {
    const meta = readStorage(STORAGE.webBackupMeta, { overrides: {}, hidden: [] });
    return {
      overrides: meta && typeof meta.overrides === "object" && meta.overrides ? meta.overrides : {},
      hidden: Array.isArray(meta?.hidden) ? meta.hidden : []
    };
  }

  function writeWebBackupMeta(meta) {
    return writeStorage(STORAGE.webBackupMeta, {
      overrides: meta?.overrides || {},
      hidden: Array.isArray(meta?.hidden) ? Array.from(new Set(meta.hidden)) : []
    });
  }

  function updateLocalBackup(dateKey, updates = {}) {
    if (!dateKey) throw new Error("ไม่พบวันที่ของจุดสำรอง");
    const map = readLocalBackupsMap();
    const existing = map[dateKey];
    if (!existing) throw new Error(`ไม่พบจุดสำรองในเครื่องวันที่ ${dateKey}`);

    const next = deepClone(existing);
    if (typeof updates.label === "string") next.label = updates.label.trim();
    if (typeof updates.note === "string") next.note = updates.note.trim();
    if (typeof updates.source === "string" && updates.source.trim()) next.source = updates.source.trim();
    if (updates.totalViews !== undefined && updates.totalViews !== "" && !Number.isNaN(Number(updates.totalViews))) {
      next.analytics = next.analytics || { totalViews: 0, uniqueSessions: 0, daily: {}, logs: [] };
      next.analytics.totalViews = Math.max(0, Math.round(Number(updates.totalViews)));
    }
    if (updates.refreshDatasets) {
      const fresh = buildSnapshotPayload(next.source || "admin-edited", true);
      next.datasets = fresh.datasets;
      next.cmsCounts = fresh.cmsCounts;
      next.subscribers = fresh.subscribers;
      next.analytics = {
        ...fresh.analytics,
        totalViews:
          updates.totalViews !== undefined && updates.totalViews !== "" && !Number.isNaN(Number(updates.totalViews))
            ? Math.max(0, Math.round(Number(updates.totalViews)))
            : fresh.analytics.totalViews
      };
    }
    next.updatedAt = new Date().toISOString();
    map[dateKey] = next;
    writeLocalBackupsMap(map);
    return next;
  }

  function deleteLocalBackup(dateKey) {
    if (!dateKey) throw new Error("ไม่พบวันที่ของจุดสำรอง");
    const map = readLocalBackupsMap();
    if (!map[dateKey]) throw new Error(`ไม่พบจุดสำรองในเครื่องวันที่ ${dateKey}`);
    delete map[dateKey];
    writeLocalBackupsMap(map);
    return true;
  }

  function updateWebsiteBackupMeta(dateKey, updates = {}) {
    if (!dateKey) throw new Error("ไม่พบวันที่ของชุดสำรอง");
    const meta = readWebBackupMeta();
    meta.overrides[dateKey] = {
      ...(meta.overrides[dateKey] || {}),
      label: typeof updates.label === "string" ? updates.label.trim() : meta.overrides[dateKey]?.label || "",
      note: typeof updates.note === "string" ? updates.note.trim() : meta.overrides[dateKey]?.note || "",
      updatedAt: new Date().toISOString()
    };
    writeWebBackupMeta(meta);
    return meta.overrides[dateKey];
  }

  function hideWebsiteBackup(dateKey) {
    if (!dateKey) return false;
    const meta = readWebBackupMeta();
    if (!meta.hidden.includes(dateKey)) meta.hidden.push(dateKey);
    writeWebBackupMeta(meta);
    return true;
  }

  function restoreHiddenWebsiteBackups() {
    const meta = readWebBackupMeta();
    meta.hidden = [];
    writeWebBackupMeta(meta);
    return true;
  }

  function getBackupSummaryInfo() {
    const localMap = readLocalBackupsMap();
    const localDates = Object.keys(localMap).sort().reverse();
    const webMeta = readWebBackupMeta();
    const hiddenSet = new Set(webMeta.hidden);

    const allWebBackups = Array.isArray(cachedWebsiteManifest?.backups) ? cachedWebsiteManifest.backups : [];
    const visibleWebBackups = allWebBackups
      .filter((b) => !hiddenSet.has(b.date))
      .map((b) => {
        const ov = webMeta.overrides[b.date] || {};
        return {
          ...b,
          label: ov.label || "",
          note: ov.note || ""
        };
      });
    const webDates = visibleWebBackups.map((b) => b.date).sort().reverse();
    const latestLocal = localDates[0] || null;
    const latestWeb = webDates[0] || lastWebsiteHydration.latestBackupDate || null;
    const latestDate = [latestLocal, latestWeb].filter(Boolean).sort().reverse()[0] || localDateKey();

    return {
      latestDate,
      latestLocalDate: latestLocal,
      latestWebsiteDate: latestWeb,
      localCount: localDates.length,
      websiteCount: visibleWebBackups.length,
      hiddenWebsiteCount: allWebBackups.length - visibleWebBackups.length,
      cloudConnected: Boolean(GAS_API_URL),
      localBackups: localDates.map((d) => ({
        date: d,
        createdAt: localMap[d]?.createdAt || "",
        updatedAt: localMap[d]?.updatedAt || "",
        source: localMap[d]?.source || "local",
        label: localMap[d]?.label || "",
        note: localMap[d]?.note || "",
        cmsCounts: localMap[d]?.cmsCounts || computeDatasetCounts(localMap[d]?.datasets),
        totalViews: localMap[d]?.analytics?.totalViews || 0,
        uniqueSessions: localMap[d]?.analytics?.uniqueSessions || 0,
        subscribersCount: Array.isArray(localMap[d]?.subscribers) ? localMap[d].subscribers.length : null
      })),
      websiteBackups: visibleWebBackups
    };
  }

  /* ========================================================================
     5. Restore, Export & Import Operations
     ======================================================================== */
  function applySnapshotRestore(snapshot, options = {}) {
    if (!snapshot || typeof snapshot !== "object") {
      throw new Error("รูปแบบไฟล์สำรองข้อมูลไม่ถูกต้อง");
    }

    const restoreCms = options.restoreCms !== false;
    const restoreAnalytics = options.restoreAnalytics !== false;
    const restoreSubscribers = options.restoreSubscribers !== false;

    const incomingDatasets = snapshot.datasets || snapshot;
    let restoredCms = null;

    if (restoreCms) {
      const current = getActiveCmsDatasets();
      const nextCms = deepClone(current);
      let foundAny = false;
      DATASET_KEYS.forEach((k) => {
        if (Array.isArray(incomingDatasets[k])) {
          nextCms[k] = incomingDatasets[k];
          foundAny = true;
        }
      });
      if (foundAny) {
        // Preserve static socialLinks from PHANAT_DATA if present
        if (window.PHANAT_DATA?.socialLinks) {
          nextCms.socialLinks = window.PHANAT_DATA.socialLinks;
        }
        writeStorage(STORAGE.cms, nextCms);
        writeStorage(STORAGE.cmsMeta, {
          updatedAt: new Date().toISOString(),
          source: `restored:${snapshot.backupDate || "import"}`
        });
        restoredCms = nextCms;
      }
    }

    let restoredAnalytics = null;
    if (restoreAnalytics && snapshot.analytics && typeof snapshot.analytics === "object") {
      const localStore = readStorage(STORAGE.analytics, {
        totalViews: 0,
        uniqueSessions: 0,
        daily: {},
        logs: []
      });
      restoredAnalytics = options.replaceAnalytics
        ? {
            totalViews: Number(snapshot.analytics.totalViews) || 0,
            uniqueSessions: Number(snapshot.analytics.uniqueSessions) || 0,
            daily: snapshot.analytics.daily || {},
            logs: Array.isArray(snapshot.analytics.logs) ? snapshot.analytics.logs : []
          }
        : mergeAnalyticsStores(localStore, snapshot.analytics);
      writeStorage(STORAGE.analytics, restoredAnalytics);
    }

    let restoredSubs = null;
    if (restoreSubscribers && Array.isArray(snapshot.subscribers)) {
      writeStorage(STORAGE.subscribers, snapshot.subscribers);
      restoredSubs = snapshot.subscribers;
    }

    // Refresh analytics dashboard immediately if on page
    window.PHANAT_ANALYTICS?.render();

    return {
      cms: restoredCms,
      analytics: restoredAnalytics,
      subscribers: restoredSubs
    };
  }

  function restoreLocalBackupByDate(dateKey, options = {}) {
    const map = readLocalBackupsMap();
    const snap = map[dateKey];
    if (!snap) throw new Error(`ไม่พบข้อมูลสำรองของวันที่ ${dateKey}`);
    return applySnapshotRestore(snap, options);
  }

  async function restoreWebsiteBackupByUrl(fileUrl, options = {}) {
    const snap = await fetchJsonNoCache(fileUrl);
    return applySnapshotRestore(snap, options);
  }

  function downloadJsonFile(filename, obj) {
    const payload = JSON.stringify(obj, null, 2) + "\n";
    const blob = new Blob([payload], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return filename;
  }

  function exportFullBackupJson() {
    const snap = buildSnapshotPayload("admin-manual-export", true);
    return downloadJsonFile(`phanatvibes-full-backup-${snap.backupDate}.json`, snap);
  }

  function exportPublicLiveCmsJson() {
    const nowIso = new Date().toISOString();
    const datasets = getActiveCmsDatasets();
    const obj = {
      schemaVersion: 1,
      updatedAt: nowIso,
      source: "admin-export",
      datasets
    };
    return downloadJsonFile("live-cms.json", obj);
  }

  function exportPublicLiveAnalyticsJson() {
    const nowIso = new Date().toISOString();
    const store = readStorage(STORAGE.analytics, {
      totalViews: 0,
      uniqueSessions: 0,
      daily: {},
      logs: []
    });
    const obj = {
      schemaVersion: 1,
      updatedAt: nowIso,
      source: "admin-export",
      totalViews: store.totalViews || 0,
      uniqueSessions: store.uniqueSessions || 0,
      daily: store.daily || {},
      logs: []
    };
    return downloadJsonFile("live-analytics.json", obj);
  }

  function parseImportedBackupFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์สำรองได้"));
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          if (!parsed || typeof parsed !== "object") {
            reject(new Error("ไฟล์ JSON ไม่ถูกต้อง"));
            return;
          }
          resolve(parsed);
        } catch {
          reject(new Error("ไฟล์นี้ไม่ใช่ JSON ที่ถูกต้อง"));
        }
      };
      reader.readAsText(file, "utf-8");
    });
  }

  /* ========================================================================
     6. Native Zero-Dependency OOXML Excel (.xlsx) Multi-Sheet Report Exporter
     ======================================================================== */
  const CRC32_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32Bytes(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildStoredZip(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach((f) => {
      const nameBytes = enc.encode(f.name);
      const dataBytes = typeof f.content === "string" ? enc.encode(f.content) : f.content;
      const crc = crc32Bytes(dataBytes);

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // stored (no compression)
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);

      centralParts.push(ch);
      offset += lh.length + dataBytes.length;
    });

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
  }

  function xmlEscape(val) {
    return String(val ?? "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function colLetters(idx) {
    let n = idx + 1;
    let s = "";
    while (n > 0) {
      const r = (n - 1) % 26;
      s = String.fromCharCode(65 + r) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function buildWorksheetXml(rows) {
    const colWidths = [];
    rows.forEach((row) => {
      row.forEach((cell, cIdx) => {
        const len = Math.min(54, Math.max(10, String(cell ?? "").length + 4));
        if (!colWidths[cIdx] || len > colWidths[cIdx]) colWidths[cIdx] = len;
      });
    });

    const colsXml = colWidths.length
      ? `<cols>${colWidths
          .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
          .join("")}</cols>`
      : "";

    const rowsXml = rows
      .map((row, rIdx) => {
        const styleId = rIdx === 0 ? 1 : 2;
        const cellsXml = row
          .map((val, cIdx) => {
            const ref = `${colLetters(cIdx)}${rIdx + 1}`;
            if (typeof val === "number" && Number.isFinite(val)) {
              return `<c r="${ref}" s="${styleId}"><v>${val}</v></c>`;
            }
            return `<c r="${ref}" t="inlineStr" s="${styleId}"><is><t xml:space="preserve">${xmlEscape(val)}</t></is></c>`;
          })
          .join("");
        return `<row r="${rIdx + 1}">${cellsXml}</row>`;
      })
      .join("");

    return (
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
      colsXml +
      `<sheetData>${rowsXml}</sheetData>` +
      `</worksheet>`
    );
  }

  function buildXlsxBlob(sheets) {
    const safeSheets = sheets.map((s, idx) => ({
      name: String(s.name || `Sheet${idx + 1}`)
        .replace(/[\\/*?:[\]]/g, " ")
        .trim()
        .slice(0, 31),
      rows: Array.isArray(s.rows) && s.rows.length ? s.rows : [["ไม่มีข้อมูล"]]
    }));

    const files = [
      {
        name: "[Content_Types].xml",
        content:
          `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
          `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
          `<Default Extension="xml" ContentType="application/xml"/>` +
          `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
          `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
          safeSheets
            .map(
              (_, i) =>
                `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
            )
            .join("") +
          `</Types>`
      },
      {
        name: "_rels/.rels",
        content:
          `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
          `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
          `</Relationships>`
      },
      {
        name: "xl/workbook.xml",
        content:
          `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
          `<sheets>` +
          safeSheets
            .map((s, i) => `<sheet name="${xmlEscape(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`)
            .join("") +
          `</sheets></workbook>`
      },
      {
        name: "xl/_rels/workbook.xml.rels",
        content:
          `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
          safeSheets
            .map(
              (_, i) =>
                `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`
            )
            .join("") +
          `<Relationship Id="rId${safeSheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
          `</Relationships>`
      },
      {
        name: "xl/styles.xml",
        content:
          `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
          `<fonts count="2">` +
          `<font><sz val="11"/><name val="Sarabun"/></font>` +
          `<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Sarabun"/></font>` +
          `</fonts>` +
          `<fills count="3">` +
          `<fill><patternFill patternType="none"/></fill>` +
          `<fill><patternFill patternType="gray125"/></fill>` +
          `<fill><patternFill patternType="solid"><fgColor rgb="FF10263A"/><bgColor indexed="64"/></patternFill></fill>` +
          `</fills>` +
          `<borders count="2">` +
          `<border><left/><right/><top/><bottom/><diagonal/></border>` +
          `<border><left style="thin"><color rgb="FFDADCE0"/></left><right style="thin"><color rgb="FFDADCE0"/></right><top style="thin"><color rgb="FFDADCE0"/></top><bottom style="thin"><color rgb="FFDADCE0"/></bottom><diagonal/></border>` +
          `</borders>` +
          `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
          `<cellXfs count="3">` +
          `<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>` +
          `<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>` +
          `<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>` +
          `</cellXfs>` +
          `</styleSheet>`
      }
    ];

    safeSheets.forEach((s, i) => {
      files.push({
        name: `xl/worksheets/sheet${i + 1}.xml`,
        content: buildWorksheetXml(s.rows)
      });
    });

    return buildStoredZip(files);
  }

  function triggerBlobDownload(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return filename;
  }

  function buildExcelSheetsFromSnapshot(snapshot, backupInfo) {
    const ds = snapshot?.datasets || getActiveCmsDatasets();
    const an = snapshot?.analytics || { totalViews: 0, uniqueSessions: 0, daily: {} };
    const counts = snapshot?.cmsCounts || computeDatasetCounts(ds);
    const subs = Array.isArray(snapshot?.subscribers) ? snapshot.subscribers : readStorage(STORAGE.subscribers, []);
    const nowText = new Date().toLocaleString("th-TH");

    const summaryRows = [
      ["หัวข้อรายงาน", "ค่าข้อมูลปัจจุบัน / จากจุดสำรอง", "หมายเหตุ"],
      ["วันที่สร้างรายงาน Excel", nowText, "PhanatVibes — พนัสนิคม เมืองเศรษฐกิจวัฒนธรรม"],
      ["วันที่ชุดสำรอง", snapshot?.backupDate || localDateKey(), snapshot?.label || snapshot?.source || "live"],
      ["หมายเหตุจุดสำรอง", snapshot?.note || "-", "แก้ไขได้ในศูนย์สำรองข้อมูลแอดมิน"],
      ["ยอดเข้าชมเว็บไซต์สะสม (Views)", Number(an.totalViews || 0), "รวมสถิติผู้เข้าชมทั้งหมด"],
      ["จำนวนเซสชันผู้เยี่ยมชม (Sessions)", Number(an.uniqueSessions || 0), "นับผู้เข้าชมแยกเซสชัน"],
      ["จำนวนย่านวัฒนธรรม", Number(counts.districts || 0), "4 ย่านหลักพนัสนิคม"],
      ["จำนวนหมุดแผนที่เดินเมือง", Number(counts.spots || 0), "พิกัดบนแผนที่ Interactive"],
      ["จำนวนร้านพนัสชวนชิม", Number(counts.culinaryDirectory || 0), "ลายแทงอาหารท้องถิ่น"],
      ["จำนวนรายงานลงพื้นที่", Number(counts.fieldReports || 0), "บันทึกภาคสนามเยาวชน"],
      ["จำนวนคำถามทายคำคนพนัส", Number(counts.quizQuestions || 0), "คำศัพท์พื้นถิ่นพนัสนิคม"],
      ["จำนวนภาพในคลังภาพ", Number(counts.gallery || 0), "ภาพถ่ายและกิจกรรมชุมชน"],
      ["จำนวนผลงานโซเชียล", Number(counts.socialHighlights || 0), "SEED Stories IG / FB"],
      ["จำนวนอีเมลรับข่าวสาร", Array.isArray(subs) ? subs.length : 0, "ผู้ลงทะเบียนรับข่าวสาร"],
      ["ชุดสำรองบนเว็บไซต์ (วัน)", Number(backupInfo?.websiteCount || 0), "site-data/backups"],
      ["จุดสำรองในเครื่อง (วัน)", Number(backupInfo?.localCount || 0), "เบราว์เซอร์แอดมิน"]
    ];

    const historyRows = [
      ["วันที่", "แหล่งที่มา", "ชื่อ/ป้ายกำกับ", "หมายเหตุ", "4 ย่าน", "หมุดแผนที่", "ทายคำ", "รายงาน", "คลังภาพ", "ยอดเข้าชม", "บันทึกเมื่อ"]
    ];
    (backupInfo?.websiteBackups || []).forEach((b) => {
      historyRows.push([
        b.date || "",
        `บนเว็บไซต์ (${b.source || "github"})`,
        b.label || "",
        b.note || "",
        Number(b.cmsCounts?.districts || 0),
        Number(b.cmsCounts?.spots || 0),
        Number(b.cmsCounts?.quizQuestions || 0),
        Number(b.cmsCounts?.fieldReports || 0),
        Number(b.cmsCounts?.gallery || 0),
        Number(b.totalViews || 0),
        b.createdAt || "-"
      ]);
    });
    (backupInfo?.localBackups || []).forEach((b) => {
      historyRows.push([
        b.date || "",
        `ในเครื่อง (${b.source || "local"})`,
        b.label || "",
        b.note || "",
        Number(b.cmsCounts?.districts || 0),
        Number(b.cmsCounts?.spots || 0),
        Number(b.cmsCounts?.quizQuestions || 0),
        Number(b.cmsCounts?.fieldReports || 0),
        Number(b.cmsCounts?.gallery || 0),
        Number(b.totalViews || 0),
        b.createdAt ? new Date(b.createdAt).toLocaleString("th-TH") : "-"
      ]);
    });

    const dailyRows = [
      ["วันที่", "ยอดเข้าชม (Views)", "เซสชัน (Sessions)", "หน้าหลัก", "คลังภาพ/วิดีโอ", "ภาษาไทย", "English", "中文", "Desktop", "Mobile", "Tablet"]
    ];
    Object.keys(an.daily || {})
      .sort()
      .reverse()
      .forEach((d) => {
        const b = an.daily[d] || {};
        dailyRows.push([
          d,
          Number(b.views || 0),
          Number(b.sessions || 0),
          Number(b.pages?.index || 0),
          Number(b.pages?.media || 0),
          Number(b.langs?.th || 0),
          Number(b.langs?.en || 0),
          Number(b.langs?.zh || 0),
          Number(b.devices?.Desktop || 0),
          Number(b.devices?.Mobile || 0),
          Number(b.devices?.Tablet || 0)
        ]);
      });

    const distSpotRows = [["ประเภท", "รหัส/ลำดับ", "ชื่อสถานที่/ย่าน", "หมวดหมู่/ย่าน", "รายละเอียดย่อ"]];
    (ds.districts || []).forEach((d, i) => {
      distSpotRows.push(["4 ย่านวัฒนธรรม", d.id || i + 1, d.name || d.title || "", d.tagline || "", d.summary || d.description || ""]);
    });
    (ds.spots || []).forEach((s, i) => {
      distSpotRows.push(["หมุดแผนที่", s.id || i + 1, s.name || s.title || "", s.district || s.category || "", s.description || s.highlight || ""]);
    });

    const foodReportRows = [["ประเภท", "ชื่อร้าน/หัวข้อรายงาน", "หมวดหมู่/วันที่", "รายละเอียด"]];
    (ds.culinaryDirectory || []).forEach((c) => {
      foodReportRows.push(["ร้านพนัสชวนชิม", c.name || "", c.category || c.zone || "", c.dish || c.description || ""]);
    });
    (ds.fieldReports || []).forEach((r) => {
      foodReportRows.push(["รายงานลงพื้นที่", r.title || "", r.date || r.round || "", r.summary || r.findings || ""]);
    });

    const quizGalleryRows = [["ประเภท", "คำศัพท์/ชื่อภาพ", "ความหมาย/ย่าน", "ข้อมูลเพิ่มเติม"]];
    (ds.quizQuestions || []).forEach((q) => {
      quizGalleryRows.push(["คำถามทายคำ", q.word || q.question || "", q.meaning || q.answer || "", q.explanation || ""]);
    });
    (ds.gallery || []).forEach((g) => {
      quizGalleryRows.push(["คลังภาพ", g.title || g.caption || "", g.district || g.category || "", g.src || g.image || ""]);
    });

    return [
      { name: "สรุปภาพรวม", rows: summaryRows },
      { name: "ประวัติสำรองรายวัน", rows: historyRows },
      { name: "สถิติเข้าชมรายวัน", rows: dailyRows },
      { name: "4 ย่านและหมุดแผนที่", rows: distSpotRows },
      { name: "ร้านอร่อยและรายงาน", rows: foodReportRows },
      { name: "ทายคำและคลังภาพ", rows: quizGalleryRows }
    ];
  }

  function exportSnapshotToExcel(snapshot, customFilename) {
    const info = getBackupSummaryInfo();
    const sheets = buildExcelSheetsFromSnapshot(snapshot, info);
    const blob = buildXlsxBlob(sheets);
    const filename = customFilename || `phanatvibes-report-${snapshot?.backupDate || localDateKey()}.xlsx`;
    return triggerBlobDownload(filename, blob);
  }

  function exportFullExcelReport() {
    const snap = buildSnapshotPayload("admin-excel-report", true);
    return exportSnapshotToExcel(snap, `phanatvibes-excel-report-${snap.backupDate}.xlsx`);
  }

  function exportLocalBackupToExcel(dateKey) {
    const map = readLocalBackupsMap();
    const snap = map[dateKey];
    if (!snap) throw new Error(`ไม่พบจุดสำรองในเครื่องวันที่ ${dateKey}`);
    return exportSnapshotToExcel(snap, `phanatvibes-backup-local-${dateKey}.xlsx`);
  }

  async function exportWebsiteBackupToExcel(fileUrl, dateKey) {
    const snap = await fetchJsonNoCache(fileUrl);
    const meta = readWebBackupMeta();
    const ov = meta.overrides[dateKey] || {};
    snap.label = ov.label || snap.label || "";
    snap.note = ov.note || snap.note || "";
    return exportSnapshotToExcel(snap, `phanatvibes-backup-web-${dateKey}.xlsx`);
  }

  /* Run legacy migration immediately on script load */
  migrateLegacyStorage();

  window.PHANAT_BACKUP = {
    DATASET_KEYS,
    localDateKey,
    migrateLegacyStorage,
    mergeAnalyticsStores,
    fetchWebsiteManifest,
    hydrateCmsFromWebsite,
    hydrateAnalyticsFromWebsite,
    takeDailySnapshot,
    ensureTodayBackup,
    getBackupSummaryInfo,
    updateLocalBackup,
    deleteLocalBackup,
    updateWebsiteBackupMeta,
    hideWebsiteBackup,
    restoreHiddenWebsiteBackups,
    applySnapshotRestore,
    restoreLocalBackupByDate,
    restoreWebsiteBackupByUrl,
    exportFullBackupJson,
    exportFullExcelReport,
    exportLocalBackupToExcel,
    exportWebsiteBackupToExcel,
    exportPublicLiveCmsJson,
    exportPublicLiveAnalyticsJson,
    parseImportedBackupFile
  };
})();

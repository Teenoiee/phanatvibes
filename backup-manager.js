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

  function getBackupSummaryInfo() {
    const localMap = readLocalBackupsMap();
    const localDates = Object.keys(localMap).sort().reverse();
    const webDates = (cachedWebsiteManifest?.backups || []).map((b) => b.date).sort().reverse();
    const latestLocal = localDates[0] || null;
    const latestWeb = webDates[0] || lastWebsiteHydration.latestBackupDate || null;
    const latestDate = [latestLocal, latestWeb].filter(Boolean).sort().reverse()[0] || localDateKey();

    return {
      latestDate,
      latestLocalDate: latestLocal,
      latestWebsiteDate: latestWeb,
      localCount: localDates.length,
      websiteCount: webDates.length,
      cloudConnected: Boolean(GAS_API_URL),
      localBackups: localDates.map((d) => ({
        date: d,
        createdAt: localMap[d]?.createdAt || "",
        source: localMap[d]?.source || "local",
        cmsCounts: localMap[d]?.cmsCounts || computeDatasetCounts(localMap[d]?.datasets),
        totalViews: localMap[d]?.analytics?.totalViews || 0,
        uniqueSessions: localMap[d]?.analytics?.uniqueSessions || 0,
        subscribersCount: Array.isArray(localMap[d]?.subscribers) ? localMap[d].subscribers.length : null
      })),
      websiteBackups: cachedWebsiteManifest?.backups || []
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
    applySnapshotRestore,
    restoreLocalBackupByDate,
    restoreWebsiteBackupByUrl,
    exportFullBackupJson,
    exportPublicLiveCmsJson,
    exportPublicLiveAnalyticsJson,
    parseImportedBackupFile
  };
})();

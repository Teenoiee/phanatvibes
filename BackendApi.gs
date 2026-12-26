/**
 * พนัสนิคม (PhanatVibes) — Google Apps Script Backend API สำหรับเชื่อมต่อกับ GitHub Pages
 * วางไฟล์นี้เพียงไฟล์เดียวใน Google Apps Script (Code.gs) แล้ว Deploy เป็น Web App
 *
 * ความสามารถ:
 * - GET  ?action=getPublicData  -> ดึงชุดข้อมูลล่าสุดจาก Google Sheets ไปแสดงบนเว็บ GitHub Pages
 * - POST action=registerNewsletter -> บันทึกอีเมลลงทะเบียนรับข่าวสารลงแท็บ "Subscribers"
 * - POST action=verifyAdmin     -> ตรวจสอบรหัสผ่านแอดมิน (3018) และคืนลิงก์ Google Sheet
 * - POST action=getSubscribers  -> ดึงรายชื่ออีเมลทั้งหมด (เฉพาะแอดมิน)
 * - POST action=saveSiteData    -> บันทึกการ เพิ่ม / แก้ไข / ลบ ชุดข้อมูลทั้งหมด (เฉพาะแอดมิน)
 * - POST action=saveSubscribers -> บันทึกการ เพิ่ม / แก้ไข / ลบ รายชื่ออีเมล (เฉพาะแอดมิน)
 * - POST action=resetSiteData   -> คืนค่าชุดข้อมูลเริ่มต้น (เฉพาะแอดมิน)
 */

const DEFAULT_ADMIN_PASSCODE = '3018';
const DEFAULT_RECOVERY_PASSCODE = '/Andkingdom1121';
const SECURITY_ALERT_EMAIL = 'Sirirajyana@gmail.com';
const MAX_ALLOWED_FAILURES = 2;

// [ไม่บังคับ] ใส่ Spreadsheet ID หากต้องการเชื่อมกับ Google Sheet ที่มีอยู่แล้ว
// หากปล่อยว่างไว้ ระบบจะใช้ Sheet ที่ผูกกับสคริปต์ หรือสร้าง "Phanat Nikhom CMS Database" ให้อัตโนมัติ
const SPREADSHEET_ID = '';

const SHEET_NAMES = {
  cmsStore: 'CMS_Store',
  subscribers: 'Subscribers',
  summary: 'CMS_Summary',
  securityAlerts: 'Security_Alerts',
  visitsLog: 'Visits_Log',
  dailyBackups: 'Daily_Backups'
};

const CHUNK_SIZE = 40000;

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * รับคำขอแบบ GET จากเว็บ GitHub Pages
 */
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'getPublicData';

  if (action === 'ping') {
    return jsonResponse_({ ok: true, service: 'PhanatVibes API', time: new Date().toISOString() });
  }

  if (action === 'getPublicData') {
    return jsonResponse_(getPublicSiteData_());
  }

  if (action === 'getVisitStats') {
    return jsonResponse_(getVisitStatsSummary_());
  }

  if (action === 'getBackupBundle') {
    return jsonResponse_(getPublicBackupBundle_());
  }

  return jsonResponse_({ ok: false, error: 'Unknown action: ' + action });
}

/**
 * รับคำขอแบบ POST (Content-Type: text/plain เพื่อหลีกเลี่ยง CORS Preflight)
 */
function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const body = JSON.parse(raw);
    const action = String(body.action || '').trim();
    const passcode = String(body.passcode || '').trim();

    switch (action) {
      case 'registerNewsletter':
        return jsonResponse_(registerNewsletter_(body.record));
      case 'verifyAdmin':
        return jsonResponse_(verifyAdminPasscode_(passcode));
      case 'recoverAdmin':
        return jsonResponse_(recoverAdminAccess_(body.recoveryCode));
      case 'adminSecurityAlert':
        return jsonResponse_(sendAdminSecurityAlert_(body));
      case 'recordVisit':
        return jsonResponse_(recordWebsiteVisit_(body.visit, body.isNewSession));
      case 'saveDailyBackup':
        return jsonResponse_(saveDailyBackupSnapshot_(passcode, body.snapshot));
      case 'getSubscribers':
        return jsonResponse_(getSubscribers_(passcode));
      case 'saveSiteData':
        return jsonResponse_(saveSiteData_(passcode, body.data));
      case 'saveSubscribers':
        return jsonResponse_(saveSubscribers_(passcode, body.subscribers));
      case 'resetSiteData':
        return jsonResponse_(resetSiteData_(passcode));
      default:
        return jsonResponse_({ ok: false, error: 'Unknown POST action: ' + action });
    }
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

/* ==========================================================================
   Helper Functions & Google Sheets Database
   ========================================================================== */

function getAdminPasscode_() {
  const prop = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSCODE');
  return (prop || DEFAULT_ADMIN_PASSCODE).trim();
}

function getRecoveryPasscode_() {
  const prop = PropertiesService.getScriptProperties().getProperty('ADMIN_RECOVERY_PASSCODE');
  return (prop || DEFAULT_RECOVERY_PASSCODE).trim();
}

function isAuthorizedAdmin_(passcode) {
  const p = String(passcode || '').trim();
  return p === getAdminPasscode_() || p === getRecoveryPasscode_();
}

function verifyAdminPasscode_(passcode) {
  const props = PropertiesService.getScriptProperties();
  const locked = props.getProperty('ADMIN_LOCKED') === '1';
  if (locked) {
    return { ok: false, locked: true, error: 'ระบบแอดมินถูกล็อก กรุณาใช้รหัสสำรองในการกู้คืน' };
  }

  const valid = String(passcode || '').trim() === getAdminPasscode_();
  if (valid) {
    props.setProperty('ADMIN_FAILED_ATTEMPTS', '0');
    return {
      ok: true,
      locked: false,
      spreadsheetUrl: getDbSpreadsheetUrlSafe_()
    };
  }

  const fails = (Number(props.getProperty('ADMIN_FAILED_ATTEMPTS')) || 0) + 1;
  props.setProperty('ADMIN_FAILED_ATTEMPTS', String(fails));
  const nowLocked = fails > MAX_ALLOWED_FAILURES;
  if (nowLocked) {
    props.setProperty('ADMIN_LOCKED', '1');
  }

  sendAdminSecurityAlert_({
    alertEmail: SECURITY_ALERT_EMAIL,
    subject: nowLocked
      ? '🚨 [PhanatVibes CRITICAL] ปิดระบบแอดมินชั่วคราว — ผิดพลาดเกิน 2 ครั้ง'
      : '⚠️ [PhanatVibes Security Alert] แจ้งเตือนการละเมิดการเข้าถึงแอดมิน (ครั้งที่ ' + fails + ')',
    message:
      'ตรวจพบการกรอกรหัสผ่านแอดมินไม่ถูกต้อง ครั้งที่ ' +
      fails +
      (nowLocked ? ' — ระบบได้ปิดล็อกแอดมินโดยอัตโนมัติแล้ว ต้องใช้รหัสสำรองเพื่อกู้คืน' : ''),
    event: {
      timestamp: new Date().toISOString(),
      eventType: nowLocked ? 'ADMIN_LOCKED' : 'UNAUTHORIZED_PIN_ATTEMPT',
      attemptNumber: fails,
      locked: nowLocked
    }
  });

  return { ok: false, locked: nowLocked, failedAttempts: fails, spreadsheetUrl: '' };
}

function recoverAdminAccess_(recoveryCode) {
  const props = PropertiesService.getScriptProperties();
  const valid = String(recoveryCode || '').trim() === getRecoveryPasscode_();
  if (!valid) {
    sendAdminSecurityAlert_({
      alertEmail: SECURITY_ALERT_EMAIL,
      subject: '🚨 [PhanatVibes Security Alert] พยายามกู้คืนระบบแอดมินด้วยรหัสสำรองไม่ถูกต้อง',
      message: 'มีการกรอกรหัสสำรองไม่ถูกต้องขณะที่ระบบแอดมินถูกล็อกอยู่',
      event: { timestamp: new Date().toISOString(), eventType: 'RECOVERY_FAILED', locked: true }
    });
    return { ok: false, locked: true };
  }

  props.setProperty('ADMIN_LOCKED', '0');
  props.setProperty('ADMIN_FAILED_ATTEMPTS', '0');
  sendAdminSecurityAlert_({
    alertEmail: SECURITY_ALERT_EMAIL,
    subject: '✅ [PhanatVibes Security] กู้คืนระบบแอดมินสำเร็จด้วยรหัสสำรอง',
    message: 'ระบบแอดมินได้รับการกู้คืนและเปิดใช้งานอีกครั้งด้วยรหัสสำรองแล้ว',
    event: { timestamp: new Date().toISOString(), eventType: 'ADMIN_RECOVERED', locked: false }
  });
  return { ok: true, locked: false, spreadsheetUrl: getDbSpreadsheetUrlSafe_() };
}

function sendAdminSecurityAlert_(body) {
  const recipient = String((body && body.alertEmail) || SECURITY_ALERT_EMAIL).trim() || SECURITY_ALERT_EMAIL;
  const subject = String((body && body.subject) || '⚠️ [PhanatVibes Security Alert] Unauthorized Access Attempt');
  const message = String((body && body.message) || 'Unauthorized admin access attempt detected.');
  const ev = (body && body.event) || {};

  try {
    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      body: message
    });
  } catch (err) {
    // Log even if MailApp quota/permission is unavailable
  }

  try {
    const ss = getDatabaseSpreadsheet_();
    let sheet = ss.getSheetByName(SHEET_NAMES.securityAlerts);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAMES.securityAlerts);
      sheet.getRange(1, 1, 1, 6).setValues([['Timestamp', 'EventType', 'Attempt', 'Locked', 'Device', 'PageURL']]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      ev.timestamp || new Date().toISOString(),
      ev.eventType || 'SECURITY_ALERT',
      ev.attemptNumber || 0,
      ev.locked ? 'YES' : 'NO',
      ev.device || '',
      ev.pageUrl || ''
    ]);
  } catch (err) {
    // ignore sheet write failure
  }

  return { ok: true, recipient: recipient };
}

function recordWebsiteVisit_(visit, isNewSession) {
  try {
    const ss = getDatabaseSpreadsheet_();
    let sheet = ss.getSheetByName(SHEET_NAMES.visitsLog);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAMES.visitsLog);
      sheet.getRange(1, 1, 1, 9).setValues([
        ['Timestamp', 'Date', 'Time', 'Page', 'Language', 'Device', 'Referrer', 'SessionID', 'NewSession']
      ]);
      sheet.setFrozenRows(1);
    }
    const v = visit || {};
    sheet.appendRow([
      v.timestamp || new Date().toISOString(),
      v.date || Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd'),
      v.time || Utilities.formatDate(new Date(), 'Asia/Bangkok', 'HH:mm:ss'),
      v.page || 'index',
      v.lang || 'th',
      v.device || 'Desktop',
      v.referrer || 'Direct',
      v.sessionId || '',
      isNewSession ? 1 : 0
    ]);
    return { ok: true, summary: getVisitStatsSummary_().summary };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function getVisitStatsSummary_() {
  try {
    const ss = getDatabaseSpreadsheet_();
    const sheet = ss.getSheetByName(SHEET_NAMES.visitsLog);
    if (!sheet || sheet.getLastRow() <= 1) {
      return { ok: true, summary: { totalViews: 0, uniqueSessions: 0, daily: {} } };
    }
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 9).getValues();
    const daily = {};
    let totalViews = 0;
    let uniqueSessions = 0;
    rows.forEach((r) => {
      const dateKey = String(r[1] || '').trim();
      if (!dateKey) return;
      totalViews += 1;
      const isNew = Number(r[8]) === 1;
      if (isNew) uniqueSessions += 1;
      if (!daily[dateKey]) {
        daily[dateKey] = {
          views: 0,
          sessions: 0,
          pages: { index: 0, media: 0 },
          langs: { th: 0, en: 0, zh: 0 },
          devices: { Desktop: 0, Mobile: 0, Tablet: 0 }
        };
      }
      const b = daily[dateKey];
      b.views += 1;
      if (isNew) b.sessions += 1;
      const p = String(r[3] || 'index');
      const l = String(r[4] || 'th');
      const d = String(r[5] || 'Desktop');
      b.pages[p] = (b.pages[p] || 0) + 1;
      b.langs[l] = (b.langs[l] || 0) + 1;
      b.devices[d] = (b.devices[d] || 0) + 1;
    });
    return { ok: true, summary: { totalViews: totalViews, uniqueSessions: uniqueSessions, daily: daily } };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function getDatabaseSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();

  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }

  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (err) {
    // Standalone Apps Script
  }

  const savedId = props.getProperty('DB_SPREADSHEET_ID');
  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (err) {
      // recreate below
    }
  }

  const ss = SpreadsheetApp.create('Phanat Nikhom CMS Database');
  props.setProperty('DB_SPREADSHEET_ID', ss.getId());
  ensureDatabaseSheets_(ss);
  return ss;
}

function getDbSpreadsheetUrlSafe_() {
  try {
    return getDatabaseSpreadsheet_().getUrl();
  } catch (err) {
    return '';
  }
}

function ensureDatabaseSheets_(ss) {
  let cmsSheet = ss.getSheetByName(SHEET_NAMES.cmsStore);
  if (!cmsSheet) {
    cmsSheet = ss.insertSheet(SHEET_NAMES.cmsStore);
    cmsSheet.getRange(1, 1, 1, 4).setValues([['DatasetKey', 'ChunkIndex', 'Payload', 'UpdatedAt']]);
    cmsSheet.setFrozenRows(1);
  }

  let subSheet = ss.getSheetByName(SHEET_NAMES.subscribers);
  if (!subSheet) {
    subSheet = ss.insertSheet(SHEET_NAMES.subscribers);
    subSheet.getRange(1, 1, 1, 4).setValues([['SubscribedAt', 'Email', 'Name', 'Interests']]);
    subSheet.setFrozenRows(1);
  }

  let sumSheet = ss.getSheetByName(SHEET_NAMES.summary);
  if (!sumSheet) {
    sumSheet = ss.insertSheet(SHEET_NAMES.summary);
    sumSheet.getRange(1, 1, 1, 3).setValues([['Dataset', 'Count', 'UpdatedAt']]);
    sumSheet.setFrozenRows(1);
  }

  const defaultSheet = ss.getSheetByName('Sheet1') || ss.getSheetByName('ชีต1');
  if (defaultSheet && ss.getSheets().length > 3 && defaultSheet.getLastRow() === 0) {
    try {
      ss.deleteSheet(defaultSheet);
    } catch (err) {
      // ignore
    }
  }

  return { cmsSheet, subSheet, sumSheet };
}

function getPublicSiteData_() {
  try {
    const ss = getDatabaseSpreadsheet_();
    const { cmsSheet } = ensureDatabaseSheets_(ss);
    const lastRow = cmsSheet.getLastRow();
    if (lastRow <= 1) {
      return { ok: true, hasSavedData: false, data: null };
    }

    const rows = cmsSheet.getRange(2, 1, lastRow - 1, 3).getValues();
    const grouped = {};
    rows.forEach((row) => {
      const key = String(row[0] || '').trim();
      const idx = Number(row[1]) || 0;
      const payload = String(row[2] || '');
      if (!key) return;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push({ idx, payload });
    });

    const data = {};
    Object.keys(grouped).forEach((key) => {
      grouped[key].sort((a, b) => a.idx - b.idx);
      const joined = grouped[key].map((item) => item.payload).join('');
      try {
        data[key] = JSON.parse(joined);
      } catch (err) {
        // skip
      }
    });

    const hasKeys = Object.keys(data).length > 0;
    return { ok: true, hasSavedData: hasKeys, data: hasKeys ? data : null };
  } catch (err) {
    return { ok: false, error: err.message, hasSavedData: false, data: null };
  }
}

function saveSiteData_(passcode, dataObj) {
  if (!isAuthorizedAdmin_(passcode)) {
    return { ok: false, error: 'รหัสผ่านแอดมินไม่ถูกต้อง' };
  }
  if (!dataObj || typeof dataObj !== 'object') {
    return { ok: false, error: 'รูปแบบข้อมูลไม่ถูกต้อง' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getDatabaseSpreadsheet_();
    const { cmsSheet, sumSheet } = ensureDatabaseSheets_(ss);
    const now = new Date().toISOString();

    const allowedKeys = [
      'districts',
      'spots',
      'culinaryDirectory',
      'fieldReports',
      'quizQuestions',
      'gallery',
      'socialHighlights',
      'youthReels'
    ];

    const chunkRows = [];
    const summaryRows = [];

    allowedKeys.forEach((key) => {
      if (!Array.isArray(dataObj[key])) return;
      const jsonStr = JSON.stringify(dataObj[key]);
      for (let i = 0; i < jsonStr.length; i += CHUNK_SIZE) {
        chunkRows.push([key, Math.floor(i / CHUNK_SIZE), jsonStr.slice(i, i + CHUNK_SIZE), now]);
      }
      if (jsonStr.length === 0) {
        chunkRows.push([key, 0, '[]', now]);
      }
      summaryRows.push([key, dataObj[key].length, now]);
    });

    cmsSheet.clearContents();
    cmsSheet.getRange(1, 1, 1, 4).setValues([['DatasetKey', 'ChunkIndex', 'Payload', 'UpdatedAt']]);
    if (chunkRows.length > 0) {
      cmsSheet.getRange(2, 1, chunkRows.length, 4).setValues(chunkRows);
    }

    sumSheet.clearContents();
    sumSheet.getRange(1, 1, 1, 3).setValues([['Dataset', 'Count', 'UpdatedAt']]);
    if (summaryRows.length > 0) {
      sumSheet.getRange(2, 1, summaryRows.length, 3).setValues(summaryRows);
    }

    return { ok: true, updatedAt: now, spreadsheetUrl: ss.getUrl() };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function resetSiteData_(passcode) {
  if (!isAuthorizedAdmin_(passcode)) {
    return { ok: false, error: 'รหัสผ่านแอดมินไม่ถูกต้อง' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getDatabaseSpreadsheet_();
    const { cmsSheet, sumSheet } = ensureDatabaseSheets_(ss);
    cmsSheet.clearContents();
    cmsSheet.getRange(1, 1, 1, 4).setValues([['DatasetKey', 'ChunkIndex', 'Payload', 'UpdatedAt']]);
    sumSheet.clearContents();
    sumSheet.getRange(1, 1, 1, 3).setValues([['Dataset', 'Count', 'UpdatedAt']]);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function registerNewsletter_(record) {
  const email = String(record && record.email ? record.email : '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, error: 'รูปแบบอีเมลไม่ถูกต้อง' };
  }

  const name = String(record && record.name ? record.name : '').trim();
  const interests = Array.isArray(record && record.interests) ? record.interests : [];
  const subscribedAt = (record && record.subscribedAt) || new Date().toISOString();

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getDatabaseSpreadsheet_();
    const { subSheet } = ensureDatabaseSheets_(ss);
    const list = readSubscribersList_(subSheet);

    const nextRecord = { email, name, interests, subscribedAt };
    const idx = list.findIndex((s) => s.email.toLowerCase() === email.toLowerCase());
    if (idx >= 0) list[idx] = nextRecord;
    else list.unshift(nextRecord);

    writeSubscribersList_(subSheet, list);
    return { ok: true, record: nextRecord, total: list.length };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function getSubscribers_(passcode) {
  if (!isAuthorizedAdmin_(passcode)) {
    return { ok: false, error: 'รหัสผ่านแอดมินไม่ถูกต้อง', subscribers: [] };
  }
  try {
    const ss = getDatabaseSpreadsheet_();
    const { subSheet } = ensureDatabaseSheets_(ss);
    return { ok: true, subscribers: readSubscribersList_(subSheet) };
  } catch (err) {
    return { ok: false, error: err.message, subscribers: [] };
  }
}

function saveSubscribers_(passcode, subscribersList) {
  if (!isAuthorizedAdmin_(passcode)) {
    return { ok: false, error: 'รหัสผ่านแอดมินไม่ถูกต้อง' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getDatabaseSpreadsheet_();
    const { subSheet } = ensureDatabaseSheets_(ss);
    writeSubscribersList_(subSheet, Array.isArray(subscribersList) ? subscribersList : []);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

function readSubscribersList_(subSheet) {
  const lastRow = subSheet.getLastRow();
  if (lastRow <= 1) return [];
  const rows = subSheet.getRange(2, 1, lastRow - 1, 4).getValues();
  return rows
    .filter((r) => String(r[1] || '').trim() !== '')
    .map((r) => ({
      subscribedAt: String(r[0] || ''),
      email: String(r[1] || '').trim(),
      name: String(r[2] || '').trim(),
      interests: String(r[3] || '')
        .split(' | ')
        .map((x) => x.trim())
        .filter(Boolean)
    }));
}

function writeSubscribersList_(subSheet, list) {
  subSheet.clearContents();
  subSheet.getRange(1, 1, 1, 4).setValues([['SubscribedAt', 'Email', 'Name', 'Interests']]);
  if (list.length > 0) {
    const rows = list.map((s) => [
      s.subscribedAt || new Date().toISOString(),
      String(s.email || '').trim(),
      String(s.name || '').trim(),
      (Array.isArray(s.interests) ? s.interests : []).join(' | ')
    ]);
    subSheet.getRange(2, 1, rows.length, 4).setValues(rows);
  }
}

/* ==========================================================================
   Daily Backup Snapshot & Public Backup Bundle (For GitHub Actions Sync)
   ========================================================================== */

function getPublicBackupBundle_() {
  const cmsRes = getPublicSiteData_();
  const statsRes = getVisitStatsSummary_();
  return {
    ok: true,
    generatedAt: new Date().toISOString(),
    cmsData: cmsRes.ok && cmsRes.hasSavedData ? cmsRes.data : null,
    analytics: statsRes.ok ? statsRes.summary : null
  };
}

function saveDailyBackupSnapshot_(passcode, snapshotObj) {
  if (!isAuthorizedAdmin_(passcode)) {
    return { ok: false, error: 'รหัสผ่านแอดมินไม่ถูกต้อง' };
  }
  return appendDailyBackupToSheet_(snapshotObj || {});
}

function appendDailyBackupToSheet_(snapshotObj) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = getDatabaseSpreadsheet_();
    let sheet = ss.getSheetByName(SHEET_NAMES.dailyBackups);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAMES.dailyBackups);
      sheet.getRange(1, 1, 1, 5).setValues([
        ['BackupDate', 'ChunkIndex', 'Source', 'Payload', 'SavedAt']
      ]);
      sheet.setFrozenRows(1);
    }

    const now = new Date();
    const dateKey =
      (snapshotObj && snapshotObj.backupDate) ||
      Utilities.formatDate(now, 'Asia/Bangkok', 'yyyy-MM-dd');
    const source = (snapshotObj && snapshotObj.source) || 'daily-backup';
    const jsonStr = JSON.stringify(snapshotObj || {});
    const savedAt = now.toISOString();

    // Remove existing rows for the same BackupDate so each date holds latest snapshot
    const lastRow = sheet.getLastRow();
    const keptRows = [];
    if (lastRow > 1) {
      const existing = sheet.getRange(2, 1, lastRow - 1, 5).getValues();
      existing.forEach((r) => {
        if (String(r[0] || '').trim() !== dateKey) keptRows.push(r);
      });
    }

    for (let i = 0; i < jsonStr.length; i += CHUNK_SIZE) {
      keptRows.push([dateKey, Math.floor(i / CHUNK_SIZE), source, jsonStr.slice(i, i + CHUNK_SIZE), savedAt]);
    }

    sheet.clearContents();
    sheet.getRange(1, 1, 1, 5).setValues([
      ['BackupDate', 'ChunkIndex', 'Source', 'Payload', 'SavedAt']
    ]);
    if (keptRows.length > 0) {
      sheet.getRange(2, 1, keptRows.length, 5).setValues(keptRows);
    }

    return { ok: true, backupDate: dateKey, savedAt: savedAt };
  } catch (err) {
    return { ok: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}

/**
 * เรียกฟังก์ชันนี้ครั้งเดียวใน Apps Script เพื่อตั้งเวลาสำรองข้อมูลลง Google Sheets อัตโนมัติทุกคืนเวลา 00:00 น.
 */
function setupDailyBackupTrigger() {
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach((t) => {
    if (t.getHandlerFunction() === 'runScheduledDailyBackup') {
      ScriptApp.deleteTrigger(t);
    }
  });
  ScriptApp.newTrigger('runScheduledDailyBackup')
    .timeBased()
    .everyDays(1)
    .atHour(0)
    .create();
}

function runScheduledDailyBackup() {
  const bundle = getPublicBackupBundle_();
  appendDailyBackupToSheet_({
    schemaVersion: 1,
    backupDate: Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd'),
    createdAt: new Date().toISOString(),
    source: 'gas-midnight-trigger',
    datasets: bundle.cmsData || {},
    analytics: bundle.analytics || { totalViews: 0, uniqueSessions: 0, daily: {} }
  });
}

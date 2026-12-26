/**
 * PhanatVibes — Security Shield, Admin Lockout/Alert Engine & Live Visit Analytics
 * Loaded on both index.html and media.html
 * - Pure-JS SHA-256 verification (works identically over HTTP and HTTPS)
 * - Unauthorized admin attempt email alerts (Sirirajyana@gmail.com) + >2 fail lockout + backup recovery
 * - Inspect / DevTools unauthorized modification & data extraction warning (TH / EN / ZH)
 * - Live website visit counter, interactive SVG analytics chart (7d / 14d / 30d), and UTF-8 CSV exports
 */
(function () {
  "use strict";

  const CFG = window.PHANAT_CONFIG || {};
  const GAS_API_URL = String(CFG.GAS_API_URL || "").trim();
  const ALERT_EMAIL = String(CFG.SECURITY_ALERT_EMAIL || "Sirirajyana@gmail.com").trim();
  const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${encodeURIComponent(ALERT_EMAIL)}`;

  // SHA-256 hex digests (never store raw passcodes in plaintext)
  const ADMIN_PIN_SHA256 = "18c6c376df8c76ea90c0f9eb2c2873ee1cb43d5a37e5281fb242c2b97c26ee04";
  const RECOVERY_KEY_SHA256 = "1313cd46e5c119bc76dcb25bcadf7e5ff4fc152d763f403388c3d73f1eda87ca";
  const MAX_ALLOWED_FAILURES = 2; // Lock admin system when failedAttempts > 2 (3rd failed attempt)

  const KEYS = {
    security: "phanat_admin_security_v1",
    analytics: "phanat_visit_analytics_v1",
    sessionId: "phanat_visit_session_v1"
  };

  /* ========================================================================
     1. Pure-JS SHA-256 (FIPS 180-4, works on both HTTP & HTTPS)
     ======================================================================== */
  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return bytes;
  }

  function sha256Hex(message) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    let H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];

    const bytes = utf8ToBytes(String(message ?? ""));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0x00);
    const highBits = Math.floor(bitLen / 0x100000000);
    const lowBits = bitLen >>> 0;
    bytes.push(
      (highBits >>> 24) & 0xff, (highBits >>> 16) & 0xff, (highBits >>> 8) & 0xff, highBits & 0xff,
      (lowBits >>> 24) & 0xff, (lowBits >>> 16) & 0xff, (lowBits >>> 8) & 0xff, lowBits & 0xff
    );

    const W = new Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    for (let offset = 0; offset < bytes.length; offset += 64) {
      for (let i = 0; i < 16; i++) {
        W[i] =
          ((bytes[offset + i * 4] << 24) |
            (bytes[offset + i * 4 + 1] << 16) |
            (bytes[offset + i * 4 + 2] << 8) |
            bytes[offset + i * 4 + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }

      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0
      ];
    }

    return H.map((v) => v.toString(16).padStart(8, "0")).join("");
  }

  /* ========================================================================
     Helpers
     ======================================================================== */
  function getLang() {
    return (window.PHANAT_I18N && window.PHANAT_I18N.getLang()) || document.documentElement.dataset.lang || "th";
  }

  function pick(th, en, zh) {
    const l = getLang();
    return l === "zh" ? zh : l === "en" ? en : th;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function localDateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function localTimeStr(d = new Date()) {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
  }

  function formatThaiDateTime(iso) {
    try {
      return new Date(iso).toLocaleString("th-TH", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    } catch {
      return iso;
    }
  }

  function detectDevice() {
    const ua = navigator.userAgent || "";
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (window.innerWidth >= 768 && window.innerWidth <= 1024 && "ontouchstart" in window)) {
      return "Tablet";
    }
    if (/Mobi|Android|iPhone|iPod/i.test(ua) || window.innerWidth < 768) {
      return "Mobile";
    }
    return "Desktop";
  }

  function showQuickToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._secTimer);
    toast._secTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  /* ========================================================================
     2. Admin Access Security, Automated Email Alerts & Lockout / Recovery
     ======================================================================== */
  function loadSecurityState() {
    try {
      const raw = localStorage.getItem(KEYS.security);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          failedAttempts: Number(parsed.failedAttempts) || 0,
          locked: Boolean(parsed.locked),
          lockedAt: parsed.lockedAt || null,
          lastAttemptAt: parsed.lastAttemptAt || null,
          alertLogs: Array.isArray(parsed.alertLogs) ? parsed.alertLogs.slice(0, 100) : []
        };
      }
    } catch {
      /* ignore */
    }
    return {
      failedAttempts: 0,
      locked: false,
      lockedAt: null,
      lastAttemptAt: null,
      alertLogs: []
    };
  }

  function saveSecurityState(st) {
    try {
      localStorage.setItem(KEYS.security, JSON.stringify(st));
    } catch {
      /* ignore */
    }
  }

  async function dispatchEmailAlert(eventPayload) {
    const nowTh = formatThaiDateTime(eventPayload.timestamp);
    const isLockout = eventPayload.eventType === "ADMIN_LOCKED";
    const isRecovery = eventPayload.eventType === "ADMIN_RECOVERED";
    const isFailedRecovery = eventPayload.eventType === "RECOVERY_FAILED";

    const subject = isLockout
      ? "🚨 [PhanatVibes CRITICAL] ปิดระบบแอดมินชั่วคราว — มีการพยายามเข้าถึงผิดพลาดเกิน 2 ครั้ง"
      : isRecovery
      ? "✅ [PhanatVibes Security] กู้คืนระบบแอดมินสำเร็จด้วยรหัสสำรอง"
      : isFailedRecovery
      ? "🚨 [PhanatVibes Security Alert] ตรวจพบการกรอกรหัสสำรองกู้คืนระบบแอดมินไม่ถูกต้อง"
      : `⚠️ [PhanatVibes Security Alert] แจ้งเตือนการละเมิดการเข้าถึงระบบแอดมิน (ครั้งที่ ${eventPayload.attemptNumber})`;

    const bodyMessage = isLockout
      ? `ระบบแจ้งเตือนความปลอดภัยอัตโนมัติ (PhanatVibes พนัสนิคม)\n\nตรวจพบการพยายามกรอกรหัสผ่านผู้ดูแลระบบไม่ถูกต้องเกิน 2 ครั้ง (ครั้งที่ ${eventPayload.attemptNumber}) ระบบได้ทำการปิดล็อกการเข้าถึงแอดมินโดยอัตโนมัติแล้ว จะไม่สามารถเข้าสู่ระบบได้จนกว่าจะใช้รหัสสำรองในการกู้คืน\n\nวันและเวลา: ${nowTh}\nหน้าเว็บไซต์: ${eventPayload.pageUrl}\nอุปกรณ์/เบราว์เซอร์: ${eventPayload.device} (${eventPayload.userAgent})`
      : isRecovery
      ? `ระบบแจ้งเตือนความปลอดภัยอัตโนมัติ (PhanatVibes พนัสนิคม)\n\nมีการใช้รหัสสำรองเพื่อกู้คืนและปลดล็อกระบบแอดมินเรียบร้อยแล้ว\n\nวันและเวลา: ${nowTh}\nหน้าเว็บไซต์: ${eventPayload.pageUrl}\nอุปกรณ์/เบราว์เซอร์: ${eventPayload.device}`
      : isFailedRecovery
      ? `ระบบแจ้งเตือนความปลอดภัยอัตโนมัติ (PhanatVibes พนัสนิคม)\n\nตรวจพบการพยายามกรอกรหัสสำรองกู้คืนระบบแอดมินไม่ถูกต้อง ขณะที่ระบบถูกล็อกอยู่\n\nวันและเวลา: ${nowTh}\nหน้าเว็บไซต์: ${eventPayload.pageUrl}\nอุปกรณ์/เบราว์เซอร์: ${eventPayload.device}`
      : `ระบบแจ้งเตือนความปลอดภัยอัตโนมัติ (PhanatVibes พนัสนิคม)\n\nตรวจพบการละเมิดการเข้าถึงระบบผู้ดูแล (กรอกรหัสผ่านแอดมินไม่ถูกต้อง ครั้งที่ ${eventPayload.attemptNumber})\nหากไม่ใช่ผู้ดูแลระบบที่ได้รับอนุญาต กรุณาตรวจสอบทันที (ระบบจะปิดล็อกอัตโนมัติหากผิดพลาดเกิน 2 ครั้ง)\n\nวันและเวลา: ${nowTh}\nหน้าเว็บไซต์: ${eventPayload.pageUrl}\nอุปกรณ์/เบราว์เซอร์: ${eventPayload.device} (${eventPayload.userAgent})`;

    const results = [];

    // Channel 1: Google Apps Script Backend MailApp (if GAS_API_URL is configured)
    if (GAS_API_URL) {
      try {
        const res = await fetch(GAS_API_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "adminSecurityAlert",
            alertEmail: ALERT_EMAIL,
            subject,
            message: bodyMessage,
            event: eventPayload
          }),
          redirect: "follow"
        });
        const data = await res.json().catch(() => ({}));
        if (data && data.ok) {
          results.push("GAS_MailApp");
        }
      } catch {
        /* continue to fallback */
      }
    }

    // Channel 2: Direct AJAX Email Notification (FormSubmit -> Sirirajyana@gmail.com)
    // Skip outbound third-party call only when running strictly on local QA loopback if desired?
    // Actually only send to FormSubmit when NOT on 127.0.0.1/localhost so QA tests don't spam the user's inbox,
    // while real domain (phanatvibes.com / github.io) ALWAYS sends automatically!
    const isLocalLoopback =
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost" ||
      window.location.protocol === "file:";

    if (!isLocalLoopback) {
      try {
        const res = await fetch(FORMSUBMIT_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            _subject: subject,
            _template: "table",
            _captcha: "false",
            Alert_Type: eventPayload.eventType,
            Attempt_Number: String(eventPayload.attemptNumber),
            Admin_Status: eventPayload.locked ? "LOCKED (Disabled until Recovery Key)" : "ACTIVE_WARNING",
            Timestamp_TH: nowTh,
            Page_URL: eventPayload.pageUrl,
            Device: eventPayload.device,
            User_Agent: eventPayload.userAgent,
            Message: bodyMessage
          })
        });
        if (res.ok) {
          results.push("AutoEmail_FormSubmit");
        }
      } catch {
        /* network offline; still recorded in audit log */
      }
    } else {
      results.push("LocalPreview_Simulated");
    }

    return {
      sent: results.length > 0,
      channels: results,
      recipient: ALERT_EMAIL,
      subject
    };
  }

  const SecurityAPI = {
    ALERT_EMAIL,
    MAX_ALLOWED_FAILURES,
    sha256Hex,
    getState: loadSecurityState,
    isLocked() {
      return loadSecurityState().locked;
    },
    verifyAdminPin(pin) {
      return sha256Hex(String(pin ?? "").trim()) === ADMIN_PIN_SHA256;
    },
    verifyRecoveryKey(key) {
      return sha256Hex(String(key ?? "").trim()) === RECOVERY_KEY_SHA256;
    },
    recordFailedPin(meta = {}) {
      const st = loadSecurityState();
      st.failedAttempts += 1;
      const now = new Date().toISOString();
      st.lastAttemptAt = now;
      const justLocked = !st.locked && st.failedAttempts > MAX_ALLOWED_FAILURES;
      if (st.failedAttempts > MAX_ALLOWED_FAILURES) {
        st.locked = true;
        if (!st.lockedAt) st.lockedAt = now;
      }

      const eventPayload = {
        id: `sec-${Date.now().toString(36)}`,
        timestamp: now,
        eventType: st.locked ? "ADMIN_LOCKED" : "UNAUTHORIZED_PIN_ATTEMPT",
        attemptNumber: st.failedAttempts,
        locked: st.locked,
        alertEmail: ALERT_EMAIL,
        emailStatus: "sending",
        pageUrl: window.location.href,
        device: detectDevice(),
        userAgent: (navigator.userAgent || "").slice(0, 180),
        note: meta.note || ""
      };

      st.alertLogs.unshift(eventPayload);
      st.alertLogs = st.alertLogs.slice(0, 100);
      saveSecurityState(st);

      // Automatic email alert on 1st failure and every subsequent failure / lockout
      const alertPromise = dispatchEmailAlert(eventPayload).then((res) => {
        const latest = loadSecurityState();
        const found = latest.alertLogs.find((item) => item.id === eventPayload.id);
        if (found) {
          found.emailStatus = res.sent ? `sent (${res.channels.join(", ")})` : "recorded_offline";
          saveSecurityState(latest);
        }
        return res;
      });

      return { state: st, justLocked, alertPromise };
    },
    recordSuccessfulLogin() {
      const st = loadSecurityState();
      st.failedAttempts = 0;
      st.locked = false;
      st.lockedAt = null;
      st.lastAttemptAt = new Date().toISOString();
      saveSecurityState(st);
      return st;
    },
    recordRecoveryAttempt(isValid) {
      const st = loadSecurityState();
      const now = new Date().toISOString();
      st.lastAttemptAt = now;

      if (isValid) {
        st.failedAttempts = 0;
        st.locked = false;
        st.lockedAt = null;
      }

      const eventPayload = {
        id: `rec-${Date.now().toString(36)}`,
        timestamp: now,
        eventType: isValid ? "ADMIN_RECOVERED" : "RECOVERY_FAILED",
        attemptNumber: st.failedAttempts,
        locked: st.locked,
        alertEmail: ALERT_EMAIL,
        emailStatus: "sending",
        pageUrl: window.location.href,
        device: detectDevice(),
        userAgent: (navigator.userAgent || "").slice(0, 180)
      };

      st.alertLogs.unshift(eventPayload);
      st.alertLogs = st.alertLogs.slice(0, 100);
      saveSecurityState(st);

      const alertPromise = dispatchEmailAlert(eventPayload).then((res) => {
        const latest = loadSecurityState();
        const found = latest.alertLogs.find((item) => item.id === eventPayload.id);
        if (found) {
          found.emailStatus = res.sent ? `sent (${res.channels.join(", ")})` : "recorded_offline";
          saveSecurityState(latest);
        }
        return res;
      });

      return { state: st, unlocked: isValid, alertPromise };
    },
    clearLogs() {
      const st = loadSecurityState();
      st.alertLogs = [];
      saveSecurityState(st);
      return st;
    }
  };

  /* ========================================================================
     3. DevTools / Inspect Unauthorized Modification & Extraction Warning
     ======================================================================== */
  function printConsoleSecurityBanner() {
    try {
      console.log(
        "%c⛔ หยุด! แจ้งเตือนความปลอดภัย — PhanatVibes พนัสนิคม",
        "color:#ffffff;background:#b9312a;font-size:20px;font-weight:800;padding:8px 16px;border-radius:8px;"
      );
      console.log(
        "%c⚠️ ไม่อนุญาตให้แก้ไขโค้ด ปรับเปลี่ยนระบบ หรือดึงข้อมูลใด ๆ โดยไม่ได้รับอนุญาต\n" +
          "Unauthorized modification, tampering, or data extraction from this website is strictly prohibited.\n" +
          "严禁未经授权擅自修改网页代码、篡改系统功能或抓取本网站任何数据。",
        "color:#b9312a;font-size:13px;font-weight:700;line-height:1.6;"
      );
      console.log(
        "%cPhanatVibes Security Monitor Active • Unauthorized admin attempts are logged & reported to Sirirajyana@gmail.com",
        "color:#6e6e73;font-size:11px;"
      );
    } catch {
      /* ignore console restrictions */
    }
  }

  function getInspectWarningCopy() {
    return {
      badge: pick("⛔ แจ้งเตือนความปลอดภัยระบบ", "⛔ SYSTEM SECURITY WARNING", "⛔ 系统安全警告"),
      title: pick(
        "ไม่อนุญาตให้แก้ไขหรือดึงข้อมูลโดยไม่ได้รับอนุญาต",
        "Unauthorized Modification & Data Extraction Prohibited",
        "严禁未经授权修改代码或抓取数据"
      ),
      lead: pick(
        "ระบบตรวจพบการเข้าใช้งานเครื่องมือตรวจสอบหน้าเว็บ (Inspect / Developer Tools)",
        "Browser inspection tools (Inspect / Developer Tools) have been detected.",
        "系统检测到您正在尝试打开网页检查工具（Inspect / 开发者工具）。"
      ),
      body: pick(
        "การแก้ไขโค้ด การดัดแปลงองค์ประกอบหน้าเว็บ การแทรกแซงระบบแอดมิน หรือการดึงข้อมูลใด ๆ จากเว็บไซต์พนัสนิคม (PhanatVibes) โดยไม่ได้รับอนุญาต ถือเป็นการกระทำที่ไม่ได้รับอนุญาต",
        "Modifying source code, tampering with page elements, bypassing admin controls, or extracting/scraping any data from PhanatVibes without explicit authorization is strictly prohibited.",
        "未经明确授权，严禁擅自修改页面源代码、篡改页面内容、干预管理员系统或抓取帕那尼空（PhanatVibes）网站的任何数据。"
      ),
      note: pick(
        "หมายเหตุ: สำหรับภาพถ่ายในหน้า “คลังภาพ/วิดีโอ” ประชาชนทั่วไปสามารถกดดาวน์โหลดนำไปใช้งานได้ฟรีอย่างถูกต้องตามเงื่อนไข โดยระบุเครดิต “ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ”",
        "Note: Public photographs in the Photos & Videos Archive are freely available via the official download button with proper credit to SEED Thailand Youth Network & Baan San Jai.",
        "提示：开放“影像与图库”中的公开照片均可通过官方下载按钮按署名要求免费使用。"
      ),
      btnAck: pick("รับทราบและปิดหน้าต่าง", "I Understand & Close", "我已了解并关闭"),
      toastRightClick: pick(
        "⚠️ แจ้งเตือนความปลอดภัย: ไม่อนุญาตให้แก้ไขหรือดึงข้อมูลจาก Inspect โดยไม่ได้รับอนุญาต",
        "⚠️ Security Notice: Unauthorized modification or data extraction via Inspect is prohibited.",
        "⚠️ 安全提示：严禁未经授权通过网页检查（Inspect）修改或抓取数据。"
      )
    };
  }

  let inspectDialogEl = null;
  let lastInspectPopupAt = 0;
  let devToolsWasOpen = false;

  function ensureInspectDialog() {
    if (inspectDialogEl && document.body.contains(inspectDialogEl)) return inspectDialogEl;
    let dlg = document.getElementById("inspect-warning-dialog");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "inspect-warning-dialog";
      dlg.className = "app-dialog inspect-warning-dialog";
      dlg.setAttribute("aria-labelledby", "inspect-warning-title");
      dlg.innerHTML = `
        <div class="dialog-head inspect-warning-head">
          <h3 id="inspect-warning-title"></h3>
          <button type="button" class="dialog-close" data-close-inspect aria-label="Close">&times;</button>
        </div>
        <div class="dialog-body inspect-warning-body">
          <div class="inspect-warning-badge" id="inspect-warning-badge"></div>
          <p class="inspect-warning-lead" id="inspect-warning-lead"></p>
          <p class="inspect-warning-desc" id="inspect-warning-desc"></p>
          <div class="inspect-warning-note" id="inspect-warning-note"></div>
          <div class="inspect-warning-actions">
            <button type="button" class="btn btn-navy btn-sm" id="inspect-warning-ack" data-close-inspect></button>
          </div>
        </div>
      `;
      document.body.appendChild(dlg);
      dlg.querySelectorAll("[data-close-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => dlg.close());
      });
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      });
    }
    inspectDialogEl = dlg;
    updateInspectDialogText();
    return dlg;
  }

  function updateInspectDialogText() {
    const dlg = inspectDialogEl || document.getElementById("inspect-warning-dialog");
    if (!dlg) return;
    const copy = getInspectWarningCopy();
    const set = (id, text) => {
      const el = dlg.querySelector(`#${id}`);
      if (el) el.textContent = text;
    };
    set("inspect-warning-title", copy.title);
    set("inspect-warning-badge", copy.badge);
    set("inspect-warning-lead", copy.lead);
    set("inspect-warning-desc", copy.body);
    set("inspect-warning-note", copy.note);
    set("inspect-warning-ack", copy.btnAck);
  }

  function showInspectWarning(reason, force = false) {
    const now = Date.now();
    if (!force && now - lastInspectPopupAt < 4000) return;
    lastInspectPopupAt = now;
    printConsoleSecurityBanner();
    const dlg = ensureInspectDialog();
    updateInspectDialogText();
    if (!dlg.open) {
      try {
        dlg.showModal();
      } catch {
        showQuickToast(getInspectWarningCopy().toastRightClick);
      }
    }
  }

  function initInspectShield() {
    printConsoleSecurityBanner();

    // 1. Detect common Inspect / DevTools / View-Source keyboard shortcuts
    document.addEventListener(
      "keydown",
      (e) => {
        const key = String(e.key || "").toUpperCase();
        const isF12 = key === "F12";
        const isCtrlShiftInspect = e.ctrlKey && e.shiftKey && (key === "I" || key === "J" || key === "C");
        const isMacInspect = e.metaKey && e.altKey && (key === "I" || key === "J" || key === "C");
        const isViewSource = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && key === "U";

        if (isF12 || isCtrlShiftInspect || isMacInspect || isViewSource) {
          e.preventDefault();
          showInspectWarning("shortcut", true);
        }
      },
      true
    );

    // 2. Right-click context menu: surface clear security warning toast + console notice
    document.addEventListener("contextmenu", () => {
      printConsoleSecurityBanner();
      showQuickToast(getInspectWarningCopy().toastRightClick);
    });

    // 3. Detect docked DevTools panel opening using baseline delta (zero false positives on sidebars/zoom)
    let baseWidthGap = Math.max(0, window.outerWidth - window.innerWidth);
    let baseHeightGap = Math.max(0, window.outerHeight - window.innerHeight);

    const checkDockedDevTools = () => {
      if (window.outerWidth <= 0 || window.outerHeight <= 0) return;
      const widthGap = Math.max(0, window.outerWidth - window.innerWidth);
      const heightGap = Math.max(0, window.outerHeight - window.innerHeight);

      // Update baseline downward if user closed a sidebar or maximized viewport
      if (widthGap < baseWidthGap) baseWidthGap = widthGap;
      if (heightGap < baseHeightGap) baseHeightGap = heightGap;

      const deltaW = widthGap - baseWidthGap;
      const deltaH = heightGap - baseHeightGap;
      const isOpen = deltaW > 180 || deltaH > 180;

      if (isOpen && !devToolsWasOpen) {
        devToolsWasOpen = true;
        showInspectWarning("devtools_docked");
      } else if (!isOpen) {
        devToolsWasOpen = false;
      }
    };

    window.addEventListener("resize", checkDockedDevTools, { passive: true });
    setInterval(checkDockedDevTools, 2000);
  }

  SecurityAPI.showInspectWarning = showInspectWarning;
  SecurityAPI.updateInspectDialogText = updateInspectDialogText;

  /* ========================================================================
     4. Website Visit Analytics, Interactive SVG Graph & CSV Export
     ======================================================================== */
  function loadAnalytics() {
    try {
      const raw = localStorage.getItem(KEYS.analytics);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          totalViews: Number(parsed.totalViews) || 0,
          uniqueSessions: Number(parsed.uniqueSessions) || 0,
          daily: parsed.daily && typeof parsed.daily === "object" ? parsed.daily : {},
          logs: Array.isArray(parsed.logs) ? parsed.logs.slice(0, 1500) : []
        };
      }
    } catch {
      /* ignore */
    }
    return {
      totalViews: 0,
      uniqueSessions: 0,
      daily: {},
      logs: []
    };
  }

  function saveAnalytics(store) {
    try {
      localStorage.setItem(KEYS.analytics, JSON.stringify(store));
    } catch {
      /* ignore */
    }
  }

  function getOrCreateSession() {
    try {
      const existing = sessionStorage.getItem(KEYS.sessionId);
      if (existing) return { id: existing, isNew: false };
      const id = `S-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      sessionStorage.setItem(KEYS.sessionId, id);
      return { id, isNew: true };
    } catch {
      return { id: `S-${Date.now().toString(36)}`, isNew: true };
    }
  }

  function detectPageName() {
    if (document.getElementById("media-video-grid") || /media\.html/i.test(window.location.pathname)) {
      return "media";
    }
    if (document.getElementById("news-grid") || /news\.html/i.test(window.location.pathname)) {
      return "news";
    }
    return "index";
  }

  function detectReferrerLabel() {
    try {
      if (!document.referrer) return "Direct";
      const u = new URL(document.referrer);
      if (u.host === window.location.host) return "Internal";
      return u.hostname || "Direct";
    } catch {
      return "Direct";
    }
  }

  let analyticsRangeDays = 7;
  let cloudTotals = null;

  function recordCurrentVisit() {
    const store = loadAnalytics();
    const now = new Date();
    const dateKey = localDateKey(now);
    const timeStr = localTimeStr(now);
    const page = detectPageName();
    const langCode = getLang();
    const device = detectDevice();
    const referrer = detectReferrerLabel();
    const sess = getOrCreateSession();

    store.totalViews += 1;
    if (sess.isNew) store.uniqueSessions += 1;

    if (!store.daily[dateKey]) {
      store.daily[dateKey] = {
        views: 0,
        sessions: 0,
        pages: { index: 0, media: 0 },
        langs: { th: 0, en: 0, zh: 0 },
        devices: { Desktop: 0, Mobile: 0, Tablet: 0 }
      };
    }

    const bucket = store.daily[dateKey];
    bucket.views += 1;
    if (sess.isNew) bucket.sessions += 1;
    bucket.pages = bucket.pages || { index: 0, media: 0 };
    bucket.pages[page] = (bucket.pages[page] || 0) + 1;
    bucket.langs = bucket.langs || { th: 0, en: 0, zh: 0 };
    bucket.langs[langCode] = (bucket.langs[langCode] || 0) + 1;
    bucket.devices = bucket.devices || { Desktop: 0, Mobile: 0, Tablet: 0 };
    bucket.devices[device] = (bucket.devices[device] || 0) + 1;

    const entry = {
      timestamp: now.toISOString(),
      date: dateKey,
      time: timeStr,
      page,
      lang: langCode,
      device,
      referrer,
      sessionId: sess.id
    };

    store.logs.unshift(entry);
    if (store.logs.length > 1500) store.logs = store.logs.slice(0, 1500);
    saveAnalytics(store);

    // Real-time global visit recording to Cloudflare D1 / Cloud API
    if (GAS_API_URL) {
      fetch(GAS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "recordVisit", visit: entry, isNewSession: sess.isNew }),
        redirect: "follow"
      })
        .then((r) => r.json())
        .then((res) => {
          if (res && res.ok && res.summary) {
            cloudTotals = res.summary;
            renderAnalyticsDashboard();
          }
        })
        .catch(() => {
          /* fallback cleanly to local analytics if offline */
        });
    }

    return store;
  }

  let heartbeatTimer = null;
  function startRealtimeSync() {
    if (!GAS_API_URL || heartbeatTimer) return;
    const pollNow = () => {
      if (document.visibilityState && document.visibilityState !== "visible") return;
      const sess = getOrCreateSession();
      fetch(GAS_API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "heartbeat",
          sessionId: sess.id,
          page: detectPageName(),
          lang: getLang(),
          device: detectDevice()
        }),
        redirect: "follow"
      })
        .then((r) => r.json())
        .then((res) => {
          if (res && res.ok && res.summary) {
            cloudTotals = res.summary;
            renderAnalyticsDashboard();
          }
        })
        .catch(() => {
          /* ignore transient network hiccup */
        });
    };
    heartbeatTimer = setInterval(pollNow, 15000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") pollNow();
    });
  }

  function getSeriesForRange(store, days) {
    const today = new Date();
    const useCloudAuthoritative = Boolean(cloudTotals && cloudTotals.source === "cloudflare-d1-realtime");
    const list = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = localDateKey(d);
      const cloudDay = cloudTotals?.daily?.[key];
      const localDay = store.daily[key];
      // When Cloudflare D1 real-time cloud DB is connected, use exact global D1 counts so ALL devices match 100%
      const bucket = useCloudAuthoritative
        ? cloudDay || null
        : cloudDay && cloudDay.views >= (localDay?.views || 0)
        ? cloudDay
        : localDay;

      list.push({
        date: key,
        shortLabel: `${d.getDate()}/${d.getMonth() + 1}`,
        views: bucket ? Number(bucket.views) || 0 : 0,
        sessions: bucket ? Number(bucket.sessions) || 0 : 0,
        pages: bucket?.pages || { index: 0, media: 0 },
        langs: bucket?.langs || { th: 0, en: 0, zh: 0 },
        devices: bucket?.devices || { Desktop: 0, Mobile: 0, Tablet: 0 }
      });
    }
    return list;
  }

  function renderAnalyticsDashboard() {
    const root = document.getElementById("visitor-analytics-dashboard");
    if (!root) return;

    const store = loadAnalytics();
    const todayKey = localDateKey(new Date());
    const series = getSeriesForRange(store, analyticsRangeDays);

    const isCloudLive = Boolean(cloudTotals && cloudTotals.source === "cloudflare-d1-realtime");
    const totalViews = isCloudLive ? Number(cloudTotals.totalViews) || 0 : Math.max(store.totalViews, Number(cloudTotals?.totalViews) || 0);
    const totalSessions = isCloudLive
      ? Number(cloudTotals.uniqueSessions) || 0
      : Math.max(store.uniqueSessions, Number(cloudTotals?.uniqueSessions) || 0);
    const onlineNow = isCloudLive ? Math.max(1, Number(cloudTotals.onlineNow) || 1) : 1;
    const todayViews = series[series.length - 1]?.views || 0;

    // Aggregate page & language & device totals across all recorded dates
    const langTotals = { th: 0, en: 0, zh: 0 };
    const pageTotals = { index: 0, media: 0 };
    const deviceTotals = { Desktop: 0, Mobile: 0, Tablet: 0 };

    const allDays = isCloudLive ? cloudTotals.daily || {} : cloudTotals?.daily || store.daily;
    Object.values(allDays).forEach((b) => {
      if (!b) return;
      langTotals.th += Number(b.langs?.th) || 0;
      langTotals.en += Number(b.langs?.en) || 0;
      langTotals.zh += Number(b.langs?.zh) || 0;
      pageTotals.index += Number(b.pages?.index) || 0;
      pageTotals.media += Number(b.pages?.media) || 0;
      deviceTotals.Desktop += Number(b.devices?.Desktop) || 0;
      deviceTotals.Mobile += Number(b.devices?.Mobile) || 0;
      deviceTotals.Tablet += Number(b.devices?.Tablet) || 0;
    });

    const langSum = Math.max(1, langTotals.th + langTotals.en + langTotals.zh);
    const thPct = Math.round((langTotals.th / langSum) * 100);
    const enPct = Math.round((langTotals.en / langSum) * 100);
    const zhPct = Math.max(0, 100 - thPct - enPct);

    const maxViews = Math.max(4, ...series.map((d) => d.views));
    const yTicks = 4;
    const stepVal = Math.ceil(maxViews / yTicks);
    const yMax = stepVal * yTicks;

    // SVG dimensions
    const svgW = 860;
    const svgH = 270;
    const padL = 46;
    const padR = 20;
    const padT = 24;
    const padB = 40;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const slotW = plotW / series.length;
    const barW = Math.min(36, Math.max(10, slotW * 0.52));

    const gridLines = [];
    for (let i = 0; i <= yTicks; i++) {
      const val = i * stepVal;
      const y = padT + plotH - (val / yMax) * plotH;
      gridLines.push(`
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${svgW - padR}" y2="${y.toFixed(1)}" stroke="rgba(16,38,58,0.1)" stroke-dasharray="${i === 0 ? "" : "4 4"}" />
        <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#6e6e73" font-size="11" font-weight="600">${val}</text>
      `);
    }

    const linePoints = [];
    const barEls = series.map((item, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const barH = item.views > 0 ? Math.max(6, (item.views / yMax) * plotH) : 2;
      const y = padT + plotH - barH;
      const sessY = padT + plotH - (item.sessions / yMax) * plotH;
      linePoints.push(`${cx.toFixed(1)},${sessY.toFixed(1)}`);

      const isToday = item.date === todayKey;
      const showLabel = analyticsRangeDays <= 14 || idx % 3 === 0 || idx === series.length - 1;

      return `
        <g class="analytics-bar-group" data-bar-idx="${idx}" tabindex="0" role="button" aria-label="${escapeHtml(item.date)}: ${item.views} views">
          <rect class="analytics-bar-hit" x="${(cx - slotW / 2).toFixed(1)}" y="${padT}" width="${slotW.toFixed(1)}" height="${plotH + 22}" fill="transparent" />
          <rect
            class="analytics-bar${isToday ? " is-today" : ""}"
            x="${(cx - barW / 2).toFixed(1)}"
            y="${y.toFixed(1)}"
            width="${barW.toFixed(1)}"
            height="${barH.toFixed(1)}"
            rx="6"
            fill="${isToday ? "url(#pvBarTodayGrad)" : "url(#pvBarGrad)"}"
          />
          ${
            item.views > 0
              ? `<text x="${cx.toFixed(1)}" y="${Math.max(14, y - 6).toFixed(1)}" text-anchor="middle" fill="${isToday ? "#b9312a" : "#1d1d1f"}" font-size="11" font-weight="700">${item.views}</text>`
              : ""
          }
          ${
            showLabel
              ? `<text x="${cx.toFixed(1)}" y="${svgH - 14}" text-anchor="middle" fill="${isToday ? "#1d1d1f" : "#6e6e73"}" font-size="11" font-weight="${isToday ? "700" : "500"}">${escapeHtml(item.shortLabel)}</text>`
              : ""
          }
        </g>
      `;
    });

    const sessionDots = series
      .map((item, idx) => {
        const cx = padL + slotW * idx + slotW / 2;
        const sy = padT + plotH - (item.sessions / yMax) * plotH;
        return `<circle cx="${cx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${item.sessions > 0 ? 4 : 2.5}" fill="#2E5E44" stroke="#ffffff" stroke-width="1.8" pointer-events="none" />`;
      })
      .join("");

    const latestVisit = (isCloudLive && cloudTotals.logs && cloudTotals.logs[0]) || store.logs[0];
    const latestStr = latestVisit ? `${latestVisit.date} ${latestVisit.time}` : "-";
    const backupInfo = window.PHANAT_BACKUP ? window.PHANAT_BACKUP.getBackupSummaryInfo() : null;
    const backupText = backupInfo
      ? pick(
          `🛡️ สำรองข้อมูลรายวันอัตโนมัติ • ล่าสุด ${backupInfo.latestDate} (บนเว็บ ${backupInfo.websiteCount} / ในเครื่อง ${backupInfo.localCount} ชุด)`,
          `🛡️ Daily Auto-Backup Active • Latest ${backupInfo.latestDate} (${backupInfo.websiteCount} site / ${backupInfo.localCount} local)`,
          `🛡️ 每日自动备份已开启 • 最新 ${backupInfo.latestDate}（站点 ${backupInfo.websiteCount} / 本地 ${backupInfo.localCount} 份）`
        )
      : "";

    const syncPillHtml = isCloudLive
      ? `<span class="analytics-cloud-pill is-live"><span class="analytics-live-dot" aria-hidden="true"></span>${escapeHtml(
          pick(
            `เรียลไทม์ทุกอุปกรณ์ (Cloudflare D1) • กำลังออนไลน์ ${onlineNow} คน`,
            `Global Real-Time (Cloudflare D1) • ${onlineNow} Online Now`,
            `全球实时同步 (Cloudflare D1) • 当前在线 ${onlineNow} 人`
          )
        )}</span>`
      : `<span class="analytics-cloud-pill">${escapeHtml(
          pick("⏳ กำลังเชื่อมต่อฐานข้อมูลเรียลไทม์...", "⏳ Connecting to real-time database...", "⏳ 正在连接实时数据库...")
        )}</span>`;

    root.innerHTML = `
      <div class="analytics-live-strip">
        ${syncPillHtml}
      </div>

      <div class="analytics-kpi-grid">
        <div class="analytics-kpi-card">
          <span class="analytics-kpi-label">${escapeHtml(pick("ยอดเข้าชมสะสมทั้งหมด (ทุกเครื่อง)", "Global Total Page Views", "全站累计总访问量"))}</span>
          <strong class="analytics-kpi-value">${totalViews.toLocaleString()}</strong>
          <span class="analytics-kpi-sub">${escapeHtml(
            isCloudLive
              ? pick("ฐานข้อมูลกลางเรียลไทม์ ตรงกันทุกอุปกรณ์", "Synced live across all devices", "跨设备全球实时一致统计")
              : pick("นับอัตโนมัติทุกครั้งที่เปิดรับชม", "Tracked automatically on every visit", "每次访问自动实时累计")
          )}</span>
        </div>
        <div class="analytics-kpi-card">
          <span class="analytics-kpi-label">${escapeHtml(pick("ยอดเข้าชมวันนี้", "Today’s Views", "今日访问量"))}</span>
          <strong class="analytics-kpi-value is-accent">${todayViews.toLocaleString()}</strong>
          <span class="analytics-kpi-sub">${escapeHtml(todayKey)} • ${escapeHtml(pick(`ออนไลน์ขณะนี้ ${onlineNow} คน`, `${onlineNow} online now`, `当前在线 ${onlineNow} 人`))}</span>
        </div>
        <div class="analytics-kpi-card">
          <span class="analytics-kpi-label">${escapeHtml(pick("จำนวนเซสชันผู้เข้าชม", "Unique Sessions", "独立访问会话"))}</span>
          <strong class="analytics-kpi-value is-jade">${totalSessions.toLocaleString()}</strong>
          <span class="analytics-kpi-sub">${escapeHtml(pick(`หน้าหลัก ${pageTotals.index} • คลังสื่อ ${pageTotals.media}`, `Home ${pageTotals.index} • Media ${pageTotals.media}`, `首页 ${pageTotals.index} • 图库 ${pageTotals.media}`))}</span>
        </div>
        <div class="analytics-kpi-card">
          <span class="analytics-kpi-label">${escapeHtml(pick("สัดส่วนภาษาที่รับชม", "Language Share", "访客语言占比"))}</span>
          <div class="analytics-lang-bars" aria-label="Language distribution">
            <span class="lang-seg seg-th" style="width:${thPct}%"></span>
            <span class="lang-seg seg-en" style="width:${enPct}%"></span>
            <span class="lang-seg seg-zh" style="width:${zhPct}%"></span>
          </div>
          <div class="analytics-lang-legend">
            <span>🇹🇭 TH ${thPct}%</span>
            <span>🇬🇧 EN ${enPct}%</span>
            <span>🇨🇳 中文 ${zhPct}%</span>
          </div>
        </div>
      </div>

      <div class="analytics-chart-card">
        <div class="analytics-chart-toolbar">
          <div class="analytics-chart-legend">
            <span class="legend-item"><i class="legend-dot dot-views"></i> ${escapeHtml(pick("ยอดเข้าชมรายวัน (ครั้ง)", "Daily Page Views", "每日页面浏览量"))}</span>
            <span class="legend-item"><i class="legend-dot dot-sessions"></i> ${escapeHtml(pick("จำนวนเซสชัน (Sessions)", "Unique Sessions", "独立会话趋势"))}</span>
          </div>

          <div class="analytics-controls-right">
            <div class="analytics-range-pills" role="group" aria-label="${escapeHtml(pick("เลือกช่วงเวลา", "Select date range", "选择时间范围"))}">
              <button type="button" class="analytics-range-btn ${analyticsRangeDays === 7 ? "active" : ""}" data-analytics-range="7">${escapeHtml(pick("7 วัน", "7D", "近7天"))}</button>
              <button type="button" class="analytics-range-btn ${analyticsRangeDays === 14 ? "active" : ""}" data-analytics-range="14">${escapeHtml(pick("14 วัน", "14D", "近14天"))}</button>
              <button type="button" class="analytics-range-btn ${analyticsRangeDays === 30 ? "active" : ""}" data-analytics-range="30">${escapeHtml(pick("30 วัน", "30D", "近30天"))}</button>
            </div>
            <button type="button" class="btn btn-navy btn-sm" id="analytics-export-daily-csv">
              ⬇ ${escapeHtml(pick("Export กราฟสถิติ (CSV)", "Export Daily CSV", "导出统计报表 (CSV)"))}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="analytics-export-raw-csv">
              📄 ${escapeHtml(pick("Export ประวัติรายครั้ง (CSV)", "Export Visit Log CSV", "导出明细日志 (CSV)"))}
            </button>
          </div>
        </div>

        <div class="analytics-svg-wrap">
          <svg viewBox="0 0 ${svgW} ${svgH}" class="analytics-svg" role="img" aria-label="${escapeHtml(pick("กราฟสถิติการเข้าชมเว็บไซต์พนัสนิคม", "PhanatVibes Website Visit Analytics Chart", "帕那尼空网站访问量统计图表"))}">
            <defs>
              <linearGradient id="pvBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#D49A45" />
                <stop offset="100%" stop-color="#9A6721" />
              </linearGradient>
              <linearGradient id="pvBarTodayGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#D6483A" />
                <stop offset="100%" stop-color="#9F241E" />
              </linearGradient>
            </defs>
            ${gridLines.join("")}
            ${barEls.join("")}
            <polyline fill="none" stroke="#2E5E44" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="${linePoints.join(" ")}" pointer-events="none" />
            ${sessionDots}
          </svg>
          <div class="analytics-tooltip" id="analytics-tooltip" hidden></div>
        </div>

        <div class="analytics-footer-meta">
          <span>
            <span class="analytics-live-dot" aria-hidden="true"></span>
            ${escapeHtml(pick("บันทึกล่าสุด:", "Latest visit:", "最近记录："))} <strong>${escapeHtml(latestStr)}</strong>
          </span>
          ${backupText ? `<span style="color:var(--jade);font-weight:600;">${escapeHtml(backupText)}</span>` : ""}
          <span>
            ${escapeHtml(pick(
              `อุปกรณ์: Desktop ${deviceTotals.Desktop} • Mobile ${deviceTotals.Mobile} • Tablet ${deviceTotals.Tablet}`,
              `Devices: Desktop ${deviceTotals.Desktop} • Mobile ${deviceTotals.Mobile} • Tablet ${deviceTotals.Tablet}`,
              `访问设备：电脑 ${deviceTotals.Desktop} • 手机 ${deviceTotals.Mobile} • 平板 ${deviceTotals.Tablet}`
            ))}
          </span>
        </div>
      </div>
    `;

    // Bind range buttons
    root.querySelectorAll("[data-analytics-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        analyticsRangeDays = Number(btn.getAttribute("data-analytics-range")) || 7;
        renderAnalyticsDashboard();
      });
    });

    // Bind CSV exports
    document.getElementById("analytics-export-daily-csv")?.addEventListener("click", () => AnalyticsAPI.exportDailyCsv());
    document.getElementById("analytics-export-raw-csv")?.addEventListener("click", () => AnalyticsAPI.exportRawLogCsv());

    // Bind interactive hover/focus tooltip
    const tooltip = document.getElementById("analytics-tooltip");
    const svgWrap = root.querySelector(".analytics-svg-wrap");
    root.querySelectorAll("[data-bar-idx]").forEach((group) => {
      const showTip = () => {
        if (!tooltip || !svgWrap) return;
        const idx = Number(group.getAttribute("data-bar-idx"));
        const d = series[idx];
        if (!d) return;
        tooltip.innerHTML = `
          <strong>${escapeHtml(d.date)}</strong>
          <div>${escapeHtml(pick("ยอดเข้าชม:", "Views:", "访问量："))} <b>${d.views}</b> • ${escapeHtml(pick("เซสชัน:", "Sessions:", "会话："))} <b>${d.sessions}</b></div>
          <div style="opacity:0.82;font-size:0.74rem;">TH ${d.langs.th || 0} / EN ${d.langs.en || 0} / 中文 ${d.langs.zh || 0} • Home ${d.pages.index || 0} / Media ${d.pages.media || 0}</div>
        `;
        tooltip.hidden = false;
        const pct = ((idx + 0.5) / series.length) * 100;
        tooltip.style.left = `${Math.min(82, Math.max(18, pct))}%`;
      };
      const hideTip = () => {
        if (tooltip) tooltip.hidden = true;
      };
      group.addEventListener("mouseenter", showTip);
      group.addEventListener("focus", showTip);
      group.addEventListener("mouseleave", hideTip);
      group.addEventListener("blur", hideTip);
    });
  }

  function downloadCsvFile(filename, rows) {
    const csv =
      "\uFEFF" +
      rows
        .map((r) => r.map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`).join(","))
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const AnalyticsAPI = {
    getData: loadAnalytics,
    render: renderAnalyticsDashboard,
    exportDailyCsv() {
      const store = loadAnalytics();
      const allDaily = cloudTotals?.daily || store.daily;
      const dates = Object.keys(allDaily).sort();
      const rows = [
        [
          "Date",
          "Total_Views",
          "Unique_Sessions",
          "Home_Page_Views",
          "Media_Archive_Views",
          "Thai_TH",
          "English_EN",
          "Chinese_ZH",
          "Desktop",
          "Mobile",
          "Tablet"
        ]
      ];
      dates.forEach((date) => {
        const b = allDaily[date];
        rows.push([
          date,
          b.views || 0,
          b.sessions || 0,
          b.pages?.index || 0,
          b.pages?.media || 0,
          b.langs?.th || 0,
          b.langs?.en || 0,
          b.langs?.zh || 0,
          b.devices?.Desktop || 0,
          b.devices?.Mobile || 0,
          b.devices?.Tablet || 0
        ]);
      });
      const filename = `phanatvibes-daily-stats-${localDateKey()}.csv`;
      downloadCsvFile(filename, rows);
      showQuickToast(
        pick(
          `ส่งออกไฟล์สถิติรายวัน (${filename}) เรียบร้อยแล้ว`,
          `Exported daily analytics (${filename})`,
          `已导出每日访问统计 (${filename})`
        )
      );
      return filename;
    },
    async exportRawLogCsv() {
      const store = loadAnalytics();
      let logs = (cloudTotals && Array.isArray(cloudTotals.logs) && cloudTotals.logs.length) ? cloudTotals.logs : store.logs;

      if (GAS_API_URL) {
        try {
          const sep = GAS_API_URL.includes("?") ? "&" : "?";
          const res = await fetch(`${GAS_API_URL}${sep}action=exportVisitLogs&limit=5000`, { cache: "no-store" });
          const data = await res.json();
          if (data && data.ok && Array.isArray(data.logs) && data.logs.length > 0) {
            logs = data.logs;
          }
        } catch {
          /* fallback cleanly to available logs */
        }
      }

      const rows = [["Timestamp_ISO", "Date", "Time", "Page", "Language", "Device", "Referrer", "Session_ID", "Country"]];
      logs.forEach((item) => {
        rows.push([
          item.timestamp || "",
          item.date || "",
          item.time || "",
          item.page || "index",
          item.lang || "th",
          item.device || "Desktop",
          item.referrer || "Direct",
          item.sessionId || "",
          item.country || ""
        ]);
      });
      const filename = `phanatvibes-visit-logs-${localDateKey()}.csv`;
      downloadCsvFile(filename, rows);
      showQuickToast(
        pick(
          `ส่งออกไฟล์ประวัติการเข้าชมจริง (${logs.length} รายการ) เรียบร้อยแล้ว`,
          `Exported global visit log (${logs.length} records)`,
          `已导出真实访问日志（共 ${logs.length} 条记录）`
        )
      );
      return filename;
    }
  };

  /* Expose global APIs */
  window.PHANAT_SECURITY = SecurityAPI;
  window.PHANAT_ANALYTICS = AnalyticsAPI;

  /* Boot on DOM ready */
  function boot() {
    initInspectShield();
    recordCurrentVisit();
    renderAnalyticsDashboard();
    startRealtimeSync();

    if (window.PHANAT_BACKUP) {
      window.PHANAT_BACKUP.hydrateAnalyticsFromWebsite(() => {
        window.PHANAT_BACKUP.takeDailySnapshot("auto-daily-visit");
        renderAnalyticsDashboard();
      });
      window.PHANAT_BACKUP.fetchWebsiteManifest().then(() => {
        renderAnalyticsDashboard();
      });
      window.PHANAT_BACKUP.ensureTodayBackup();
    }

    if (window.PHANAT_I18N && typeof window.PHANAT_I18N.onChange === "function") {
      window.PHANAT_I18N.onChange(() => {
        updateInspectDialogText();
        renderAnalyticsDashboard();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

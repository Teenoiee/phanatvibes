/**
 * การตั้งค่าการเชื่อมต่อ Google Apps Script Backend API (สำหรับ GitHub Pages)
 *
 * วิธีตั้งค่า:
 * 1. นำไฟล์ BackendApi.gs ไปวางใน Code.gs บน Google Apps Script แล้วกด Deploy -> Web App (Who has access: Anyone)
 * 2. คัดลอกลิงก์ Web App URL ที่ลงท้ายด้วย /exec มาวางในเครื่องหมายคำพูดของ GAS_API_URL ด้านล่าง
 *    ตัวอย่าง: GAS_API_URL: "https://script.google.com/macros/s/AKfycbxxxxxxxxxxxx/exec"
 * 3. หากปล่อยว่างไว้ ("") เว็บไซต์จะยังทำงานได้สมบูรณ์ 100% โดยเก็บข้อมูลแอดมิน/อีเมลไว้ในเบราว์เซอร์ (LocalStorage)
 */

window.PHANAT_CONFIG = {
  GAS_API_URL: "https://phanatvibes-api.phanatvibes.workers.dev",
  API_PROVIDER: "Cloudflare Workers + D1 SQL (Global Real-Time)",
  SECURITY_ALERT_EMAIL: "Sirirajyana@gmail.com"
};

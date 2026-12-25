# พนัสนิคม (PhanatVibes) — เมืองมีชีวิตแห่ง 4 ย่านวัฒนธรรม

เว็บไซต์ Interactive เพื่อเผยแพร่ทุนวัฒนธรรมและวิถีชีวิตอำเภอพนัสนิคม จังหวัดชลบุรี สำหรับผู้ใช้ทั่วไป โดยเครือข่ายเยาวชนนักสื่อสารวัฒนธรรม **SEED Thailand / SEED Stories / PhanatVibes**

## ครบทั้ง 4 ย่านอัตลักษณ์
1. **ย่านเมืองเก่าสร้างสรรค์** (Creative Old Town)
2. **ย่านวัฒนธรรมถนนเอ็งกอ** (Engkor Cultural Street)
3. **ย่านตลาดจักสาน** (Bamboo Basketry Market)
4. **ย่านพนัสชวนชิม** (Phanat Culinary Trail)

## ฟีเจอร์หลัก
- แผนที่เดินเมืองพนัสนิคมแบบ Interactive พร้อมระบบจัดทริปของฉัน
- รายงานการลงพื้นที่ภาคสนาม (ฉบับสาธารณะ — ไม่แสดงข้อมูลทางการเงิน)
- เกมทายคำและเกร็ดความรู้ “คนพนัสตัวจริง!”
- คลังภาพจากการลงพื้นที่จริงพร้อม Lightbox
- ลงทะเบียนรับข่าวสารทาง Email และช่องทางติดตาม IG / FB **SEED Stories**
- ระบบแอดมิน (**เพิ่ม / แก้ไข / ลบ** ครบ 8 ชุดข้อมูล) เชื่อมต่อ Google Apps Script + Google Sheets ผ่าน `config.js`

## การเชื่อมต่อ Google Apps Script (Backend)
1. นำโค้ดจาก `BackendApi.gs` ไปวางใน `Code.gs` บน Google Apps Script แล้วกด **Deploy → Web App** (Who has access: **Anyone**)
2. นำลิงก์ Web App URL (`https://script.google.com/macros/s/.../exec`) มาใส่ในไฟล์ `config.js` ตรงช่อง `GAS_API_URL`
3. บันทึกและอัปเดตขึ้น GitHub Pages

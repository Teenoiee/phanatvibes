/**
 * PhanatVibes — Verified High-Review Google Maps GPS Layer & Complete Phanat Nikhom Temples Archive (v5)
 * Loaded after trip-3d2n-data.js & trip-3d2n-extra.js, before trip-3d2n.js.
 *
 * 1. Applies 100% live-verified, high-review Google Maps GPS coordinates (!3d<lat>!4d<lng>),
 *    canonical place URLs, verified ratings/review counts, and up-to-date hours across the dataset
 *    (explicitly rejecting 1-review duplicates, e.g., เจ้แพรโคตรละยำ uses the 1,075-review main shop).
 * 2. Removes/replaces permanently closed shops (e.g., THE 13 Coffee & Chill, ก๋วยเตี๋ยวห่อเจ๊หนับ ->
 *    active 269-review ร้านราดหน้า ก๋วยเตี๋ยวห่อ พนัสนิคม).
 * 3. Expands Amphoe Phanat Nikhom temples to 22 dedicated, verified temples & ancient Dvaravati/Ayutthaya
 *    sacred sites spanning every subdistrict — each with history, visitor reviews, verified GPS,
 *    and full 5-part Ready-to-Speak Creator Briefs + 4-Shot Storyboards!
 */
(function () {
  "use strict";

  const DATA = window.PHANAT_TRIP_3D2N;
  if (!DATA || !Array.isArray(DATA.places)) return;

  /* ==========================================================================
     1. Verified High-Review Google Maps GPS & Status Patches for Existing Spots
     ========================================================================== */
  const VERIFIED_PATCHES = {
    "forfern-patonggo": {
      lat: 13.4453145,
      lng: 101.1801742,
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.4453145,101.1801742",
      reviewCountText: "Google Maps & Wongnai • 4.7★ (พิกัดจริงหน้าตลาด)"
    },
    "namthai-80yr": {
      lat: 13.4500135,
      lng: 101.1808851,
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99+%E0%B8%99%E0%B8%B3%E0%B9%84%E0%B8%97%E0%B8%A2/@13.4500135,101.1808851,17z/data=!4m6!3m5!1s0x311d2fc12fd245eb:0xd54a8bb8fd1ca003!8m2!3d13.4500135!4d101.1808851!16s%2Fg%2F1hc2s7z95"
    },
    "khonphanat-kaolao": {
      nameTh: "ฅนพนัส เกาเหลาเลือดหมู สูตรโบราณ",
      lat: 13.4434814,
      lng: 101.1800724,
      rating: 4.7,
      reviewCountText: "Google Maps • 4.7★ (32 รีวิว • สูตรโบราณ)",
      reviewSource: "Google Maps / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%85%E0%B8%99%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA+%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B8%B2%E0%B9%80%E0%B8%A5%E0%B8%B7%E0%B8%AD%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%B9+%E0%B8%AA%E0%B8%B9%E0%B8%95%E0%B8%A3%E0%B9%82%E0%B8%9A%E0%B8%A3%E0%B8%B2%E0%B8%93/@13.4434814,101.1800724,17z/data=!4m6!3m5!1s0x311d2f0061908113:0xb7fe921be6d9b6a4!8m2!3d13.4434814!4d101.1800724!16s%2Fg%2F11ykr7659s"
    },
    "rongtiam-dimsum": {
      lat: 13.4452925,
      lng: 101.1807821,
      openMin: 540,
      closeMin: 1200,
      hoursTextTh: "เปิดทุกวัน 09:00 – 20:00 น. (ฮาลาล 100% นึ่งสดร้อนๆ)",
      hoursTextEn: "Daily 09:00 – 20:00 (100% Halal freshly steamed dim sum)",
      hoursTextZh: "每日 09:00 – 20:00（清真现蒸港式点心）",
      rating: 4.3,
      reviewCountText: "Google Maps & Lemon8 • 4.3★ (86 รีวิว)",
      reviewSource: "Google Maps / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%80%E0%B8%95%E0%B8%B5%E0%B9%8A%E0%B8%A2%E0%B8%A1%E0%B8%95%E0%B8%B4%E0%B9%88%E0%B8%A1%E0%B8%8B%E0%B8%B3%E2%80%8B+%E0%B8%AE%E0%B8%B2%E0%B8%A5%E0%B8%B2%E0%B8%A5%E2%80%8B+%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1/@13.4452925,101.1807821,17z/data=!4m6!3m5!1s0x311d2ff6782d77b7:0xd59a4657abf44388!8m2!3d13.4452925!4d101.1807821!16s%2Fg%2F11jfmrx81d"
    },
    "jeckuan-radna": {
      nameTh: "ข้าวหมูแดงหมูกรอบเจ็กอ้วน & ราดหน้ายกล้อ",
      lat: 13.4524896,
      lng: 101.182228,
      openMin: 540,
      closeMin: 960,
      hoursTextTh: "เปิดทุกวัน 09:00 – 16:00 น. (เที่ยงคนแน่น แนะนำ 11:30 น.)",
      hoursTextEn: "Daily 09:00 – 16:00 (busy at noon; arrive ~11:30)",
      hoursTextZh: "每日 09:00 – 16:00（午间高峰建议 11:30 抵达）",
      rating: 4.4,
      reviewCountText: "Google Maps & บ้านสานใจ #52 • 4.4★ (47 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B9%81%E0%B8%94%E0%B8%87%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B8%81%E0%B8%A3%E0%B8%AD%E0%B8%9A%E0%B9%80%E0%B8%88%E0%B9%87%E0%B8%81%E0%B8%AD%E0%B9%89%E0%B8%A7%E0%B8%99/@13.4524896,101.182228,17z/data=!4m6!3m5!1s0x311d2fc7e77ecc25:0xa74d075a6e786fdd!8m2!3d13.4524896!4d101.182228!16s%2Fg%2F11j1_j47qp"
    },
    "jetiang-hoitod": {
      lat: 13.449871,
      lng: 101.1800484,
      openMin: 570,
      closeMin: 1170,
      hoursTextTh: "เปิดทุกวัน 09:30 – 19:30 น. (กระทะร้อนผัดสดทีละจาน)",
      hoursTextEn: "Daily 09:30 – 19:30 (fresh wok-fried per order)",
      hoursTextZh: "每日 09:30 – 19:30（铁锅现煎）",
      rating: 4.4,
      reviewCountText: "Google Maps & บ้านสานใจ #30 • 4.4★ (38 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AB%E0%B8%AD%E0%B8%A2%E0%B8%97%E0%B8%AD%E0%B8%94%E0%B9%80%E0%B8%88%E0%B9%89%E0%B9%80%E0%B8%95%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1/@13.449871,101.1800484,17z/data=!4m6!3m5!1s0x311d2f771ac88f47:0xd1ac9e5e067ae815!8m2!3d13.449871!4d101.1800484!16s%2Fg%2F11j0r9k2_f"
    },
    "shrimp-kamolchanok": {
      nameTh: "Shrimp by kamolchanok (ชริม พนัสนิคม — ผัดไทย–ข้าวแช่–คาเฟ่สวน)",
      lat: 13.4432015,
      lng: 101.1861808,
      openMin: 600,
      closeMin: 1200,
      hoursTextTh: "พ.–จ. 10:00 – 20:00 น. (หยุดทุกวันอังคาร)",
      hoursTextEn: "Wed–Mon 10:00 – 20:00 (Closed Tuesdays)",
      hoursTextZh: "周三至周一 10:00 – 20:00（周二公休）",
      closedNote: "หยุดทุกวันอังคาร",
      rating: 4.5,
      reviewCountText: "Google Maps & Lemon8 • 4.5★ (479 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/Shrimp+by+kamolchanok/@13.4432015,101.1861808,17z/data=!4m6!3m5!1s0x311d2fb78953efb7:0x8f5deb782a148713!8m2!3d13.4432015!4d101.1861808!16s%2Fg%2F1w2ywxcs"
    },
    "jeprae-khotlayum": {
      nameTh: "เจ้แพรโคตรละยำ พนัสนิคม (ร้านหลักซุ้มริมน้ำ • 1,075 รีวิว)",
      areaTh: "5/15 ต.กุฎโง้ง • อ.พนัสนิคม (พิกัดหลักรีวิวพัน+)",
      lat: 13.4453821,
      lng: 101.1566714,
      openMin: 630,
      closeMin: 1260,
      hoursTextTh: "เปิดทุกวัน 10:30 – 21:00 น. (ร้านหลัก 1,075 รีวิวบน Google Maps)",
      hoursTextEn: "Daily 10:30 – 21:00 (Official 1,075-review location)",
      hoursTextZh: "每日 10:30 – 21:00（官方 1,075 条好评主店）",
      rating: 4.3,
      reviewCountText: "Google Maps ตัวจริง • 4.3★ (1,075 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%80%E0%B8%88%E0%B9%89%E0%B9%81%E0%B8%9E%E0%B8%A3%E0%B9%82%E0%B8%84%E0%B8%95%E0%B8%A3%E0%B8%A5%E0%B8%B0%E0%B8%A2%E0%B8%B3/@13.4453821,101.1566714,17z/data=!3m6!1s0x311d3027aaaaaaab:0x5484af0565fbe3e4!8m2!3d13.4453821!4d101.1566714!16s%2Fg%2F11j9jns1g6"
    },
    "jehnab-wrapped-noodle": {
      nameTh: "ร้านราดหน้า ก๋วยเตี๋ยวห่อ พนัสนิคม (เจ้าดัง 269 รีวิว)",
      nameEn: "Phanat Nikhom Radna & Classic Wrapped Noodles (269 Reviews)",
      nameZh: "帕那尼空人气滑蛋河粉与古早卷粉（269条好评）",
      areaTh: "ย่านตลาดเก่าพนัสนิคม • อ.พนัสนิคม (เปิดบริการจริง)",
      lat: 13.4470963,
      lng: 101.1814907,
      openMin: 540,
      closeMin: 960,
      hoursTextTh: "เปิดบริการ 09:00 – 16:00 น. (ก๋วยเตี๋ยวห่อพื้นถิ่น & ราดหน้าเจ้าดัง)",
      hoursTextEn: "09:00 – 16:00 (Active signature wrapped noodles & radna)",
      hoursTextZh: "09:00 – 16:00（在营口碑古早卷粉与滑蛋河粉）",
      rating: 4.3,
      reviewCountText: "Google Maps & Wongnai • 4.3★ (269 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.4470963,101.1814907"
    },
    "naihai-beef-soup": {
      lat: 13.4472856,
      lng: 101.1810316,
      openMin: 450,
      closeMin: 930,
      hoursTextTh: "เปิดทุกวัน 07:30 – 15:30 น. (ร้านหลักตำนาน 191 รีวิว)",
      hoursTextEn: "Daily 07:30 – 15:30 (Main branch, 191 Google reviews)",
      hoursTextZh: "每日 07:30 – 15:30（总店 191 条真实好评）",
      rating: 4.3,
      reviewCountText: "Google Maps & บ้านสานใจ #70 • 4.3★ (191 รีวิว)",
      reviewSource: "Google Maps / Wongnai / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B8%B2%E0%B9%80%E0%B8%99%E0%B8%B7%E0%B9%89%E0%B8%AD%E0%B8%99%E0%B8%B2%E0%B8%A2%E0%B9%84%E0%B8%AE%E0%B9%89/@13.4472856,101.1810316,17z/data=!3m6!1s0x311d2fc6faac343b:0x8a102db5810b6e46!8m2!3d13.4472856!4d101.1810316!16s%2Fg%2F11bxfkmqrx"
    },
    "duck-noodle-lerdrot": {
      nameTh: "เลิศรสก๋วยเตี๋ยวเป็ด พนัสนิคม (405 รีวิว)",
      lat: 13.4449393,
      lng: 101.1820186,
      rating: 4.0,
      reviewCountText: "Google Maps & Wongnai • 4.0★ (405 รีวิว)",
      reviewSource: "Google Maps / Wongnai / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%80%E0%B8%A5%E0%B8%B4%E0%B8%A8%E0%B8%A3%E0%B8%AA%E0%B8%81%E0%B9%8B%E0%B8%A7%E0%B8%A2%E0%B9%80%E0%B8%95%E0%B8%B5%E0%B9%8B%E0%B8%A2%E0%B8%A7%E0%B9%80%E0%B8%9B%E0%B9%87%E0%B8%94/@13.4449393,101.1820186,17z/data=!3m6!1s0x311d2fc7c8af5f6f:0x805e4462f63fcb90!8m2!3d13.4449393!4d101.1820186!16s%2Fg%2F1hf11zqy8"
    },
    "tamthad-sarakham": {
      lat: 13.4503278,
      lng: 101.1801105,
      openMin: 600,
      closeMin: 1200,
      hoursTextTh: "เปิดทุกวัน 10:00 – 20:00 น.",
      hoursTextEn: "Daily 10:00 – 20:00",
      hoursTextZh: "每日 10:00 – 20:00",
      rating: 4.1,
      reviewCountText: "Google Maps & Wongnai • 4.1★ (14 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%95%E0%B8%B3%E0%B8%96%E0%B8%B2%E0%B8%94%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B8%B2%E0%B8%A1/@13.4503278,101.1801105,17z/data=!4m6!3m5!1s0x311d2fc1381e00cb:0xd7a8ce61a9f18456!8m2!3d13.4503278!4d101.1801105!16s%2Fg%2F11f5hsh0s6"
    },
    "phanat-steak-80s": {
      nameTh: "ร้านสเต็ก STEAK•PIZZA•SALAD (แถวตลาดจักสาน)",
      lat: 13.4527304,
      lng: 101.1805892,
      openMin: 960,
      closeMin: 1290,
      hoursTextTh: "เปิดช่วงเย็นตั้งแต่ 16:00 – 21:30 น. (ติดตลาดจักสาน/ถ.เกาะแก้ว)",
      hoursTextEn: "Evening 16:00 – 21:30 (Next to Basketry Market)",
      hoursTextZh: "傍晚 16:00 – 21:30（竹编市场旁）",
      rating: 4.8,
      reviewCountText: "Google Maps & TikTok • 4.8★ (10 รีวิว)",
      reviewSource: "Google Maps / TikTok",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B9%80%E0%B8%95%E0%B9%87%E0%B8%81+STEAK%E2%80%A2PIZZA%E2%80%A2SALAD/@13.4527304,101.1805892,17z/data=!4m6!3m5!1s0x311d2fa7a06874ef:0xefad3882e0ea0f02!8m2!3d13.4527304!4d101.1805892!16s%2Fg%2F11zbtcglvl"
    },
    "krua-wanphen": {
      lat: 13.4824137,
      lng: 101.2283489,
      openMin: 660,
      closeMin: 1410,
      hoursTextTh: "เปิดทุกวัน 11:00 – 23:30 น. (ซีฟู้ดสด-แซลมอนดอง • 282 รีวิว)",
      hoursTextEn: "Daily 11:00 – 23:30 (282 Google Maps reviews)",
      hoursTextZh: "每日 11:00 – 23:30（282 条谷歌好评）",
      rating: 4.3,
      reviewCountText: "Google Maps & Wongnai • 4.3★ (282 รีวิว)",
      reviewSource: "Google Maps / Wongnai / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%84%E0%B8%A3%E0%B8%B1%E0%B8%A7%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B9%80%E0%B8%9E%E0%B9%87%E0%B8%8D+%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.4824137,101.2283489,17z/data=!4m6!3m5!1s0x311d258c99b2aeb1:0x470c9a749f3258ec!8m2!3d13.4824137!4d101.2283489!16s%2Fg%2F11bwh9nd3r"
    },
    "heng-jaewhon": {
      lat: 13.4555244,
      lng: 101.1744168,
      openMin: 900,
      closeMin: 1380,
      hoursTextTh: "เปิดทุกวัน 15:00 – 23:00 น. (หม้อดินน้ำซุปสมุนไพร • 199 รีวิว)",
      hoursTextEn: "Daily 15:00 – 23:00 (199 Google Maps reviews)",
      hoursTextZh: "每日 15:00 – 23:00（199 条谷歌好评）",
      rating: 4.8,
      reviewCountText: "Google Maps & Wongnai • 4.8★ (199 รีวิว)",
      reviewSource: "Google Maps / Wongnai / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%80%E0%B8%AE%E0%B8%87%E0%B9%81%E0%B8%88%E0%B9%88%E0%B8%A7%E0%B8%AE%E0%B9%89%E0%B8%AD%E0%B8%99/@13.4555244,101.1744168,17z/data=!4m6!3m5!1s0x311d2f993cb0802d:0x24ccdda8aece36d9!8m2!3d13.4555244!4d101.1744168!16s%2Fg%2F11wr42wpvj"
    },
    "shabuta-organic": {
      lat: 13.4574267,
      lng: 101.1744188,
      openMin: 690,
      closeMin: 1320,
      hoursTextTh: "เปิดทุกวัน 11:30 – 22:00 น. (หมู S-Pure • 274 รีวิว)",
      hoursTextEn: "Daily 11:30 – 22:00 (274 Google Maps reviews)",
      hoursTextZh: "每日 11:30 – 22:00（274 条谷歌好评）",
      rating: 4.6,
      reviewCountText: "Google Maps & Lemon8 • 4.6★ (274 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%8A%E0%B8%B2%E0%B8%9A%E0%B8%B9%E0%B8%95%E0%B8%B0+@%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1/@13.4574267,101.1744188,17z/data=!4m6!3m5!1s0x311d2f6bf6db929f:0xc6e5fe86ec1a3b4e!8m2!3d13.4574267!4d101.1744188!16s%2Fg%2F11h_x94rdz"
    },
    "laab-ubon-watko": {
      nameTh: "ไผ่ ลาบอุบล (หน้าวัดเกาะแก้วฯ พนัสนิคม)",
      lat: 13.4556929,
      lng: 101.1797891,
      rating: 4.7,
      reviewCountText: "Google Maps & Wongnai • 4.7★ (15 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%84%E0%B8%9C%E0%B9%88+%E0%B8%A5%E0%B8%B2%E0%B8%9A%E0%B8%AD%E0%B8%B8%E0%B8%9A%E0%B8%A5/@13.4556929,101.1797891,17z/data=!3m6!1s0x311d2f6988966773:0x530b72590e4e8e04!8m2!3d13.4556929!4d101.1797891!16s%2Fg%2F11fct94kg2"
    },
    "tik-grilled-fish": {
      nameTh: "ติ๊ก เมี่ยงปลาเผา พนัสนิคม",
      lat: 13.4493374,
      lng: 101.176309,
      openMin: 930,
      closeMin: 1230,
      hoursTextTh: "เปิดทุกวัน 15:30 – 20:30 น. (เมี่ยงปลาเผาสดหวาน)",
      hoursTextEn: "Daily 15:30 – 20:30 (fresh salt-crusted grilled fish)",
      hoursTextZh: "每日 15:30 – 20:30（现烤盐焗烤鱼）",
      rating: 4.5,
      reviewCountText: "Google Maps & Wongnai • 4.5★ (14 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%95%E0%B8%B4%E0%B9%8A%E0%B8%81+%E0%B9%80%E0%B8%A1%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%87%E0%B8%9B%E0%B8%A5%E0%B8%B2%E0%B9%80%E0%B8%9C%E0%B8%B2/@13.4493374,101.176309,17z/data=!4m6!3m5!1s0x311d2fc4ad07458b:0xc7ff175fd86c88cc!8m2!3d13.4493374!4d101.176309!16s%2Fg%2F11f7r0pwlp"
    },
    "wilai-phochana": {
      lat: 13.4399424,
      lng: 101.1796565,
      openMin: 600,
      closeMin: 1200,
      hoursTextTh: "อ.–อา. 10:00 – 20:00 น. (หยุดทุกวันจันทร์)",
      hoursTextEn: "Tue–Sun 10:00 – 20:00 (Closed Mondays)",
      hoursTextZh: "周二至周日 10:00 – 20:00（周一公休）",
      closedNote: "หยุดทุกวันจันทร์",
      rating: 4.5,
      reviewCountText: "Google Maps & Wongnai • 4.5★ (42 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%A7%E0%B8%B4%E0%B9%84%E0%B8%A5+%E0%B9%82%E0%B8%A0%E0%B8%8A%E0%B8%99%E0%B8%B2/@13.4399424,101.1796565,17z/data=!4m6!3m5!1s0x311d2fc93bda71bf:0xc31abc4a38aaa797!8m2!3d13.4399424!4d101.1796565!16s%2Fg%2F11cnb8ymlw"
    },
    "jongdee-fish-congee": {
      nameTh: "ข้าวต้มปลา จงดี พนัสนิคม (253 รีวิว)",
      lat: 13.4536093,
      lng: 101.1748791,
      openMin: 960,
      closeMin: 1320,
      hoursTextTh: "เปิดทุกวัน 16:00 – 22:00 น. (เนื้อปลาทะเลสดชิ้นหนา • 253 รีวิว)",
      hoursTextEn: "Daily 16:00 – 22:00 (253 Google Maps reviews)",
      hoursTextZh: "每日 16:00 – 22:00（253 条谷歌好评）",
      rating: 4.5,
      reviewCountText: "Google Maps & บ้านสานใจ #8 • 4.5★ (253 รีวิว)",
      reviewSource: "Google Maps / Wongnai / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%95%E0%B9%89%E0%B8%A1%E0%B8%9B%E0%B8%A5%E0%B8%B2+%E0%B8%88%E0%B8%87%E0%B8%94%E0%B8%B5/@13.4536093,101.1748791,17z/data=!4m6!3m5!1s0x311d2fc2eec02777:0x7ef2a51d1b7c7df8!8m2!3d13.4536093!4d101.1748791!16s%2Fg%2F11gfbbhm49"
    },
    "baby-coff": {
      lat: 13.4756687,
      lng: 101.2463588,
      openMin: 579,
      closeMin: 999,
      hoursTextTh: "อ.–ศ. 09:39 – 15:39 น. | ส.–อา. 09:39 – 16:39 น. (ปิดวันจันทร์)",
      hoursTextEn: "Tue–Fri 09:39–15:39 | Sat–Sun 09:39–16:39 (Closed Mon)",
      hoursTextZh: "周二至周五 09:39–15:39 | 周末 09:39–16:39（周一休）",
      closedNote: "ปิดทุกวันจันทร์",
      rating: 4.8,
      reviewCountText: "Google Maps & Lemon8 • 4.8★ (90 รีวิว)",
      reviewSource: "Google Maps / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/BABY+COFF+(gallery+event+and+vinyl)/@13.4756687,101.2463588,17z/data=!4m6!3m5!1s0x311d250064b66d11:0xf697d31a292177af!8m2!3d13.4756687!4d101.2463588!16s%2Fg%2F11wfth9hvg"
    },
    "godang-matcha": {
      lat: 13.4454661,
      lng: 101.1829141,
      openMin: 480,
      closeMin: 990,
      hoursTextTh: "เปิดทุกวัน 08:00 – 16:30 น. (มัทฉะเกรดพิธีการ + บอร์ดเกม)",
      hoursTextEn: "Daily 08:00 – 16:30 (Ceremonial matcha & board games)",
      hoursTextZh: "每日 08:00 – 16:30（宇治仪式级抹茶与桌游）",
      rating: 5.0,
      reviewCountText: "Google Maps & Lemon8 • 5.0★ (32 รีวิว)",
      reviewSource: "Google Maps / Wongnai / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%82%E0%B8%81%E0%B8%94%E0%B8%B1%E0%B8%87Matcha%26Boardgame/@13.4454661,101.1829141,17z/data=!4m6!3m5!1s0x311d2fdc726b76d3:0x61fc092736a26a24!8m2!3d13.4454661!4d101.1829141!16s%2Fg%2F11j3pjscb5"
    },
    "kokuka-cafe": {
      lat: 13.5009271,
      lng: 101.2705313,
      openMin: 480,
      closeMin: 1020,
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น. (ติดวัดหลวงพี่แซม เดินถึงใน 1 นาที)",
      hoursTextEn: "Daily 08:00 – 17:00 (1-min walk from Wat Luang Phi Sam)",
      hoursTextZh: "每日 08:00 – 17:00（紧邻龙婆桑寺步行1分钟）",
      rating: 4.4,
      reviewCountText: "Google Maps & Lemon8 • 4.4★ (59 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / TikTok",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%82%E0%B8%AD%E0%B8%81-%E0%B8%84%E0%B8%B8%E0%B8%87-%E0%B8%84%E0%B9%88%E0%B8%B2+%2F+KOKUKA/@13.5009271,101.2705313,17z/data=!4m6!3m5!1s0x311d273cc8ecf135:0x1c7559edb577ef30!8m2!3d13.5009271!4d101.2705313!16s%2Fg%2F11nh9bkyqs"
    },
    "romruenrom-cafe": {
      nameTh: "ร่มรื่นรมย์ คาเฟ่ & หมูล่องเรือ (เรือนกระจก + ไซบีเรียน • 331 รีวิว)",
      lat: 13.4475645,
      lng: 101.1867347,
      openMin: 480,
      closeMin: 1200,
      hoursTextTh: "เปิดทุกวัน 08:00 – 20:00 น. (คาเฟ่เรือนกระจก + ก๋วยเตี๋ยวเรือ)",
      hoursTextEn: "Daily 08:00 – 20:00 (Glasshouse cafe + boat noodles)",
      hoursTextZh: "每日 08:00 – 20:00（玻璃房咖啡馆与船面）",
      rating: 4.7,
      reviewCountText: "Google Maps & Lemon8 • 4.7★ (331 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%88%E0%B8%A1%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%99%E0%B8%A3%E0%B8%A1%E0%B8%A2%E0%B9%8C+%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%9F%E0%B9%88+%E0%B9%81%E0%B8%A5%E0%B8%B0+%E0%B8%AB%E0%B8%A1%E0%B8%B9%E0%B8%A5%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B8%AD+%E0%B8%81%E0%B9%8B%E0%B8%A7%E0%B8%A2%E0%B9%80%E0%B8%95%E0%B8%B5%E0%B9%8B%E0%B8%A2%E0%B8%A7%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B8%AD/@13.4475645,101.1867347,17z/data=!4m6!3m5!1s0x311d2f0f69840a8f:0x34f3efe3135c7314!8m2!3d13.4475645!4d101.1867347!16s%2Fg%2F11rfnzsh9v"
    },
    "dats-cafe-bar": {
      lat: 13.4413707,
      lng: 101.1781288,
      closedNote: "เวลาเปิดอาจปรับตามรอบบาร์ แนะนำเช็ก IG/เพจร้านก่อนเดินทาง",
      rating: 4.6,
      reviewCountText: "Google Maps & Lemon8 • 4.6★ (26 รีวิว)",
      reviewSource: "Google Maps / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/DATS/@13.4413707,101.1781288,17z/data=!4m6!3m5!1s0x311d2f3cc80c06cf:0xc8aed2f729bbf42d!8m2!3d13.4413707!4d101.1781288!16s%2Fg%2F11y96fdzlr"
    },
    "craftper-bakery": {
      lat: 13.4526275,
      lng: 101.1707611,
      openMin: 480,
      closeMin: 1200,
      hoursTextTh: "จ.–อ. 08:00–18:00 | พฤ.–ศ. 08:00–20:00 | ส.–อา. 09:30–20:00 (ปิดวันพุธ)",
      hoursTextEn: "Mon–Tue 08:00–18:00 | Thu–Fri 08:00–20:00 | Sat–Sun 09:30–20:00 (Closed Wed)",
      hoursTextZh: "周一二 08:00–18:00 | 周四五 08:00–20:00 | 周末 09:30–20:00（周三休）",
      closedNote: "หยุดทุกวันพุธ",
      rating: 4.7,
      reviewCountText: "Google Maps & Lemon8 • 4.7★ (66 รีวิว)",
      reviewSource: "Google Maps / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/Craftper/@13.4526275,101.1707611,17z/data=!4m6!3m5!1s0x311d31cc69fd279f:0xa58c34cfe9dd609c!8m2!3d13.4526275!4d101.1707611!16s%2Fg%2F11rtvmb7dh"
    },
    "prarot-roasters": {
      lat: 13.4449059,
      lng: 101.1804352,
      openMin: 420,
      closeMin: 1050,
      hoursTextTh: "เปิดทุกวัน 07:00 – 17:30 น. (โรงคั่วกาแฟพระรถโรสเตอร์)",
      hoursTextEn: "Daily 07:00 – 17:30 (Specialty Coffee Roastery)",
      hoursTextZh: "每日 07:00 – 17:30（帕那本土精品烘焙咖啡）",
      rating: 4.5,
      reviewCountText: "Google Maps & Lemon8 • 4.5★ (98 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A3%E0%B8%96%E0%B9%82%E0%B8%A3%E0%B8%AA%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C/@13.4449059,101.1804352,17z/data=!4m6!3m5!1s0x311d2fd04ea5ea8f:0xaa89a899d332f48!8m2!3d13.4449059!4d101.1804352!16s%2Fg%2F11s4wwtlhk"
    },
    "gmt7-cafe": {
      lat: 13.4546965,
      lng: 101.1892886,
      openMin: 570,
      closeMin: 1020,
      hoursTextTh: "ส.–อา. 09:30–17:00 | พ.–ศ. เปิดสาย–บ่าย (ปิดวันอังคาร แนะนำเช็กเพจ)",
      hoursTextEn: "Sat–Sun 09:30–17:00 | Closed Tue (check page for weekday hours)",
      hoursTextZh: "周末 09:30–17:00 | 周二休（工作日请查看主页）",
      closedNote: "ปิดวันอังคาร แนะนำเช็กเวลาหน้าเพจร้าน",
      rating: 4.9,
      reviewCountText: "Google Maps & Lemon8 • 4.9★ (32 รีวิว)",
      reviewSource: "Google Maps / Lemon8",
      mapsUrl: "https://www.google.com/maps/place/GMT%2B7/@13.4546965,101.1892886,17z/data=!4m6!3m5!1s0x311d2f082ea8054f:0xa24ee766c468e3e1!8m2!3d13.4546965!4d101.1892886!16s%2Fg%2F11wjtxrbjq"
    },
    "book-kof-201": {
      lat: 13.4461985,
      lng: 101.1812487,
      openMin: 420,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 07:00 – 18:00 น. (บุ๊คคอฟ • 142 รีวิว)",
      hoursTextEn: "Daily 07:00 – 18:00 (142 Google Maps reviews)",
      hoursTextZh: "每日 07:00 – 18:00（142 条谷歌好评）",
      rating: 4.2,
      reviewCountText: "Google Maps & บ้านสานใจ #72 • 4.2★ (142 รีวิว)",
      reviewSource: "Google Maps / Wongnai / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%9A%E0%B8%B8%E0%B9%8A%E0%B8%84%E0%B8%84%E0%B8%AD%E0%B8%9F/@13.4461985,101.1812487,17z/data=!4m6!3m5!1s0x311d2fc7964a645b:0x26e8183b7cc8b80!8m2!3d13.4461985!4d101.1812487!16s%2Fg%2F1hc1f79nb"
    },
    "mayoo-dessert": {
      lat: 13.4454437,
      lng: 101.1808055,
      openMin: 690,
      closeMin: 1245,
      hoursTextTh: "พ.–จ. 11:30 – 20:45 น. (ปิดวันอังคาร • 80 รีวิว)",
      hoursTextEn: "Wed–Mon 11:30 – 20:45 (Closed Tuesdays)",
      hoursTextZh: "周三至周一 11:30 – 20:45（周二公休）",
      closedNote: "หยุดทุกวันอังคาร",
      rating: 4.5,
      reviewCountText: "Google Maps & Lemon8 • 4.5★ (80 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A1%E0%B9%88%E0%B8%B2%E0%B8%A2%E0%B8%B9%E0%B9%89+%E5%A6%82+M%C3%A0+yoo+%E0%B8%82%E0%B8%99%E0%B8%A1%E0%B8%AB%E0%B8%A7%E0%B8%B2%E0%B8%99+%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1/@13.4454437,101.1808055,17z/data=!4m6!3m5!1s0x311d2fa3fea7d87f:0xfca8cd21d28429aa!8m2!3d13.4454437!4d101.1808055!16s%2Fg%2F11svqytygh"
    },
    "6beans-corner": {
      lat: 13.4576222,
      lng: 101.1742225,
      rating: 4.7,
      reviewCountText: "Google Maps & Wongnai • 4.7★ (452 รีวิว)",
      reviewSource: "Google Maps / Wongnai / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/6+Beans+Corner/@13.4576222,101.1742225,17z/data=!4m6!3m5!1s0x311d17089dc3dd2f:0x220009ff037aabae!8m2!3d13.4576222!4d101.1742225!16s%2Fg%2F11h5_vvwzb"
    },
    "halo-cafe": {
      lat: 13.4552334,
      lng: 101.1711795,
      rating: 4.9,
      reviewCountText: "Google Maps & Lemon8 • 4.9★ (71 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/HALO+cafe/@13.4552334,101.1711795,17z/data=!4m6!3m5!1s0x311d2f17207f81eb:0xec118c43e5c8cbd6!8m2!3d13.4552334!4d101.1711795!16s%2Fg%2F11xrn61w3z"
    },
    "overcome-cafe": {
      lat: 13.4344368,
      lng: 101.1806493,
      openMin: 450,
      closeMin: 1020,
      hoursTextTh: "อ.–ศ. 07:30–16:00 | ส.–อา. 09:00–17:00 น. (ปิดวันจันทร์ • 118 รีวิว)",
      hoursTextEn: "Tue–Fri 07:30–16:00 | Sat–Sun 09:00–17:00 (Closed Mon)",
      hoursTextZh: "周二至周五 07:30–16:00 | 周末 09:00–17:00（周一休）",
      closedNote: "หยุดทุกวันจันทร์",
      rating: 4.8,
      reviewCountText: "Google Maps & Lemon8 • 4.8★ (118 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / TrueID",
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%82%E0%B8%AD%E0%B9%80%E0%B8%A7%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%84%E0%B8%B1%E0%B8%A1/@13.4344368,101.1806493,17z/data=!4m6!3m5!1s0x311d2ff7fc9e99b1:0x8830ff563227b4d1!8m2!3d13.4344368!4d101.1806493!16s%2Fg%2F11q1tpwvlb"
    },
    "yoobarn-homebrew": {
      lat: 13.4275725,
      lng: 101.2053382,
      openMin: 540,
      closeMin: 960,
      hoursTextTh: "เปิด 09:00 – 16:00 น. (โฮมคาเฟ่ & ไอศกรีมโฮมเมด • 132 รีวิว)",
      hoursTextEn: "09:00 – 16:00 (132 Google Maps reviews)",
      hoursTextZh: "09:00 – 16:00（132 条谷歌好评）",
      rating: 4.8,
      reviewCountText: "Google Maps & Wongnai • 4.8★ (132 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/Yoo+Barn+Homebrew/@13.4275725,101.2053382,17z/data=!4m6!3m5!1s0x311d2ffb5cf1934b:0x8a74a16e8063ce5c!8m2!3d13.4275725!4d101.2053382!16s%2Fg%2F11frr21dzr"
    },
    "nay-coffee": {
      lat: 13.4450504,
      lng: 101.186345,
      openMin: 480,
      closeMin: 990,
      hoursTextTh: "เปิด 08:00 – 16:30 น. (กาแฟ & อาหารจานเดียว • 84 รีวิว)",
      hoursTextEn: "08:00 – 16:30 (84 Google Maps reviews)",
      hoursTextZh: "08:00 – 16:30（84 条谷歌好评）",
      rating: 4.4,
      reviewCountText: "Google Maps & Wongnai • 4.4★ (84 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/Nay+coffee/@13.4450504,101.186345,17z/data=!4m6!3m5!1s0x311d2fb8471712b7:0x75b123b0472c4b56!8m2!3d13.4450504!4d101.186345!16s%2Fg%2F11c2bxf9rv"
    },
    "lumnam-cafe": {
      lat: 13.4262622,
      lng: 101.2126852,
      openMin: 480,
      closeMin: 960,
      hoursTextTh: "เปิดทุกวัน 08:00 – 16:00 น. (คาเฟ่เครื่องดื่มริมน้ำ ไม่มีอาหาร • 218 รีวิว)",
      hoursTextEn: "Daily 08:00 – 16:00 (Riverside drinks & coffee • 218 reviews)",
      hoursTextZh: "每日 08:00 – 16:00（水岸咖啡饮品馆 • 218条好评）",
      rating: 4.3,
      reviewCountText: "Google Maps & Lemon8 • 4.3★ (218 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A5%E0%B8%B3%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%9F%E0%B9%88+-+Lumnam+Cafe+(%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%A1%E0%B8%B5%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3)/@13.4262622,101.2126852,17z/data=!4m6!3m5!1s0x311d2efc1e8ed7e3:0xcd8fe345aff169d6!8m2!3d13.4262622!4d101.2126852!16s%2Fg%2F11g027tjxy"
    },
    "suanparimthan-cafe": {
      lat: 13.4257391,
      lng: 101.2482888,
      openMin: 540,
      closeMin: 1020,
      hoursTextTh: "เปิดเฉพาะ ส.–อา. 09:00 – 17:00 น. (ปิดวันจันทร์–ศุกร์)",
      hoursTextEn: "Sat–Sun only 09:00 – 17:00 (Closed Mon–Fri)",
      hoursTextZh: "仅限周六日 09:00 – 17:00（工作日休息）",
      closedNote: "เปิดเฉพาะวันเสาร์–อาทิตย์ (ปิด จ.–ศ.)",
      rating: 4.7,
      reviewCountText: "Google Maps & Wongnai • 4.7★ (18 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%AA%E0%B8%A7%E0%B8%99%E0%B8%9B%E0%B9%88%E0%B8%B2%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%98%E0%B8%B2%E0%B8%A3+%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%9F%E0%B9%88/@13.4257391,101.2482888,17z/data=!4m6!3m5!1s0x311d2f00548d01e1:0x4a2f507dc8af056f!8m2!3d13.4257391!4d101.2482888!16s%2Fg%2F11vrch93nq"
    },
    "wanwaan-cafe": {
      lat: 13.4517208,
      lng: 101.1786277,
      openMin: 450,
      closeMin: 1020,
      hoursTextTh: "เปิด 07:30 – 17:00 น. (ร้านวันวาน พนัสนิคม • 46 รีวิว)",
      hoursTextEn: "07:30 – 17:00 (46 Google Maps reviews)",
      hoursTextZh: "07:30 – 17:00（46 条谷歌好评）",
      rating: 4.2,
      reviewCountText: "Google Maps & บ้านสานใจ #14 • 4.2★ (46 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B8%A7%E0%B8%B2%E0%B8%99+%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1/@13.4517208,101.1786277,17z/data=!4m6!3m5!1s0x311d2fc3d7780859:0x5b589175d78f1a87!8m2!3d13.4517208!4d101.1786277!16s%2Fg%2F11bwl3rdp_"
    },
    "sis-garden": {
      lat: 13.4442831,
      lng: 101.1780058,
      closedNote: "Google Maps แจ้งปิดชั่วคราว แนะนำเช็กเพจร้านก่อนเดินทาง",
      rating: 4.5,
      reviewCountText: "Google Maps • 4.5★ (140 รีวิว • เช็กสถานะก่อนไป)",
      reviewSource: "Google Maps / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/Sis+Garden+(%E0%B8%8B%E0%B8%B4%E0%B8%AA%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B9%80%E0%B8%94%E0%B9%89%E0%B8%99+%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1)/@13.4442831,101.1780058,17z/data=!4m6!3m5!1s0x311d2fc5f0a9758f:0xdd2f1d6fd326f983!8m2!3d13.4442831!4d101.1780058!16s%2Fg%2F11by__8qxv"
    },
    "ho-phra-phanat": {
      lat: 13.4517979,
      lng: 101.1769884,
      rating: 4.5,
      reviewCountText: "Google Maps • 4.5★ (81 รีวิว • แลนด์มาร์กคู่เมือง)",
      reviewSource: "Google Maps / SEED Stories",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%AB%E0%B8%AD%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%9A%E0%B8%94%E0%B8%B5/@13.4517979,101.1769884,17z/data=!3m6!1s0x311d2fc3b7547525:0xbbc5f59e69e1becd!8m2!3d13.4517979!4d101.1769884!16s%2Fg%2F1hdz061q1"
    },
    "baansanjai-oldbus": {
      lat: 13.4515507,
      lng: 101.181236,
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%84%E0%B8%B4%E0%B8%A7%E0%B8%A3%E0%B8%96%E0%B9%80%E0%B8%81%E0%B9%88%E0%B8%B2+%E0%B8%9E%E0%B8%99%E0%B8%B1%E0%B8%AA%E0%B8%99%E0%B8%B4%E0%B8%84%E0%B8%A1/@13.4515507,101.181236,17z/data=!4m6!3m5!1s0x311d2f33a3d0a18d:0x12ebde59b8e5ed59!8m2!3d13.4515507!4d101.181236!16s%2Fg%2F11vcxvr36d"
    },
    "engkor-cultural-street": {
      lat: 13.4464445,
      lng: 101.1804428,
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B8%9A%E0%B8%B8%E0%B8%8D%E0%B8%8D%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%84%E0%B8%B2%E0%B8%A3/@13.4464445,101.1804428,17z/data=!4m6!3m5!1s0x311d2fc68b7ce54f:0x234cd208e5032b9f!8m2!3d13.4464445!4d101.1804428!16s%2Fg%2F1tp1w8cz"
    },
    "basketry-market": {
      lat: 13.453432,
      lng: 101.181598,
      rating: 4.3,
      reviewCountText: "Google Maps • 4.3★ (129 รีวิว • ตลาดเครื่องจักสาน)",
      reviewSource: "Google Maps / TikTok / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%88%E0%B8%B1%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%99/@13.453432,101.181598,17z/data=!4m6!3m5!1s0x311d2fc1c110ed63:0x19375f428d6e57f3!8m2!3d13.453432!4d101.181598!16s%2Fg%2F1hdzw608f"
    },
    "tbhc-1978-center": {
      lat: 13.451677,
      lng: 101.1792859,
      rating: 4.7,
      reviewCountText: "Google Maps & SACIT #167 • 4.7★ (101 รีวิว)",
      reviewSource: "Google Maps / SACIT #167",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A8%E0%B8%B9%E0%B8%99%E0%B8%A2%E0%B9%8C%E0%B8%AA%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%AA%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%9D%E0%B8%B5%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%88%E0%B8%B1%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%99%E0%B8%94%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B9%84%E0%B8%A1%E0%B9%89%E0%B9%84%E0%B8%9C%E0%B9%88/@13.451677,101.1792859,17z"
    },
    "ban-pranee-showroom": {
      lat: 13.4553657,
      lng: 101.1797809,
      rating: 4.2,
      reviewCountText: "Google Maps • 4.2★ (228 รีวิว • จักสานใหญ่สุดในโลก)",
      reviewSource: "Google Maps / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.4553657,101.1797809"
    },
    "samwang-floating-market": {
      lat: 13.4570584,
      lng: 101.2260869,
      rating: 4.2,
      reviewCountText: "Google Maps & Wongnai • 4.2★ (1,403 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%B3+3+%E0%B8%A7%E0%B8%B1%E0%B8%87/@13.4570584,101.2260869,17z/data=!4m6!3m5!1s0x311d2f7807315375:0x540956d9d997c619!8m2!3d13.4570584!4d101.2260869!16s%2Fg%2F11fn8nkkvv"
    },
    "wat-luangphisam": {
      lat: 13.5011686,
      lng: 101.2701928,
      openMin: 480,
      closeMin: 1020,
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น. (ถ้ำลอดมหาจักรพรรดิ • 4,613 รีวิว!)",
      hoursTextEn: "Daily 08:00 – 17:00 (4,613 Google Maps reviews!)",
      hoursTextZh: "每日 08:00 – 17:00（4,613 条真实谷歌好评！）",
      rating: 4.5,
      reviewCountText: "Google Maps ยอดฮิต • 4.5★ (4,613 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / TikTok",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%A5%E0%B8%A7%E0%B8%87%E0%B8%9E%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%8B%E0%B8%A1/@13.5011686,101.2701928,17z/data=!4m6!3m5!1s0x311d266bed0dc881:0xfe44656829be96c4!8m2!3d13.5011686!4d101.2701928!16s%2Fg%2F11c1s16f9m"
    },
    "wat-namatum": {
      lat: 13.4208587,
      lng: 101.1868699,
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (เจดีย์ขาวทองศิลปะลังกา • 439 รีวิว)",
      hoursTextEn: "Daily 06:00 – 18:00 (439 Google Maps reviews)",
      hoursTextZh: "每日 06:00 – 18:00（439 条谷歌好评）",
      rating: 4.7,
      reviewCountText: "Google Maps & Lemon8 • 4.7★ (439 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / TikTok",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%99%E0%B8%B2%E0%B8%A1%E0%B8%B0%E0%B8%95%E0%B8%B9%E0%B8%A1/@13.4208587,101.1868699,17z/data=!4m6!3m5!1s0x311d2e487f02cc85:0x5fb65be75e900ced!8m2!3d13.4208587!4d101.1868699!16s%2Fg%2F1trsvgpq"
    },
    "wat-tai-tonlan": {
      lat: 13.4914767,
      lng: 101.1814865,
      image: "assets/images/trip/temple-ayutthaya-ubosot.jpg",
      rating: 4.5,
      reviewCountText: "Google Maps & Lemon8 • 4.5★ (154 รีวิว)",
      reviewSource: "Google Maps / Lemon8 / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%83%E0%B8%95%E0%B9%89%E0%B8%95%E0%B9%89%E0%B8%99%E0%B8%A5%E0%B8%B2%E0%B8%99/@13.4914767,101.1814865,17z/data=!4m6!3m5!1s0x311d25430504646f:0x5ea6259b1404d51f!8m2!3d13.4914767!4d101.1814865!16s%2Fg%2F121ngs27"
    },
    "wat-donthong": {
      nameTh: "วัดดอนทอง พนัสนิคม (วัดเก่าแก่ศักดิ์สิทธิ์ฝั่งตะวันตก • 421 รีวิว)",
      nameEn: "Wat Don Thong (Revered Historic Temple • 421 Reviews)",
      nameZh: "东通古寺（帕那西部高人气香火名寺 • 421条好评）",
      areaTh: "ต.วัดโบสถ์ • อ.พนัสนิคม (โซนตะวันตกใกล้คลองหลวง)",
      lat: 13.4888709,
      lng: 101.1367702,
      rating: 4.7,
      reviewCountText: "Google Maps • 4.7★ (421 รีวิว)",
      reviewSource: "Google Maps / Wongnai",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%94%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%AD%E0%B8%87/@13.4888709,101.1367702,17z/data=!4m6!3m5!1s0x311d3aca9b17eb3b:0x7a32ab1c2562dd11!8m2!3d13.4888709!4d101.1367702!16s%2Fg%2F1tdpjj_s"
    },
    "wat-phlab-kokaew": {
      id: "wat-kokaew",
      district: "temple",
      emoji: "🛕",
      nameTh: "วัดเกาะแก้วนครสวรรค์ (วัดเก่ากลางเมือง & โลเคชัน 2499 • 66 รีวิว)",
      nameEn: "Wat Ko Kaeo Nakhon Sawan (Historic Town Temple & '2499' Film Location)",
      nameZh: "阁แก้ว那空沙旺古寺（老城古刹与电影取景地）",
      areaTh: "ต.พนัสนิคม • ใจกลางเมืองพนัส",
      lat: 13.4561906,
      lng: 101.1807142,
      rating: 4.4,
      reviewCountText: "Google Maps & บ้านสานใจ #33 • 4.4★ (66 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%81%E0%B8%B2%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%AA%E0%B8%A7%E0%B8%A3%E0%B8%A3%E0%B8%84%E0%B9%8C/@13.4561906,101.1807142,17z/data=!4m6!3m5!1s0x311d2fea8d4a7ff1:0x931dd89be4ce2b2a!8m2!3d13.4561906!4d101.1807142!16s%2Fg%2F1hm3lgg3n"
    }
  };

  // Apply patches & filter out permanently closed THE 13 Coffee & Chill
  DATA.places = DATA.places
    .filter((p) => p.id !== "the13-coffee-chill")
    .map((p) => {
      const patch = VERIFIED_PATCHES[p.id];
      if (!patch) return p;
      return Object.assign({}, p, patch);
    });

  /* ==========================================================================
     2. 17 Dedicated Verified Phanat Nikhom Temples & Ancient Sacred Sites
        (Total Temples = 22 across EVERY subdistrict of Amphoe Phanat Nikhom!)
     ========================================================================== */
  const NEW_TEMPLES = [
    {
      id: "wat-huathanon",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 289 รีวิว",
      badges: ["🛕 วัดดังพนัสนิคม", "หลวงพ่อติ้วไม้แต้ว", "289 รีวิว"],
      nameTh: "วัดหัวถนน (วัดหลวงพ่อติ้ว ศักดิ์สิทธิ์อายุ 200+ ปี)",
      nameEn: "Wat Hua Thanon (Sacred Luang Pho Tio • 200+ Years)",
      nameZh: "华塔农古寺（200年神圣龙婆雕木佛）",
      areaTh: "ต.หัวถนน • อ.พนัสนิคม (โซนเหนือ • ชุมชนลาวเวียง)",
      lat: 13.5212644,
      lng: 101.2053345,
      image: "assets/images/trip/temple-huathanon-real.jpg",
      imageSourceNote: "ภาพถ่ายจริงอุโบสถวัดหัวถนน อ.พนัสนิคม • Wikimedia Commons",
      openMin: 360,
      closeMin: 1140,
      hoursTextTh: "เปิดทุกวัน 06:00 – 19:00 น. (ไหว้ขอพรหลวงพ่อติ้ว & ชมอุโบสถงดงาม)",
      hoursTextEn: "Daily 06:00 – 19:00 (Revered Luang Pho Tio wooden Buddha)",
      hoursTextZh: "每日 06:00 – 19:00（参拜神圣龙婆雕佛像）",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 4.5,
      reviewCountText: "Google Maps • 4.5★ (289 รีวิว)",
      reviewSource: "Google Maps / ชุมชนหัวถนน",
      comments: [
        "“วัดเก่าแก่ศักดิ์สิทธิ์คู่ชาวลาวเวียงพนัสนิคม มาขอพรหลวงพ่อติ้วที่แกะสลักจากไม้แต้วโบราณ อุโบสถหน้าบันวิจิตรและสงบมาก” — รีวิว Google Maps",
        "“ลานจอดรถกว้างขวาง บรรยากาศร่มเย็น ประเพณีแห่หลวงพ่อติ้วช่วงสงกรานต์ยิ่งใหญ่มาก” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "สร้างขึ้นตั้งแต่ พ.ศ. 2360 สมัยต้นกรุงรัตนโกสินทร์โดยบรรพบุรุษชาวลาวเวียงจันทน์",
        "ประดิษฐาน “หลวงพ่อติ้ว” พระพุทธรูปศักดิ์สิทธิ์แกะสลักจากไม้แต้ว",
        "หน้าบันอุโบสถสีแดง-ทองแกะสลักวิจิตร และประเพณีแห่หลวงพ่อติ้ว 19 เมษายนทุกปี"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%96%E0%B8%99%E0%B8%99+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.5212644,101.2053345,17z/data=!4m6!3m5!1s0x311d24ffe2262155:0xc4102d3c0efcc7c4!8m2!3d13.5212644!4d101.2053345!16s%2Fg%2F1ts3hnw0",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%96%E0%B8%99%E0%B8%99+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.5212644,101.2053345,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ไหว้หลวงพ่อติ้วไม้แต้วอายุกว่า 200 ปี! วัดหัวถนน พนัสนิคม มรดกชาวลาวเวียงจันทน์",
          "วัดดังโซนเหนือพนัสที่คนรีวิวเกือบ 300 คน! พาสักการะวัดหัวถนน"
        ],
        bestLight: "08:00 – 10:30 น. แสงเช้าส่องหน้าบันสีแดง-ทองและเสาหงส์กินรีคมชัดมาก",
        outfitTip: "ชุดสุภาพสีครีมหรือผ้าทอพื้นถิ่นเข้ากับงานพุทธศิลป์ไทย-ลาว",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "มุมเงยถ่ายหน้าบันสีแดง-ทองและลายปูนปั้นเสาอุโบสถวัดหัวถนนตัดกับท้องฟ้า" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "เข้ากราบสักการะหลวงพ่อติ้วอย่างสำรวมและเล่าเรื่องประวัติไม้แต้ว" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศสงบร่มรื่นรอบวัดและลวดลายวิจิตรบริเวณซุ้มประตู" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนเที่ยวช่วงงานประจำปีแห่หลวงพ่อติ้ว 19 เมษายน และขับต่อไปวัดหลวงพี่แซม" }
        ],
        brief: {
          introScript: "“พาขึ้นโซนเหนือของพนัสนิคมมาสักการะหนึ่งในวัดที่ศักดิ์สิทธิ์และเก่าแก่ที่สุดของอำเภอครับ ที่นี่คือ วัดหัวถนน (วัดหลวงพ่อติ้ว) สร้างมาตั้งแต่ปี พ.ศ. 2360 กว่า 200 ปีมาแล้ว!”",
          storyFacts: [
            "วัดหัวถนนสร้างโดยบรรพบุรุษชาวลาวเวียงจันทน์ที่อพยพมาตั้งถิ่นฐานในอำเภอพนัสนิคมตั้งแต่สมัยรัตนโกสินทร์ตอนต้น",
            "องค์พระศักดิ์สิทธิ์คู่บ้านคู่เมืองคือ “หลวงพ่อติ้ว” แกะสลักจากไม้แต้ว มีผู้คนศรัทธามากราบขอพรเรื่องโชคลาภและแคล้วคลาด",
            "ทุกวันที่ 19 เมษายนของทุกปีจะมีประเพณีแห่หลวงพ่อติ้วที่ยิ่งใหญ่เป็นเอกลักษณ์ของชาวพนัสนิคม"
          ],
          mustMention: ["หลวงพ่อติ้วแกะสลักไม้แต้วอายุกว่า 200 ปี", "หน้าบันอุโบสถสีแดง-ทองและเสากินรีสุดวิจิตร", "ประเพณีแห่หลวงพ่อติ้ว 19 เมษายน"],
          practicalTip: "พิกัด ต.หัวถนน อ.พนัสนิคม เปิด 06:00–19:00 น. (Google Maps 4.5★ จาก 289 รีวิว) ขับเชื่อมไปวัดหลวงพี่แซมหรือวัดใต้ต้นลานได้สะดวก",
          outroScript: "“มาพนัสนิคมโซนเหนือ อย่าลืมแวะกราบหลวงพ่อติ้ว วัดหัวถนน เพื่อความเป็นสิริมงคลนะครับ! #วัดหัวถนน #หลวงพ่อติ้ว #วัดพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-thunghiang",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 224 รีวิว",
      badges: ["🛕 วัดดังสายบุญ", "หลวงพ่อบุญ วัดทุ่งเหียง", "224 รีวิว"],
      nameTh: "วัดทุ่งเหียง พนัสนิคม (หลวงพ่อบุญ & ศูนย์สงเคราะห์เด็ก)",
      nameEn: "Wat Thung Hiang (Luang Pho Bun & Charity Sanctuary)",
      nameZh: "通贤寺（龙婆汶名寺与公益儿童中心）",
      areaTh: "ต.หมอนนาง • อ.พนัสนิคม (โซนใต้)",
      lat: 13.3631008,
      lng: 101.2202308,
      image: "assets/images/trip/temple-water-sanctuary.jpg",
      imageSourceNote: "ภาพพุทธศิลป์ประกอบเส้นทางไหว้พระวัดทุ่งเหียง",
      openMin: 480,
      closeMin: 1020,
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น. (ไหว้พระทำบุญ & ร่วมแบ่งปันเพื่อการศึกษาเด็ก)",
      hoursTextEn: "Daily 08:00 – 17:00 (Temple pilgrimage & charity center)",
      hoursTextZh: "每日 08:00 – 17:00（礼佛祈福与慈善助学）",
      closedNote: "",
      visitMin: 40,
      photoMin: 20,
      rating: 4.3,
      reviewCountText: "Google Maps • 4.3★ (224 รีวิว)",
      reviewSource: "Google Maps / ชาวชลบุรี",
      comments: [
        "“วัดดังสายบุญของพนัสนิคม นอกจากมากราบสรีระสังขารและรูปหล่อหลวงพ่อบุญแล้ว ยังได้ร่วมทำบุญเลี้ยงอาหารและบริจาคทุนการศึกษาให้น้องๆ เด็กกำพร้าด้วย อิ่มใจมาก” — รีวิว Google Maps",
        "“วัดกว้างขวางร่มรื่น เงียบสงบ เดินทางสะดวกเส้นพนัส–บ่อทอง” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "วัดของ “หลวงพ่อบุญ โสภโณ” อดีตพระเกจิอาจารย์ผู้เปี่ยมเมตตาแห่งพนัสนิคม",
        "มีสถานสงเคราะห์และโรงเรียนดูแลเด็กด้อยโอกาสให้ผู้มีจิตศรัทธาร่วมแบ่งปัน",
        "ยอดรีวิว Google Maps กว่า 224 รีวิว แวะควบคู่กับวัดชุมแสงศรีวนารามได้ใน 5 นาที"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%97%E0%B8%B8%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%AB%E0%B8%B5%E0%B8%A2%E0%B8%87+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.3631008,101.2202308,17z/data=!4m6!3m5!1s0x311d2c37fa1b78e3:0x8a00f7fd7ecf4234!8m2!3d13.3631008!4d101.2202308!16s%2Fg%2F1hc48ywst",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%97%E0%B8%B8%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%AB%E0%B8%B5%E0%B8%A2%E0%B8%87+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.3631008,101.2202308,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "อิ่มบุญอิ่มใจ! ไหว้หลวงพ่อบุญ วัดทุ่งเหียง พนัสนิคม พร้อมร่วมแบ่งปันทุนการศึกษาเด็ก",
          "วัดสายเมตตาบารมีแห่งพนัสนิคม โซนหมอนนางที่คนชลบุรีแวะทำบุญตลอดปี"
        ],
        bestLight: "08:30 – 11:00 น. แสงเช้าอบอุ่น เหมาะแวะทำบุญถวายเพลหรือบริจาคสิ่งของ",
        outfitTip: "ชุดสุภาพเรียบร้อยสำหรับทำบุญและเยี่ยมสถานสงเคราะห์",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนป้ายวัดทุ่งเหียงและบรรยากาศร่มรื่นภายในวัด" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "กราบสักการะรูปหล่อหลวงพ่อบุญอย่างสำรวม" },
          { step: "Shot 3 (B-Roll)", detail: "มุมทำบุญบริจาคสิ่งของ/สมุดหนังสือเพื่อการศึกษาเด็ก (ไม่ถ่ายหน้าเด็กโดยไม่ได้รับอนุญาต)" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนสายบุญแวะวัดทุ่งเหียงและขับต่ออีก 5 นาทีไปวัดชุมแสงศรีวนาราม" }
        ],
        brief: {
          introScript: "“ใครเป็นสายบุญที่อยากได้ทั้งไหว้พระเกจิดังและร่วมแบ่งปันโอกาสให้น้องๆ เด็กด้อยโอกาส ต้องมาที่ วัดทุ่งเหียง ตำบลหมอนนาง อำเภอพนัสนิคม เลยครับ!”",
          storyFacts: [
            "วัดทุ่งเหียงเป็นที่รู้จักอย่างกว้างขวางจากบารมีเมตตาธรรมของ “หลวงพ่อบุญ โสภโณ” อดีตเจ้าอาวาส",
            "ภายในวัดมีศูนย์สงเคราะห์และอุปการะเด็กกำพร้า–เด็กยากไร้จากทั่วประเทศ ให้ได้รับการศึกษาและที่พักพิง",
            "ผู้มีจิตศรัทธาสามารถแวะไหว้พระพร้อมนำข้าวสาร อาหารแห้ง หรืออุปกรณ์การเรียนมาร่วมบริจาคได้ทุกวัน"
          ],
          mustMention: ["สักการะหลวงพ่อบุญ วัดทุ่งเหียง", "ทำบุญแบ่งปันอุปกรณ์การเรียน/อาหารให้น้องๆ", "Google Maps 4.3★ (224 รีวิว)"],
          practicalTip: "พิกัด ต.หมอนนาง อ.พนัสนิคม เปิดทุกวัน 08:00–17:00 น. อยู่ใกล้กับวัดชุมแสงศรีวนารามเพียง 5 นาที",
          outroScript: "“เที่ยวพนัสนิคมแบบได้ทั้งความสุขใจและได้ส่งต่อบุญ แวะมาที่วัดทุ่งเหียงกันนะครับ! #วัดทุ่งเหียง #ทำบุญพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-monnang",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 209 รีวิว",
      badges: ["🛕 วัดคู่ชุมชนหมอนนาง", "ภาพจริงของวัด", "209 รีวิว"],
      nameTh: "วัดหมอนนาง พนัสนิคม (วัดศูนย์รวมศรัทธา ต.หมอนนาง)",
      nameEn: "Wat Monnang (Historic Community Temple • 209 Reviews)",
      nameZh: "蒙南寺（蒙南社区香火古寺 • 209条好评）",
      areaTh: "ต.หมอนนาง • อ.พนัสนิคม (เส้นพนัส–เกาะโพธิ์)",
      lat: 13.419945,
      lng: 101.204117,
      image: "assets/images/trip/temple-monnang-real.jpg",
      imageSourceNote: "ภาพถ่ายจริงซุ้มประตูและอุโบสถวัดหมอนนาง อ.พนัสนิคม • Wikimedia Commons",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (แวะง่ายริมเส้นทางหลักพนัสนิคม–เกาะโพธิ์)",
      hoursTextEn: "Daily 06:00 – 18:00 (Easy stop along Phanat–Ko Pho Rd.)",
      hoursTextZh: "每日 06:00 – 18:00（帕那-阁坡主路沿线）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.3,
      reviewCountText: "Google Maps • 4.3★ (209 รีวิว)",
      reviewSource: "Google Maps / ชุมชนหมอนนาง",
      comments: [
        "“วัดเก่าแก่ศูนย์รวมจิตใจชาวตำบลหมอนนาง ซุ้มประตูและอุโบสถสีทองอร่าม โดดเด่นเห็นชัดตั้งแต่ริมถนน บรรยากาศสะอาดสงบ” — รีวิว Google Maps",
        "“แวะไหว้พระทำบุญได้ง่ายมาก เพราะอยู่เส้นเดียวกับวัดนามะตูมและลำน้ำคาเฟ่” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "วัดศูนย์กลางชุมชนตำบลหมอนนาง พื้นที่กว่า 10 ไร่ สงบร่มรื่นและสะอาดมาก",
        "ซุ้มประตูวัดและพระอุโบสถทรงไทยสีทองงดงาม โดดเด่นริมเส้นทางพนัส–เกาะโพธิ์",
        "อยู่ห่างจากวัดนามะตูมและลำน้ำคาเฟ่เพียง 3–5 นาที จัดรูทไหว้พระ+คาเฟ่ได้ลงตัว"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%AD%E0%B8%99%E0%B8%99%E0%B8%B2%E0%B8%87/@13.419945,101.204117,17z/data=!4m6!3m5!1s0x311d2f00003b7321:0x43a5cdf7ec471366!8m2!3d13.419945!4d101.204117!16s%2Fg%2F11z_9skprv",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%AD%E0%B8%99%E0%B8%99%E0%B8%B2%E0%B8%87/@13.419945,101.204117,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "เส้นทางไหว้พระโซนใต้พนัสนิคม: วัดนามะตูม → วัดหมอนนาง → ลำน้ำคาเฟ่ ครบในครึ่งวัน!",
          "แวะกราบพระทำบุญที่วัดหมอนนาง วัดศูนย์รวมศรัทธาชุมชนพนัสนิคม"
        ],
        bestLight: "08:00 – 10:30 น. หรือ 15:30 – 17:00 น. แสงส่องซุ้มประตูและเจดีย์ทองสวยมาก",
        outfitTip: "ชุดสุภาพเรียบร้อยสำหรับเข้าวัดและเที่ยวคาเฟ่ต่อ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ถ่ายมุมกว้างซุ้มประตูวัดหมอนนางและยอดอุโบสถสีทอง" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ไหว้พระขอพรภายในลานวัดอันเงียบสงบ" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตเจดีย์ทองและธงธรรมจักรพลิ้วไหวตามลม" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำเส้นทางต่อจากวัดหมอนนางไป Yoo Barn Homebrew หรือลำน้ำคาเฟ่ใน 3 นาที" }
        ],
        brief: {
          introScript: "“ขับรถออกจากตัวเมืองพนัสลงมาทางเกาะโพธิ์เพียงไม่กี่นาที จะพบกับ วัดหมอนนาง วัดใหญ่ศูนย์รวมศรัทธาของชาวตำบลหมอนนางที่สวยงามและแวะไหว้พระง่ายมากครับ!”",
          storyFacts: [
            "ตั้งอยู่ในตำบลหมอนนาง พื้นที่กว่า 10 ไร่ เป็นศูนย์กลางงานบุญและวัฒนธรรมชุมชน",
            "โดดเด่นด้วยซุ้มประตูวัดและพระอุโบสถทรงไทยสีทองอร่าม สะอาดและเงียบสงบ",
            "โลเคชันดีมาก อยู่ตรงกลางระหว่างวัดนามะตูม, Yoo Barn Homebrew และลำน้ำคาเฟ่"
          ],
          mustMention: ["ซุ้มประตูและอุโบสถวัดหมอนนาง", "Google Maps 4.3★ (209 รีวิว)", "รูทเชื่อมวัดนามะตูม + ลำน้ำคาเฟ่"],
          practicalTip: "พิกัด ต.หมอนนาง อ.พนัสนิคม เปิดทุกวัน 06:00–18:00 น. จอดรถภายในลานวัดได้สะดวก",
          outroScript: "“แวะเติมแต้มบุญที่วัดหมอนนางแล้วไปจิบกาแฟริมน้ำต่อ ฟินทั้งวันแน่นอนครับ! #วัดหมอนนาง #ไหว้พระพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-noen-langtao",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 148 รีวิว",
      badges: ["🛕 วัดตำนานพระรถเมรี", "บ้านช้าง • สงบงาม", "148 รีวิว"],
      nameTh: "วัดเนินหลังเต่า พนัสนิคม (วัดเก่าแก่คู่ตำนานพระรถเมรี)",
      nameEn: "Wat Noen Lang Tao (Historic Temple of Phra Rot Legend)",
      nameZh: "龟背坡古寺（帕罗传说历史名寺 • 148条好评）",
      areaTh: "ต.บ้านช้าง • อ.พนัสนิคม",
      lat: 13.43117,
      lng: 101.1940726,
      image: "assets/images/trip/sight-ho-trai-temple.jpg",
      imageSourceNote: "ภาพสถาปัตยกรรมวัดไทยประกอบเส้นทางไหว้พระ ต.บ้านช้าง",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (เงียบสงบ ร่มรื่น ชุมชนบ้านช้าง)",
      hoursTextEn: "Daily 06:00 – 18:00 (Peaceful hillside temple)",
      hoursTextZh: "每日 06:00 – 18:00（静谧坡地古寺）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.5,
      reviewCountText: "Google Maps • 4.5★ (148 รีวิว)",
      reviewSource: "Google Maps / ชาวบ้านช้าง",
      comments: [
        "“วัดสงบร่มรื่นมาก ตั้งอยู่บนเนินดินสูงสมชื่อเนินหลังเต่า ชาวพนัสนิยมมาทำบุญวันพระและกราบพระประธานขอพร” — รีวิว Google Maps",
        "“อยู่ไม่ไกลจากตัวเมืองพนัสและวัดนามะตูม บรรยากาศสะอาดและเป็นระเบียบ” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "ชื่อ “เนินหลังเต่า” เชื่อมโยงกับตำนานพื้นบ้านเมืองพระรถ–นางสิบสองของชาวพนัสนิคม",
        "ตั้งบนเนินดินสูงร่มรื่นในตำบลบ้านช้าง ได้คะแนน 4.5★ จาก 148 รีวิวบน Google Maps",
        "ขับจากตัวเมืองพนัสเพียง 5 นาที ใกล้ทั้งวัดนามะตูมและ Yoo Barn Homebrew"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%99%E0%B8%B4%E0%B8%99%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%87%E0%B9%80%E0%B8%95%E0%B9%88%E0%B8%B2/@13.43117,101.1940726,17z/data=!4m6!3m5!1s0x311d2fb25c6d0515:0xbf9b8b232110edd5!8m2!3d13.43117!4d101.1940726!16s%2Fg%2F1hc4qhjrg",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%80%E0%B8%99%E0%B8%B4%E0%B8%99%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%87%E0%B9%80%E0%B8%95%E0%B9%88%E0%B8%B2/@13.43117,101.1940726,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ชื่อวัดสุดยูนีคในพนัสนิคม! ทำไมถึงชื่อ ‘วัดเนินหลังเต่า’ ตำนานเมืองพระรถ–นางสิบสอง",
          "ไหว้พระสงบๆ ใกล้เมืองพนัส 5 นาที ที่วัดเนินหลังเต่า ต.บ้านช้าง"
        ],
        bestLight: "08:00 – 10:30 น. แสงเช้าใต้ร่มไม้บนเนินวัดเย็นสบายมาก",
        outfitTip: "ชุดสุภาพโทนสบายตา",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดด้วยป้ายชื่อวัดเนินหลังเต่าแล้วชวนตั้งคำถามถึงที่มาของชื่อวัด" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมกว้างพระอุโบสถบนเนินดินสูงและต้นไม้ใหญ่รอบวัด" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตไหว้พระขอพรและเสียงระฆังวัดสงบๆ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำขับต่อ 4 นาทีไปวัดนามะตูม" }
        ],
        brief: {
          introScript: "“รู้ไหมครับว่าที่พนัสนิคมมีวัดชื่อน่ารักและเก่าแก่มากๆ ชื่อว่า ‘วัดเนินหลังเต่า’! แค่ชื่อก็มีตำนานเชื่อมโยงกับเรื่องพระรถเมรีด้วยนะครับ!”",
          storyFacts: [
            "ตั้งอยู่ในตำบลบ้านช้าง ลักษณะภูมิประเทศเป็นเนินดินโค้งนูนคล้ายกระดองเต่า ชาวบ้านจึงเรียกว่าเนินหลังเต่า",
            "เป็นวัดคู่ชุมชนที่ได้รับความนิยมมากในพนัสนิคม (4.5★ จาก 148 รีวิวบน Google Maps)",
            "บรรยากาศร่มรื่นสะอาดตา อยู่ใกล้ตัวเมืองพนัสเพียง 5 นาทีเท่านั้น"
          ],
          mustMention: ["ที่มาชื่อวัดเนินหลังเต่า & ตำนานพื้นบ้าน", "ความสงบร่มรื่นและคะแนนรีวิว 4.5★ (148 รีวิว)", "พิกัดเชื่อมวัดนามะตูมและตลาดจักสาน"],
          practicalTip: "พิกัด ต.บ้านช้าง อ.พนัสนิคม เปิดทุกวัน 06:00–18:00 น.",
          outroScript: "“สายเล่าเรื่องตำนานท้องถิ่นและสายไหว้พระ ต้องแวะเช็คอินวัดเนินหลังเต่า พนัสนิคมนะครับ! #วัดเนินหลังเต่า #วัดพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "sra-siliam-prarot",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "โบราณสถานทวารวดี • 130 รีวิว",
      badges: ["🛕 โบราณสถานทวารวดี", "สระน้ำโบราณ 1,000+ ปี", "130 รีวิว"],
      nameTh: "โบราณสถานสระสี่เหลี่ยม (หลักฐานเมืองโบราณทวารวดีพนัสนิคม)",
      nameEn: "Sra Siliam Ancient Dvaravati Reservoir & Monument (1,000+ Yrs)",
      nameZh: "四方古池遗迹（千年陀罗钵地文明遗址 • 130条好评）",
      areaTh: "ต.สระสี่เหลี่ยม • อ.พนัสนิคม (โบราณสถานกรมศิลปากร)",
      lat: 13.564235,
      lng: 101.2098239,
      image: "assets/images/gallery/oldtown-10-hophra-bridge.jpg",
      imageSourceNote: "ภาพบรรยากาศโบราณสถานและสายน้ำเมืองพนัสนิคม",
      openMin: 420,
      closeMin: 1080,
      hoursTextTh: "เปิดเข้าชมทุกวัน 07:00 – 18:00 น. (โบราณสถานกรมศิลปากร เข้าชมฟรี)",
      hoursTextEn: "Daily 07:00 – 18:00 (Free Dvaravati archaeological park)",
      hoursTextZh: "每日 07:00 – 18:00（免费参观千年古迹）",
      closedNote: "",
      visitMin: 35,
      photoMin: 25,
      rating: 4.2,
      reviewCountText: "Google Maps • 4.2★ (130 รีวิว)",
      reviewSource: "Google Maps / กรมศิลปากร",
      comments: [
        "“สระน้ำโบราณขุดศิลาแลงแกะสลักภาพสัตว์มงคลสมัยทวารวดี-ขอม อายุกว่าพันปี! Unseen เชิงประวัติศาสตร์ที่คนนอกพื้นที่ยังไม่ค่อยรู้” — รีวิว Google Maps",
        "“เงียบสงบ ร่มรื่น มีป้ายข้อมูลประวัติศาสตร์ให้อ่านครบ เหมาะพาเด็กๆ มาเรียนรู้รากเหง้าชลบุรี” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "สระน้ำศักดิ์สิทธิ์โบราณสมัยทวารวดี ขุดลงในชั้นศิลาแลงและแกะสลักภาพช้าง–มกร–สิงห์ที่ผนังสระ",
        "ขึ้นทะเบียนเป็นโบราณสถานแห่งชาติโดยกรมศิลปากร เป็นหลักฐานความรุ่งเรืองของพนัสนิคมกว่า 1,000 ปี",
        "เชื่อมเส้นทางประวัติศาสตร์เมืองพระรถคู่กับวัดหน้าพระธาตุและพระธาตุเนินธาตุ"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B9%82%E0%B8%9A%E0%B8%A3%E0%B8%B2%E0%B8%93%E0%B8%AA%E0%B8%96%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B5%E0%B9%88%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%A1/@13.564235,101.2098239,17z/data=!3m6!1s0x311d247e57f1284f:0x8ca9f07bbdfdd78d!8m2!3d13.564235!4d101.2098239!16s%2Fg%2F120t4rfl",
      reviewUrl: "https://www.google.com/maps/place/%E0%B9%82%E0%B8%9A%E0%B8%A3%E0%B8%B2%E0%B8%93%E0%B8%AA%E0%B8%96%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B5%E0%B9%88%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%A1/@13.564235,101.2098239,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ชลบุรีมีโบราณสถานอายุ 1,000 ปี?! พาดูสระน้ำศิลาแลงแกะสลัก ‘โบราณสถานสระสี่เหลี่ยม’ พนัสนิคม",
          "Unseen ประวัติศาสตร์ทวารวดีในพนัสนิคม ที่สายคอนเทนต์ความรู้ต้องมาถ่าย!"
        ],
        bestLight: "08:30 – 10:30 น. หรือ 15:30 – 17:00 น. แสงเฉียงทำให้เห็นรอยสลักหินศิลาแลงชัดขึ้น",
        outfitTip: "ชุดโทนเอิร์ธโทน กางเกงสบายๆ รองเท้าผ้าใบเดินสำรวจโบราณสถาน",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตมุมกว้างเห็นสระศิลาแลงโบราณพร้อมคำโปรย ‘พนัสนิคมมีอายุเก่าแก่กว่า 1,000 ปี!’" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ซูมดูรอยแกะสลักบนผนังศิลาแลงและป้ายข้อมูลกรมศิลปากร" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศเงียบสงบและร่มเงาไม้ใหญ่รอบพื้นที่โบราณสถาน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนแวะต่อวัดหัวถนนและวัดหลวงพี่แซมในโซนเหนือเดียวกัน" }
        ],
        brief: {
          introScript: "“ใครคิดว่าชลบุรีมีแต่ทะเล วันนี้พามาดูหลักฐานอารยธรรมอายุกว่า 1,000 ปีกลางอำเภอพนัสนิคมครับ! ที่นี่คือ โบราณสถานสระสี่เหลี่ยม สระน้ำศิลาแลงแกะสลักสมัยทวารวดี!”",
          storyFacts: [
            "โบราณสถานสระสี่เหลี่ยมเป็นสระน้ำโบราณรูปสี่เหลี่ยมจัตุรัสขุดลงในชั้นหินศิลาแลงธรรมชาติ",
            "บริเวณขอบสระพบรอยแกะสลักนูนต่ำรูปช้าง สิงห์ มกร และกิเลน สันนิษฐานว่าเป็นสระศักดิ์สิทธิ์ในพิธีกรรมสมัยทวารวดี–ขอม",
            "เป็นหนึ่งในหลักฐานสำคัญว่าพื้นที่พนัสนิคมเคยเป็นเมืองท่าและศูนย์กลางพุทธศาสนาโบราณก่อนสมัยสุโขทัย"
          ],
          mustMention: ["สระน้ำขุดศิลาแลงอายุกว่า 1,000 ปี", "ภาพจำหลักสัตว์มงคลบนผนังศิลาแลง", "Google Maps 4.2★ (130 รีวิว) เข้าชมฟรี"],
          practicalTip: "พิกัด ต.สระสี่เหลี่ยม อ.พนัสนิคม (โซนเหนือสุดของอำเภอ) เปิด 07:00–18:00 น. เข้าชมฟรี",
          outroScript: "“อยากเข้าใจรากเหง้าพันปีของพนัสนิคม ต้องแวะมาชมโบราณสถานสระสี่เหลี่ยมสักครั้งครับ! #โบราณสถานสระสี่เหลี่ยม #เมืองพระรถ #พนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-uthok-watnam",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 95 รีวิว",
      badges: ["🛕 วัดน้ำ (วัดธรรมยุตแรก)", "คอฟฟี่เมรุตามศรัทธา", "95 รีวิว"],
      nameTh: "วัดอุทกเขปสีมาราม (วัดน้ำ — คอฟฟี่เมรุ & พิพิธภัณฑ์อุทกมรดก)",
      nameEn: "Wat Uthok Khepasimaram (Water Temple, Heritage Museum & Coffee Meru)",
      nameZh: "乌托水寺（五世王古刹、水文化博物馆与随缘咖啡）",
      areaTh: "ต.วัดโบสถ์ • อ.พนัสนิคม (ริมคลองหลวง)",
      lat: 13.4937348,
      lng: 101.1556973,
      image: "assets/images/trip/temple-ayutthaya-ubosot.jpg",
      imageSourceNote: "ภาพอุโบสถและสายน้ำประกอบเส้นทางไหว้พระวัดน้ำ",
      openMin: 420,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 07:00 – 18:00 น. (แวะชมอุโบสถริมน้ำ พิพิธภัณฑ์ & คอฟฟี่เมรุ)",
      hoursTextEn: "Daily 07:00 – 18:00 (Waterside temple, museum & donation coffee)",
      hoursTextZh: "每日 07:00 – 18:00（水岸古刹、博物馆与随缘布施咖啡）",
      closedNote: "",
      visitMin: 45,
      photoMin: 30,
      rating: 4.6,
      reviewCountText: "Google Maps • 4.6★ (95 รีวิว • วัดรางวัลสิ่งแวดล้อม)",
      reviewSource: "Google Maps / ททท. / ชาวพนัส",
      comments: [
        "“วัดสวยสงบมาก บรรยากาศริมคลองหลวงเย็นสบาย มีพิพิธภัณฑ์อุทกมรดกและ ‘คอฟฟี่เมรุ’ กาแฟทำบุญตามศรัทธาที่น่ารักและได้ข้อคิดธรรมะมาก” — รีวิว Google Maps",
        "“วัดธรรมยุตแห่งแรกในพนัสนิคม สมัย ร.5 สะอาด ร่มรื่น ได้รางวัลเสาเสมาธรรมจักรด้านอนุรักษ์สิ่งแวดล้อมด้วย” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "สร้าง พ.ศ. 2436 สมัยรัชกาลที่ 5 เป็นวัดฝ่ายธรรมยุตแห่งแรกของอำเภอพนัสนิคม",
        "ไฮไลต์ Unseen: “คอฟฟี่เมรุ” จิบกาแฟ-เครื่องดื่มทำบุญตามกำลังศรัทธาพร้อมข้อคิดมรณานุสติ",
        "มีพิพิธภัณฑ์อุทกมรดก แหล่งเรียนรู้ชุมชน และได้รับรางวัลเสาเสมาธรรมจักรอนุรักษ์สิ่งแวดล้อม"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%81%E0%B9%80%E0%B8%82%E0%B8%9B%E0%B8%AA%E0%B8%B5%E0%B8%A1%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1+(%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%B3)/@13.4937348,101.1556973,17z/data=!4m6!3m5!1s0x311d3ab17de91755:0x28f9417a27d9a8d2!8m2!3d13.4937348!4d101.1556973!16s%2Fm%2F027s6_m",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%81%E0%B9%80%E0%B8%82%E0%B8%9B%E0%B8%AA%E0%B8%B5%E0%B8%A1%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1+(%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%B3)/@13.4937348,101.1556973,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ไวรัลสายบุญ! จิบกาแฟ ‘คอฟฟี่เมรุ’ ทำบุญตามศรัทธา ที่วัดอุทกเขปสีมาราม (วัดน้ำ) พนัสนิคม",
          "วัดธรรมยุตแห่งแรกในพนัสตั้งแต่สมัย ร.5! ชมอุโบสถริมน้ำ & พิพิธภัณฑ์อุทกมรดก"
        ],
        bestLight: "08:30 – 10:30 น. หรือ 15:30 – 17:00 น. แสงสะท้อนผิวน้ำคลองหลวงสวยสงบมาก",
        outfitTip: "ชุดสุภาพเรียบร้อย สีขาว ครีม หรือผ้าฝ้ายธรรมชาติ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดคลิปด้วยป้าย ‘คอฟฟี่เมรุ’ และแก้วกาแฟทำบุญตามศรัทธา ชวนคนดูสงสัยทันที" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "พาเดินชมพระอุโบสถสมัย ร.5 ริมน้ำและพิพิธภัณฑ์อุทกมรดก" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศต้นไม้เขียวร่มรื่นริมคลองหลวงและป้ายข้อคิดธรรมะ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำเส้นทางไหว้พระ 3 วัดติดกันใน ต.วัดโบสถ์: วัดน้ำ → วัดโบสถ์ → วัดดอนทอง" }
        ],
        brief: {
          introScript: "“วัดอะไรมี ‘คอฟฟี่เมรุ’ ให้จิบกาแฟทำบุญตามศรัทธา?! วันนี้พามาที่ วัดอุทกเขปสีมาราม หรือ ‘วัดน้ำ’ พนัสนิคม วัดธรรมยุตแห่งแรกของอำเภอตั้งแต่สมัยรัชกาลที่ 5 ครับ!”",
          storyFacts: [
            "ก่อตั้งเมื่อ พ.ศ. 2436 ในสมัยรัชกาลที่ 5 ตั้งอยู่ริมสายน้ำคลองหลวง เดิมเคยมีประเพณีตักบาตรโยนบัวและลอยกระทงโบราณ",
            "โดดเด่นด้วยแนวคิดวัดสีเขียว ได้รับรางวัลเสาเสมาธรรมจักรด้านอนุรักษ์สิ่งแวดล้อม และมีพิพิธภัณฑ์อุทกมรดก",
            "มีมุม “คอฟฟี่เมรุ” ให้ญาติโยมแวะชง/จิบเครื่องดื่มพร้อมหยอดตู้ทำบุญตามกำลังศรัทธา ได้ทั้งพักผ่อนและข้อคิดธรรมะ"
          ],
          mustMention: ["วัดน้ำ (ธรรมยุตแห่งแรก พ.ศ. 2436)", "คอฟฟี่เมรุ ทำบุญตามศรัทธา", "พิพิธภัณฑ์อุทกมรดก & Google Maps 4.6★ (95 รีวิว)"],
          practicalTip: "พิกัด ต.วัดโบสถ์ อ.พนัสนิคม เปิดทุกวัน 07:00–18:00 น. ห่างจากวัดโบสถ์เพียง 3 นาทีและวัดดอนทอง 5 นาที",
          outroScript: "“ใครมาสายมูพนัสนิคม ห้ามพลาดวัดน้ำ (วัดอุทกเขปสีมาราม) เลยนะครับ ทั้งสงบและได้แรงบันดาลใจดีๆ กลับบ้าน! #วัดน้ำพนัสนิคม #วัดอุทกเขปสีมาราม #คอฟฟี่เมรุ #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-na-phrachat",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 84 รีวิว",
      badges: ["🛕 เมืองพระรถทวารวดี", "จุดพบพระพนัสบดี", "หลวงพ่อผุย"],
      nameTh: "วัดหน้าพระธาตุ (หลวงพ่อผุย & เมืองโบราณพระรถ)",
      nameEn: "Wat Na Phra That (Ancient Phra Rot City & Luang Pho Phui)",
      nameZh: "佛塔前古寺（帕罗古城中心与龙婆普名寺 • 84条好评）",
      areaTh: "ต.หน้าพระธาตุ • อ.พนัสนิคม (ศูนย์กลางเมืองพระรถ)",
      lat: 13.4655255,
      lng: 101.1637944,
      image: "assets/images/gallery/oldtown-11-hophra-spire.jpg",
      imageSourceNote: "ภาพสัญลักษณ์พระพนัสบดีและพุทธศิลป์เมืองพนัสนิคม",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (สักการะหลวงพ่อผุย & ศึกษาประวัติเมืองพระรถ)",
      hoursTextEn: "Daily 06:00 – 18:00 (Origin site of Phra Phanat Bodi)",
      hoursTextZh: "每日 06:00 – 18:00（帕那佛像出土地与古城遗址）",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 4.4,
      reviewCountText: "Google Maps • 4.4★ (84 รีวิว • จุดกำเนิดพระพนัสบดี)",
      reviewSource: "Google Maps / กรมศิลปากร",
      comments: [
        "“สถานที่สำคัญทางประวัติศาสตร์ของพนัสนิคมเลยครับ เป็นพื้นที่เมืองโบราณพระรถสมัยทวารวดี จุดที่ขุดพบ ‘พระพนัสบดี’ องค์จริง และประดิษฐานหลวงพ่อผุยผู้ศักดิ์สิทธิ์” — รีวิว Google Maps",
        "“เงียบสงบ ขลัง และมีโบราณวัตถุ-รางหญ้าม้าพระรถเสนให้ชมด้วย แนะนำแวะคู่พระธาตุเนินธาตุใกล้ๆ” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "ตั้งอยู่กลาง “เมืองพระรถ” เมืองโบราณสมัยทวารวดี (พุทธศตวรรษที่ 12–16)",
        "ต้นกำเนิดการค้นพบ “พระพนัสบดี” ประติมากรรมหินแกะสลักองค์จริงอันลือชื่อของจังหวัดชลบุรี",
        "ประดิษฐาน “หลวงพ่อผุย” อดีตพระเกจิอาจารย์ชื่อดัง และอยู่ห่างจากพระธาตุเนินธาตุเพียง 2 นาที"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B9%89%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8+(%E0%B8%AB%E0%B8%A5%E0%B8%A7%E0%B8%87%E0%B8%9E%E0%B9%88%E0%B8%AD%E0%B8%9C%E0%B8%B8%E0%B8%A2)+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.4655255,101.1637944,17z/data=!4m6!3m5!1s0x311d2fe2c2704d5b:0x7e06f34e1b18c0fd!8m2!3d13.4655255!4d101.1637944!16s%2Fg%2F1hm1vxtbn",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B9%89%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8+(%E0%B8%AB%E0%B8%A5%E0%B8%A7%E0%B8%87%E0%B8%9E%E0%B9%88%E0%B8%AD%E0%B8%9C%E0%B8%B8%E0%B8%A2)+%E0%B8%8A%E0%B8%A5%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/@13.4655255,101.1637944,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ตามรอยจุดค้นพบ ‘พระพนัสบดี’ องค์จริง! วัดหน้าพระธาตุ เมืองโบราณพระรถ พนัสนิคม",
          "ไหว้หลวงพ่อผุย + ชมร่องรอยเมืองโบราณทวารวดีอายุพันปี ห่างตัวเมืองพนัสแค่ 5 นาที!"
        ],
        bestLight: "08:00 – 10:30 น. แสงเช้าถ่ายวิหารหลวงพ่อผุยและแนวคูน้ำคันดินเมืองโบราณสวยชัด",
        outfitTip: "ชุดสุภาพเรียบร้อยสำหรับไหว้พระและถ่ายคอนเทนต์ประวัติศาสตร์",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดคลิปหน้าซุ้มวัดหน้าพระธาตุ พร้อมเกริ่นว่าเป็นจุดค้นพบพระพนัสบดีสมัยทวารวดี" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "กราบสักการะหลวงพ่อผุยและถ่ายเจาะรายละเอียดโบราณวัตถุภายในวัด" },
          { step: "Shot 3 (B-Roll)", detail: "แวะต่ออีก 500 เมตรถ่าย ‘พระธาตุเนินธาตุ’ คู่กับร่องรอยเมืองพระรถ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เชื่อมเรื่องราวกับหอพระพนัสบดีในตัวเมืองได้อย่างสมบูรณ์" }
        ],
        brief: {
          introScript: "“ถ้าไปไหว้หอพระพนัสบดีในเมืองมาแล้ว ต้องไม่พลาดมาดูจุดกำเนิดของจริงที่นี่ครับ! วัดหน้าพระธาตุ เมืองโบราณพระรถ จุดที่ขุดพบ ‘พระพนัสบดี’ อายุกว่าพันปี!”",
          storyFacts: [
            "บริเวณตำบลหน้าพระธาตุคือที่ตั้งของ “เมืองพระรถ” เมืองโบราณสมัยทวารวดีขนาดใหญ่ที่มีคูน้ำคันดินล้อมรอบ",
            "เป็นจุดค้นพบพระพนัสบดี (พระพุทธรูปประทับยืนบนพนัสบดี 3 พาหนะ ครุฑ–โค–หงส์) ศิลปะทวารวดีอันทรงคุณค่า",
            "ภายในวัดยังประดิษฐาน “หลวงพ่อผุย” อดีตพระเกจิอาจารย์ชื่อดังที่ชาวพนัสนิคมเคารพศรัทธามาก และใกล้พระธาตุเนินธาตุ (13.4679, 101.1588)"
          ],
          mustMention: ["เมืองโบราณพระรถสมัยทวารวดี", "จุดค้นพบพระพนัสบดีองค์จริง", "สักการะหลวงพ่อผุย & พระธาตุเนินธาตุ (Google Maps 4.4★ • 84 รีวิว)"],
          practicalTip: "พิกัด ต.หน้าพระธาตุ อ.พนัสนิคม ห่างจากหอพระพนัสบดีเพียง 5 นาที เปิดให้สักการะทุกวัน",
          outroScript: "“มาพนัสนิคมให้ถึงแก่นประวัติศาสตร์ ต้องแวะกราบหลวงพ่อผุยและเดินชมเมืองพระรถที่วัดหน้าพระธาตุครับ! #วัดหน้าพระธาตุ #เมืองพระรถ #หลวงพ่อผุย #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-chumsaeng",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 69 รีวิว",
      badges: ["🛕 วัดสวยสายธรรม", "อาคารดินเผามาบุญครอง", "4.7★ • 69 รีวิว"],
      nameTh: "วัดชุมแสงศรีวนาราม พนัสนิคม (อาคารดินเผา & ปริศนาธรรม)",
      nameEn: "Wat Chumsaeng Sriwanaram (Terracotta Hall & Dhamma Murals)",
      nameZh: "春盛西瓦纳兰寺（陶土艺术殿与禅意壁画 • 4.7★）",
      areaTh: "ต.หมอนนาง • อ.พนัสนิคม (โซนใต้ใกล้ทุ่งเหียง)",
      lat: 13.3669789,
      lng: 101.2468806,
      image: "assets/images/trip/temple-water-sanctuary.jpg",
      imageSourceNote: "ภาพพุทธศิลป์ดินเผาประกอบเส้นทางไหว้พระวัดชุมแสงศรีวนาราม",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (วัดปฏิบัติธรรม เงียบสงบ สถาปัตยกรรมงดงามมาก)",
      hoursTextEn: "Daily 06:00 – 18:00 (Peaceful meditation temple & art hall)",
      hoursTextZh: "每日 06:00 – 18:00（清幽禅修名寺与艺术殿堂）",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 4.7,
      reviewCountText: "Google Maps • 4.7★ (69 รีวิว • สงบและงดงาม)",
      reviewSource: "Google Maps / สายปฏิบัติธรรม",
      comments: [
        "“วัดสวยสงบมาก ร่มรื่นสุดๆ อาคารดินเผามาบุญครองและภาพจิตรกรรมฝาผนังปริศนาธรรมมีความหมายลึกซึ้ง เหมาะแก่การมาพักใจปฏิบัติธรรม” — รีวิว Google Maps",
        "“ได้คะแนนรีวิวสูงถึง 4.7 ดาว เป็นวัดสะอาดเป็นระเบียบมากในโซนหมอนนาง” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "เดิมชื่อวัดใหม่ยางงาม โดดเด่นด้วยสถาปัตยกรรม “อาคารดินเผามาบุญครอง” อันเป็นเอกลักษณ์",
        "ภาพจิตรกรรมฝาผนังปริศนาธรรมและพื้นที่ปฏิบัติธรรมร่มรื่น เงียบสงบมาก",
        "ได้คะแนนสูงถึง 4.7★ บน Google Maps (69 รีวิว) แวะคู่กับวัดทุ่งเหียงได้ง่าย"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%8A%E0%B8%B8%E0%B8%A1%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A7%E0%B8%99%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1/@13.3669789,101.2468806,17z/data=!4m6!3m5!1s0x311d2c0e7720c2ff:0x24a7db55234b9180!8m2!3d13.3669789!4d101.2468806!16s%2Fg%2F1th7vtry",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%8A%E0%B8%B8%E0%B8%A1%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A7%E0%B8%99%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1/@13.3669789,101.2468806,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "วัดสวยเงียบสงบ 4.7 ดาวในพนัสนิคม! วัดชุมแสงศรีวนาราม ชมอาคารดินเผาและภาพปริศนาธรรม",
          "ฮีลใจสายธรรมะใกล้ชลบุรี พาเดินชมงานพุทธศิลป์ที่วัดชุมแสงศรีวนาราม ต.หมอนนาง"
        ],
        bestLight: "08:00 – 10:30 น. หรือ 15:30 – 17:00 น. แสงอบอุ่นส่องอาคารดินเผาสีส้มอิฐสวยมาก",
        outfitTip: "ชุดสุภาพเรียบร้อย (สีขาวหรือเอิร์ธโทนเข้ากับบรรยากาศสงบ)",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนตัวอาคารดินเผาและทางเดินร่มรื่นท่ามกลางต้นไม้ใหญ่" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายภาพจิตรกรรมฝาผนังปริศนาธรรมแบบค่อยๆ เลื่อนกล้องอย่างสงบ" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตแสงแดดลอดใบไม้และบรรยากาศเงียบสงบสำหรับพักใจ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ย้ำให้สำรวมงดส่งเสียงดัง และแนะนำจับคู่กับวัดทุ่งเหียง" }
        ],
        brief: {
          introScript: "“ใครอยากหาวัดสวยสงบๆ ไว้พักใจและชมงานพุทธศิลป์สุดวิจิตรในพนัสนิคม ต้องมาที่ วัดชุมแสงศรีวนาราม ตำบลหมอนนาง เลยครับ ได้คะแนนรีวิวสูงถึง 4.7 ดาวเลย!”",
          storyFacts: [
            "วัดชุมแสงศรีวนาราม (เดิมชื่อวัดใหม่ยางงาม) เป็นสำนักปฏิบัติธรรมที่สงบ สะอาด และร่มรื่นมาก",
            "มีเอกลักษณ์โดดเด่นคืออาคารดินเผามาบุญครองและจิตรกรรมฝาผนังปริศนาธรรมที่แฝงคติสอนใจลึกซึ้ง",
            "เหมาะสำหรับผู้ที่อยากมาไหว้พระ นั่งสมาธิ และชาร์จพลังความสงบห่างไกลความวุ่นวาย"
          ],
          mustMention: ["อาคารดินเผามาบุญครองสุดโดดเด่น", "ภาพจิตรกรรมฝาผนังปริศนาธรรม", "Google Maps 4.7★ (69 รีวิว)"],
          practicalTip: "พิกัด ต.หมอนนาง อ.พนัสนิคม เปิดทุกวัน 06:00–18:00 น. โปรดแต่งกายสุภาพและสำรวมเสียง",
          outroScript: "“อยากพักใจให้สงบพร้อมชมพุทธศิลป์งามๆ แวะมาที่วัดชุมแสงศรีวนาราม พนัสนิคมนะครับ! #วัดชุมแสงศรีวนาราม #วัดสวยพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-kutngong",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 56 รีวิว",
      badges: ["🛕 วัดเก่าริมคลอง พ.ศ. 2390", "วิหารบูรพาจารย์", "4.6★ • 56 รีวิว"],
      nameTh: "วัดกุฏโง้ง พนัสนิคม (วัดเก่าริมคลอง พ.ศ. 2390 & วิหารบูรพาจารย์)",
      nameEn: "Wat Kut Ngong (1847 Riverside Heritage Temple • 4.6★)",
      nameZh: "古农寺（1847年河畔古寺与高僧纪念堂 • 4.6★）",
      areaTh: "ต.กุฎโง้ง • อ.พนัสนิคม (ใกล้เจ๊แพรโคตรละยำ)",
      lat: 13.4446275,
      lng: 101.1606318,
      image: "assets/images/trip/temple-ayutthaya-ubosot.jpg",
      imageSourceNote: "ภาพวัดริมน้ำประกอบเส้นทางไหว้พระวัดกุฏโง้ง",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (วัดเก่าริมคลอง • ห่างเจ๊แพรโคตรละยำ 2 นาที)",
      hoursTextEn: "Daily 06:00 – 18:00 (2 min from Je Prae Khot La Yum)",
      hoursTextZh: "每日 06:00 – 18:00（距招牌凉拌店仅2分钟车程）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.6,
      reviewCountText: "Google Maps • 4.6★ (56 รีวิว • พิกัดวัดตัวจริง)",
      reviewSource: "Google Maps / ชุมชนกุฎโง้ง",
      comments: [
        "“วัดเก่าแก่คู่ชุมชนกุฎโง้งตั้งแต่ พ.ศ. 2390 บรรยากาศริมคลองสงบร่มรื่น วิหารบูรพาจารย์งดงาม และลานจอดรถสะดวกมาก” — รีวิว Google Maps",
        "“แวะไหว้พระทำบุญก่อนไปทานเจ๊แพรโคตรละยำที่อยู่ใกล้กันแค่ 2 นาที ลงตัวสุดๆ” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "สร้างตั้งแต่ พ.ศ. 2390 กว่า 170 ปี ศูนย์รวมจิตใจและประเพณีท้องถิ่นชาวตำบลกุฎโง้ง",
        "โดดเด่นด้วยวิหารบูรพาจารย์ อุโบสถสง่างาม และบรรยากาศริมคลองร่มเย็น",
        "อยู่ห่างจาก “เจ้แพรโคตรละยำ” เพียง 500 เมตร แวะไหว้พระก่อน-หลังมื้อเที่ยงได้ทันที"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%81%E0%B8%B8%E0%B8%8F%E0%B9%82%E0%B8%87%E0%B9%89%E0%B8%87/@13.4446275,101.1606318,17z/data=!4m6!3m5!1s0x311d31242ddf9b93:0x1e37e83d9c0d5a2!8m2!3d13.4446275!4d101.1606318!16s%2Fg%2F11fr76ldnx",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%81%E0%B8%B8%E0%B8%8F%E0%B9%82%E0%B8%87%E0%B9%89%E0%B8%87/@13.4446275,101.1606318,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ไหว้พระวัดเก่า พ.ศ. 2390 ริมคลองกุฎโง้ง! ก่อนแวะกินเจ๊แพรโคตรละยำใน 2 นาที",
          "วัดกุฏโง้ง พนัสนิคม: ชมวิหารบูรพาจารย์และเสน่ห์วัดชุมชนอายุกว่า 170 ปี"
        ],
        bestLight: "08:30 – 11:00 น. แสงธรรมชาติส่องวิหารและแนวต้นไม้ริมคลองสดใส",
        outfitTip: "ชุดสุภาพสบายๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนซุ้มประตูและวิหารบูรพาจารย์วัดกุฏโง้ง" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ไหว้พระขอพรภายในอุโบสถและเก็บบรรยากาศริมคลอง" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตมุมร่มรื่นภายในวัดและป้ายประวัติ พ.ศ. 2390" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "บอกต่อพิกัดใกล้เจ๊แพรโคตรละยำเพียง 2 นาที" }
        ],
        brief: {
          introScript: "“ก่อนจะไปแซ่บที่เจ๊แพรโคตรละยำ แวะเติมสิริมงคลใกล้ๆ กันแค่ 2 นาทีที่นี่ก่อนเลยครับ! วัดกุฏโง้ง วัดเก่าริมคลองคู่ชุมชนพนัสนิคมที่สร้างมาตั้งแต่ปี พ.ศ. 2390!”",
          storyFacts: [
            "วัดกุฏโง้งก่อตั้งมาตั้งแต่ปี พ.ศ. 2390 (อายุกว่า 170 ปี) เป็นศูนย์กลางวิถีชีวิตและงานบุญชุมชนกุฎโง้ง",
            "โดดเด่นด้วยวิหารบูรพาจารย์และลานวัดริมคลองที่ร่มรื่นสะอาดตา",
            "ได้รับคะแนนรีวิว 4.6★ จาก 56 รีวิวบน Google Maps (คัดหมุดวัดตัวจริง ไม่ใช่หมุดคอนโดใกล้เคียง)"
          ],
          mustMention: ["วัดเก่า พ.ศ. 2390 ริมคลองกุฎโง้ง", "วิหารบูรพาจารย์ & Google Maps 4.6★ (56 รีวิว)", "ห่างเจ๊แพรโคตรละยำเพียง 2 นาที"],
          practicalTip: "พิกัด ต.กุฎโง้ง อ.พนัสนิคม เปิดทุกวัน 06:00–18:00 น. มีลานจอดรถสะดวก",
          outroScript: "“จัดทริปอิ่มบุญคู่กับอิ่มอร่อยย่านกุฎโง้ง ต้องปักหมุดวัดกุฏโง้งไว้เลยครับ! #วัดกุฏโง้ง #วัดพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-bot-ayutthaya",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "โบราณสถานอยุธยา • Google Maps 50 รีวิว",
      badges: ["🛕 โบราณสถานอยุธยา", "อุโบสถหันตะวันตก", "หลวงพ่อโต พ.ศ. 2363"],
      nameTh: "วัดโบสถ์ พนัสนิคม (อุโบสถอยุธยาหันตะวันตก & หลวงพ่อโต)",
      nameEn: "Wat Bot (Late Ayutthaya Monument, West-Facing Ubosot & Luang Pho To)",
      nameZh: "哇波古寺（大城晚期遗址、朝西大殿与龙婆托大佛）",
      areaTh: "ต.วัดโบสถ์ • อ.พนัสนิคม (โบราณสถานกรมศิลปากร)",
      lat: 13.5019867,
      lng: 101.159229,
      image: "assets/images/trip/sight-ho-trai-temple.jpg",
      imageSourceNote: "ภาพโบราณสถานวัดไทยประกอบเส้นทางไหว้พระวัดโบสถ์",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (โบราณสถานสมัยอยุธยาตอนปลาย • 50 รีวิว)",
      hoursTextEn: "Daily 06:00 – 18:00 (Late Ayutthaya historic sanctuary)",
      hoursTextZh: "每日 06:00 – 18:00（大城王朝晚期古刹遗址）",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 4.4,
      reviewCountText: "Google Maps • 4.4★ (50 รีวิว • โบราณสถานกรมศิลป์)",
      reviewSource: "Google Maps / กรมศิลปากร",
      comments: [
        "“Unseen โบราณสถานสมัยอยุธยาตอนปลายแท้ๆ ในพนัสนิคม! อุโบสถเก่าหันหน้าไปทางทิศตะวันตก เจดีย์ย่อมุมไม้สิบสองงดงาม และกราบหลวงพ่อโตสร้าง พ.ศ. 2363” — รีวิว Google Maps",
        "“เงียบสงบขลังมาก ใครชอบถ่ายภาพโบราณสถานและประวัติศาสตร์ต้องมาเลย อยู่ใกล้วัดน้ำแค่ 3 นาที” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "ขึ้นทะเบียนโบราณสถานกรมศิลปากร สร้างตั้งแต่สมัยกรุงศรีอยุธยาตอนปลาย",
        "ไฮไลต์หายาก: อุโบสถเก่าหันหน้าไปทาง “ทิศตะวันตก” พร้อมเจดีย์ย่อมุมไม้สิบสองศิลปะอยุธยา",
        "ประดิษฐาน “หลวงพ่อโต” พระพุทธรูปศักดิ์สิทธิ์ที่สร้างขึ้นเมื่อ พ.ศ. 2363"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%9A%E0%B8%AA%E0%B8%96%E0%B9%8C/@13.5019867,101.159229,17z/data=!3m6!1s0x311d3b6e58f68831:0x7ab9ca901c546088!8m2!3d13.5019867!4d101.159229!16s%2Fg%2F121_jrx5",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%9A%E0%B8%AA%E0%B8%96%E0%B9%8C/@13.5019867,101.159229,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ทำไมอุโบสถวัดนี้ถึงหันหน้าทางทิศตะวันตก?! พาชม ‘วัดโบสถ์’ โบราณสถานสมัยอยุธยาในพนัสนิคม",
          "กราบหลวงพ่อโต พ.ศ. 2363 และเจดีย์ย่อมุมไม้สิบสอง Unseen ประวัติศาสตร์ชลบุรี"
        ],
        bestLight: "15:00 – 17:00 น. แสงบ่ายส่องตรงหน้าอุโบสถทิศตะวันตกได้แสงสีทองสวยงามมาก!",
        outfitTip: "ชุดสุภาพผ้าไทยหรือเอิร์ธโทน เข้ากับโบราณสถานสมัยอยุธยา",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดคำถาม ‘เคยเห็นอุโบสถที่หันหน้าทางทิศตะวันตกไหม?’ พร้อมภาพอุโบสถเก่าวัดโบสถ์" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "เก็บรายละเอียดเจดีย์ย่อมุมไม้สิบสองและวิหารหลวงพ่อโต" },
          { step: "Shot 3 (B-Roll)", detail: "ลายปูนปั้นโบราณ ใบเสมาหินเก่า และเงาแสงแดดยามบ่าย" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำเส้นทาง 3 วัดเก่า ต.วัดโบสถ์–วัดหลวง (วัดน้ำ → วัดโบสถ์ → วัดหลวงพรหมาวาส)" }
        ],
        brief: {
          introScript: "“น้อยคนจะรู้ว่าในพนัสนิคมมีโบราณสถานสมัยกรุงศรีอยุธยาตอนปลายที่พิเศษมากๆ ซ่อนอยู่! ที่นี่คือ วัดโบสถ์ ที่ตัวอุโบสถโบราณหันหน้าไปทางทิศตะวันตกครับ!”",
          storyFacts: [
            "วัดโบสถ์ ต.วัดโบสถ์ เป็นโบราณสถานสำคัญที่สร้างมาตั้งแต่สมัยกรุงศรีอยุธยาตอนปลาย",
            "จุดเด่นที่ไม่เหมือนใครคือพระอุโบสถเก่าหันหน้าสู่ทิศตะวันตก (ตามแนวสายน้ำโบราณ) และมีเจดีย์ย่อมุมไม้สิบสองอันงดงาม",
            "ภายในประดิษฐาน “หลวงพ่อโต” พระพุทธรูปศักดิ์สิทธิ์ที่ชาวบ้านร่วมสร้างไว้ตั้งแต่ พ.ศ. 2363"
          ],
          mustMention: ["อุโบสถโบราณสมัยอยุธยาหันทิศตะวันตก", "เจดีย์ย่อมุมไม้สิบสองกรมศิลปากร", "หลวงพ่อโต พ.ศ. 2363 & Google Maps 4.4★ (50 รีวิว)"],
          practicalTip: "พิกัด ต.วัดโบสถ์ อ.พนัสนิคม เปิด 06:00–18:00 น. ห่างจากวัดน้ำเพียง 3 นาที และวัดหลวงพรหมาวาส 3 นาที",
          outroScript: "“สายประวัติศาสตร์และสายมูห้ามพลาดวัดโบสถ์ พนัสนิคมเด็ดขาดครับ ของดีอายุหลายร้อยปีอยู่ใกล้แค่เอื้อม! #วัดโบสถ์พนัสนิคม #โบราณสถานชลบุรี #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-klang-thummawat",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "บ้านสานใจ ย่านเอ็งกอ #2 • 46 รีวิว",
      badges: ["🛕 วัดกลางใจเมือง", "บ้านสานใจ เอ็งกอ #2", "ตรงข้ามตลาดจักสาน"],
      nameTh: "วัดกลางทุมมาวาส (วัดใจกลางเมืองพนัส ตรงข้ามตลาดจักสาน)",
      nameEn: "Wat Klang Thummawat (Central Heritage Temple by Basketry Market)",
      nameZh: "中通玛瓦寺（竹编市场对面市中心古寺 • 46条好评）",
      areaTh: "ต.พนัสนิคม • ตรงข้ามตลาดจักสาน & ย่านเอ็งกอ",
      lat: 13.4494212,
      lng: 101.1797814,
      image: "assets/images/oldtown-ho-phra-phanat.jpg",
      imageSourceNote: "ภาพย่านวัฒนธรรมใจกลางเมืองพนัสนิคม • SEED Thailand",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (เดินเชื่อมตลาดจักสาน & ถนนเอ็งกอได้ใน 2 นาที)",
      hoursTextEn: "Daily 06:00 – 18:00 (2-min walk from Basketry Market)",
      hoursTextZh: "每日 06:00 – 18:00（距竹编市场步行仅2分钟）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.2,
      reviewCountText: "Google Maps & บ้านสานใจ #2 • 4.2★ (46 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      comments: [
        "“วัดสำคัญใจกลางเมืองพนัสนิคม อยู่ตรงข้ามย่านตลาดจักสานและใกล้ถนนเอ็งกอ เดินแวะเข้ามาไหว้พระทำบุญและพักร่มได้สะดวกมาก” — รีวิว Google Maps",
        "“เป็นจุดเริ่มต้นเดินเที่ยว 4 ย่านที่ดีมาก จอดรถสะดวก ใกล้ร้านอร่อยเพียบ” — รีวิวผู้ไปเยือน"
      ],
      highlights: [
        "พิกัดสำคัญ #2 บนแผนที่ย่านวัฒนธรรมถนนเอ็งกอ ของเพจบ้านสานใจ",
        "ตั้งอยู่ใจกลางเมืองพนัสนิคม ตรงข้ามตลาดจักสาน เดินเชื่อมได้ครบทั้ง 4 ย่าน",
        "สะดวกสำหรับนักท่องเที่ยวสายเดินเท้า แวะไหว้พระขอพรก่อนช้อปจักสานและชิมอาหารเก่าแก่"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%81%E0%B8%A5%E0%B8%B2%E0%B8%87%E0%B8%97%E0%B8%B8%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%A7%E0%B8%B2%E0%B8%AA/@13.4494212,101.1797814,17z/data=!4m6!3m5!1s0x311d2fc6b52d3cb1:0xc67b13229c169238!8m2!3d13.4494212!4d101.1797814!16s%2Fg%2F1tdznlkf",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%81%E0%B8%A5%E0%B8%B2%E0%B8%87%E0%B8%97%E0%B8%B8%E0%B8%A1%E0%B8%A1%E0%B8%B2%E0%B8%A7%E0%B8%B2%E0%B8%AA/@13.4494212,101.1797814,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ไหว้พระกลางเมืองพนัสก่อนเดินเที่ยว 4 ย่าน! วัดกลางทุมมาวาส ตรงข้ามตลาดจักสาน",
          "One-Day Walking Route พนัสนิคม: เริ่มที่วัดกลางทุมมาวาส เชื่อมเอ็งกอ–จักสาน–ตลาดเก่า"
        ],
        bestLight: "08:00 – 10:30 น. แสงเช้าเย็นสบาย เหมาะเริ่มเดินเที่ยวตัวเมือง",
        outfitTip: "ชุดสุภาพสบายๆ พร้อมรองเท้าเดินเที่ยวตลาดเก่า",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนจากพระอุโบสถวัดกลางทุมมาวาสเชื่อมไปยังถนนวัฒนธรรมด้านหน้า" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ไหว้พระขอพรเริ่มต้นทริปพนัสนิคมอย่างเป็นสิริมงคล" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศวิถีชีวิตชุมชนรอบวัดกลางใจเมือง" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชี้พิกัดเดินต่อ 2 นาทีถึงตลาดจักสานและศูนย์ส่งเสริมฝีมือจักสาน TBHC 1978" }
        ],
        brief: {
          introScript: "“ก่อนจะออกเดินตะลุย 4 ย่านวัฒนธรรมพนัสนิคม แวะไหว้พระเอาฤกษ์เอาชัยกันใจกลางเมืองก่อนเลยครับที่ วัดกลางทุมมาวาส อยู่ตรงข้ามตลาดจักสานและถนนเอ็งกอเลย!”",
          storyFacts: [
            "วัดกลางทุมมาวาสเป็นหนึ่งในวัดเก่าแก่สำคัญกลางเขตเทศบาลเมืองพนัสนิคม",
            "ถูกปักหมุดเป็นจุด #2 บนแผนที่ย่านวัฒนธรรมถนนเอ็งกอของบ้านสานใจ",
            "ทำเลดีมาก เดินเท้าเชื่อมตลาดเก่า ถนนเอ็งกอ ศูนย์จักสาน TBHC 1978 และร้านดังพนัสชวนชิมได้รอบทิศ"
          ],
          mustMention: ["วัดเก่าใจกลางเมืองพนัส (บ้านสานใจ เอ็งกอ #2)", "เดินเชื่อมตลาดจักสาน & ถนนเอ็งกอได้ใน 2 นาที", "Google Maps 4.2★ (46 รีวิว)"],
          practicalTip: "พิกัด ต.พนัสนิคม ใจกลางเมือง ใกล้ตลาดจักสาน เปิดทุกวัน 06:00–18:00 น.",
          outroScript: "“สายเดินเที่ยวตัวเมืองพนัส ปักหมุดวัดกลางทุมมาวาสเป็นจุดเริ่มต้นทริปได้เลยครับ! #วัดกลางทุมมาวาส #พนัสนิคม4ย่าน #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-khokphlo",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดดังพนัสนิคม • Google Maps 38 รีวิว",
      badges: ["🛕 หลวงปู่เหล็ง เกจิดัง", "สร้าง พ.ศ. 2476", "38 รีวิว"],
      nameTh: "วัดโคกเพลาะ พนัสนิคม (หลวงปู่เหล็ง เกจิอาจารย์ชื่อดัง)",
      nameEn: "Wat Khok Phlo (Luang Pu Leng Revered Monk Temple • Est. 1933)",
      nameZh: "阔普洛寺（东部高僧龙普冷名寺 • 38条好评）",
      areaTh: "ต.โคกเพลาะ • อ.พนัสนิคม (โซนเหนือ)",
      lat: 13.5407132,
      lng: 101.14746,
      image: "assets/images/trip/temple-monnang-real.jpg",
      imageSourceNote: "ภาพวัดชุมชนพนัสนิคมประกอบเส้นทางไหว้พระ ต.โคกเพลาะ",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (สักการะรูปเหมือนหลวงปู่เหล็ง)",
      hoursTextEn: "Daily 06:00 – 18:00 (Revered Luang Pu Leng sanctuary)",
      hoursTextZh: "每日 06:00 – 18:00（参拜龙普冷高僧）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.4,
      reviewCountText: "Google Maps • 4.4★ (38 รีวิว)",
      reviewSource: "Google Maps / สายพระเกจิภาคตะวันออก",
      comments: [
        "“วัดเก่าแก่คู่ตำบลโคกเพลาะ ศิษยานุศิษย์นิยมมากราบไหว้หลวงปู่เหล็ง อดีตเกจิอาจารย์ชื่อดังแห่งภาคตะวันออก วัดสงบ สะอาด ร่มรื่น” — รีวิว Google Maps"
      ],
      highlights: [
        "ก่อตั้งตั้งแต่ พ.ศ. 2476 ศูนย์รวมศรัทธาชุมชนโซนเหนือของอำเภอพนัสนิคม",
        "เป็นที่ประดิษฐานและเคารพศรัทธาในบารมีของ “หลวงปู่เหล็ง” เกจิอาจารย์ชื่อดังแห่งชลบุรี",
        "ขับรถเชื่อมเส้นทางไหว้พระโซนเหนือกับวัดหลวงพรหมาวาส วัดโบสถ์ และวัดหัวถนนได้สะดวก"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%84%E0%B8%81%E0%B9%80%E0%B8%9E%E0%B8%A5%E0%B8%B2%E0%B8%B0/@13.5407132,101.14746,17z/data=!4m6!3m5!1s0x311d3b3bd70f74e1:0xe7554bccd22f635e!8m2!3d13.5407132!4d101.14746!16s%2Fg%2F1tdy6j4w",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%84%E0%B8%81%E0%B9%80%E0%B8%9E%E0%B8%A5%E0%B8%B2%E0%B8%B0/@13.5407132,101.14746,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "สายมูเกจิดังภาคตะวันออก! แวะกราบหลวงปู่เหล็ง วัดโคกเพลาะ พนัสนิคม",
          "ไหว้พระโซนเหนือพนัสนิคม: วัดโบสถ์ → วัดหลวง → วัดโคกเพลาะ อิ่มบุญตลอดสาย"
        ],
        bestLight: "08:00 – 11:00 น. ลมทุ่งนาโซนเหนือเย็นสบายและแสงสวย",
        outfitTip: "ชุดสุภาพเรียบร้อย",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนบรรยากาศวัดโคกเพลาะท่ามกลางธรรมชาติสงบโซนเหนือพนัส" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "กราบสักการะรูปเหมือนหลวงปู่เหล็งและพระประธานในอุโบสถ" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายมุมศาลาวัดและต้นไม้ใหญ่ร่มรื่น" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำเส้นทางต่อเชื่อมวัดหลวงพรหมาวาสและวัดหัวถนน" }
        ],
        brief: {
          introScript: "“สายศรัทธาพระเกจิภาคตะวันออกต้องรู้จักที่นี่แน่นอนครับ วัดโคกเพลาะ อำเภอพนัสนิคม วัดเก่าแก่ปี พ.ศ. 2476 แห่งหลวงปู่เหล็ง พระเกจิอาจารย์ผู้เปี่ยมบารมี!”",
          storyFacts: [
            "วัดโคกเพลาะตั้งอยู่ทางทิศเหนือของอำเภอพนัสนิคม ก่อตั้งมาตั้งแต่ปี พ.ศ. 2476",
            "มีชื่อเสียงเป็นที่เลื่อมใสศรัทธาของชาวชลบุรีและศิษยานุศิษย์ “หลวงปู่เหล็ง”",
            "บรรยากาศเงียบสงบ ร่มรื่น รายล้อมด้วยชุมชนเกษตรและทุ่งนาอันสวยงาม"
          ],
          mustMention: ["สักการะหลวงปู่เหล็ง วัดโคกเพลาะ", "วัดเก่าแก่ปี พ.ศ. 2476 โซนเหนือพนัส", "Google Maps 4.4★ (38 รีวิว)"],
          practicalTip: "พิกัด ต.โคกเพลาะ อ.พนัสนิคม เปิดให้สักการะทุกวัน 06:00–18:00 น.",
          outroScript: "“มาไหว้พระพนัสนิคมให้ครบทุกทิศ อย่าลืมขึ้นโซนเหนือมากราบหลวงปู่เหล็ง วัดโคกเพลาะนะครับ! #วัดโคกเพลาะ #หลวงปู่เหล็ง #วัดพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-phimphruttharam",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "บ้านสานใจ #42 • Google Maps 33 รีวิว",
      badges: ["🛕 วัดเก่า พ.ศ. 2408", "บ้านสานใจ #42", "4.6★ • 33 รีวิว"],
      nameTh: "วัดพิมพฤฒาราม (วัดเก่าคู่เมืองเก่าพนัส พ.ศ. 2408)",
      nameEn: "Wat Phimphruttharam (1865 Old-Town Heritage Temple • 4.6★)",
      nameZh: "平普塔兰古寺（1865年老城区古寺 • 4.6★）",
      areaTh: "ต.พนัสนิคม • ย่านเมืองเก่า & ตลาดเก่า",
      lat: 13.4503852,
      lng: 101.1787028,
      image: "assets/images/gallery/oldtown-05-chinese-shrine-hall.jpg",
      imageSourceNote: "ภาพย่านศาสนสถานเมืองเก่าพนัสนิคม • SEED Thailand",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (ใจกลางย่านเมืองเก่า ใกล้ตลาดเก่า & ศาลเจ้า)",
      hoursTextEn: "Daily 06:00 – 18:00 (Heart of Old Town & Fresh Market)",
      hoursTextZh: "每日 06:00 – 18:00（老城区与老市场核心地带）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.6,
      reviewCountText: "Google Maps & บ้านสานใจ #42 • 4.6★ (33 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      comments: [
        "“วัดเก่าแก่อายุกว่า 160 ปีกลางเมืองพนัส เงียบสงบแม้จะอยู่ใกล้ตลาดเก่า มีพระพุทธรูปศักดิ์สิทธิ์ให้กราบขอพรก่อนเดินเที่ยว” — รีวิว Google Maps"
      ],
      highlights: [
        "สร้างขึ้นเมื่อ พ.ศ. 2408 สมัยรัชกาลที่ 4 อายุเก่าแก่กว่า 160 ปีคู่เมืองพนัสนิคม",
        "พิกัด #42 บนแผนที่เดินเมืองของเพจบ้านสานใจ ใจกลางย่านเมืองเก่าสร้างสรรค์",
        "ได้คะแนนสูงถึง 4.6★ บน Google Maps เดินจากหอพระพนัสบดีและตลาดเก่าเพียง 3 นาที"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%B4%E0%B8%A1%E0%B8%9E%E0%B8%A4%E0%B8%92%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1/@13.4503852,101.1787028,17z/data=!4m6!3m5!1s0x311d2fc16ee17757:0x50ebabe30113a9a2!8m2!3d13.4503852!4d101.1787028!16s%2Fg%2F1hc534tml",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%B4%E0%B8%A1%E0%B8%9E%E0%B8%A4%E0%B8%92%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1/@13.4503852,101.1787028,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "วัดเก่าอายุ 160 ปีใจกลางย่านเมืองเก่าพนัส! วัดพิมพฤฒาราม สร้างตั้งแต่สมัย ร.4",
          "เดินไหว้พระในเมืองพนัส 4 วัดรวด (วัดพิมฯ–วัดกลาง–วัดเกาะแก้ว–วัดพลับ) ไม่ต้องขับรถไกล!"
        ],
        bestLight: "08:00 – 10:30 น. แสงเช้านุ่มนวล เหมาะเดินถ่ายภาพเมืองเก่าต่อ",
        outfitTip: "ชุดสุภาพเดินสบาย",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตซุ้มประตูวัดพิมพฤฒารามและสถาปัตยกรรมเก่าแก่กลางย่านตลาด" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ไหว้พระขอพรในอุโบสถและเก็บบรรยากาศความสงบ" },
          { step: "Shot 3 (B-Roll)", detail: "เดินเชื่อมจากหน้าวัดไปถ่ายสตรีทอาร์ตตลาดเก่าใน 2 นาที" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปพิกัด #42 แผนที่บ้านสานใจสำหรับสายเดินเมือง" }
        ],
        brief: {
          introScript: "“เดินเล่นย่านเมืองเก่าพนัสนิคมแล้วอยากแวะไหว้พระวัดเก่าแก่สมัยรัชกาลที่ 4 ต้องที่นี่เลยครับ วัดพิมพฤฒาราม สร้างมาตั้งแต่ปี พ.ศ. 2408 กว่า 160 ปีแล้ว!”",
          storyFacts: [
            "วัดพิมพฤฒารามก่อตั้งเมื่อ พ.ศ. 2408 ถือเป็นหนึ่งในวัดเก่าแก่ที่สุดในเขตเทศบาลเมืองพนัสนิคม",
            "เป็นพิกัด #42 บนแผนที่เดินเมืองบ้านสานใจ อยู่ติดกับตลาดเก่าและห่างจากหอพระพนัสบดีเพียง 200 เมตร",
            "ได้รับคะแนนรีวิว 4.6★ จาก 33 รีวิวบน Google Maps ด้วยความสงบสะอาดกลางย่านการค้า"
          ],
          mustMention: ["วัดเก่าสมัย ร.4 พ.ศ. 2408 (อายุ 160+ ปี)", "พิกัด #42 แผนที่บ้านสานใจ", "Google Maps 4.6★ (33 รีวิว) เดินจากหอพระ 3 นาที"],
          practicalTip: "พิกัด ต.พนัสนิคม ใจกลางย่านเมืองเก่า เปิด 06:00–18:00 น.",
          outroScript: "“สายเดินชิลล์เมืองเก่าพนัสนิคม แวะกราบพระที่วัดพิมพฤฒารามก่อนออกล่าของอร่อยตลาดเก่าได้เลยครับ! #วัดพิมพฤฒาราม #เมืองเก่าพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-rai-lakthong",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดเก่าปลายอยุธยา • Google Maps 24 รีวิว",
      badges: ["🛕 วัดเก่าปลายอยุธยา", "ต.ไร่หลักทอง", "ใกล้หอไตรกลางน้ำ"],
      nameTh: "วัดไร่หลักทอง พนัสนิคม (วัดเก่าแก่สมัยปลายอยุธยา)",
      nameEn: "Wat Rai Lak Thong (Late-Ayutthaya Community Temple)",
      nameZh: "莱拉克通古寺（大城晚期社区古刹 • 24条好评）",
      areaTh: "ต.ไร่หลักทอง • อ.พนัสนิคม (ใกล้คลองหลวง & วัดใต้ต้นลาน)",
      lat: 13.5052418,
      lng: 101.1698576,
      image: "assets/images/trip/temple-huathanon-real.jpg",
      imageSourceNote: "ภาพอุโบสถวัดไทยประกอบเส้นทางไหว้พระ ต.ไร่หลักทอง",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (ใกล้วัดหลวงพรหมาวาส & วัดใต้ต้นลาน)",
      hoursTextEn: "Daily 06:00 – 18:00 (Near Wat Luang & Wat Tai Ton Lan)",
      hoursTextZh: "每日 06:00 – 18:00（邻近瓦銮古寺与水阁古寺）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.3,
      reviewCountText: "Google Maps • 4.3★ (24 รีวิว)",
      reviewSource: "Google Maps / ชุมชนไร่หลักทอง",
      comments: [
        "“วัดเก่าแก่คู่ตำบลไร่หลักทอง บรรยากาศเงียบสงบร่มเย็น อยู่ใกล้ทั้งวัดหลวงพรหมาวาสและวัดใต้ต้นลาน แวะทำบุญต่อกันได้ครบเลย” — รีวิว Google Maps"
      ],
      highlights: [
        "วัดโบราณสืบประวัติย้อนถึงปลายกรุงศรีอยุธยา ศูนย์กลางชุมชนไร่หลักทอง",
        "อยู่ตรงจุดเชื่อมระหว่าง “วัดหลวงพรหมาวาส” (2 นาที) และ “วัดใต้ต้นลาน” (4 นาที)",
        "เหมาะจัดรูทสายมูไหว้พระเก่าวัดริมคลองหลวงให้ครบในโซนเดียว"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%84%E0%B8%A3%E0%B9%88%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%97%E0%B8%AD%E0%B8%87/@13.5052418,101.1698576,17z/data=!4m6!3m5!1s0x311d255d2b3ca3cb:0xed657908d19a751b!8m2!3d13.5052418!4d101.1698576!16s%2Fg%2F1hc2j551t",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%84%E0%B8%A3%E0%B9%88%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%97%E0%B8%AD%E0%B8%87/@13.5052418,101.1698576,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ไหว้พระ 4 วัดเก่าคลองหลวงพนัสนิคม! วัดน้ำ → วัดโบสถ์ → วัดหลวง → วัดไร่หลักทอง → วัดใต้ต้นลาน",
          "วัดไร่หลักทอง วัดเก่าแก่ปลายอยุธยาที่สงบงามและเต็มไปด้วยมนต์เสน่ห์ชุมชน"
        ],
        bestLight: "08:30 – 11:00 น. แสงธรรมชาติอ่อนโยน",
        outfitTip: "ชุดสุภาพเรียบร้อย",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนบริเวณวัดไร่หลักทองและแนวต้นไม้ใหญ่ริมทาง" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "กราบพระประธานขอพรเสริมสิริมงคล" },
          { step: "Shot 3 (B-Roll)", detail: "มุมเงียบสงบและวิถีชีวิตชุมชนไร่หลักทองรอบวัด" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "พาขับต่ออีก 4 นาทีไปดูหอพระไตรปิฎกกลางน้ำวัดใต้ต้นลาน" }
        ],
        brief: {
          introScript: "“ใครกำลังจัดทริปไหว้พระ 9 วัดในอำเภอพนัสนิคม อย่าลืมปักหมุด วัดไร่หลักทอง วัดเก่าแก่ตั้งแต่สมัยปลายอยุธยาที่อยู่ใกล้ทั้งวัดหลวงและวัดใต้ต้นลานเลยครับ!”",
          storyFacts: [
            "วัดไร่หลักทองเป็นวัดเก่าแก่คู่ตำบลไร่หลักทอง สืบสานประเพณีบุญท้องถิ่นมาตั้งแต่สมัยปลายกรุงศรีอยุธยา",
            "โลเคชันเชื่อมเส้นทางไหว้พระริมคลองหลวงได้สมบูรณ์แบบ ห่างวัดหลวงพรหมาวาสเพียง 1 กม. และวัดใต้ต้นลาน 2 กม.",
            "ได้รับคะแนน 4.3★ จาก 24 รีวิวบน Google Maps"
          ],
          mustMention: ["วัดเก่าแก่ปลายอยุธยา ต.ไร่หลักทอง", "เส้นทางไหว้พระริมคลองหลวง (วัดหลวง–วัดไร่หลักทอง–วัดใต้ต้นลาน)", "Google Maps 4.3★ (24 รีวิว)"],
          practicalTip: "พิกัด ต.ไร่หลักทอง อ.พนัสนิคม เปิดทุกวัน 06:00–18:00 น.",
          outroScript: "“ครบเครื่องเส้นทางสายบุญคลองหลวงพนัสนิคม อย่าลืมแวะวัดไร่หลักทองนะครับ! #วัดไร่หลักทอง #ไหว้พระพนัสนิคม #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-phlab",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "บ้านสานใจ #31 • Google Maps 12 รีวิว",
      badges: ["🛕 วัดเก่าคู่เมืองพนัส", "บ้านสานใจ #31", "ใกล้ตลาดจักสาน"],
      nameTh: "วัดพลับ พนัสนิคม (วัดเก่าแก่สมัยต้นรัตนโกสินทร์ ถ.เมืองเก่า)",
      nameEn: "Wat Phlab (Early Rattanakosin Old-Town Temple)",
      nameZh: "帕拉古寺（曼谷王朝初期老城古寺）",
      areaTh: "229 ถ.เมืองเก่า ต.กุฎโง้ง • อ.พนัสนิคม (ใกล้ตลาดจักสาน)",
      lat: 13.452688,
      lng: 101.185571,
      image: "assets/images/gallery/oldtown-16-shrine-facade.jpg",
      imageSourceNote: "ภาพย่านเมืองเก่าพนัสนิคม • SEED Thailand",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (ถ.เมืองเก่า ใกล้ตลาดจักสาน & วัดเกาะแก้วฯ)",
      hoursTextEn: "Daily 06:00 – 18:00 (Old Town Rd. near Basketry Market)",
      hoursTextZh: "每日 06:00 – 18:00（老城路竹编市场附近）",
      closedNote: "",
      visitMin: 30,
      photoMin: 15,
      rating: 4.4,
      reviewCountText: "Google Maps & บ้านสานใจ #31 • 4.4★ (12 รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      comments: [
        "“วัดเก่าแก่เงียบสงบคู่ถนนเมืองเก่าพนัสนิคม ใกล้ตลาดจักสานและวัดเกาะแก้วฯ เหมาะแวะไหว้พระทำบุญในเขตตัวเมือง” — รีวิว Google Maps"
      ],
      highlights: [
        "วัดเก่าแก่สมัยรัตนโกสินทร์ตอนต้นตั้งอยู่บนถนนเมืองเก่า (บ้านสานใจ #31)",
        "อยู่ห่างจากตลาดเครื่องจักสานเพียง 2 นาที และร่มรื่นรมย์คาเฟ่เพียง 3 นาที",
        "พิกัด Google Maps ตัวจริง (13.452688, 101.185571 • 4.4★) แยกชัดเจนจากวัดเกาะแก้วฯ"
      ],
      mapsUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A5%E0%B8%B1%E0%B8%9A/@13.452688,101.185571,17z/data=!3m6!1s0x311d2f092739450d:0x6026a6660ee5a82c!8m2!3d13.452688!4d101.185571!16s%2Fg%2F11vb66jnkk",
      reviewUrl: "https://www.google.com/maps/place/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A5%E0%B8%B1%E0%B8%9A/@13.452688,101.185571,17z",
      tiktokUrl: "",
      content: {
        topics: [
          "ไหว้พระวัดเก่าถนนเมืองเก่าพนัสนิคม! วัดพลับ พิกัด #31 แผนที่บ้านสานใจ",
          "ทริปสายบุญในเมืองพนัส: วัดพลับ → ตลาดจักสาน → ร่มรื่นรมย์คาเฟ่"
        ],
        bestLight: "08:00 – 10:30 น. แสงเช้านุ่มนวล สงบเรียบง่าย",
        outfitTip: "ชุดสุภาพเรียบร้อย",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนป้ายวัดพลับบนถนนเมืองเก่าพนัสนิคม" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ไหว้พระขอพรในพระอุโบสถอันสงบ" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตต้นไม้ร่มรื่นและบรรยากาศชุมชนเมืองเก่า" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำเดิน/ขับต่อ 2 นาทีไปตลาดจักสานหรือร่มรื่นรมย์คาเฟ่" }
        ],
        brief: {
          introScript: "“อีกหนึ่งวัดเก่าแก่คู่ถนนเมืองเก่าพนัสนิคมที่ปักหมุดไว้บนแผนที่บ้านสานใจก็คือ วัดพลับ ครับ ใกล้ตลาดจักสานและวัดเกาะแก้วนครสวรรค์นิดเดียว!”",
          storyFacts: [
            "วัดพลับเป็นวัดเก่าแก่สมัยรัตนโกสินทร์ตอนต้น ตั้งอยู่ที่ 229 ถ.เมืองเก่า คู่ชุมชนพนัสนิคมมายาวนาน",
            "เป็นพิกัด #31 บนแผนที่เดินเมืองบ้านสานใจ สามารถจับคู่ไหว้พระในเมืองร่วมกับวัดเกาะแก้วฯ วัดกลางทุมมาวาส และวัดพิมพฤฒาราม",
            "Google Maps 4.4★ (12 รีวิว) บรรยากาศสงบ สะอาด จอดรถสะดวก"
          ],
          mustMention: ["วัดเก่าแก่บนถนนเมืองเก่า (บ้านสานใจ #31)", "ใกล้ตลาดจักสาน & ร่มรื่นรมย์คาเฟ่ 2 นาที", "Google Maps 4.4★ (12 รีวิว)"],
          practicalTip: "พิกัด 229 ถ.เมืองเก่า อ.พนัสนิคม เปิดทุกวัน 06:00–18:00 น.",
          outroScript: "“เก็บแต้มบุญวัดเก่าใจกลางพนัสนิคมให้ครบ แวะกราบพระที่วัดพลับด้วยนะครับ! #วัดพลับพนัสนิคม #บ้านสานใจ #PhanatVibes”"
        }
      }
    },
    {
      id: "wat-luang-phrommawat",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "วัดประวัติศาสตร์ 300+ ปี • พ.ศ. 2257",
      badges: ["🛕 วัดเก่า 300+ ปี", "พิธีถือน้ำพิพัฒน์สัตยา", "พ.ศ. 2257"],
      nameTh: "วัดหลวงพรหมาวาส (วัดหลวง 300+ ปี • อดีตสถานที่ถือน้ำพิพัฒน์สัตยา)",
      nameEn: "Wat Luang Phrommawat (300+ Year Historic Oath-of-Allegiance Temple)",
      nameZh: "瓦銮蓬玛瓦寺（300年历史古寺 • 古代效忠誓水仪式圣地）",
      areaTh: "ต.วัดหลวง • อ.พนัสนิคม (ริมคลองหลวง ใกล้วัดโบสถ์)",
      lat: 13.505102,
      lng: 101.165522,
      image: "assets/images/trip/sight-ho-trai-temple.jpg",
      imageSourceNote: "ภาพสถาปัตยกรรมวัดโบราณประกอบประวัติศาสตร์วัดหลวงพรหมาวาส",
      openMin: 360,
      closeMin: 1080,
      hoursTextTh: "เปิดทุกวัน 06:00 – 18:00 น. (วัดประวัติศาสตร์อายุกว่า 300 ปี ต.วัดหลวง)",
      hoursTextEn: "Daily 06:00 – 18:00 (300+ year historic temple)",
      hoursTextZh: "每日 06:00 – 18:00（300余年历史古刹）",
      closedNote: "",
      visitMin: 35,
      photoMin: 20,
      rating: 4.6,
      reviewCountText: "กรมศิลปากร & ชาวพนัส • วัดเก่า 300+ ปี (พ.ศ. 2257)",
      reviewSource: "ประวัติศาสตร์พนัสนิคม / OSM Verified",
      comments: [
        "“วัดเก่าแก่ที่สุดแห่งหนึ่งของอำเภอพนัสนิคม สร้างมาตั้งแต่ พ.ศ. 2257 สมัยอยุธยาตอนปลาย เคยใช้เป็นสถานที่ประกอบพิธีถือน้ำพิพัฒน์สัตยาของข้าราชการเมืองพนัสนิคมในอดีต!” — บันทึกประวัติศาสตร์พนัสนิคม"
      ],
      highlights: [
        "สร้างขึ้นราว พ.ศ. 2257 (อายุกว่า 300 ปี!) สมัยกรุงศรีอยุธยาตอนปลาย คู่ตำบลวัดหลวง",
        "เคยเป็นสถานที่ประกอบ “พิธีถือน้ำพระพิพัฒน์สัตยา” ของเจ้าเมืองและข้าราชการเมืองพนัสนิคม",
        "อยู่ติดกับวัดโบสถ์ (2 นาที) และวัดไร่หลักทอง (2 นาที) ครบชุดประวัติศาสตร์ริมคลองหลวง"
      ],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.505102,101.165522",
      reviewUrl: "https://www.google.com/maps/search/?api=1&query=13.505102,101.165522",
      tiktokUrl: "",
      content: {
        topics: [
          "วัดอายุกว่า 300 ปีในพนัสนิคม! ‘วัดหลวงพรหมาวาส’ อดีตสถานที่ถือน้ำพิพัฒน์สัตยาของเจ้าเมือง",
          "เจาะตำนาน 3 วัดโบราณคลองหลวง: วัดน้ำ → วัดโบสถ์ → วัดหลวงพรหมาวาส"
        ],
        bestLight: "08:00 – 10:30 น. หรือ 15:30 – 17:00 น. แสงอบอุ่นสง่างามมาก",
        outfitTip: "ชุดสุภาพเรียบร้อยเข้ากับบรรยากาศประวัติศาสตร์",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดเรื่องราวด้วยประโยคว่า ‘วัดนี้สร้างตั้งแต่ปี พ.ศ. 2257 เก่ากว่ากรุงรัตนโกสินทร์!’" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "แพนพระอุโบสถและบรรยากาศอันทรงคุณค่าของวัดหลวงพรหมาวาส" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตมุมสงบริมชุมชนตำบลวัดหลวงและโรงเรียนวัดหลวงพรหมาวาสข้างเคียง" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนเชื่อมรูทไหว้พระประวัติศาสตร์กับวัดโบสถ์และวัดน้ำใน 3 นาที" }
        ],
        brief: {
          introScript: "“รู้ไหมครับว่าพนัสนิคมมีวัดที่เก่าแก่กว่า 300 ปี สร้างตั้งแต่ปี พ.ศ. 2257 สมัยกรุงศรีอยุธยาตอนปลาย! ที่นี่คือ วัดหลวงพรหมาวาส อดีตสถานที่ประกอบพิธีถือน้ำพิพัฒน์สัตยาของเมืองพนัสนิคมครับ!”",
          storyFacts: [
            "วัดหลวงพรหมาวาส (วัดหลวง) ก่อตั้งราว พ.ศ. 2257 เป็นหนึ่งในวัดที่เก่าแก่ที่สุดในจังหวัดชลบุรี",
            "ในสมัยต้นกรุงรัตนโกสินทร์เมื่อตั้งเมืองพนัสนิคม เคยใช้เป็นสถานที่ศักดิ์สิทธิ์ประกอบพิธีถือน้ำพระพิพัฒน์สัตยาของข้าราชการ",
            "ตั้งอยู่ในตำบลวัดหลวง ใกล้กับวัดโบสถ์และวัดไร่หลักทองเพียง 2 นาที (พิกัดตรงอาคารวัด 13.505102, 101.165522)"
          ],
          mustMention: ["วัดเก่ากว่า 300 ปี (พ.ศ. 2257 สมัยอยุธยา)", "อดีตสถานที่ประกอบพิธีถือน้ำพิพัฒน์สัตยา", "เส้นทางประวัติศาสตร์คลองหลวง"],
          practicalTip: "พิกัด ต.วัดหลวง อ.พนัสนิคม (ติด รร.วัดหลวงพรหมาวาส) เปิดทุกวัน 06:00–18:00 น.",
          outroScript: "“สายประวัติศาสตร์ตัวจริงต้องไม่พลาดมาเยือนวัดหลวงพรหมาวาส พนัสนิคม สักครั้งในชีวิตครับ! #วัดหลวงพรหมาวาส #ประวัติศาสตร์พนัสนิคม #PhanatVibes”"
        }
      }
    }
  ];

  NEW_TEMPLES.forEach((t) => {
    if (!DATA.places.some((p) => p.id === t.id)) {
      DATA.places.push(t);
    }
  });

  /* ==========================================================================
     3. Refresh Presets: Zero Permanently Closed Spots + Expanded Temple Route
     ========================================================================== */
  const REPLACE_IN_PRESETS = {
    "the13-coffee-chill": "lumnam-cafe",
    "wat-phlab-kokaew": "wat-kokaew"
  };

  if (Array.isArray(DATA.presets)) {
    DATA.presets.forEach((pr) => {
      if (pr.id === "temple-unseen") {
        pr.nameTh = "สายมู ไหว้พระ วัดดังทั่วพนัสนิคม (ครบ 4 ทิศ)";
        pr.nameEn = "Complete Phanat Nikhom Temple Pilgrimage (All 4 Directions)";
        pr.nameZh = "帕那尼空全境古寺祈福专线（东南西北全覆盖）";
        pr.tagTh = "ไหว้พระ 10+ วัดดัง";
        pr.descTh = "จัดเต็มเส้นทางสายมูทั่วทั้งอำเภอพนัสนิคม ตั้งแต่หอพระพนัสบดี วัดหน้าพระธาตุ วัดน้ำ (คอฟฟี่เมรุ) วัดโบสถ์อยุธยา วัดดอนทอง วัดนามะตูม วัดหมอนนาง วัดใต้ต้นลาน วัดหัวถนน (หลวงพ่อติ้ว) ถึงถ้ำพญานาควัดหลวงพี่แซม!";
        pr.days = {
          1: ["kolin-coffee-breakfast", "ho-phra-phanat", "wat-na-phrachat", "wat-uthok-watnam", "jeckuan-radna", "wat-bot-ayutthaya", "wat-donthong", "jongdee-fish-congee"],
          2: ["forfern-patonggo", "wat-namatum", "wat-monnang", "lumnam-cafe", "shrimp-kamolchanok", "wat-thunghiang", "wat-chumsaeng", "krua-wanphen"],
          3: ["namthai-80yr", "wat-tai-tonlan", "wat-huathanon", "wat-luangphisam", "kokuka-cafe", "jeprae-khotlayum", "mayoo-dessert"]
        };
        return;
      }

      [1, 2, 3].forEach((d) => {
        if (!Array.isArray(pr.days[d])) return;
        const seen = new Set();
        pr.days[d] = pr.days[d]
          .map((id) => REPLACE_IN_PRESETS[id] || id)
          .filter((id) => {
            if (seen.has(id)) return false;
            seen.add(id);
            return DATA.places.some((p) => p.id === id);
          });
      });
    });
  }
})();

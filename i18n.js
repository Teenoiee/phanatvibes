/**
 * พนัสนิคม — Trilingual Localization Engine (Thai / English / Simplified Chinese)
 * Powers both index.html and media.html with persisted language state & ?lang= support
 */
(function () {
  "use strict";

  const STORAGE_KEY = "phanat_lang_v1";
  const VALID_LANGS = ["th", "en", "zh"];

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (VALID_LANGS.includes(q)) {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (VALID_LANGS.includes(saved)) return saved;
    } catch {
      /* ignore storage restrictions */
    }
    return "th";
  }

  let currentLang = detectInitialLang();
  const listeners = new Set();

  function applyDocumentLang(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.documentElement.dataset.lang = lang;
  }

  /* ========================================================================
     1. UI String Dictionaries (TH / EN / ZH)
     ======================================================================== */
  const UI = {
    th: {
      pageTitleHome: "เที่ยวพนัสนิคม เมืองพนัส ชลบุรีมีอะไรดี? รวม 4 ย่านท่องเที่ยว วัฒนธรรม ของอร่อย | PhanatVibes",
      pageTitleMedia: "คลังภาพ/วิดีโอ พนัสนิคม — 4 ย่านท่องเที่ยววัฒนธรรม ชลบุรี | PhanatVibes",
      pageTitleNews: "ข่าวสาร & บทความ พนัสนิคม เมืองพนัส — อัปเดตจาก IG & FB SEED Stories | PhanatVibes",
      pageTitleGuide: "เที่ยวพนัสนิคม 1 วัน เมืองพนัส ชลบุรีมีอะไรดี? คู่มือท่องเที่ยวครบ 4 ย่าน | PhanatVibes",
      pageTitleBasketry3d: "หัตถศิลป์จักสานพนัสนิคม — คุณคมกฤช บริบูรณ์ & TBHC 1978 | PhanatVibes",
      pageTitleTrip3d2n: "ทริป 3 วัน 2 คืน พนัสนิคม — คาเฟ่ Lemon8 & แผนที่ 4 ย่าน Interactive | PhanatVibes",
      brandSubBasketry3d: "หัตถศิลป์จักสานพนัสนิคม • TBHC 1978",
      brandSubTrip3d2n: "ทริป 3 วัน 2 คืน • คาเฟ่ & 4 ย่าน",
      drawerSecSpecial: "หน้าพิเศษ & นิทรรศการ",
      drawerSecExplore: "สำรวจเมืองพนัสนิคม",
      drawerSecData: "ข้อมูลพื้นที่ & สถิติ",
      drawerSecInPage: "หัวข้อในหน้านี้",
      navTrip3d2n: "ทริป 3 วัน 2 คืน (คาเฟ่ & 4 ย่าน)",
      heroCtaTrip3d2n: "🗓️ ทริป 3 วัน 2 คืน (คาเฟ่ & 4 ย่าน)",
      footerTrip3d2nLink: "🗓️ แผนเที่ยวพนัสนิคม 3 วัน 2 คืน (คาเฟ่ Lemon8 & สร้างแผนที่เอง)",
      t3NavHowto: "วิธีใช้งาน 3 ขั้นตอน & 7 เทมเพลต",
      t3NavMap: "แผนที่อิโมจิ & เส้นทาง GPS",
      t3NavTimeline: "ตารางเต็มวัน 08:00–16:00+ (3 มื้อ)",
      t3NavCatalog: "เลือกจาก 73 สถานที่ & 22 วัดดัง",
      t3HeroTitleHtml: 'ทริป 3 วัน 2 คืน พนัสนิคม<br /><span>เที่ยวคาเฟ่ &amp; ภาพรวมเมือง 4 ย่าน</span>',
      t3HeroLead: "วางแผนเที่ยวพนัสนิคมแบบเต็มวันได้เองในไม่กี่คลิก รวม 73 พิกัดจริง คัดเฉพาะหมุด Google Maps รีวิวสูงที่เชื่อถือได้ ครบทั้ง 22 วัดดังทั่วพนัสนิคม คาเฟ่ Lemon8 ร้านอร่อย Wongnai และ 4 ย่านบ้านสานใจ พร้อมแผนที่อิโมจิ ตาราง 08:00–16:00+ น. และบรีฟพูด+แบบร่าง 4 ช็อตโชว์ทันทีในจุดที่เลือก",
      t3JumpMap: "🗺️ ดูแผนที่อิโมจิ & ตารางเต็มวัน ↓",
      t3JumpCatalog: "➕ เลือกเพิ่มจาก 73 สถานที่ (รวม 22 วัดดัง) ↓",
      t3Kpi1: "จุดที่จัดไว้ในแผน 3 วัน (เต็มวัน)",
      t3Kpi2: "พิกัดจริงรีวิวสูง + 22 วัดทั่วพนัส",
      t3Kpi3: "เว้นเวลาถ่ายรูปเช็คอินรวม 3 วัน",
      t3Kpi4: "บรีฟพูดหน้ากล้อง + สคริปต์ 4 ช็อตในรายการ",
      t3HowtoBadge: "💡 วิธีใช้งานง่ายๆ ใน 3 ขั้นตอน",
      t3Step1Title: "เลือกสไตล์ทริปตั้งต้น (7 แบบ)",
      t3Step1Desc: "กดเลือก 1 ใน 7 เทมเพลตด้านล่าง ระบบจัดเต็มวันครบเช้า–กลางวัน–เย็นให้ทันที",
      t3Step2Title: "กดเพิ่ม/ลดจาก 73 จุดได้อิสระ",
      t3Step2Desc: "เลือกจาก 22 วัดดัง คาเฟ่ Lemon8 ร้านเด็ด Wongnai และบ้านสานใจ เมื่อเลือกแล้วบรีฟพูด+แบบร่างจะโชว์ในตารางทันที",
      t3Step3Title: "ดูแผนที่อิโมจิ & กดนำทางจริง",
      t3Step3Desc: "แผนที่และตารางเวลาซิงค์ตรงกันทุกวัน กดเปิดพิกัด Google Maps ตัวจริงและอ่านบรีฟพูดในตารางได้เลย",
      t3PresetHeading: "⚡ เลือกเทมเพลตแผนเที่ยวตั้งต้น 7 สไตล์ (จัดเต็มวันครบ 3 มื้อ แล้วปรับเพิ่ม/ลดเองได้อิสระ):",
      t3ResetBtn: "↺ รีเซ็ตเป็นแผนแนะนำเต็มวัน",
      t3SyncTitle: "เลือกวันที่ต้องการดู — แผนที่อิโมจิและตารางเวลาจะซิงค์เปลี่ยนตรงกันทันที",
      t3MapTitle: "🗺️ แผนที่อิโมจิตามจุดที่คุณเลือก",
      t3MapModeGps: "📍 แผนที่เส้นทาง GPS จริง",
      t3MapMode4d: "🧭 แผนที่ 4 ย่านวัฒนธรรม",
      t3MapHint: "คลิกที่หมุดอิโมจิบนแผนที่เพื่อดูรูป เวลาเปิด–ปิด และเปิดบรีฟพูดถ่ายทำได้ทันที",
      t3TimelineTitle: "🕒 ตารางเที่ยวเต็มวัน 08:00 – 16:00+ น.",
      t3CatalogTitle: "เลือกสถานที่ คาเฟ่ 22 วัดดัง & ร้านอร่อย 3 มื้อ (73 พิกัดจริง)",
      t3CatalogSub: "คัดกรองเฉพาะหมุด Google Maps จริงที่มียอดรีวิวสูงเชื่อถือได้ ครบทั้ง 22 วัดดังและโบราณสถานทั่วอำเภอพนัสนิคม คาเฟ่ Lemon8 ร้านดัง Wongnai และ 4 ย่านบ้านสานใจ กดเลือกเข้าแผนแล้วบรีฟพูดและแบบร่าง 4 ช็อตจะแสดงขึ้นทันทีในตารางด้านบน",
      t3SearchPlaceholder: "ค้นหาชื่อวัด ร้านอร่อย คาเฟ่ ย่าน หรือเมนู... เช่น วัดหัวถนน, วัดน้ำ, เจ๊แพร, มัทฉะ, Wongnai, Lemon8",
      navBasketry3d: "หัตถศิลป์จักสานพนัสนิคม",
      navBasketry3dPill: "หัตถศิลป์จักสานพนัสนิคม",
      navGuideShort: "คู่มือเที่ยว 1 วัน",
      navVoices: "เสียงสะท้อนเวทีนานาชาติ (3 ท่าน)",
      heroCtaBasketry3d: "🧺 หัตถศิลป์จักสานพนัสนิคม",
      footerBasketry3dLink: "🧺 หัตถศิลป์จักสานพนัสนิคม (SACIT #167 & TBHC 1978)",
      voicesKicker: "✦ GLOBAL VOICES • SEED STORIES × PHANATVIBES",
      voicesTitle: "เสียงสะท้อน 3 ผู้ขับเคลื่อนเมืองรองพนัสนิคมสู่เวทีนานาชาติ",
      voicesSub: "แสดงภาพต้นฉบับครบเต็มเฟรมทั้ง 3 ท่าน — คลิกที่ภาพเพื่อขยายดูรายละเอียดเต็มจอ หรือเปิดอ่านโพสต์ต้นฉบับบน Facebook",
      voiceZoomHint: "🔍 คลิกดูเต็มจอ",
      voiceZoomBtn: "🔍 ดูภาพเต็ม",
      voiceFbBtn: "อ่านโพสต์ FB ↗",
      voice1Name: "คุณสิริราช ยานะ",
      voice1Role: "หัวหน้านักวิจัยในพื้นที่พนัสนิคม และเครือข่ายเยาวชน SEED Thailand",
      voice2Name: "คุณดาวน้อย สุทธินิภาพันธ์",
      voice2Role: "รองประธานและเลขาธิการ มูลนิธินักศึกษาสถาบันพระปกเกล้าเพื่อสังคม",
      voice3Name: "คุณนวพรรณ คันธชา ลี",
      voice3Role: "รองกงสุลใหญ่ ณ เมืองชิงต่าว",
      b3dDrawerSections: "หัวข้อในหน้านิทรรศการนี้",
      b3dNavStudio: "มาดูกันใกล้ๆ (แว่นขยาย 4K)",
      b3dNavCraft: "ไฮไลต์งานจักสาน GI พ.ศ. 2548",
      b3dNavMaster: "คุณคมกฤช บริบูรณ์ & TBHC 1978",
      b3dNavGallery: "คลังชิ้นงานจริงทั้งหมด (226 ภาพ)",
      b3dNavCredits: "เครดิตและแหล่งอ้างอิง",
      b3dHeroTitleHtml: 'หัตถศิลป์จักสานพนัสนิคม<br /><span class="ap-metallic-text">ประณีตเหนือกาลเวลา</span>',
      b3dHeroLeadHtml: 'สัมผัส <strong>ภาพถ่ายชิ้นงานจริงความละเอียดสูง</strong> จากคลังหัตถศิลป์ <strong>SACIT Archive #167</strong> (คุณคมกฤช บริบูรณ์) และ <strong>TBHC 1978</strong> ส่องรายละเอียดเส้นตอกไม้ไผ่ 1.5 มม. และ 5 ลายดอกพิกุล GI ที่สืบสานมากว่า 48 ปี',
      apHeroCtaLook: "มาดูกันใกล้ๆ 4K",
      apHeroCtaAll: "ชมคลังชิ้นงานจริงครบทั้ง 226 ภาพ ↓",
      apCloserTitle: "มาดูกันใกล้ๆ",
      apCloserSub: "กดเลือกภาพกระเป๋าจักสานทั้ง 8 ทรงเด่นด้านล่าง แล้วเลื่อนแว่นขยาย 4K บนภาพจริงเพื่อส่องความละเอียดของเส้นตอกไม้ไผ่ 1.5 มม. และลายดอกพิกุลทุกตารางมิลลิเมตร",
      apPickerTitle: "✦ กระเป๋าจักสาน 8 ทรงเด่นจาก SACIT Archive #167 — กดที่ภาพเพื่อเลือกชมและส่องขยาย 4K",
      apBtnTilt: "✨ มุมมอง 3D ภาพจริง",
      apBtnLoupe: "🔍 แว่นขยาย 4K (เปิดอยู่)",
      apBtnFull: "⤢ เต็มจอ",
      apStageHint: "เลื่อนเมาส์หรือแตะค้างบนภาพเพื่อส่องลายสานด้วยแว่นขยาย 4K",
      apHlSectionTitle: "ไฮไลต์ความประณีต",
      apHlSectionSub: "เบื้องหลังความงามระดับโลกของเครื่องจักสานพนัสนิคม — ภูมิปัญญา 3 สายเลือด ไทย–จีน–ลาวเวียง ที่ใช้เวลาเตรียมตอกนานกว่า 2 สัปดาห์",
      apHl5Title: "โครงสร้างสถาปัตยกรรม สู่แฟชั่นระดับนานาชาติ",
      apHl5Desc: "ผสานหลักสถาปัตยกรรม 3 มิติของ คุณคมกฤช บริบูรณ์ สู่กระเป๋าอัดกรอบ กระเป๋าเดินทาง และคลัทช์ออกงานที่สร้างความประทับใจตั้งแต่เวที APEC 2022 ถึงซานตง ประเทศจีน",
      apMasterQuote: "“การทำงานหัตถกรรมเป็นงานที่ต้องทำด้วยความรับผิดชอบต่อลูกค้า รับผิดชอบต่อสมาชิกทุกคน เพราะทุกคนเป็นเหมือนครอบครัวของผม ถ้าเราไม่ทำแล้วพวกเขาจะอยู่ได้มั้ย ศิลปงานจักสานจะยังคงอยู่หรือเปล่า”",
      apBento1Desc: "ก่อตั้งเมื่อ พ.ศ. 2521 ณ บ้านพักครูปราณี บริบูรณ์ สืบสานต่อเนื่องยาวนานกว่า 48 ปี",
      apBento2Desc: "ขึ้นทะเบียน GI เครื่องจักสานพนัสนิคม (26 ส.ค. 2548) • ต้นแบบ “ชะลอม” APEC 2022 • 1 ใน 5 ของดีชลบุรี Go Inter 2023",
      apArchiveEyebrow: "✦ COMPLETE OFFICIAL ARCHIVE • ภาพจริงครบทั้งหมด",
      apArchiveTitle: "คลังชิ้นงานต้นแบบจริงจาก SACIT Archive & TBHC 1978",
      apArchiveSub: "รวบรวมภาพถ่ายชิ้นงานต้นฉบับจริงทั้งหมดจากคลัง SACIT Archive #167 (ครบทั้ง 15 ชิ้น) และเว็บไซต์ TBHC 1978 (ครบทั้ง 211 ภาพ ทั้งแกลเลอรีกระเป๋า สไลด์ และกิจกรรม) กดที่ภาพใดก็ได้เพื่อขยาย 4K เต็มจอ",
      b3dHeroLead: "สัมผัสความประณีตของงานจักสานไม้ไผ่พนัสนิคมแบบ 3D Interactive ความละเอียดสูง หมุนชมได้รอบทิศทาง 360° และกด “ซูมดีเทล 4K” เพื่อส่องลวดลายดอกพิกุลและเส้นตอก 1.5 มม. ที่สืบทอดมากว่า 48 ปีโดยศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่ พนัสนิคม (TBHC 1978) และคุณคมกฤช บริบูรณ์",
      b3dStat1: "ก่อตั้งศูนย์ฯ พ.ศ. 2521",
      b3dStat2: "ความลึกตอกปื้นชั้นนอก",
      b3dStat3: "ลายดอกพิกุลเอกลักษณ์",
      b3dStat4: "ช่างฝีมือเครือข่ายชุมชน",
      b3dCamHero: "มุมเฉียง 45°",
      b3dCamFront: "มุมหน้าตรง",
      b3dCamMacro: "🔍 ซูมดีเทล 4K (1.5mm)",
      b3dCamTop: "มุมบน & หูหวาย",
      b3dLightWarm: "☀️ สตูดิโออุ่น",
      b3dLightDark: "🖤 แกลเลอรีมืด",
      b3dLightGold: "✨ ทองซานตง",
      b3dToggleSpin: "⟳ หมุนอัตโนมัติ",
      b3dToggleWire: "📐 โครงสร้างสถาปัตยกรรม",
      b3dToggleCompare: "📷 เทียบภาพชิ้นงานจริง",
      b3dDragHint: "ลากเมาส์/นิ้วเพื่อหมุน 360° • เลื่อนล้อเมาส์เพื่อซูมใกล้",
      b3dCraftSideLabel: "CRAFT ANATOMY",
      b3dCraftTitle: "ภูมิปัญญา 3 สายเลือด ไทย–จีน–ลาวเวียง สู่มาตรฐาน GI เครื่องจักสานพนัสนิคม",
      b3dCraftLead: "เครื่องจักสานพนัสนิคมได้รับการขึ้นทะเบียนสิ่งบ่งชี้ทางภูมิศาสตร์ (GI) จากกรมทรัพย์สินทางปัญญา เมื่อวันที่ 26 สิงหาคม พ.ศ. 2548 ด้วยความละเอียดประณีตเหนือชั้นที่ผสานเทคนิคการจักตอกของชาวจีน ลาวเวียง และไทยพื้นถิ่น ใช้เวลาเตรียมตอกนานถึง 2 สัปดาห์ก่อนเริ่มลงมือสานทุกใบ",
      b3dStep1Title: "คัดไผ่นวลอายุ 2–3 ปี",
      b3dStep1Desc: "คัดเฉพาะ “ไผ่นวล” เนื้อเหนียวปล้องยาว 80–150 ซม. จากแหล่งตะวันออก (ชลบุรี ระยอง จันทบุรี ตราด) คู่กับ “หวายหอม” สำหรับขึ้นโครงและหูหิ้ว",
      b3dStep2Title: "2 เทคนิคจักตอกระดับมิลลิเมตร",
      b3dStep2Desc: "<strong>จักตอกแบน (จีน):</strong> ต้ม 2 ชม. ใช้เฉพาะผิวลึก 1.5 มม. ผ่า 3 ชั้นได้ตอกปื้นเกรดเอ • <strong>จักตอกตะแคง (ลาวเวียง-ไทย):</strong> ลนไฟ ชักเลียดผ่านฝาเจาะรูขนาด 1 มม. และลบเหลี่ยมเม็ดแตง",
      b3dStep3Title: "แช่น้ำสะเดาธรรมชาติ 1 สัปดาห์",
      b3dStep3Desc: "นำเส้นตอกแช่น้ำสะเดา 7 วันเพื่อป้องกันมอดและแมลงตามภูมิปัญญาโบราณ ก่อนนำไปย้อมสีธรรมชาติ/สีเกรดส่งออก ล้าง และตากแดด รวมกว่า 2 สัปดาห์",
      b3dStep4Title: "5 ลายดอกพิกุลเอกลักษณ์ GI",
      b3dStep4Desc: "ร้อยเรียงเป็น 5 ลวดลายเอกลักษณ์เมืองพนัส ได้แก่ พิกุลร่วง พิกุลลายไทย (แววมยุรา) พิกุลดาวล้อมเดือน พิกุลดอกบัว และพิกุลลายดอกแหน พร้อมบุผ้าไหมและตัวล็อกแม่เหล็ก",
      b3dMasterSideLabel: "MASTER & LEGACY",
      b3dMasterTitle: "คุณคมกฤช บริบูรณ์ — สถาปนิกผู้สืบสานตำนาน “บ้านปราณี” & TBHC 1978",
      b3dMasterStory: "จุดเริ่มต้นเมื่อปี พ.ศ. 2521 (1978) มูลนิธิส่งเสริมศิลปาชีพฯ ในสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง ได้ทรงริเริ่มโครงการส่งเสริมและอนุรักษ์ฝีมือจักสานด้วยไม้ไผ่ โดย <strong>ครูปราณี บริบูรณ์</strong> ได้รวบรวมช่างฝีมือในอำเภอพนัสนิคม ตั้งกลุ่มการทำงานขึ้นที่บ้านพัก ก่อนที่บุตรชาย <strong>คุณคมกฤช บริบูรณ์</strong> (ปริญญาโทด้านสถาปัตยกรรม จาก Illinois Institute of Technology สหรัฐอเมริกา) จะกลับมาสานต่อด้วยหลักคิดทางสถาปัตยกรรมและการออกแบบ 3 มิติ ดูแลช่างฝีมือในชุมชนกว่า 200 ชีวิต พัฒนาสู่แบรนด์ <strong>“บ้านปราณี”</strong> และ <strong>“บริบูรณ์”</strong> จนได้รับการเชิดชูเกียรติเป็น <strong>ทายาทช่างศิลปหัตถกรรม พ.ศ. 2558 (SACIT)</strong> และ 1 ใน 5 ของดีเด่นจังหวัดชลบุรี (Thailand Go Inter 2023)",
      b3dMasterPhotoName: "คุณคมกฤช บริบูรณ์ (Komkrit Borriboon)",
      b3dMasterPhotoRole: "ทายาทช่างศิลปหัตถกรรม พ.ศ. 2558 • SACIT Archive #167",
      b3dQuoteTag: "[QUOTE • SACIT ARCHIVE #167]",
      b3dFact1Label: "ARCHITECTURAL DESIGN",
      b3dFact1Text: "นำความรู้สถาปัตยกรรม (IIT สหรัฐฯ) แยกแผนกผลิต พัฒนารูปทรง สีสัน คอลเลกชันตามฤดูกาล และบุผ้าไหมภายในยกระดับสู่กระเป๋าแฟชั่นสากล",
      b3dFact2Label: "APEC 2022 & GO INTER 2023",
      b3dFact2Text: "ศูนย์ต้นแบบสาน “ชะลอม” สัญลักษณ์ APEC 2022 และรับเลือกเป็น 1 ใน 5 สินค้าอัตลักษณ์เด่นจังหวัดชลบุรี Thailand Go Inter 2023",
      b3dFact3Label: "OPEN LEARNING CENTER",
      b3dFact3Text: "เปิดเป็นแหล่งเรียนรู้ฟรีสำหรับนักเรียน นักวิจัย และเยาวชน ร่วมพัฒนาหลักสูตรโรงเรียนท้องถิ่น กระจายงานให้คนรุ่นใหม่อยู่บ้านเกิดได้อย่างยั่งยืน",
      b3dFact4Label: "TBHC 1978 LOCATION",
      b3dFact4Text: "36 ถ.อินทอาษา ต.พนัสนิคม อ.พนัสนิคม จ.ชลบุรี 20140 • โทร 038-461-313, 081-899-4471",
      b3dGallerySideLabel: "ARCHIVE SPECIMENS",
      b3dGalleryTitle: "คลังชิ้นงานต้นแบบจริงจาก SACIT Archive & TBHC 1978",
      b3dGalleryDesc: "ภาพถ่ายผลงานต้นฉบับที่ใช้เป็นแรงบันดาลใจในการสร้างแบบจำลองกระเป๋า 3 มิติความละเอียดสูง พร้อมบรรยากาศการถ่ายทอดภูมิปัญญาสู่เยาวชนพนัสนิคม",
      b3dSpec1Title: "กระเป๋าสานลายดอกพิกุลรูปไข่ขนาดกลาง",
      b3dSpec1Desc: "โครงหวายหอมถักขอบและม้วนห่วงข้าง ผสานลายดอกพิกุลทองบนตอกดำ ต้นแบบโมเดล 3D ทรง [01]",
      b3dSpec2Title: "กระเป๋าคลัทช์ลายดอกพิกุลสันไข่",
      b3dSpec2Desc: "คลัทช์ออกงานทรงกระบอกสันไข่ จักสานเส้นตอกละเอียดพิเศษ ต้นแบบโมเดล 3D ทรง [03]",
      b3dSpec3Title: "งานจักสานลายขิด–เฉลวสีดำธรรมชาติ",
      b3dSpec3Desc: "คอนทราสต์ตอกย้อมดำตัดลายตอกธรรมชาติร่วมสมัย ต้นแบบโมเดล 3D ทรง [04]",
      b3dSpec4Title: "ตะกร้าสานลายดอกพิกุลลายไทย (แววมยุรา)",
      b3dSpec4Desc: "หนึ่งใน 5 ลวดลายดอกพิกุลมาตรฐาน GI พนัสนิคมที่สะท้อนความประณีตชั้นครู",
      b3dSpec5Title: "กระเป๋าเดินทางจักสานไม้ไผ่ลายโบราณ",
      b3dSpec5Desc: "การประยุกต์โครงสร้างสถาปัตยกรรมสู่กระเป๋าเดินทางจักสานร่วมสมัย",
      b3dSpec6Title: "การถ่ายทอดภูมิปัญญาสู่เยาวชนพนัสนิคม",
      b3dSpec6Desc: "ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่ พนัสนิคม เปิดสอนและถ่ายทอดทักษะจากรุ่นสู่รุ่นอย่างต่อเนื่อง",
      b3dCreditsSideLabel: "CREDITS & SOURCES",
      b3dCreditsTitle: "เครดิตแหล่งข้อมูลและหน่วยงานต้นทาง",
      b3dCreditsDesc: "หน้าหัตถศิลป์จักสานพนัสนิคมนี้จัดทำขึ้นเพื่อเผยแพร่องค์ความรู้และเชิดชูภูมิปัญญาช่างฝีมือพนัสนิคมโดยอ้างอิงข้อมูลและภาพชิ้นงานต้นแบบจากแหล่งข้อมูลอย่างเป็นทางการดังต่อไปนี้",
      b3dCred1Title: "สถาบันส่งเสริมศิลปหัตถกรรมไทย (องค์การมหาชน) — SACIT Archive",
      b3dCred1Desc: "ข้อมูลประวัติ ผลงาน แนวคิดการออกแบบ เทคนิคการจักตอกแบน–ตอกตะแคง 5 ลายพิกุลมาตรฐาน GI พ.ศ. 2548 และภาพถ่ายชิ้นงานของ <strong>คุณคมกฤช บริบูรณ์</strong> (ทายาทช่างศิลปหัตถกรรม พ.ศ. 2558)",
      b3dCred1Btn: "เข้าชมฐานข้อมูล SACIT (Creator #167) ↗",
      b3dCred2Title: "ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่ อำเภอพนัสนิคม จ.ชลบุรี (TBHC 1978)",
      b3dCred2Desc: "ประวัติการก่อตั้งตั้งแต่ปี พ.ศ. 2521 โดย <strong>ครูปราณี บริบูรณ์</strong> และสืบสานโดย <strong>คุณคมกฤช บริบูรณ์</strong> ภาพถ่ายชิ้นงานหัตถกรรม แกลเลอรี และข้อมูลการติดต่อ ณ 36 ถ.อินทอาษา อ.พนัสนิคม จ.ชลบุรี 20140 (โทร 038-461-313, 081-899-4471)",
      b3dCred2Btn: "เข้าชมเว็บไซต์ TBHC 1978 ↗",
      b3dFooterCreditRight: "เครดิตข้อมูลจักสาน: SACIT Archive (คุณคมกฤช บริบูรณ์) & TBHC 1978",
      skipLink: "ข้ามไปยังเนื้อหาหลัก",
      brandTitle: "พนัสนิคม",
      brandSub: "PhanatVibes • 4 Districts",
      brandSubMedia: "คลังภาพ/วิดีโอ • Media Archive",
      brandSubNews: "ข่าว & บทความ • SEED Stories",
      navReels: "คลิปเยาวชน",
      navNews: "ข่าว/บทความ",
      navRegisterYouth: "ลงทะเบียนนักสื่อสารฯ",
      navRegisterFormTitle: "ลงทะเบียนนักสื่อสารวัฒนธรรม ↗",
      navRegisterFormSub: "เข้าสู่แพลตฟอร์มเพื่อกรอกข้อมูล",
      navRegisterGuideTitle: "คู่มือการใช้แพลตฟอร์ม (E-Book) ↗",
      navRegisterGuideSub: "ศึกษาขั้นตอนและวิธีใช้งานระบบ",
      registerBannerEyebrow: "✦ YOUTH CULTURAL COMMUNICATOR PLATFORM",
      registerBannerTitle: "ลงทะเบียนนักสื่อสารวัฒนธรรมพนัสนิคม",
      registerBannerDesc:
        "สำหรับเยาวชนและเครือข่ายที่ต้องการเข้าร่วมเป็นนักสื่อสารวัฒนธรรม สามารถเข้าสู่เว็บไซต์แพลตฟอร์มเพื่อกรอกข้อมูลลงทะเบียน พร้อมอ่านคู่มือการใช้งาน (E-Book) ได้ทันที",
      registerBannerFormBtn: "📝 เข้าสู่แพลตฟอร์มกรอกข้อมูลลงทะเบียน ↗",
      registerBannerGuideBtn: "📘 คู่มือการใช้แพลตฟอร์ม (E-Book) ↗",
      newsNavFeatured: "ข่าวเด่น",
      newsNavAll: "ข่าว & บทความทั้งหมด",
      newsHeroKicker: "SEED STORIES NEWSROOM • อัปเดตทุกวัน 09:00 & 16:00 น.",
      newsHeroTitleHtml: 'ข่าวสาร &amp; บทความ<br /><span class="hero-gradient-text">SEED Stories พนัสนิคม</span>',
      newsHeroLead:
        "รวบรวมข่าวสาร กิจกรรมลงพื้นที่ บทความวัฒนธรรม และรีวิวทุกประเภทจากช่องทาง Instagram และ Facebook SEED Stories พร้อมระบบซิงก์ข่าวสารอัตโนมัติทุกวันเวลา 09:00 น. และ 16:00 น. เพื่อให้เรื่องราวเมืองพนัสสดใหม่อยู่เสมอ",
      newsSyncBadge: "🔄 ระบบอัปเดตข่าวอัตโนมัติทุกวัน",
      newsSyncTitle: "ซิงก์ข่าวจาก IG & FB SEED Stories วันละ 2 รอบ",
      newsSyncDesc:
        "ระบบดึงข่าวและบทความทุกประเภท (ข่าวกิจกรรม บทความวัฒนธรรม รีวิว และประชาสัมพันธ์) มาแสดงออนไลน์อัตโนมัติเวลา 09:00 น. และ 16:00 น. ของทุกวัน พร้อมเชื่อมฐานข้อมูลแอดมินเรียลไทม์",
      newsSyncSchedule: "รอบอัปเดต: 09:00 น. และ 16:00 น. (เวลาไทย)",
      newsSearchPlaceholder: "ค้นหาข่าว บทความ ย่านวัฒนธรรม หรือร้านตำนาน...",
      newsLoadMore: "ดูข่าวและบทความเพิ่มเติม",
      newsFooterDesc: "ศูนย์รวมข่าวสาร บทความ และเรื่องราววัฒนธรรมอำเภอพนัสนิคม อัปเดตจากช่องทาง IG และ FB SEED Stories ทุกวันเวลา 09:00 น. และ 16:00 น.",
      newsFooterNavTitle: "หน้าต่างเว็บไซต์",
      footerNewsPageLink: "📰 ข่าวสาร & บทความ SEED Stories (อัปเดต 09:00 & 16:00 น.)",
      footerGuideLink: "🗺️ คู่มือเที่ยวพนัสนิคม 1 วัน (เมืองพนัส ชลบุรีมีอะไรดี?)",
      faqEyebrow: "✦ PHANAT NIKHOM TRAVEL FAQ • คู่มือท่องเที่ยวเมืองพนัส ชลบุรี",
      faqTitle: "ชลบุรีมีอะไรดี? คำถามยอดฮิตก่อนมาเที่ยวพนัสนิคม (เมืองพนัส)",
      faqDesc: "รวมคำตอบครบจบเรื่องที่เที่ยวพนัสนิคม แพลนเที่ยวชลบุรี 1 วัน ร้านอร่อยตำนาน ของฝากจักสาน และวิธีเดินทาง",
      faqQ1: "พนัสนิคม (เมืองพนัส) ชลบุรีมีอะไรดี? มีที่เที่ยวอะไรบ้าง?",
      faqA1: "อำเภอพนัสนิคม หรือ “เมืองพนัส” จังหวัดชลบุรี เป็นเมืองเศรษฐกิจวัฒนธรรม 3 สายเลือด ไทย–จีน–ลาวเวียง ที่มีครบทั้ง 4 ย่านท่องเที่ยวสำคัญ ได้แก่ 1) ย่านเมืองเก่าสร้างสรรค์ (หอพระพนัสบดี สตรีทอาร์ตชุมชน และตึกไม้โบราณ) 2) ย่านวัฒนธรรมถนนเอ็งกอ (ศิลปะการแสดงเอ็งกอตั้งแต่ปี 2482 และเทศกาลโคมแดง) 3) ย่านตลาดจักสานพนัสนิคม (แหล่งเครื่องจักสานไม้ไผ่ลายพิกุลระดับโลก) และ 4) ย่านพนัสชวนชิม (ร้านกาแฟโบราณ 80 ปี และ 6 ร้านอร่อยตำนานเมืองพนัส)",
      faqQ2: "เที่ยวพนัสนิคม 1 วัน (One Day Trip ชลบุรี) วางแผนไปไหนดี?",
      faqA2: "เริ่มช่วงเช้าจิบกาแฟโบราณ 80 ปีและไข่ลวกที่ร้านนำไทยหรือโกหลิ่น จากนั้นเดินชมสตรีทอาร์ตเมืองเก่าและสักการะหอพระพนัสบดี ช่วงสายเดินเลือกซื้อของฝากและชมการสานไม้ไผ่ที่ย่านตลาดจักสานและศูนย์ส่งเสริมฝีมือจักสาน มื้อเที่ยงแวะชิมข้าวมันไก่ประตูแดง เจ๊กอ้วนราดหน้ายกล้อ ต้มเลือดหมูคนพนัส หรือหอยทอดเจ๊เตียง และช่วงบ่ายเดินถ่ายรูปย่านถนนเอ็งกอ",
      faqQ3: "ของอร่อยพนัสนิคมและของฝากขึ้นชื่อเมืองพนัสมีอะไรบ้าง?",
      faqA3: "ของอร่อยห้ามพลาดในเมืองพนัส ได้แก่ กาแฟโบราณ 80 ปีนำไทยและโกหลิ่น ข้าวมันไก่ประตูแดง ราดหน้ายกล้อและหมูกรอบเจ๊กอ้วน ต้มเลือดหมูคนพนัส หอยทอดเจ๊เตียง และเมนูภูมิปัญญา 3 สายเลือดอย่างหมี่แดงแกงลาว ส่วนของฝากขึ้นชื่อระดับประเทศคือเครื่องจักสานไม้ไผ่พนัสนิคม กระเป๋าจักสานลายพิกุล และฝาชีลายดาว",
      faqQ4: "การเดินทางไปท่องเที่ยวอำเภอพนัสนิคม จังหวัดชลบุรี เดินทางอย่างไร?",
      faqA4: "อำเภอพนัสนิคมอยู่ห่างจากกรุงเทพมหานครเพียงประมาณ 1 ชั่วโมง 30 นาที สามารถขับรถส่วนตัวผ่านมอเตอร์เวย์สาย 7 (กรุงเทพฯ–ชลบุรี) ออกทางแยกถนนศุขประยูร หรือเดินทางด้วยรถตู้โดยสารสายกรุงเทพฯ–พนัสนิคม ตัวเมืองกะทัดรัดเดินเที่ยวครบทั้ง 4 ย่านได้สะดวกภายใน 1 วัน",
      faqQ5: "ภาพถ่ายพนัสนิคมบนเว็บไซต์ PhanatVibes สามารถนำไปใช้ฟรีได้ไหม?",
      faqA5: "สามารถดาวน์โหลดและนำภาพถ่ายพนัสนิคมกว่า 115 ภาพบนหน้าคลังภาพ/วิดีโอ (phanatvibes.com/media.html) ไปใช้เพื่อการศึกษา การประชาสัมพันธ์ และการท่องเที่ยวได้ฟรี โดยระบุเครดิตว่า “ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ”",
      faqGuideBtn: "🗺️ อ่านคู่มือเที่ยวพนัสนิคม 1 วัน (ชลบุรีมีอะไรดี? ฉบับสมบูรณ์) →",
      socialReadNewsBtn: "📰 อ่านข่าวและบทความทั้งหมดจาก IG & FB SEED Stories →",
      mobileMenuTitle: "เลือกหน้าต่าง / เมนูนำทาง",
      navHome: "หน้าแรก • ภาพรวม",
      navAnalytics: "สถิติการเข้าชมเว็บไซต์",
      navMap: "แผนที่ 4 ย่าน",
      navDistricts: "4 ย่านวัฒนธรรม",
      navReports: "รายงานลงพื้นที่",
      navQuiz: "ทายคำคนพนัส",
      navMedia: "คลังภาพ/วิดีโอ ↗",
      navSubscribe: "รับข่าวสาร",
      navTrip: "ทริปของฉัน",
      navAdmin: "แอดมิน",
      heroKicker: "SEED Thailand × PhanatVibes • อำเภอพนัสนิคม จังหวัดชลบุรี",
      heroTitleHtml: 'พนัสนิคม<br /><span class="hero-gradient-text">พลังเยาวชนเล่าเรื่อง 4 ย่านวัฒนธรรม</span>',
      heroLead:
        "พื้นที่รวมพลังเด็กและเยาวชนพนัสนิคมร่วมกับเครือข่าย SEED Stories ถ่ายทอดเรื่องราว 3 สายเลือด ไทย–จีน–ลาวเวียง ผ่านวิดีโอสั้นวัฒนธรรม แผนที่ Interactive และรายงานการลงพื้นที่ภาคสนามฉบับสาธารณะสำหรับทุกคน",
      heroCtaReels: "ชมคลิปสั้นเยาวชนพนัส",
      heroCtaMap: "สำรวจแผนที่ 4 ย่าน",
      heroCtaReports: "รายงานลงพื้นที่",
      heroCtaNews: "อ่านข่าว/บทความ",
      heroStageBadge: "● กิจกรรมลงพื้นที่ & ห้องประชุมเยาวชนพนัสนิคม",
      heroStageCaption:
        "น้อง ๆ เยาวชนโรงเรียนบุญญวิทยาคาร โรงเรียนหัวถนนวิทยา คณะครู และทีม SEED Thailand ร่วมสร้างสรรค์สื่อวัฒนธรรมบ้านเกิด",
      statDistrictsSub: "ย่านวัฒนธรรมอัตลักษณ์ครบเมือง",
      statSpotsSub: "จุดเช็กอิน ปราชญ์ และร้านตำนาน",
      statYouthNum: "30+ เยาวชน",
      statYouthSub: "นักสื่อสารวัฒนธรรมลงพื้นที่จริง",
      statViewsSub: "ยอดรับชมวิดีโอสั้นบนโซเชียล",
      unitDistricts: "ย่าน",
      unitSpots: "หมุดหมาย",
      districtPrefix: "ย่านที่",
      reelsEyebrow: "● SHORT-FORM CULTURAL VIDEO",
      reelsTitle: "สื่อวิดีโอสั้นวัฒนธรรม โดยเยาวชนพนัสนิคม",
      reelsDescHtml:
        "เราสื่อสารเรื่องเล่าเมืองพนัสผ่าน <strong>วิดีโอสั้นแนวตั้ง</strong> ที่ถ่ายทำและรีวิวโดยเยาวชนในพื้นที่เป็นหลัก เพื่อให้เข้าถึงคนรุ่นใหม่ได้ง่าย สนุก และชวนตามรอยมาเที่ยวพนัสนิคมจริง — คลิปจะเล่นต่อเนื่องอัตโนมัติ หรือกดเลือกเปิดเสียงแต่ละคลิปได้ทันที",
      reelsPauseAuto: "⏸ หยุดเล่นอัตโนมัติ",
      reelsResumeAuto: "▶ เล่นต่อเนื่องอัตโนมัติ",
      reelsSoundOn: "🔊 เปิดเสียงคลิปนี้",
      reelsSoundOff: "🔇 ปิดเสียงคลิป",
      reelsStatusPlaying: "กำลังเล่น",
      reelsStatusReady: "พร้อมเล่น",
      reelsStatusClick: "คลิกเพื่อเล่น",
      reelsWatchPlaying: "● กำลังเล่นต่อเนื่อง",
      reelsWatchClick: "▶ กดเล่นคลิปนี้",
      reelsOpenIg: "ชมบน IG ↗",
      reelsFooterText: "ชมวิดีโอสั้นวัฒนธรรมทั้งหมดกว่า 50+ ผลงานจากทีมเยาวชนได้ที่",
      mapEyebrow: "✦ INTERACTIVE CULTURAL MAP • อ้างอิงแผนที่บ้าน สาน ใจ",
      mapTitle: "แผนที่เดินเมืองพนัสนิคม ครบทั้ง 4 ย่าน",
      mapDescHtml:
        "ออกแบบอ้างอิงจากแผนที่ย่านวัฒนธรรมเทศบาลเมืองพนัสนิคมของโครงการ <strong>บ้าน • สาน • ใจ (คุณเบียร์)</strong> กดกรองตามย่าน คลิกหมุดบนแผนที่เพื่อชมภาพประกอบและเรื่องเล่า หรือสลับดูผังเจาะลึกทั้ง 4 ย่านได้ทันที",
      mapAllFilter: "ทั้งหมด",
      mapCanvasTitle: "แผนที่ย่านวัฒนธรรม เทศบาลเมืองพนัสนิคม (อ้างอิง บ้าน • สาน • ใจ)",
      mapCanvasHint: "คลิกหมุด หรือสลับดูผังรายย่าน",
      mapTabInteractive: "🗺️ Interactive 4 ย่าน",
      mapTabOldtown: "ผังเมืองเก่าฯ (47 จุด)",
      mapTabEngkor: "ผังเอ็งกอ (11 จุด)",
      mapTabBasketry: "ผังจักสาน (13 จุด)",
      mapTabFood: "ผังพนัสชวนชิม (104 ร้าน)",
      mapZoomBtn: "🔍 ขยายเต็มจอ",
      mapBackBtn: "กลับสู่แผนที่หมุด Interactive",
      mapCreditHtml: "📍 แผนที่เดินเมืองอ้างอิงจากเอกสารในพื้นที่ โครงการ <strong>บ้าน • สาน • ใจ พนัสนิคม (คุณเบียร์)</strong>",
      mapFullOverview: "ดูแผนที่เต็มจอ ↗",
      inspectorTimePrefix: "🕒 ช่วงเวลาแนะนำ:",
      inspectorDetailBtn: "อ่านเรื่องเล่าเจาะลึก",
      inspectorAddTrip: "+ เพิ่มลงทริปของฉัน",
      inspectorInTrip: "✓ อยู่ในทริปของฉันแล้ว",
      inspectorMapsBtn: "เปิดแผนที่นำทาง",
      districtsEyebrow: "✦ 4 CULTURAL DISTRICTS OF PHANAT NIKHOM",
      districtsTitle: "เจาะลึกเรื่องเล่าครบทั้ง 4 ย่านอัตลักษณ์",
      districtsDesc:
        "เลือกย่านที่ต้องการสำรวจเพื่ออ่านประวัติศาสตร์ ภูมิปัญญาท้องถิ่น ภาพประกอบจากการลงพื้นที่ แนวคิดผลิตภัณฑ์สร้างสรรค์ และจุดเช็กอินห้ามพลาดของแต่ละย่าน",
      districtRootsPrefix: "รากเหง้า:",
      districtBestTimePrefix: "แนะนำ:",
      districtFocusMapBtn: "ดูพิกัดย่านนี้บนแผนที่",
      districtStoryPrefix: "เรื่องเล่าและจิตวิญญาณของ",
      districtSpotsHeading: "จุดเช็กอินและแหล่งเรียนรู้สำคัญ",
      districtSpotsSub: "คลิกเพื่ออ่านเรื่องเต็มหรือเพิ่มลงทริป",
      spotReadMore: "อ่านเรื่องเต็ม",
      spotAddTripShort: "+ ลงทริป",
      spotInTripShort: "✓ ในทริปแล้ว",
      spotUnit: "จุด",
      foodDirTitle: "ลายแทงร้านตำนานและสำรับ 3 สายเลือดจากการลงพื้นที่",
      foodUnit: "รายการ",
      foodFilterAll: "ทั้งหมด",
      foodFilterLegend: "ร้านตำนาน",
      foodFilterCoffee: "กาแฟโบราณ",
      foodFilterHeritage: "อาหาร 3 สายเลือด",
      foodSpotBtn: "ดูพิกัดและเรื่องเล่า",
      reportsEyebrow: "✦ PUBLIC FIELDWORK REPORTS",
      reportsTitle: "รายงานการลงพื้นที่ภาคสนาม (ฉบับสาธารณะ)",
      reportsDesc:
        "บันทึกการทำงานจริงของเยาวชนนักสื่อสารวัฒนธรรม SEED Thailand ร่วมกับปราชญ์ชาวบ้าน ครูแกนนำ และผู้ประกอบการในอำเภอพนัสนิคม เพื่อถ่ายทอดข้อค้นพบทางวัฒนธรรมและบทเรียนชุมชนอย่างโปร่งใส",
      reportsNotice: "เนื้อหาเปิดเผยเพื่อสาธารณะ — คัดเฉพาะข้อมูลวัฒนธรรม การลงพื้นที่ และบทเรียนชุมชน",
      reportOpenBtn: "อ่านรายงานฉบับสาธารณะ",
      reportModalSuffix: "— รายงานฉบับสาธารณะ",
      reportPublicBadge: "✓ ฉบับเผยแพร่สาธารณะ",
      reportLocHeading: "📍 พื้นที่ปฏิบัติงานและผู้มีส่วนร่วม",
      reportNetworkLabel: "เครือข่ายผู้ร่วมลงพื้นที่:",
      reportObjHeading: "🎯 วัตถุประสงค์ของการลงพื้นที่",
      reportFindingsHeading: "🔎 ข้อค้นพบทางวัฒนธรรมและบริบทชุมชน",
      reportOutcomesHeading: "✨ ผลลัพธ์และแนวทางต่อยอด",
      quizEyebrow: "✦ INTERACTIVE CHALLENGE",
      quizTitle: "เกมทายเรื่องน่ารู้ “คนพนัสตัวจริง!”",
      quizDescHtml:
        "ได้รับแรงบันดาลใจจากคลิปไวรัลยอดนิยมของทีม PhanatVibes อย่าง <em>“คนพนัสตัวจริง ต้องรู้จักคำเหล่านี้”</em> และ <em>“ร้านนี้เปิดมาแล้วกี่ปีกันนะ?”</em> มาลองทดสอบความรู้ทั้ง 4 ย่านของพนัสนิคมใน 5 คำถามสนุก ๆ พร้อมเกร็ดความรู้จริงจากการลงพื้นที่!",
      quizChip1: "5 คำถามครบ 4 ย่าน",
      quizChip2: "เฉลยเกร็ดวัฒนธรรมทันที",
      quizQuestionPrefix: "คำถามข้อที่",
      quizScorePrefix: "คะแนนสะสม:",
      quizCorrect: "✓ ตอบถูก!",
      quizWrong: "✕ ยังไม่ถูก แต่ได้เกร็ดความรู้ใหม่!",
      quizNext: "คำถามข้อถัดไป →",
      quizSeeScore: "ดูผลคะแนนและเหรียญตรา →",
      quizReplay: "เล่นใหม่อีกครั้ง",
      quizRankTop: "🏆 ระดับปราชญ์เมืองพนัสตัวจริง!",
      quizRankMid: "🌟 นักเดินทางสายวัฒนธรรมตัวจริง!",
      quizRankStart: "🌱 เริ่มต้นรู้จักเมืองพนัสได้อย่างดีเยี่ยม!",
      quizResultDesc: "ขอบคุณที่ร่วมสนุก! ลองสำรวจแผนที่ 4 ย่านหรือตามรอยร้านเด็ดและคลิปสั้นของเยาวชนพนัสนิคมต่อได้เลย",
      galleryEyebrow: "✦ MEDIA ARCHIVE • คลังภาพ/วิดีโอพนัสนิคม",
      galleryTitle: "คลังภาพ/วิดีโอ เล่าเรื่องพนัสนิคมครบทั้ง 4 ย่าน",
      galleryDescHtml:
        'รวมผลงานวิดีโอสั้นวัฒนธรรมทั้งหมดและภาพถ่ายกว่า <strong>100+ ภาพ (ย่านละ 25+ ภาพ)</strong> สามารถนำภาพไปใช้ได้ฟรี โดยระบุเครดิตว่า <strong>“ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ”</strong>',
      galleryOpenFullBtn: "เปิดคลังภาพ/วิดีโอทั้งหมด (แถบใหม่)",
      galleryFilterField: "เบื้องหลังการลงพื้นที่",
      galleryCreditTitle: "📸 เปิดให้ดาวน์โหลดและนำภาพไปใช้ได้ฟรี",
      galleryCreditDescHtml:
        "ชมวิดีโอสั้นที่ผลิตทั้งหมดครบทุกคลิป พร้อมภาพถ่ายพนัสนิคมมากกว่า 100 ภาพแยกตาม 4 ย่าน — กรุณาระบุเครดิต: <strong>ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ</strong>",
      galleryCreditBtn: "เข้าสู่คลังภาพ/วิดีโอฉบับเต็ม ↗",
      connectEyebrow: "✦ STAY CONNECTED WITH PHANAT NIKHOM",
      connectTitle: "ลงทะเบียนรับข่าวสารจากพนัสนิคม & ติดตามคณะทำงาน",
      connectDescHtml:
        "ไม่พลาดปฏิทินเทศกาลเอ็งกอ งานไหว้พระจันทร์ ลายแทงร้านเด็ด และเรื่องราวใหม่ ๆ จากการลงพื้นที่ พร้อมติดตามคอนเทนต์อัปเดตสดใหม่จากคณะทำงานได้ที่ IG และ FB <strong>SEED Stories</strong>",
      newsHeading: "ลงทะเบียนรับข่าวสารจากพนัสนิคม",
      newsDesc: "กรอกอีเมลของคุณเพื่อรับจดหมายข่าววัฒนธรรม เส้นทางเดินเมือง และประกาศกิจกรรมสาธารณะในอำเภอพนัสนิคม",
      newsEmailLabel: "อีเมลของคุณ (Email)",
      newsNameLabel: "ชื่อเล่นหรือชื่อเรียก (ไม่บังคับ)",
      newsNamePlaceholder: "เช่น คุณพลอย / นักเดินทางสายวัฒนธรรม",
      newsInterestLegend: "เลือกหัวข้อข่าวสารที่สนใจ (เลือกได้มากกว่า 1 ข้อ)",
      newsInt1: "🏛️ ย่านเมืองเก่าสร้างสรรค์",
      newsInt2: "🎭 ถนนเอ็งกอ & เทศกาล",
      newsInt3: "🧺 ตลาดจักสาน & เวิร์กชอป",
      newsInt4: "🍜 พนัสชวนชิม & ร้านตำนาน",
      newsInt5: "📝 รายงานลงพื้นที่ภาคสนาม",
      newsSubmitBtn: "ลงทะเบียนรับข่าวสารพนัสนิคม",
      newsPrivacyNote: "* ระบบจะบันทึกข้อมูลการสมัครรับข่าวสารของคุณไว้เพื่อยืนยันสิทธิ์การรับข่าวสารสาธารณะ และจะไม่เปิดเผยอีเมลของคุณแก่บุคคลภายนอก",
      socialHeading: "ติดตามคณะทำงาน SEED Stories",
      socialDescHtml:
        "รับชมคลิปสั้น บทสัมภาษณ์ปราชญ์ชุมชน ภาพบรรยากาศการลงพื้นที่ และโปรเจกต์ <strong>PhanatVibes</strong> จากทีมเยาวชนนักสื่อสารวัฒนธรรมได้ที่ช่องทางทางการด้านล่าง",
      socialIgSub: "@seed_storiesth — Reels & ภาพเล่าเรื่องพนัสนิคม",
      socialFbSub: "ข่าวสารกิจกรรม รายงานลงพื้นที่ และภาพชุดฉบับเต็ม",
      socialTopHeading: "ผลงานยอดนิยมบน IG & FB ของคณะทำงาน",
      footerBrandTitle: "พนัสนิคม • PhanatVibes",
      footerDesc:
        "พื้นที่เล่าเรื่องทุนวัฒนธรรมอำเภอพนัสนิคม จังหวัดชลบุรี สำหรับประชาชนทั่วไป นักท่องเที่ยว และคนรุ่นใหม่ ดำเนินงานโดยมูลนิธินักศึกษาสถาบันพระปกเกล้าเพื่อสังคม ร่วมกับเครือข่ายเยาวชน SEED Thailand และ SEED Stories",
      footerCol1Title: "4 ย่านวัฒนธรรมพนัสนิคม",
      footerCol2Title: "ติดตามคณะทำงาน & ข้อมูลสาธารณะ",
      footerMediaLink: "คลังภาพ/วิดีโอพนัสนิคม (115+ ภาพ & วิดีโอทั้งหมด ↗)",
      footerReportsLink: "รายงานการลงพื้นที่ภาคสนาม (ฉบับสาธารณะ)",
      footerNewsLink: "ลงทะเบียนรับข่าวสารทาง Email",
      footerSeedWeb: "เว็บไซต์เครือข่าย SEED Thailand",
      footerAnalyticsLink: "📊 สถิติการเข้าชมเว็บไซต์ & Export CSV",
      footerAdminBtn: "🔒 ระบบจัดการข้อมูล (แอดมิน)",
      analyticsEyebrow: "📊 LIVE TRAFFIC ANALYTICS • สถิติการเข้าชมเว็บไซต์",
      analyticsTitle: "สถิติยอดการเข้าชมเว็บไซต์พนัสนิคม",
      analyticsDesc:
        "บันทึกยอดการเข้าชมอัตโนมัติทุกครั้งที่มีผู้กดเข้ามารับชมเว็บไซต์ แสดงผลเป็นกราฟสถิติรายวันและสัดส่วนภาษาแบบเรียลไทม์ พร้อมปุ่มส่งออกข้อมูลเป็นไฟล์ CSV",
      adminLoginDesc:
        "กรุณากรอกรหัสผ่านผู้ดูแลระบบเพื่อเข้าจัดการเพิ่ม แก้ไข หรือลบชุดข้อมูล — หากกรอกผิดระบบจะส่งแจ้งเตือนไปยังอีเมลผู้ดูแลโดยอัตโนมัติ และจะปิดล็อกเมื่อผิดเกิน 2 ครั้ง",
      adminPinLabel: "รหัสผ่านแอดมิน",
      adminPinPlaceholder: "กรอกรหัสผ่านตัวเลข",
      adminCancelBtn: "ยกเลิก",
      adminUnlockBtn: "ปลดล็อกระบบแอดมิน",
      adminLockedTitle: "⛔ ระบบแอดมินถูกปิดการใช้งานชั่วคราว",
      adminRecoveryLabel: "รหัสสำรองสำหรับกู้คืนระบบแอดมิน (Backup Recovery Key)",
      adminRecoveryPlaceholder: "กรอกรหัสสำรองเพื่อกู้คืนระบบ",
      adminRecoverBtn: "🔑 กู้คืนและเปิดระบบแอดมิน",
      footerPartners: "ภาคีเครือข่ายสนับสนุนและดำเนินงาน โครงการพัฒนาเครือข่ายเยาวชนนักสื่อสารวัฒนธรรม อำเภอพนัสนิคม จังหวัดชลบุรี",
      footerResearchCreditHtml:
        '<p class="research-credit-lead"><strong>เว็บไซต์นี้จัดทำโดย นายสิริราช ยานะ</strong> หัวหน้านักวิจัยในพื้นที่พนัสนิคม และคณะทำงานเด็กและเยาวชนในพื้นที่พนัสนิคม และกิจกรรมดังกล่าวเป็นส่วนหนึ่งของโครงการวิจัย <strong>“การพัฒนาเครือข่ายเยาวชนนักสื่อสารวัฒนธรรมเพื่อยกระดับเมืองรองสู่เมืองเศรษฐกิจวัฒนธรรม”</strong> ภายใต้แผนงานเป้าหมายสำคัญ เรื่อง <strong>“ยกระดับเมืองรองสู่เมืองเศรษฐกิจวัฒนธรรม”</strong></p>' +
        '<p><strong>นำทีมขับเคลื่อนโดย</strong> ดร.ธนภณ วัฒนกุล ประธานคณะกรรมการส่งเสริมแผนงานเป้าหมายสำคัญ (Promoting Committee : PC) และ ดร.ถวิลวดี บุรีกุล ผู้อำนวยการแผนงานเชิงกลยุทธ์การนำงานวิจัยและนวัตกรรมไปใช้ประโยชน์และเป้าหมายสำคัญตามยุทธศาสตร์ ววน. (PD) ภายใต้แผนงานเป้าหมายสำคัญเรื่อง “ยกระดับเมืองรองสู่เมืองเศรษฐกิจวัฒนธรรม”</p>' +
        '<p><strong>สนับสนุนโดย</strong> กระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม (อว.) กองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม (กองทุน ววน.) หรือ Thailand RISE Fund สำนักงานคณะกรรมการส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม (สกสว.) รวพ. และหน่วยบริหารและจัดการทุนด้านการพัฒนาระดับพื้นที่ (บพท.)</p>' +
        '<p class="research-credit-org"><strong>ดำเนินงานโดย</strong> มูลนิธินักศึกษาสถาบันพระปกเกล้าเพื่อสังคม และ SEED Thailand</p>',
      footerCopyLeft: "© 2569 พนัสนิคม — เมืองเศรษฐกิจวัฒนธรรม | ข้อมูลเปิดสำหรับผู้ใช้ทั่วไป",
      footerCopyRight: "จัดทำเพื่อเผยแพร่มรดกวัฒนธรรมทั้ง 4 ย่านแห่งอำเภอพนัสนิคม จ.ชลบุรี",
      spotModalHighlights: "ไฮไลต์ที่ไม่ควรพลาด",
      spotModalAddTrip: "+ เพิ่มลงทริปพนัสนิคมของฉัน",
      spotModalInTrip: "✓ อยู่ในทริปพนัสนิคมของฉันแล้ว",
      spotModalMaps: "เปิดพิกัดบน Google Maps ↗",
      tripModalTitle: "ทริปเดินเมืองพนัสนิคมของฉัน",
      tripEmptyTitle: "ยังไม่มีจุดเช็กอินในทริปของคุณ",
      tripEmptyDescHtml: "ลองเลือกหมุดบนแผนที่ 4 ย่าน หรือกดปุ่ม <strong>“+ เพิ่มลงทริป”</strong> ในแต่ละย่าน เพื่อจัดเส้นทางเที่ยวพนัสนิคม 1 วันในแบบของคุณ",
      tripLoadRec: "✨ โหลดทริปแนะนำครบ 4 ย่าน",
      tripClear: "ล้างรายการทริป",
      tripRemove: "นำออก",
      lightboxPrev: "← ก่อนหน้า",
      lightboxNext: "ถัดไป →",
      lightboxTitlePrefix: "คลังภาพพนัสนิคม",

      /* media.html specific */
      mediaNavVideos: "วิดีโอสั้นทั้งหมด (16)",
      mediaNavPhotos: "ภาพรวมพนัสนิคม (115+)",
      mediaNavCredit: "เงื่อนไขใช้ภาพฟรี",
      mediaNavBack: "← กลับหน้าหลัก",
      mediaBackBtn: "← หน้าหลัก",
      mediaHeroKicker: "PHANATVIBES OPEN MEDIA LIBRARY • ครบทั้ง 4 ย่านวัฒนธรรม",
      mediaHeroTitleHtml: 'คลังภาพ/วิดีโอ<br /><span class="hero-gradient-text">เรื่องเล่าเมืองพนัสนิคม</span>',
      mediaHeroLeadHtml:
        "รวบรวมผลงาน<strong>วิดีโอสั้นวัฒนธรรมทั้งหมด</strong>ที่ผลิตโดยเครือข่ายเยาวชนไว้ด้านบน ตามด้วย<strong>ภาพถ่ายพนัสนิคมกว่า 115 ภาพ</strong> (ย่านละ 25+ ภาพ) ครบทั้งย่านเมืองเก่าสร้างสรรค์ ย่านวัฒนธรรมถนนเอ็งกอ ย่านตลาดจักสาน และย่านพนัสชวนชิม",
      mediaCtaVideos: "▶ ชมวิดีโอทั้งหมด (16 คลิป)",
      mediaCtaPhotos: "📸 ดูคลังภาพ 4 ย่าน (115+ ภาพ)",
      mediaCreditBadge: "✓ เปิดให้นำภาพไปใช้ได้ฟรี (Free to Use)",
      mediaCreditHeading: "สามารถนำภาพไปใช้ได้ฟรี โดยกรุณาระบุเครดิต",
      mediaCreditBody:
        "ยินดีให้นักเรียน นักศึกษา สื่อมวลชน ชุมชน และผู้สนใจนำภาพถ่ายในคลังนี้ไปใช้เพื่อการศึกษา การประชาสัมพันธ์ และการท่องเที่ยวเชิงวัฒนธรรมได้ฟรี เพียงระบุข้อความเครดิตด้านล่าง:",
      mediaCreditQuote: "ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ",
      mediaCopyCreditBtn: "📋 คัดลอกข้อความเครดิต",
      mediaClickHint: "คลิกที่ภาพใดก็ได้เพื่อดูภาพใหญ่และดาวน์โหลด",
      mediaVideosEyebrow: "● ALL PRODUCED SHORT-FORM VIDEOS",
      mediaVideosTitle: "รวมวิดีโอสั้นวัฒนธรรมที่ผลิตทั้งหมด",
      mediaVideosDesc:
        "รวมทุกคลิปสั้นที่ผลิตจริงโดยทีมเยาวชนนักสื่อสารวัฒนธรรมพนัสนิคม พร้อมแถบกำกับย่านวัฒนธรรมไว้บนหัววิดีโอทุกคลิป กดเล่นรับชมและเปิดเสียงได้ทันที",
      mediaVidUnit: "คลิป",
      mediaVidOrigLink: "ชมต้นฉบับ ↗",
      mediaPhotosEyebrow: "✦ PHANAT NIKHOM PHOTO ARCHIVE • อย่างน้อยย่านละ 20+ ภาพ",
      mediaPhotosTitle: "ภาพรวมพนัสนิคม ครบทั้ง 4 ย่านวัฒนธรรม",
      mediaPhotosDescHtml:
        'คลังภาพถ่ายความละเอียดสูงจากการลงพื้นที่จริง แยกหมวดหมู่ครบทั้ง 4 ย่านวัฒนธรรมและภาพรวมเยาวชน กดที่ภาพเพื่อขยายเต็มจอ ดาวน์โหลดฟรี และคัดลอกเครดิต <strong>“ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ”</strong>',
      mediaPhotoAllPrefix: "ภาพรวมทั้งหมด",
      mediaPhotoUnit: "ภาพ",
      mediaPhotoFieldTab: "เยาวชน & ลงพื้นที่",
      mediaLbDownload: "⬇ ดาวน์โหลดภาพฟรี",
      mediaLbCreditHtml: '📌 ใช้ภาพฟรีโดยระบุเครดิต: <strong>ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ</strong>',
      mediaLbCopyBtn: "📋 คัดลอกเครดิต",
      mediaFooterSub: "คลังภาพ/วิดีโอสาธารณะ",
      mediaFooterDescHtml: 'สามารถนำภาพถ่ายในคลังนี้ไปใช้ได้ฟรี โดยกรุณาระบุเครดิตว่า <strong style="color:#ffffff;">“ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ”</strong>',
      mediaFooterNavTitle: "นำทางในคลังสื่อ",
      mediaFooterFollowTitle: "ติดตามคณะทำงาน SEED Stories",
      mediaFooterCopyRight: "เครดิตภาพ: ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ",
      toastCopied: "คัดลอกเครดิตแล้ว:"
    },

    en: {
      pageTitleHome: "Visit Phanat Nikhom, Chonburi — 4 Cultural Districts, Food & Heritage Travel Guide | PhanatVibes",
      pageTitleMedia: "Photo & Video Archive — Phanat Nikhom Chonburi Travel | PhanatVibes",
      pageTitleNews: "News & Articles — Phanat Nikhom SEED Stories | PhanatVibes",
      pageTitleGuide: "Phanat Nikhom 1-Day Travel Guide — Best Things to Do in Chonburi | PhanatVibes",
      pageTitleBasketry3d: "Phanat Nikhom Basketry Craft — Komkrit Borriboon & TBHC 1978 | PhanatVibes",
      pageTitleTrip3d2n: "3 Days 2 Nights Phanat Nikhom Trip — Lemon8 Cafes & 4-District Interactive Map | PhanatVibes",
      brandSubBasketry3d: "Phanat Nikhom Basketry • TBHC 1978",
      brandSubTrip3d2n: "3D2N Trip • Cafes & 4 Districts",
      drawerSecSpecial: "Featured & Exhibitions",
      drawerSecExplore: "Explore Phanat Nikhom",
      drawerSecData: "Reports & Analytics",
      drawerSecInPage: "In This Page",
      navTrip3d2n: "3D2N Trip Planner (Cafes & 4 Districts)",
      heroCtaTrip3d2n: "🗓️ 3D2N Trip & Cafe Planner",
      footerTrip3d2nLink: "🗓️ Phanat Nikhom 3D2N Interactive Trip & Cafe Route Builder",
      t3NavHowto: "3-Step Guide & 7 Presets",
      t3NavMap: "Emoji GPS Route Map",
      t3NavTimeline: "Full-Day 08:00–16:00+ (3 Meals)",
      t3NavCatalog: "Pick from 73 Verified Spots & 22 Temples",
      t3HeroTitleHtml: '3 Days 2 Nights Phanat Nikhom<br /><span>Lemon8 Cafes &amp; 4 Cultural Districts</span>',
      t3HeroLead: "Build a full-day Phanat Nikhom itinerary from 73 live-verified high-review Google Maps spots—including 22 revered temples district-wide, Lemon8 cafes, Wongnai food legends, and inline speaking briefs inside every selected timeline card.",
      t3JumpMap: "🗺️ View Emoji Map & Full-Day Schedule ↓",
      t3JumpCatalog: "➕ Browse All 73 Spots & 22 Temples ↓",
      t3Kpi1: "Selected Full-Day Stops (3 Days)",
      t3Kpi2: "Verified High-Review GPS + 22 Temples",
      t3Kpi3: "Total Photo Check-in Buffer",
      t3Kpi4: "Inline Speaking Briefs & 4-Shot Plans",
      t3HowtoBadge: "💡 How to Plan in 3 Easy Steps",
      t3Step1Title: "Pick 1 of 7 Full-Day Presets",
      t3Step1Desc: "Start with a curated style—every day already includes breakfast, lunch, cafes, sights & dinner.",
      t3Step2Title: "Customize from 73 Verified Spots",
      t3Step2Desc: "Filter 22 Phanat Nikhom temples, Lemon8 cafes & Wongnai legends—selected stops show speaking briefs inline immediately.",
      t3Step3Title: "Use Synced Emoji Map & Verified GPS",
      t3Step3Desc: "Map & timeline stay 100% synced with authentic high-review Google Maps pins and ready-to-speak creator briefs.",
      t3PresetHeading: "⚡ Choose from 7 Full-Day Lifestyle Presets (then add, remove, or reorder freely):",
      t3ResetBtn: "↺ Reset to Flagship Plan",
      t3SyncTitle: "Select a Day — Emoji Map & Full-Day Timeline Stay 100% Synced",
      t3MapTitle: "🗺️ Custom Emoji Route Map",
      t3MapModeGps: "📍 Live GPS Route Map",
      t3MapMode4d: "🧭 4-District Cultural Map",
      t3MapHint: "Tap any emoji pin on the map to inspect photos, verified hours, and ready-to-speak creator briefs.",
      t3TimelineTitle: "🕒 Full-Day Schedule 08:00 – 16:00+",
      t3CatalogTitle: "Pick Cafes, 22 Temples & 3-Meal Dining (73 Verified Spots)",
      t3CatalogSub: "Filtered strictly for credible high-review Google Maps pins across all 22 Phanat Nikhom temples, Lemon8 cafes, Wongnai eats, and Baan San Jai 4 districts—selected stops immediately display speaking briefs inline above.",
      t3SearchPlaceholder: "Search 73 temples, cafes, restaurants... e.g. Wat Hua Thanon, matcha, Wongnai, Lemon8",
      navBasketry3d: "Phanat Nikhom Basketry Craft",
      navBasketry3dPill: "Phanat Basketry",
      navGuideShort: "1-Day Travel Guide",
      navVoices: "Global Stage Voices (3 Leaders)",
      heroCtaBasketry3d: "🧺 Phanat Nikhom Basketry Craft",
      footerBasketry3dLink: "🧺 Phanat Nikhom Basketry Craft (SACIT #167 & TBHC 1978)",
      voicesKicker: "✦ GLOBAL VOICES • SEED STORIES × PHANATVIBES",
      voicesTitle: "3 Key Voices Bringing Phanat Nikhom Heritage to the Global Stage",
      voicesSub: "Full uncropped original portrait posters — click any card to view fullscreen or open the original Facebook post.",
      voiceZoomHint: "🔍 View Fullscreen",
      voiceZoomBtn: "🔍 Full Image",
      voiceFbBtn: "Facebook Post ↗",
      voice1Name: "Siriraj Yana (P'Tee)",
      voice1Role: "Lead Field Researcher in Phanat Nikhom & SEED Thailand Youth Network",
      voice2Name: "Daonoi Suttinipapunt",
      voice2Role: "Vice President & Secretary-General, King Prajadhipok's Institute Alumni Foundation for Society",
      voice3Name: "Nawaphan Khanthacha Lee",
      voice3Role: "Deputy Consul-General of Thailand in Qingdao",
      b3dDrawerSections: "In This Exhibition",
      b3dNavStudio: "Closer Look (4K Loupe)",
      b3dNavCraft: "GI 2005 Craft Highlights",
      b3dNavMaster: "Komkrit Borriboon & TBHC 1978",
      b3dNavGallery: "Complete Real Archive (226 Photos)",
      b3dNavCredits: "Credits & Citations",
      b3dHeroTitleHtml: 'Phanat Nikhom Bamboo Art<br /><span class="ap-metallic-text">Crafted Beyond Time</span>',
      b3dHeroLeadHtml: 'Explore <strong>authentic high-resolution studio photographs</strong> from <strong>SACIT Archive #167</strong> (Komkrit Borriboon) and <strong>TBHC 1978</strong>—inspecting real 1.5 mm bamboo strips and 5 registered GI Pikul weaves preserved for 48+ years.',
      apHeroCtaLook: "Take a Closer Look 4K",
      apHeroCtaAll: "Explore All 226 Real Archive Photos ↓",
      apCloserTitle: "Take a closer look.",
      apCloserSub: "Click any of the 8 real signature bag photographs below, then glide the 4K Optical Loupe over the image to study every millimeter of real 1.5 mm bamboo weaving.",
      apPickerTitle: "✦ 8 Signature Handbags from SACIT Archive #167 — Click any photo to inspect in 4K",
      apBtnTilt: "✨ 3D Real-Photo Tilt",
      apBtnLoupe: "🔍 4K Loupe (ON)",
      apBtnFull: "⤢ Fullscreen",
      apStageHint: "Hover or touch-drag over the photo to magnify with 4K Optical Loupe",
      apHlSectionTitle: "Get the highlights.",
      apHlSectionSub: "Inside the 3-heritage craftsmanship of Phanat Nikhom bamboo basketry—uniting Thai, Chinese, and Lao Wiang techniques with over two weeks of strip preparation.",
      apHl5Title: "Architectural Structure Meets International Fashion",
      apHl5Desc: "Master Komkrit Borriboon's IIT architectural principles elevate bamboo weaving into structured handbags, evening clutches, and travel trunks admired from APEC 2022 to Shandong, China.",
      apMasterQuote: "“Handicraft requires deep responsibility to every customer and every artisan member—because they are like my family. If we stop carrying this forward, how will they live, and will the art of bamboo basketry survive?”",
      apBento1Desc: "Founded in 1978 (B.E. 2521) at Mrs. Pranee Borriboon's home, preserving mastery for 48+ years.",
      apBento2Desc: "Registered GI Phanat Nikhom Basketry (26 Aug 2005) • APEC 2022 Chalom Showcase • Top 5 Chonburi Go Inter 2023.",
      apArchiveEyebrow: "✦ COMPLETE OFFICIAL ARCHIVE • 100% REAL PHOTOGRAPHS",
      apArchiveTitle: "Complete Masterpiece Archive from SACIT Archive & TBHC 1978",
      apArchiveSub: "Every authentic archival photograph from SACIT Archive #167 (all 15 studio works) and TBHC 1978 (all 211 gallery, showcase & activity photos). Click any photo for fullscreen 4K optical zoom.",
      b3dHeroLead: "Inspect Phanat Nikhom's GI-certified fine bamboo basketry in high-definition 3D. Drag 360° or tap '4K Macro Zoom' to study 1.5 mm bamboo strips and Pikul star weaving preserved since 1978 by TBHC 1978 and Master Komkrit Borriboon.",
      b3dStat1: "Founded in 1978 (B.E. 2521)",
      b3dStat2: "Outer bamboo skin gauge",
      b3dStat3: "Signature GI Pikul motifs",
      b3dStat4: "Community master artisans",
      b3dCamHero: "45° Hero",
      b3dCamFront: "Front View",
      b3dCamMacro: "🔍 4K Macro (1.5mm)",
      b3dCamTop: "Top & Rattan",
      b3dLightWarm: "☀️ Warm Studio",
      b3dLightDark: "🖤 Dark Gallery",
      b3dLightGold: "✨ Expo Gold",
      b3dToggleSpin: "⟳ Auto-Spin",
      b3dToggleWire: "📐 Architecture Wireframe",
      b3dToggleCompare: "📷 Compare Real Photo",
      b3dDragHint: "Drag to orbit 360° • Scroll / pinch to zoom close",
      b3dCraftSideLabel: "CRAFT ANATOMY",
      b3dCraftTitle: "Thai–Chinese–Lao Wiang Heritage Behind GI Phanat Nikhom Basketry",
      b3dCraftLead: "Registered as a Geographical Indication (GI) on 26 August 2005, Phanat Nikhom bamboo basketry fuses Chinese flat-strip splitting with Lao Wiang & Thai edge-splitting—requiring 2 full weeks of bamboo preparation before weaving a single handbag.",
      b3dStep1Title: "2–3 Year Nuan Bamboo",
      b3dStep1Desc: "Hand-selected flexible Nuan bamboo (80–150 cm internodes from Chonburi, Rayong, Chanthaburi & Trat) paired with fragrant rattan frames and arched handles.",
      b3dStep2Title: "Dual Millimeter Strip Splitting",
      b3dStep2Desc: "<strong>Flat Splitting (Chinese):</strong> Boiled 2 hrs, using only the 1.5 mm outer skin split into 3 ultra-fine layers • <strong>Edge Splitting (Lao Wiang–Thai):</strong> Fire-cured, drawn through 1 mm perforated plates and chamfer-smoothed.",
      b3dStep3Title: "7-Day Natural Neem Soak",
      b3dStep3Desc: "Strips are soaked in traditional neem water for 1 week to repel wood-boring insects naturally before dyeing, rinsing, and sun-curing over 2 weeks.",
      b3dStep4Title: "5 Registered GI Pikul Motifs",
      b3dStep4Desc: "Woven into 5 signature Pikul floral patterns—Pikul Ruang, Pikul Lai Thai, Dao Lom Duan, Pikul Lotus, and Pikul Duckweed—finished with silk lining and magnetic clasps.",
      b3dMasterSideLabel: "MASTER & LEGACY",
      b3dMasterTitle: "Komkrit Borriboon — Architect Carrying Forward 'Baan Pranee' & TBHC 1978",
      b3dMasterStory: "Founded in 1978 under Her Majesty Queen Sirikit The Queen Mother's SUPPORT Foundation by <strong>Mrs. Pranee Borriboon</strong>, the Phanat Nikhom Bamboo Center united local weavers at her family home. Her son, <strong>Komkrit Borriboon</strong> (Master of Architecture, Illinois Institute of Technology, USA), returned to lead over 200 community artisans—applying 3D architectural thinking to build the <strong>'Baan Pranee'</strong> and <strong>'Borriboon'</strong> collections, earning SACIT's <strong>Craft Heritage Heir (2015)</strong> honor and Top 5 Chonburi Identity Product (Thailand Go Inter 2023).",
      b3dMasterPhotoName: "Komkrit Borriboon",
      b3dMasterPhotoRole: "SACIT Craft Heritage Heir (2015) • SACIT Archive #167",
      b3dQuoteTag: "[QUOTE • SACIT ARCHIVE #167]",
      b3dFact1Label: "ARCHITECTURAL DESIGN",
      b3dFact1Text: "Applied IIT architectural workflows—modular craft teams, seasonal colorways, 3D silhouette design, silk lining, and export-grade finishing.",
      b3dFact2Label: "APEC 2022 & GO INTER 2023",
      b3dFact2Text: "Featured Chalom weaving showcase for Thailand's APEC 2022 emblem and selected among Chonburi's Top 5 signature products (Thailand Go Inter 2023).",
      b3dFact3Label: "OPEN LEARNING CENTER",
      b3dFact3Text: "Free community knowledge hub collaborating with local schools and researchers so new generations can thrive in Phanat Nikhom.",
      b3dFact4Label: "TBHC 1978 LOCATION",
      b3dFact4Text: "36 Intha-Asa Rd, Phanat Nikhom, Chonburi 20140, Thailand • Tel. +66 38-461-313, +66 81-899-4471",
      b3dGallerySideLabel: "ARCHIVE SPECIMENS",
      b3dGalleryTitle: "Original Reference Masterpieces from SACIT Archive & TBHC 1978",
      b3dGalleryDesc: "Authentic archival photographs of Master Komkrit's works and TBHC 1978 artisans that directly guided our 5 high-resolution 3D models.",
      b3dSpec1Title: "Medium Oval Pikul Bamboo Handbag",
      b3dSpec1Desc: "Braided rattan rim with curled spiral side mounts & golden Pikul weave — inspiration for 3D Bag [01].",
      b3dSpec2Title: "San-Khai Pikul Bamboo Evening Clutch",
      b3dSpec2Desc: "Sculpted cylindrical evening clutch in micro Pikul filigree — inspiration for 3D Bag [03].",
      b3dSpec3Title: "Obsidian & Natural Diamond Box Weave",
      b3dSpec3Desc: "Contemporary black-dyed bamboo crossed with natural straw diamonds — inspiration for 3D Bag [04].",
      b3dSpec4Title: "Pikul Lai Thai (Peacock Eye) Basket",
      b3dSpec4Desc: "One of Phanat Nikhom's 5 official GI Pikul weaves exemplifying master-level density.",
      b3dSpec5Title: "Heritage Woven Bamboo Travel Trunk",
      b3dSpec5Desc: "Architectural structure meeting timeless Phanat Nikhom bamboo craftsmanship.",
      b3dSpec6Title: "Passing Wisdom to Phanat Nikhom Youth",
      b3dSpec6Desc: "TBHC 1978 continually mentors local youth and students to keep the 1978 heritage alive.",
      b3dCreditsSideLabel: "CREDITS & SOURCES",
      b3dCreditsTitle: "Official Credits & Source Attribution",
      b3dCreditsDesc: "This Phanat Nikhom Basketry Craft exhibition celebrates local master artisans using authoritative records and authentic photography from the following official sources:",
      b3dCred1Title: "Sustainable Arts and Crafts Institute of Thailand — SACIT Archive",
      b3dCred1Desc: "Biography, GI 2005 craft techniques, 5 Pikul patterns, creator quote, and archival handicraft photography of <strong>Komkrit Borriboon</strong> (Craft Heritage Heir 2015).",
      b3dCred1Btn: "Visit SACIT Archive (Creator #167) ↗",
      b3dCred2Title: "Traditional Bamboo Handicraft Center, Phanat Nikhom (TBHC 1978)",
      b3dCred2Desc: "Heritage history since 1978 founded by <strong>Mrs. Pranee Borriboon</strong> and continued by <strong>Komkrit Borriboon</strong>, gallery photography, and contact info at 36 Intha-Asa Rd, Phanat Nikhom, Chonburi 20140.",
      b3dCred2Btn: "Visit TBHC 1978 Website ↗",
      b3dFooterCreditRight: "Basketry Credits: SACIT Archive (Komkrit Borriboon) & TBHC 1978",
      skipLink: "Skip to main content",
      brandTitle: "Phanat Nikhom",
      brandSub: "PhanatVibes • 4 Districts",
      brandSubMedia: "Open Media Archive",
      brandSubNews: "News & Articles • SEED Stories",
      navReels: "Youth Reels",
      navNews: "News",
      navRegisterYouth: "Youth Register",
      navRegisterFormTitle: "Cultural Communicator Registration ↗",
      navRegisterFormSub: "Open the platform to submit your registration",
      navRegisterGuideTitle: "Platform User Guide (E-Book) ↗",
      navRegisterGuideSub: "Learn how to use the registration platform",
      registerBannerEyebrow: "✦ YOUTH CULTURAL COMMUNICATOR PLATFORM",
      registerBannerTitle: "Register as a Youth Cultural Communicator",
      registerBannerDesc:
        "Join Phanat Nikhom’s youth cultural communicator network. Access the official registration platform to fill in your details and explore the interactive E-Book user guide.",
      registerBannerFormBtn: "📝 Open Registration Platform ↗",
      registerBannerGuideBtn: "📘 Platform User Guide (E-Book) ↗",
      newsNavFeatured: "Featured Story",
      newsNavAll: "All News & Articles",
      newsHeroKicker: "SEED STORIES NEWSROOM • AUTO-SYNCED DAILY AT 09:00 & 16:00 ICT",
      newsHeroTitleHtml: 'News &amp; Articles<br /><span class="hero-gradient-text">SEED Stories Phanat Nikhom</span>',
      newsHeroLead:
        "All news updates, fieldwork dispatches, cultural features, and youth reviews from Instagram & Facebook SEED Stories—automatically synchronized every day at 09:00 and 16:00 Thailand time.",
      newsSyncBadge: "🔄 Automated Daily News Sync",
      newsSyncTitle: "Synced Twice Daily from IG & FB SEED Stories",
      newsSyncDesc:
        "Automatically brings in every category of updates (events, cultural articles, video reviews, and press highlights) at 09:00 and 16:00 ICT daily, combined with real-time admin publishing.",
      newsSyncSchedule: "Sync Schedule: 09:00 & 16:00 (Thailand Time)",
      newsSearchPlaceholder: "Search news, articles, districts, or heritage shops...",
      newsLoadMore: "Load More Articles",
      newsFooterDesc: "Official newsroom and cultural stories from Phanat Nikhom, automatically updated from IG & FB SEED Stories daily at 09:00 and 16:00 ICT.",
      newsFooterNavTitle: "Portal Pages",
      footerNewsPageLink: "📰 SEED Stories News & Articles (Daily 09:00 & 16:00)",
      footerGuideLink: "🗺️ Phanat Nikhom 1-Day Travel Guide (Chonburi Highlights)",
      faqEyebrow: "✦ PHANAT NIKHOM TRAVEL FAQ • CHONBURI CULTURAL GUIDE",
      faqTitle: "Planning a Trip to Phanat Nikhom, Chonburi? Essential Travel FAQs",
      faqDesc: "Everything you need to know about Phanat Nikhom’s 4 cultural districts, 1-day itinerary, legendary eateries, bamboo crafts, and how to get here.",
      faqQ1: "What is Phanat Nikhom (Chonburi) famous for?",
      faqA1: "Phanat Nikhom is Chonburi’s living cultural town uniting Thai, Teochew Chinese, and Lao Wiang heritage across 4 walkable districts: 1) Creative Old Town (Ho Phra Phanat & community street art), 2) Engkor Cultural Street (1939 Engkor dance tradition & red lanterns), 3) Bamboo Basketry Market (world-class GI Pikul-weave bamboo crafts), and 4) Phanat Culinary Trail (80-year-old vintage coffee houses & 6 legendary local eateries).",
      faqQ2: "What is the best 1-Day Trip itinerary in Phanat Nikhom, Chonburi?",
      faqA2: "Start your morning with 80-year-old vintage coffee and soft-boiled eggs at Nam Thai or Ko Lin, then stroll the Old Town murals and Ho Phra Phanat. Mid-morning, visit the Bamboo Basketry Market and Craft Center. Enjoy lunch at Red-Door Chicken Rice, Jek Uan Rad Na Yok Lor, or Je Tiang Crispy Oyster Omelet, and finish your afternoon along Engkor Cultural Street.",
      faqQ3: "What are the must-try foods and souvenirs in Phanat Nikhom?",
      faqA3: "Must-try local dishes include 80-year vintage kopitiam coffee, Red-Door Chicken Rice, Jek Uan crispy pork & Rad Na Yok Lor, Khon Phanat pork blood soup, Je Tiang crispy oyster omelet, and heirloom Mee Daeng Kaeng Lao. Iconic souvenirs are handmade GI Phanat Nikhom bamboo basketry and fine Pikul-weave bamboo handbags.",
      faqQ4: "How do I travel to Phanat Nikhom from Bangkok or Chonburi?",
      faqA4: "Phanat Nikhom is an easy 90-minute drive from Bangkok via Motorway Route 7 exiting onto Suk Prayun Road, or by intercity minivan (Bangkok–Phanat Nikhom). All 4 heritage districts are compact and walkable for a relaxed 1-day trip.",
      faqQ5: "Are the photos on PhanatVibes free to use?",
      faqA5: "Yes! Over 115 high-resolution photos in the Media Archive (phanatvibes.com/media.html) are free to download and use for education, tourism, and media with credit to “SEED Thailand Youth Network & Baan San Jai”.",
      faqGuideBtn: "🗺️ Read the Complete 1-Day Phanat Nikhom Travel Guide →",
      socialReadNewsBtn: "📰 Read All News & Articles from IG & FB SEED Stories →",
      mobileMenuTitle: "Navigate Pages & Sections",
      navHome: "Home • Overview",
      navAnalytics: "Live Website Analytics",
      navMap: "4-District Map",
      navDistricts: "4 Districts",
      navReports: "Field Reports",
      navQuiz: "Quiz",
      navMedia: "Photos & Videos ↗",
      navSubscribe: "Subscribe",
      navTrip: "My Trip",
      navAdmin: "Admin",
      heroKicker: "SEED Thailand × PhanatVibes • Phanat Nikhom, Chonburi, Thailand",
      heroTitleHtml: 'Phanat Nikhom<br /><span class="hero-gradient-text">Youth Storytelling Across 4 Cultural Districts</span>',
      heroLead:
        "A living cultural portal co-created by local students, youth storytellers, and SEED Stories—celebrating the tri-cultural Thai, Chinese, and Lao Wiang heritage through short-form videos, an interactive walking map, and public fieldwork reports.",
      heroCtaReels: "Watch Youth Reels",
      heroCtaMap: "Explore Walking Map",
      heroCtaReports: "Field Reports",
      heroCtaNews: "News & Articles",
      heroStageBadge: "● Youth Workshop & Fieldwork Session in Phanat Nikhom",
      heroStageCaption:
        "Local students from Boonnyawittayakarn School and Huathanonwittaya School collaborating with teachers and SEED Thailand to craft hometown cultural stories",
      statDistrictsSub: "Distinct living cultural districts",
      statSpotsSub: "Landmarks, artisans & heritage eateries",
      statYouthNum: "30+ Youth",
      statYouthSub: "Local youth cultural communicators",
      statViewsSub: "Short-form video views across socials",
      unitDistricts: "Districts",
      unitSpots: "Landmarks",
      districtPrefix: "District",
      reelsEyebrow: "● SHORT-FORM CULTURAL VIDEO",
      reelsTitle: "Short-Form Cultural Videos by Phanat Nikhom Youth",
      reelsDescHtml:
        "We tell Phanat Nikhom’s stories primarily through <strong>vertical short-form videos</strong> filmed and hosted by local youth to engage younger generations and inspire real visits—clips autoplay sequentially, or tap any clip to unmute.",
      reelsPauseAuto: "⏸ Pause Autoplay",
      reelsResumeAuto: "▶ Resume Autoplay",
      reelsSoundOn: "🔊 Unmute Clip",
      reelsSoundOff: "🔇 Mute Clip",
      reelsStatusPlaying: "Playing",
      reelsStatusReady: "Ready",
      reelsStatusClick: "Tap to Play",
      reelsWatchPlaying: "● Now Playing",
      reelsWatchClick: "▶ Play Clip",
      reelsOpenIg: "Watch on IG ↗",
      reelsFooterText: "Watch 50+ youth-produced cultural short videos on our official channels",
      mapEyebrow: "✦ INTERACTIVE CULTURAL MAP • BASED ON BAAN SAN JAI",
      mapTitle: "Phanat Nikhom Walking Map Across All 4 Districts",
      mapDescHtml:
        "Designed from the official municipal cultural map by <strong>Baan San Jai Community (Khun Beer)</strong>. Filter by district, tap any numbered pin to view photos and stories, or switch to the detailed 4-district boards.",
      mapAllFilter: "All",
      mapCanvasTitle: "Phanat Nikhom Cultural Districts Map (Baan San Jai Reference)",
      mapCanvasHint: "Tap pins or switch district boards",
      mapTabInteractive: "🗺️ Interactive 4 Districts",
      mapTabOldtown: "Old Town (47 pts)",
      mapTabEngkor: "Engkor (11 pts)",
      mapTabBasketry: "Basketry (13 pts)",
      mapTabFood: "Culinary (104 spots)",
      mapZoomBtn: "🔍 Fullscreen Zoom",
      mapBackBtn: "Back to Interactive Pins",
      mapCreditHtml: "📍 Walking map adapted from community field documents by <strong>Baan San Jai Phanat Nikhom (Khun Beer)</strong>",
      mapFullOverview: "View Full Map ↗",
      inspectorTimePrefix: "🕒 Recommended Hours:",
      inspectorDetailBtn: "Read Full Story",
      inspectorAddTrip: "+ Add to My Trip",
      inspectorInTrip: "✓ Saved in My Trip",
      inspectorMapsBtn: "Google Maps",
      districtsEyebrow: "✦ 4 CULTURAL DISTRICTS OF PHANAT NIKHOM",
      districtsTitle: "Deep-Dive Stories of All 4 Heritage Districts",
      districtsDesc:
        "Select a district to discover its history, local wisdom, real fieldwork photography, creative economy concepts, and must-visit cultural landmarks.",
      districtRootsPrefix: "Heritage Roots:",
      districtBestTimePrefix: "Best Time:",
      districtFocusMapBtn: "Show District on Map",
      districtStoryPrefix: "Living Heritage & Spirit of ",
      districtSpotsHeading: "Featured Landmarks & Learning Spaces",
      districtSpotsSub: "Tap to read the full story or add to your trip",
      spotReadMore: "Read Story",
      spotAddTripShort: "+ Add Trip",
      spotInTripShort: "✓ In Trip",
      spotUnit: "spots",
      foodDirTitle: "Legendary Eateries & Tri-Cultural Culinary Guide",
      foodUnit: "entries",
      foodFilterAll: "All",
      foodFilterLegend: "Heritage Shops",
      foodFilterCoffee: "Vintage Coffee",
      foodFilterHeritage: "Tri-Cultural Cuisine",
      foodSpotBtn: "View Location & Story",
      reportsEyebrow: "✦ PUBLIC FIELDWORK REPORTS",
      reportsTitle: "Public Fieldwork & Community Reports",
      reportsDesc:
        "Transparent field documentation by SEED Thailand youth cultural communicators, local master artisans, educators, and heritage shopkeepers across Phanat Nikhom.",
      reportsNotice: "Public Edition — Cultural heritage, fieldwork documentation, and community insights",
      reportOpenBtn: "Read Public Report",
      reportModalSuffix: "— Public Field Report",
      reportPublicBadge: "✓ Public Edition",
      reportLocHeading: "📍 Field Locations & Collaborators",
      reportNetworkLabel: "Fieldwork Network:",
      reportObjHeading: "🎯 Fieldwork Objectives",
      reportFindingsHeading: "🔎 Cultural Findings & Community Context",
      reportOutcomesHeading: "✨ Outcomes & Next Steps",
      quizEyebrow: "✦ INTERACTIVE CHALLENGE",
      quizTitle: "“True Phanat Local” Cultural Quiz",
      quizDescHtml:
        "Inspired by PhanatVibes’ viral reels like <em>“Do You Know These Phanat Dialect Words?”</em> and <em>“How Old Is This Shop?”</em>—test your knowledge of all 4 districts in 5 fun questions!",
      quizChip1: "5 Questions • 4 Districts",
      quizChip2: "Instant Cultural Insights",
      quizQuestionPrefix: "Question",
      quizScorePrefix: "Score:",
      quizCorrect: "✓ Spot On!",
      quizWrong: "✕ Not quite—here’s the real story!",
      quizNext: "Next Question →",
      quizSeeScore: "See Your Score & Badge →",
      quizReplay: "Play Again",
      quizRankTop: "🏆 True Phanat Nikhom Cultural Master!",
      quizRankMid: "🌟 Certified Cultural Explorer!",
      quizRankStart: "🌱 Great First Step into Phanat Nikhom!",
      quizResultDesc: "Thanks for playing! Continue exploring the 4-district walking map, legendary eateries, and youth videos.",
      galleryEyebrow: "✦ MEDIA ARCHIVE • PHOTOS & VIDEOS",
      galleryTitle: "Phanat Nikhom Photo & Video Archive Across 4 Districts",
      galleryDescHtml:
        'Explore all 16 produced cultural short videos and <strong>115+ high-res photos (25+ per district)</strong>. Free to use with credit: <strong>“Photo by SEED Thailand Youth Network & Baan San Jai”</strong>.',
      galleryOpenFullBtn: "Open Full Photo & Video Archive (New Tab)",
      galleryFilterField: "Fieldwork Behind the Scenes",
      galleryCreditTitle: "📸 Free to Download & Use with Attribution",
      galleryCreditDescHtml:
        "Browse all 16 youth videos and 115+ curated photos organized by district—please credit: <strong>SEED Thailand Youth Network & Baan San Jai (ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ)</strong>",
      galleryCreditBtn: "Open Full Media Archive ↗",
      connectEyebrow: "✦ STAY CONNECTED WITH PHANAT NIKHOM",
      connectTitle: "Subscribe for Phanat Nikhom Updates & Follow Our Team",
      connectDescHtml:
        "Stay updated on Engkor festivals, Mid-Autumn celebrations, heritage culinary trails, and new youth stories—and follow <strong>SEED Stories</strong> on IG & Facebook.",
      newsHeading: "Subscribe to Phanat Nikhom Newsletter",
      newsDesc: "Enter your email to receive cultural event calendars, walking guides, and public community updates from Phanat Nikhom.",
      newsEmailLabel: "Your Email Address",
      newsNameLabel: "Nickname or Name (Optional)",
      newsNamePlaceholder: "e.g. Ploy / Cultural Traveler",
      newsInterestLegend: "Select topics you’re interested in",
      newsInt1: "🏛️ Creative Old Town",
      newsInt2: "🎭 Engkor & Festivals",
      newsInt3: "🧺 Bamboo Basketry & Workshops",
      newsInt4: "🍜 Culinary Trail & Heritage Shops",
      newsInt5: "📝 Youth Fieldwork Reports",
      newsSubmitBtn: "Subscribe to Updates",
      newsPrivacyNote: "* Your email is stored solely for public cultural updates and will never be shared with third parties.",
      socialHeading: "Follow SEED Stories Team",
      socialDescHtml:
        "Watch short reels, artisan interviews, fieldwork moments, and the <strong>PhanatVibes</strong> youth storytelling series on our official social channels.",
      socialIgSub: "@seed_storiesth — Reels & Visual Stories",
      socialFbSub: "Community news, fieldwork reports & full photo albums",
      socialTopHeading: "Popular Youth Reels on IG & Facebook",
      footerBrandTitle: "Phanat Nikhom • PhanatVibes",
      footerDesc:
        "An open cultural heritage platform for Phanat Nikhom, Chonburi, Thailand—developed by King Prajadhipok’s Institute Student Foundation for Society together with SEED Thailand & SEED Stories.",
      footerCol1Title: "4 Cultural Districts",
      footerCol2Title: "Follow Us & Public Resources",
      footerMediaLink: "Photo & Video Archive (115+ Free Photos & 16 Videos ↗)",
      footerReportsLink: "Public Fieldwork Reports",
      footerNewsLink: "Email Newsletter Registration",
      footerSeedWeb: "SEED Thailand Official Website",
      footerAnalyticsLink: "📊 Live Website Traffic & Export CSV",
      footerAdminBtn: "🔒 Admin Content Manager",
      analyticsEyebrow: "📊 LIVE TRAFFIC ANALYTICS • WEBSITE VISITOR STATS",
      analyticsTitle: "PhanatVibes Website Visit Analytics",
      analyticsDesc:
        "Automatically records every page visit in real time, visualizes daily traffic & language breakdown in an interactive chart, and lets you export the dataset to CSV.",
      adminLoginDesc:
        "Enter the administrator passcode to manage datasets. Any incorrect attempt triggers an automated security alert email; exceeding 2 failed attempts locks Admin access.",
      adminPinLabel: "Admin Passcode",
      adminPinPlaceholder: "Enter numeric passcode",
      adminCancelBtn: "Cancel",
      adminUnlockBtn: "Unlock Admin",
      adminLockedTitle: "⛔ Admin Access Temporarily Disabled",
      adminRecoveryLabel: "Backup Recovery Key",
      adminRecoveryPlaceholder: "Enter backup recovery key",
      adminRecoverBtn: "🔑 Restore & Unlock Admin",
      footerPartners: "Supporting Partners & Network — Phanat Nikhom Youth Cultural Communicators Project, Chonburi",
      footerResearchCreditHtml:
        '<p class="research-credit-lead"><strong>Created by Siriraj Yana</strong>, Lead Area Researcher in Phanat Nikhom, together with the Phanat Nikhom Children &amp; Youth Working Group. This initiative is part of the research project <strong>“Developing a Network of Youth Cultural Communicators to Elevate Secondary Cities into Cultural Economy Cities”</strong> under the Flagship Program <strong>“Elevating Secondary Cities into Cultural Economy Cities.”</strong></p>' +
        '<p><strong>Program Leadership:</strong> Dr. Thanaphon Watthanakun, Chair of the Promoting Committee (PC), and Dr. Thawilwadee Bureekul, Program Director (PD) for Strategic Research &amp; Innovation Utilization under the SRI Flagship Program “Elevating Secondary Cities into Cultural Economy Cities.”</p>' +
        '<p><strong>Supported by:</strong> Ministry of Higher Education, Science, Research and Innovation (MHESI), Science, Research and Innovation Promotion Fund (Thailand RISE Fund), Thailand Science Research and Innovation (TSRI), Research &amp; Innovation Utilization Plan (RU), and Program Management Unit on Area Based Development (PMUA).</p>' +
        '<p class="research-credit-org"><strong>Implemented by:</strong> King Prajadhipok’s Institute Alumni Foundation for Society and SEED Thailand.</p>',
      footerCopyLeft: "© 2026 Phanat Nikhom — Cultural Economy Town | Open Public Information",
      footerCopyRight: "Dedicated to sharing the living heritage of all 4 districts in Phanat Nikhom, Chonburi",
      spotModalHighlights: "Must-See Highlights",
      spotModalAddTrip: "+ Add to My Phanat Trip",
      spotModalInTrip: "✓ Saved in My Phanat Trip",
      spotModalMaps: "Open in Google Maps ↗",
      tripModalTitle: "My Phanat Nikhom Walking Trip",
      tripEmptyTitle: "Your trip planner is currently empty",
      tripEmptyDescHtml: 'Tap pins on the 4-district map or click <strong>“+ Add Trip”</strong> in any district to build your custom 1-day Phanat Nikhom walking route.',
      tripLoadRec: "✨ Load Recommended 4-District Route",
      tripClear: "Clear Trip",
      tripRemove: "Remove",
      lightboxPrev: "← Prev",
      lightboxNext: "Next →",
      lightboxTitlePrefix: "Phanat Nikhom Gallery",

      /* media.html specific */
      mediaNavVideos: "All Videos (16)",
      mediaNavPhotos: "Photo Archive (115+)",
      mediaNavCredit: "Free Use Policy",
      mediaNavBack: "← Back to Home",
      mediaBackBtn: "← Home",
      mediaHeroKicker: "PHANATVIBES OPEN MEDIA LIBRARY • ALL 4 CULTURAL DISTRICTS",
      mediaHeroTitleHtml: 'Photo & Video Archive<br /><span class="hero-gradient-text">Stories of Phanat Nikhom</span>',
      mediaHeroLeadHtml:
        "Explore <strong>all 16 youth-produced cultural short videos</strong> at the top, followed by <strong>115+ curated high-resolution photos</strong> (25+ per district) covering Creative Old Town, Engkor Cultural Street, Bamboo Basketry Market, and Phanat Culinary Trail.",
      mediaCtaVideos: "▶ Watch All Videos (16 Clips)",
      mediaCtaPhotos: "📸 Browse 4-District Photos (115+)",
      mediaCreditBadge: "✓ Free to Use & Download",
      mediaCreditHeading: "Free to Use — Just Add Photo Credit",
      mediaCreditBody:
        "Educators, students, media, and travelers are welcome to use these photos free of charge for educational, cultural, and tourism promotion. Please include the attribution below:",
      mediaCreditQuote: "Photo by SEED Thailand Youth Network & Baan San Jai (ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ)",
      mediaCopyCreditBtn: "📋 Copy Credit Text",
      mediaClickHint: "Tap any photo to preview full size & download",
      mediaVideosEyebrow: "● ALL PRODUCED SHORT-FORM VIDEOS",
      mediaVideosTitle: "All Youth-Produced Cultural Short Videos",
      mediaVideosDesc:
        "Every short-form video produced by Phanat Nikhom’s youth cultural communicators, labeled by cultural district right on top of each video header.",
      mediaVidUnit: "clips",
      mediaVidOrigLink: "Original Post ↗",
      mediaPhotosEyebrow: "✦ PHANAT NIKHOM PHOTO ARCHIVE • 25+ PHOTOS PER DISTRICT",
      mediaPhotosTitle: "Phanat Nikhom Photo Collection Across All 4 Districts",
      mediaPhotosDescHtml:
        'High-resolution fieldwork photography organized across all 4 cultural districts and youth behind-the-scenes. Tap any photo to enlarge, download free, and copy credit: <strong>“SEED Thailand Youth Network & Baan San Jai”</strong>.',
      mediaPhotoAllPrefix: "All Photos",
      mediaPhotoUnit: "photos",
      mediaPhotoFieldTab: "Youth & Fieldwork",
      mediaLbDownload: "⬇ Free Download",
      mediaLbCreditHtml: '📌 Free to use with credit: <strong>SEED Thailand Youth Network & Baan San Jai</strong>',
      mediaLbCopyBtn: "📋 Copy Credit",
      mediaFooterSub: "Public Photo & Video Archive",
      mediaFooterDescHtml: 'All photos in this archive are free to use with credit: <strong style="color:#ffffff;">“Photo by SEED Thailand Youth Network & Baan San Jai”</strong>',
      mediaFooterNavTitle: "Archive Navigation",
      mediaFooterFollowTitle: "Follow SEED Stories",
      mediaFooterCopyRight: "Credit: SEED Thailand Youth Network & Baan San Jai",
      toastCopied: "Credit copied:"
    },

    zh: {
      pageTitleHome: "泰国春武里府帕那尼空旅游攻略 — 四大活态文化街区、美食与非遗竹编 | PhanatVibes",
      pageTitleMedia: "帕那尼空影像与图库 — 春武里府文化旅游 | PhanatVibes",
      pageTitleNews: "帕那尼空新闻与文化专栏 — SEED Stories 每日同步 | PhanatVibes",
      pageTitleGuide: "帕那尼空一日游攻略 — 泰国春武里府必去四大街区与美食指南 | PhanatVibes",
      pageTitleBasketry3d: "帕那尼空竹编手工艺 — 孔克里大师与 TBHC 1978 | PhanatVibes",
      pageTitleTrip3d2n: "帕那尼空 3天2晚行程规划 — Lemon8 网红咖啡与四大街区互动地图 | PhanatVibes",
      brandSubBasketry3d: "帕那尼空竹编手工艺 • TBHC 1978",
      brandSubTrip3d2n: "3天2晚规划 • 咖啡与四大街区",
      drawerSecSpecial: "特色专栏与展馆",
      drawerSecExplore: "探索帕那尼空",
      drawerSecData: "实地数据与订阅",
      drawerSecInPage: "本页导览",
      navTrip3d2n: "3天2晚行程规划（咖啡与四大街区）",
      heroCtaTrip3d2n: "🗓️ 3天2晚咖啡与城市规划",
      footerTrip3d2nLink: "🗓️ 帕那尼空 3天2晚互动行程与自定义路线地图",
      t3NavHowto: "3步指南与7大主题模板",
      t3NavMap: "表情符号 GPS 路线地图",
      t3NavTimeline: "全天 08:00–16:00+（含早中晚三餐）",
      t3NavCatalog: "自由挑选 73 处精选与 22 座古寺",
      t3HeroTitleHtml: '帕那尼空 3天2晚深度漫游<br /><span>Lemon8 咖啡探店 &amp; 四大文化街区</span>',
      t3HeroLead: "轻松定制全天深度游：完整收录 73 处经过 Google Maps 高好评实测核验的地标，涵盖全县 22 座历史古寺、Lemon8 网红咖啡馆与 Wongnai 口碑名店，加入行程后日程卡片即刻显示完整口播简报与 4 镜脚本。",
      t3JumpMap: "🗺️ 查看表情符号地图与全天日程 ↓",
      t3JumpCatalog: "➕ 浏览全部 73 处精选（含 22 座古寺）↓",
      t3Kpi1: "3天全天行程已选站点数",
      t3Kpi2: "高好评精准定位 + 全县22座古寺",
      t3Kpi3: "3天累计拍照打卡预留",
      t3Kpi4: "日程内直显口播简报与4镜脚本",
      t3HowtoBadge: "💡 3 步轻松规划行程",
      t3Step1Title: "挑选 7 大全天主题模板",
      t3Step1Desc: "点击下方任意主题模板，每日均已配齐早中晚三餐、咖啡馆与必去景点。",
      t3Step2Title: "从 73 处精选自由增删",
      t3Step2Desc: "按 22 座古寺、Lemon8 咖啡或 Wongnai 美食筛选加入，口播简报立即显示在日程卡内。",
      t3Step3Title: "同步精准地图与即用口播简报",
      t3Step3Desc: "表情符号地图与日程表实时联动，直达高好评谷歌导航与拍摄脚本。",
      t3PresetHeading: "⚡ 选择 7 大全天主题行程模板（随时可自由增删站点）：",
      t3ResetBtn: "↺ 重置为全天经典推荐",
      t3SyncTitle: "切换查看天数 — 表情符号地图与全天日程表实时同步联动",
      t3MapTitle: "🗺️ 专属表情符号路线地图",
      t3MapModeGps: "📍 真实 GPS 路线地图",
      t3MapMode4d: "🧭 四大文化街区总览图",
      t3MapHint: "点击地图上的任意表情符号标记，即可查看实景图、核验营业时间与完整口播简报。",
      t3TimelineTitle: "🕒 全天行程时刻表 08:00 – 16:00+",
      t3CatalogTitle: "自由挑选 73 处精准地标：22 座古寺、Lemon8 咖啡与三餐名店",
      t3CatalogSub: "严选高好评 Google Maps 真实坐标，完整收录全帕那尼空 22 座名寺古迹、Lemon8 咖啡馆与 Wongnai 美食，选入行程后即刻在日程卡中展开口播简报。",
      t3SearchPlaceholder: "搜索 73 处古寺、咖啡馆、餐厅... 如 华塔农寺、抹茶、Wongnai、Lemon8",
      navBasketry3d: "帕那尼空竹编手工艺",
      navBasketry3dPill: "帕那尼空竹编",
      navGuideShort: "一日游攻略",
      navVoices: "国际舞台发声（三位代表）",
      heroCtaBasketry3d: "🧺 帕那尼空竹编手工艺",
      footerBasketry3dLink: "🧺 帕那尼空竹编手工艺（SACIT #167 & TBHC 1978）",
      voicesKicker: "✦ GLOBAL VOICES • SEED STORIES × PHANATVIBES",
      voicesTitle: "三位代表人物发声：将帕那尼空文化带上国际舞台",
      voicesSub: "完整呈现三位嘉宾的高清原图海报 — 点击任意海报可全屏放大浏览，或直达 Facebook 原帖。",
      voiceZoomHint: "🔍 点击全屏放大",
      voiceZoomBtn: "🔍 查看完整原图",
      voiceFbBtn: "查看 FB 原帖 ↗",
      voice1Name: "西里拉·雅纳 (Siriraj Yana)",
      voice1Role: "帕那尼空地区首席研究员及 SEED Thailand 青年网络成员",
      voice2Name: "道诺·素提尼帕潘 (Daonoi Suttinipapunt)",
      voice2Role: "泰国国王学院校友社会基金会副主席兼秘书长",
      voice3Name: "娜瓦潘·坎塔查·李 (Nawaphan Khanthacha Lee)",
      voice3Role: "泰王国驻青岛总领事馆副总领事",
      b3dDrawerSections: "本页非遗展馆导览",
      b3dNavStudio: "近距离细赏（4K 放大镜）",
      b3dNavCraft: "GI 地理标志工艺亮点",
      b3dNavMaster: "孔克里大师与 TBHC 1978",
      b3dNavGallery: "全部典藏实物图库（226张）",
      b3dNavCredits: "数据来源与鸣谢",
      b3dHeroTitleHtml: '帕那尼空非遗竹编艺术<br /><span class="ap-metallic-text">匠心超越时光</span>',
      b3dHeroLeadHtml: '精选 <strong>SACIT 档案馆 #167</strong>（孔克里·波里汶大师）与 <strong>TBHC 1978</strong> <strong>100% 官方高清实拍原图</strong>，近距离细赏 1.5 毫米竹丝与五大 GI 认证皮坤花纹。',
      apHeroCtaLook: "近距离细赏 4K",
      apHeroCtaAll: "浏览全部 226 张典藏实拍 ↓",
      apCloserTitle: "近距离细赏",
      apCloserSub: "点击下方 8 款典藏竹编包实拍缩略图，即可使用 4K 光学放大镜在原图上近距离细观 1.5 毫米竹丝与皮坤花纹。",
      apPickerTitle: "✦ SACIT 档案 #167 八款典藏竹编包 — 点击实物图片即可切换并 4K 放大细赏",
      apBtnTilt: "✨ 真实 3D 光影视角",
      apBtnLoupe: "🔍 4K 放大镜（已开启）",
      apBtnFull: "⤢ 全屏观赏",
      apStageHint: "移动光标或手指在图片上滑动，开启 4K 光学放大镜细赏纹理",
      apHlSectionTitle: "匠艺亮点一览",
      apHlSectionSub: "帕那尼空地理标志竹编背后的泰·中·老挝三脉智慧，每件作品编织前需历时两周精制竹篾。",
      apHl5Title: "建筑结构美学，迈向国际时尚舞台",
      apHl5Desc: "孔克里大师融合美国 IIT 建筑三维思维，打造硬框手袋、晚宴手拿包与复古竹编箱，从 APEC 2022 惊艳至中国山东国际展台。",
      apMasterQuote: "“手工艺是一份对顾客、对每一位成员都肩负责任的事业，因为大家就像我的家人一样。如果我们不再坚持下去，他们该如何生活？竹编艺术又能否延续下去？”",
      apBento1Desc: "1978 年创立于帕尼·波里汶老师故居，薪火相传逾 48 载。",
      apBento2Desc: "2005 年 GI 地理标志认证 • APEC 2022 竹编花篮示范基地 • 2023 春武里府五大出海名品。",
      apArchiveEyebrow: "✦ COMPLETE OFFICIAL ARCHIVE • 全量官方实拍典藏",
      apArchiveTitle: "SACIT 档案馆与 TBHC 1978 全量实物原图库",
      apArchiveSub: "完整收录 SACIT #167 全部 15 件典藏作品与 TBHC 1978 官网全部 211 张手袋画廊、主图及活动实拍（共 226 张），点击任意图片即可 4K 全屏放大。",
      b3dHeroLead: "以超高清 3D 互动体验近距离欣赏帕那尼空 GI 地理标志细竹编工艺。支持 360° 自由旋转及“4K 微距放大”，细观 1.5 毫米竹丝与皮坤花纹，致敬自 1978 年传承至今的 TBHC 1978 与孔克里·波里汶大师。",
      b3dStat1: "1978 年创立竹编中心",
      b3dStat2: "精选头层竹青厚度",
      b3dStat3: "五大 GI 皮坤花纹",
      b3dStat4: "社区签约手工艺匠人",
      b3dCamHero: "45° 经典视角",
      b3dCamFront: "正面视图",
      b3dCamMacro: "🔍 4K 微距 (1.5mm)",
      b3dCamTop: "俯视与香藤柄",
      b3dLightWarm: "☀️ 暖调工坊",
      b3dLightDark: "🖤 暗黑展馆",
      b3dLightGold: "✨ 山东金光",
      b3dToggleSpin: "⟳ 自动旋转",
      b3dToggleWire: "📐 建筑线框结构",
      b3dToggleCompare: "📷 对比实物原图",
      b3dDragHint: "拖动旋转 360° • 滚轮或双指缩放细节",
      b3dCraftSideLabel: "CRAFT ANATOMY",
      b3dCraftTitle: "泰·中·老挝三脉智慧融合，成就 GI 帕那尼空地理标志竹编",
      b3dCraftLead: "帕那尼空竹编于 2005 年 8 月 26 日正式获泰国知识产权厅授予地理标志（GI）认证，融汇华人平劈竹丝与老挝维昂/泰式侧劈精拉技艺，每只手袋编织前需历时整整两周备料。",
      b3dStep1Title: "严选 2–3 年生粉竹",
      b3dStep1Desc: "甄选泰国东部（春武里、罗勇、尖竹汶、达叻）节长 80–150 厘米的柔韧粉竹，配以天然香藤定型骨架与拱形提手。",
      b3dStep2Title: "毫米级双流派劈篾技艺",
      b3dStep2Desc: "<strong>平劈法（华人智慧）：</strong>水煮2小时，仅取外层1.5毫米竹青再分劈三层极细篾丝 • <strong>侧劈法（老挝与泰式）：</strong>火烤定水后经1毫米孔板精拉并修圆棱角。",
      b3dStep3Title: "天然苦楝水浸泡 7 天防蛀",
      b3dStep3Desc: "沿袭古法将竹丝浸泡于天然苦楝叶水中一整周防虫防蛀，再经染色、清洗与日晒干燥，全程备料逾两周。",
      b3dStep4Title: "五大 GI 认证皮坤花纹",
      b3dStep4Desc: "织就落花皮坤、泰纹皮坤（孔雀翎）、众星捧月、莲花皮坤与浮萍皮坤五大标志纹样，内衬泰丝并配磁吸暗扣。",
      b3dMasterSideLabel: "MASTER & LEGACY",
      b3dMasterTitle: "孔克里·波里汶 — 建筑硕士接棒守护“班帕尼”与 TBHC 1978",
      b3dMasterStory: "1978 年在诗丽吉王太后手工艺支持基金会倡议下，<strong>帕尼·波里汶老师</strong>于帕那尼空家中凝聚当地匠人创立竹编团体。其独子<strong>孔克里·波里汶</strong>（美国伊利诺伊理工学院 IIT 建筑学硕士）毅然归乡接棒，运用建筑三维设计与现代化分工体系守护逾 200 位社区匠人，创立高端品牌<strong>“Baan Pranee”</strong>与<strong>“Borriboon”</strong>，获评 <strong>2015 年 SACIT 手工艺传承人</strong>，并入选 2023 年春武里府五大标志性名品（Thailand Go Inter 2023）。",
      b3dMasterPhotoName: "孔克里·波里汶 (Komkrit Borriboon)",
      b3dMasterPhotoRole: "2015 年 SACIT 手工艺传承人 • 档案编号 #167",
      b3dQuoteTag: "[名言 • SACIT 档案 #167]",
      b3dFact1Label: "ARCHITECTURAL DESIGN",
      b3dFact1Text: "将建筑学结构思维融入竹编：专业分工、季节配色研发、三维包型塑形与高定泰丝内衬，迈向国际时尚舞台。",
      b3dFact2Label: "APEC 2022 & GO INTER 2023",
      b3dFact2Text: "作为泰国 APEC 2022 官方标志“竹编花篮（Chalom）”示范传承基地，并入选春武里府五大出海代表名品。",
      b3dFact3Label: "OPEN LEARNING CENTER",
      b3dFact3Text: "常年免费面向学生、高校研究者与青年开放研学，并与当地中小学共建课程，让年轻一代在家乡传承非遗。",
      b3dFact4Label: "TBHC 1978 LOCATION",
      b3dFact4Text: "泰国春武里府帕那尼空县因塔阿萨路 36 号（邮编 20140）• 电话 +66 38-461-313, +66 81-899-4471",
      b3dGallerySideLabel: "ARCHIVE SPECIMENS",
      b3dGalleryTitle: "SACIT 档案馆与 TBHC 1978 典藏实物原型",
      b3dGalleryDesc: "以下官方典藏实拍照片为本次 5 款超高清 3D 竹编手袋建模提供了真实结构与纹样蓝本。",
      b3dSpec1Title: "中型椭圆皮坤花竹编手提包",
      b3dSpec1Desc: "精编香藤滚边与侧边卷藤提手配金色皮坤花纹 — 3D 展品 [01] 原型。",
      b3dSpec2Title: "皮坤花蛋脊圆筒晚宴手拿包",
      b3dSpec2Desc: "微型精细皮坤花竹编礼服手拿包 — 3D 展品 [03] 原型。",
      b3dSpec3Title: "黑金菱格当代竹编盒与手袋",
      b3dSpec3Desc: "深黑染竹与原色竹丝交织现代几何菱格 — 3D 展品 [04] 原型。",
      b3dSpec4Title: "泰纹皮坤花（孔雀翎）竹编篮",
      b3dSpec4Desc: "帕那尼空五大官方 GI 认证皮坤花纹代表作之一。",
      b3dSpec5Title: "古法竹编复古旅行箱",
      b3dSpec5Desc: "建筑结构美学与传统帕那尼空细竹编工艺的跨界杰作。",
      b3dSpec6Title: "薪火相传：向帕那尼空青年授艺",
      b3dSpec6Desc: "TBHC 1978 持续面向青少年开展竹编教学，守护自 1978 年延续至今的非遗血脉。",
      b3dCreditsSideLabel: "CREDITS & SOURCES",
      b3dCreditsTitle: "官方资料来源与鸣谢",
      b3dCreditsDesc: "本帕那尼空竹编手工艺专题页旨在弘扬当地非遗匠人精神，所有历史资料、工艺数据与实物原图均正式引自以下权威机构：",
      b3dCred1Title: "泰国可持续艺术与手工艺研究院 — SACIT Archive",
      b3dCred1Desc: "提供 2015 年手工艺传承人<strong>孔克里·波里汶</strong>之人物生平、2005 年 GI 认证工艺、五大皮坤花纹及典藏作品实拍影像。",
      b3dCred1Btn: "访问 SACIT 官方档案 (#167) ↗",
      b3dCred2Title: "泰国春武里府帕那尼空传统竹编手工艺中心 (TBHC 1978)",
      b3dCred2Desc: "提供自 1978 年由<strong>帕尼·波里汶老师</strong>创立并由<strong>孔克里·波里汶</strong>传承至今之中心历史、实物画廊及联系信息（36 Intha-Asa Rd, Phanat Nikhom, Chonburi 20140）。",
      b3dCred2Btn: "访问 TBHC 1978 官网 ↗",
      b3dFooterCreditRight: "竹编资料鸣谢：SACIT Archive（孔克里大师）与 TBHC 1978",
      skipLink: "跳转到主要内容",
      brandTitle: "帕那尼空",
      brandSub: "PhanatVibes • 四大文化街区",
      brandSubMedia: "开放影像与图库",
      brandSubNews: "新闻与专栏 • SEED Stories",
      navReels: "青年短视频",
      navNews: "新闻专栏",
      navRegisterYouth: "文化传播员注册",
      navRegisterFormTitle: "青年文化传播员在线注册 ↗",
      navRegisterFormSub: "进入官方平台填写注册资料",
      navRegisterGuideTitle: "平台使用指南（E-Book）↗",
      navRegisterGuideSub: "查看详细操作手册与使用说明",
      registerBannerEyebrow: "✦ YOUTH CULTURAL COMMUNICATOR PLATFORM",
      registerBannerTitle: "注册成为青年文化传播员",
      registerBannerDesc:
        "欢迎青年伙伴加入帕那尼空文化传播员网络，点击下方按钮进入官方平台填写报名资料，或先查阅图文版平台使用手册（E-Book）。",
      registerBannerFormBtn: "📝 进入官方平台填写注册信息 ↗",
      registerBannerGuideBtn: "📘 阅读平台使用指南（E-Book）↗",
      newsNavFeatured: "头条精选",
      newsNavAll: "全部新闻与文章",
      newsHeroKicker: "SEED STORIES 资讯专栏 • 每日 09:00 与 16:00 自动同步",
      newsHeroTitleHtml: '新闻与文化专栏<br /><span class="hero-gradient-text">SEED Stories 帕那尼空</span>',
      newsHeroLead:
        "汇聚 Instagram 与 Facebook SEED Stories 全类别资讯、实地采风报道、深度文化文章与美食探店动态，系统于每日泰国时间 09:00 及 16:00 自动同步更新。",
      newsSyncBadge: "🔄 每日自动同步新闻系统",
      newsSyncTitle: "每日两次自动同步 IG & FB SEED Stories 动态",
      newsSyncDesc:
        "自动收录活动新闻、非遗深度文章、短视频探店与国际交流报道，每天 09:00 与 16:00 定时更新，并实时同步管理员后台发布内容。",
      newsSyncSchedule: "每日同步时间：09:00 与 16:00（泰国时间）",
      newsSearchPlaceholder: "搜索新闻、文化文章、街区或老字号...",
      newsLoadMore: "加载更多文章",
      newsFooterDesc: "帕那尼空官方文化新闻与深度专栏，每日 09:00 与 16:00 自动同步 IG & FB SEED Stories 最新动态。",
      newsFooterNavTitle: "网站导航",
      footerNewsPageLink: "📰 SEED Stories 新闻与专栏（每日 09:00 / 16:00 更新）",
      footerGuideLink: "🗺️ 帕那尼空一日游完整旅游攻略（春武里府必去亮点）",
      faqEyebrow: "✦ PHANAT NIKHOM TRAVEL FAQ • 帕那尼空旅游常见问题",
      faqTitle: "春武里府帕那尼空有什么好玩的？行前必看旅游问答",
      faqDesc: "一文看懂帕那尼空四大文化街区、一日游路线推荐、百年老字号美食、非遗竹编伴手礼与交通攻略。",
      faqQ1: "泰国春武里府帕那尼空（Phanat Nikhom）有哪些必去亮点？",
      faqA1: "帕那尼空是融合泰、潮汕华人与老挝万象三脉文化的活态古城，拥有四大特色步行街区：1）创意老城街区（帕那波迪佛阁与社区壁画）；2）英歌舞文化街（始于 1939 年的潮汕英歌舞与红灯笼）；3）竹编工艺市集（闻名国际的地理标志弹花纹细竹编）；4）帕那寻味美食街区（80 年复古咖啡馆与六大传奇老店）。",
      faqQ2: "帕那尼空一日游（春武里深度游）推荐怎么安排？",
      faqA2: "清晨先到 80 年复古咖啡馆 Nam Thai 或 Ko Lin 喝咖啡配温泉蛋，接着漫步创意老城壁画与帕那波迪佛阁；上午逛竹编工艺市集体验匠心竹艺；中午品尝红门鸡饭、Jek Uan 脆皮烧肉炒粉或阿莲脆蚝煎；下午打卡英歌舞文化街与红灯笼老街。",
      faqQ3: "帕那尼空有哪些必吃美食和特色伴手礼？",
      faqA3: "必吃美食包括 80 年古早咖啡、红门海南鸡饭、Jek Uan 脆皮烧肉与特色滑蛋河粉、帕那猪血汤、阿莲脆蚝煎及三脉融合风味“红面老挝竹笋汤”。最具代表性的伴手礼是地理标志非遗手工竹编与弹花纹（Pikul）竹编手提包。",
      faqQ4: "从曼谷或春武里怎么去帕那尼空？",
      faqA4: "从曼谷出发沿 7 号高速公路经 Suk Prayun 路自驾仅需约 1.5 小时，也可乘坐曼谷—帕那尼空客运小巴直达。古城四大街区相邻紧凑，非常适合轻松步行一日游。",
      faqQ5: "PhanatVibes 网站上的实拍图库可以免费使用吗？",
      faqA5: "可以！开放影像库（phanatvibes.com/media.html）收录的 115+ 张高清实拍照片均免费开放用于教学、媒体与文旅推广，使用时请注明来源：“SEED Thailand 青年网络及 Baan San Jai 主页”。",
      faqGuideBtn: "🗺️ 查看帕那尼空一日游完整攻略 →",
      socialReadNewsBtn: "📰 浏览 IG & FB SEED Stories 全部新闻与文章 →",
      mobileMenuTitle: "页面与栏目导航",
      navHome: "首页 • 全景概览",
      navAnalytics: "网站实时访问统计",
      navMap: "漫步地图",
      navDistricts: "四大街区",
      navReports: "调研报告",
      navQuiz: "趣味问答",
      navMedia: "图库/视频 ↗",
      navSubscribe: "订阅资讯",
      navTrip: "我的行程",
      navAdmin: "管理",
      heroKicker: "SEED Thailand × PhanatVibes • 泰国春武里府 帕那尼空",
      heroTitleHtml: '帕那尼空<br /><span class="hero-gradient-text">青年镜头下的四大活态文化街区</span>',
      heroLead:
        "由帕那尼空当地青少年与 SEED Stories 青年文化传播网络携手共创，以短视频、互动漫步地图与公开实地调研报告，全景呈现泰、中、老挝万象三脉融合的百年小城故事。",
      heroCtaReels: "观看青年短视频",
      heroCtaMap: "探索四大街区地图",
      heroCtaReports: "阅读调研报告",
      heroCtaNews: "阅读新闻/专栏",
      heroStageBadge: "● 帕那尼空青少年实地工作坊与会议合影",
      heroStageCaption:
        "来自 Boonnyawittayakarn 中学、Huathanonwittaya 中学的青少年、指导教师与 SEED Thailand 团队共同创作家乡文化媒体内容",
      statDistrictsSub: "独具魅力的四大活态文化街区",
      statSpotsSub: "打卡地标、非遗传承人与老字号美食",
      statYouthNum: "30+ 名青年",
      statYouthSub: "深入社区实地采风与拍摄",
      statViewsSub: "社交平台文化短视频累计播放量",
      unitDistricts: "大街区",
      unitSpots: "处地标",
      districtPrefix: "街区",
      reelsEyebrow: "● SHORT-FORM CULTURAL VIDEO",
      reelsTitle: "帕那尼空青年原创文化短视频",
      reelsDescHtml:
        "我们以当地青少年实地拍摄与探店的<strong>竖屏短视频</strong>为核心传播方式，用更贴近年轻一代的视角讲好帕那尼空故事，吸引游客走进小城——视频将自动连续播放，点击任意视频可开启声音。",
      reelsPauseAuto: "⏸ 暂停自动连播",
      reelsResumeAuto: "▶ 开启自动连播",
      reelsSoundOn: "🔊 开启当前声音",
      reelsSoundOff: "🔇 关闭视频声音",
      reelsStatusPlaying: "播放中",
      reelsStatusReady: "准备就绪",
      reelsStatusClick: "点击播放",
      reelsWatchPlaying: "● 正在连续播放",
      reelsWatchClick: "▶ 点击观看本片",
      reelsOpenIg: "前往 IG 观看 ↗",
      reelsFooterText: "更多由帕那尼空青年团队创作的 50+ 部文化短视频，欢迎关注",
      mapEyebrow: "✦ INTERACTIVE CULTURAL MAP • 参考 BAAN SAN JAI 社区地图",
      mapTitle: "帕那尼空四大文化街区漫步地图",
      mapDescHtml:
        "基于 <strong>Baan San Jai 社区项目（Beer 先生）</strong>绘制的帕那尼空市政文化街区总图升级设计。可按街区筛选、点击地标查看实拍图文，或切换查看四大街区高清详图。",
      mapAllFilter: "全部",
      mapCanvasTitle: "帕那尼空市政文化街区漫步地图（参考 Baan San Jai）",
      mapCanvasHint: "点击地标或切换分街区详图",
      mapTabInteractive: "🗺️ 四大街区互动图",
      mapTabOldtown: "创意老城 (47处)",
      mapTabEngkor: "英歌舞街 (11处)",
      mapTabBasketry: "竹编市集 (13处)",
      mapTabFood: "寻味美食 (104家)",
      mapZoomBtn: "🔍 全屏高清查看",
      mapBackBtn: "返回互动地标地图",
      mapCreditHtml: "📍 城市漫步地图参考 <strong>Baan San Jai 帕那尼空社区实地文献（Beer 先生）</strong>",
      mapFullOverview: "全屏查看总图 ↗",
      inspectorTimePrefix: "🕒 建议游览时间：",
      inspectorDetailBtn: "阅读深度故事",
      inspectorAddTrip: "+ 加入我的行程",
      inspectorInTrip: "✓ 已加入我的行程",
      inspectorMapsBtn: "Google 导航",
      districtsEyebrow: "✦ 4 CULTURAL DISTRICTS OF PHANAT NIKHOM",
      districtsTitle: "深度探索四大特色文化街区",
      districtsDesc:
        "点击切换街区，深入了解帕那尼空的历史脉络、非遗匠心、实地摄影记录、文创产品理念与必游文化地标。",
      districtRootsPrefix: "文化脉络：",
      districtBestTimePrefix: "推荐时段：",
      districtFocusMapBtn: "在地图中定位该街区",
      districtStoryPrefix: "走进街区故事：",
      districtSpotsHeading: "精选打卡地标与文化研学点",
      districtSpotsSub: "点击阅读完整故事或加入一日游行程",
      spotReadMore: "阅读全文",
      spotAddTripShort: "+ 加入行程",
      spotInTripShort: "✓ 已在行程",
      spotUnit: "处",
      foodDirTitle: "帕那尼空老字号名店与三脉融合美食指南",
      foodUnit: "家/项",
      foodFilterAll: "全部",
      foodFilterLegend: "百年老字号",
      foodFilterCoffee: "古早咖啡馆",
      foodFilterHeritage: "三脉融合美食",
      foodSpotBtn: "查看坐标与故事",
      reportsEyebrow: "✦ PUBLIC FIELDWORK REPORTS",
      reportsTitle: "青年实地调研公开报告",
      reportsDesc:
        "记录 SEED Thailand 青年文化传播者携手社区耆老、中小学教师与老字号店主开展实地采风的真实成果与社区文化观察。",
      reportsNotice: "面向公众开放内容 — 聚焦地方文化、实地调研记录与社区共建经验",
      reportOpenBtn: "阅读公开报告全文",
      reportModalSuffix: "— 公开实地报告",
      reportPublicBadge: "✓ 公众公开版",
      reportLocHeading: "📍 调研地点与参与团队",
      reportNetworkLabel: "联合参与成员：",
      reportObjHeading: "🎯 实地调研目标",
      reportFindingsHeading: "🔎 文化发现与社区观察",
      reportOutcomesHeading: "✨ 阶段成果与后续规划",
      quizEyebrow: "✦ INTERACTIVE CHALLENGE",
      quizTitle: "“帕那尼空文化通”趣味挑战",
      quizDescHtml:
        "灵感源自 PhanatVibes 爆款短视频<em>《这些帕那方言你认识吗？》</em>与<em>《这家老店开了多少年？》</em>——来挑战 5 道涵盖四大街区的趣味文化问答吧！",
      quizChip1: "5 道精选问答 • 涵盖四大街区",
      quizChip2: "即时揭晓文化典故",
      quizQuestionPrefix: "第",
      quizScorePrefix: "当前得分：",
      quizCorrect: "✓ 回答正确！",
      quizWrong: "✕ 差一点点，顺便收获一个新典故！",
      quizNext: "下一题 →",
      quizSeeScore: "查看最终得分与徽章 →",
      quizReplay: "重新挑战",
      quizRankTop: "🏆 帕那尼空文化大师级达人！",
      quizRankMid: "🌟 资深文化探索旅行家！",
      quizRankStart: "🌱 欢迎开启帕那尼空文化之旅！",
      quizResultDesc: "感谢参与挑战！欢迎继续探索四大街区互动地图、老字号美食与青年原创短视频。",
      galleryEyebrow: "✦ MEDIA ARCHIVE • 帕那尼空影像与图库",
      galleryTitle: "帕那尼空四大文化街区影像与图库",
      galleryDescHtml:
        '汇总全部 16 部青年文化短视频与 <strong>115+ 张高清实拍照片（每个街区 25+ 张）</strong>，可免费下载使用，请注明图片来源：<strong>“SEED Thailand 青年网络及 Baan San Jai 主页”</strong>。',
      galleryOpenFullBtn: "打开完整图库与视频页（新标签页）",
      galleryFilterField: "青年采风幕后",
      galleryCreditTitle: "📸 开放免费下载与公益使用",
      galleryCreditDescHtml:
        "浏览全部 16 部短视频及 115+ 张分街区实拍图库——使用时请注明来源：<strong>SEED Thailand 青年网络及 Baan San Jai 主页（ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ）</strong>",
      galleryCreditBtn: "进入完整图库与视频页 ↗",
      connectEyebrow: "✦ STAY CONNECTED WITH PHANAT NIKHOM",
      connectTitle: "订阅帕那尼空文化动态 & 关注青年团队",
      connectDescHtml:
        "第一时间获取英歌舞节庆、中秋灯会、老字号寻味攻略与实地新故事，并欢迎在 IG 与 Facebook 关注 <strong>SEED Stories</strong>。",
      newsHeading: "订阅帕那尼空电子文化资讯",
      newsDesc: "留下您的邮箱，接收帕那尼空四大街区节庆日历、漫步路线与公开社区活动通知。",
      newsEmailLabel: "您的电子邮箱 (Email)",
      newsNameLabel: "昵称或称呼（选填）",
      newsNamePlaceholder: "例如：小陈 / 文化旅行爱好者",
      newsInterestLegend: "选择您感兴趣的文化主题（可多选）",
      newsInt1: "🏛️ 创意老城街区",
      newsInt2: "🎭 英歌舞与传统节庆",
      newsInt3: "🧺 竹编市集与非遗工坊",
      newsInt4: "🍜 寻味美食与老字号",
      newsInt5: "📝 青年实地调研报告",
      newsSubmitBtn: "立即订阅帕那尼空资讯",
      newsPrivacyNote: "* 您的邮箱仅用于发送公开文化资讯通知，绝不向第三方泄露。",
      socialHeading: "关注 SEED Stories 青年团队",
      socialDescHtml:
        "通过下方官方社交平台，观看更多短视频、非遗传承人专访、采风幕后及 <strong>PhanatVibes</strong> 青年系列作品。",
      socialIgSub: "@seed_storiesth — 帕那尼空文化 Reels 短视频与图文",
      socialFbSub: "活动资讯、实地调研报道与完整活动相册",
      socialTopHeading: "团队热门文化短视频精选",
      footerBrandTitle: "帕那尼空 • PhanatVibes",
      footerDesc:
        "面向公众、旅行者与年轻一代的泰国春武里府帕那尼空活态文化平台，由泰国国王巴差提朴学院学生社会公益基金会携手 SEED Thailand 与 SEED Stories 共同打造。",
      footerCol1Title: "帕那尼空四大文化街区",
      footerCol2Title: "关注团队与公开资源",
      footerMediaLink: "影像与图库专区（115+ 张免费图片 & 16 部视频 ↗）",
      footerReportsLink: "公开实地调研报告",
      footerNewsLink: "邮件订阅文化资讯",
      footerSeedWeb: "SEED Thailand 官方网站",
      footerAnalyticsLink: "📊 网站访问量统计与导出 CSV",
      footerAdminBtn: "🔒 内容管理系统（管理员）",
      analyticsEyebrow: "📊 LIVE TRAFFIC ANALYTICS • 网站实时访问统计",
      analyticsTitle: "帕那尼空网站访问量统计图表",
      analyticsDesc:
        "每次访问均自动记录并实时汇总为每日流量趋势图表与语言占比，支持一键导出标准 CSV 数据报表。",
      adminLoginDesc:
        "请输入管理员密码以管理网站内容。首次输错即自动向管理员邮箱发送违规告警；错误超过 2 次将立即停用管理员入口。",
      adminPinLabel: "管理员密码",
      adminPinPlaceholder: "请输入数字密码",
      adminCancelBtn: "取消",
      adminUnlockBtn: "解锁管理员后台",
      adminLockedTitle: "⛔ 管理员入口已临时停用",
      adminRecoveryLabel: "备用恢复密钥 (Backup Recovery Key)",
      adminRecoveryPlaceholder: "请输入备用恢复密钥",
      adminRecoverBtn: "🔑 恢复并解锁管理员",
      footerPartners: "联合支持与共建单位 — 泰国春武里府帕那尼空青年文化传播者网络项目",
      footerResearchCreditHtml:
        '<p class="research-credit-lead"><strong>本网站由帕那尼空区域首席研究员 Siriraj Yana 先生</strong>及帕那尼空儿童与青年工作团队联合打造。本项目隶属于研究课题<strong>《培育青年文化传播者网络以推动泰国次级城市升级为文化经济名城》</strong>（国家重点战略专项<strong>“推动次级城市升级为文化经济名城”</strong>）。</p>' +
        '<p><strong>项目领导团队：</strong>重点专项促进委员会主席（PC）Thanaphon Watthanakun 博士，以及国家科研与创新战略成果转化重点专项主任（PD）Thawilwadee Bureekul 博士。</p>' +
        '<p><strong>支持单位：</strong>泰国高等教育、科学、研究与创新部（MHESI）、泰国科学与创新促进基金（Thailand RISE Fund）、泰国科学研究与创新署（TSRI）、科研成果转化专项（RU）及泰国区域发展项目管理处（PMUA）。</p>' +
        '<p class="research-credit-org"><strong>执行单位：</strong>泰国国王巴差提朴学院学生社会公益基金会 与 SEED Thailand。</p>',
      footerCopyLeft: "© 2026 帕那尼空 — 文化经济名城 | 公众开放信息平台",
      footerCopyRight: "致力于传播泰国春武里府帕那尼空四大街区活态文化遗产",
      spotModalHighlights: "不可错过的亮点",
      spotModalAddTrip: "+ 加入我的帕那尼空行程",
      spotModalInTrip: "✓ 已加入我的帕那尼空行程",
      spotModalMaps: "在 Google 地图中打开 ↗",
      tripModalTitle: "我的帕那尼空漫步行程",
      tripEmptyTitle: "您的行程单目前为空",
      tripEmptyDescHtml: '点击四大街区地图上的地标，或在街区详情中点击<strong>“+ 加入行程”</strong>，即可轻松规划专属的一日文化漫步路线。',
      tripLoadRec: "✨ 一键加载四大街区推荐路线",
      tripClear: "清空行程单",
      tripRemove: "移除",
      lightboxPrev: "← 上一张",
      lightboxNext: "下一张 →",
      lightboxTitlePrefix: "帕那尼空图库",

      /* media.html specific */
      mediaNavVideos: "全部短视频 (16)",
      mediaNavPhotos: "高清图库 (115+)",
      mediaNavCredit: "免费使用说明",
      mediaNavBack: "← 返回首页",
      mediaBackBtn: "← 返回首页",
      mediaHeroKicker: "PHANATVIBES 开放影像库 • 涵盖四大活态文化街区",
      mediaHeroTitleHtml: '帕那尼空影像与图库<br /><span class="hero-gradient-text">记录活态小城之美</span>',
      mediaHeroLeadHtml:
        "顶部汇集帕那尼空青年团队创作的<strong>全部 16 部文化短视频</strong>，下方呈现<strong>超过 115 张高清实拍照片</strong>（每个街区 25+ 张），完整覆盖创意老城、英歌舞文化街、竹编工艺市集与帕那寻味美食。",
      mediaCtaVideos: "▶ 观看全部短视频 (16部)",
      mediaCtaPhotos: "📸 浏览四大街区图库 (115+)",
      mediaCreditBadge: "✓ 开放免费下载与使用",
      mediaCreditHeading: "所有图片可免费使用，请注明出处",
      mediaCreditBody:
        "欢迎师生、媒体、文旅机构及文化爱好者免费将本图库照片用于教学、宣传及文化旅游推广，使用时请附上以下署名信息：",
      mediaCreditQuote: "图片来源：SEED Thailand 青年网络及 Baan San Jai 主页（ภาพจากเครือข่ายเยาวชน SEED Thailand และเพจบ้านสานใจ）",
      mediaCopyCreditBtn: "📋 一键复制署名文字",
      mediaClickHint: "点击任意图片即可查看大图并免费下载",
      mediaVideosEyebrow: "● ALL PRODUCED SHORT-FORM VIDEOS",
      mediaVideosTitle: "帕那尼空青年原创短视频全集",
      mediaVideosDesc:
        "完整收录团队制作的全部 16 部竖屏文化短视频，每部视频顶部均清晰标注所属文化街区，点击即可直接播放并开启声音。",
      mediaVidUnit: "部视频",
      mediaVidOrigLink: "查看原片 ↗",
      mediaPhotosEyebrow: "✦ PHANAT NIKHOM PHOTO ARCHIVE • 每个街区 25+ 张高清实拍",
      mediaPhotosTitle: "帕那尼空四大文化街区实拍图库",
      mediaPhotosDescHtml:
        '按四大街区与青年采风幕后分类的高清摄影图库，点击任意照片可全屏查看、免费下载原图并复制署名：<strong>“SEED Thailand 青年网络及 Baan San Jai 主页”</strong>。',
      mediaPhotoAllPrefix: "全部照片",
      mediaPhotoUnit: "张",
      mediaPhotoFieldTab: "青年采风幕后",
      mediaLbDownload: "⬇ 免费下载原图",
      mediaLbCreditHtml: '📌 免费使用请注明来源：<strong>SEED Thailand 青年网络及 Baan San Jai 主页</strong>',
      mediaLbCopyBtn: "📋 复制署名",
      mediaFooterSub: "公众开放影像与图库",
      mediaFooterDescHtml: '本图库照片均可免费使用，请注明出处：<strong style="color:#ffffff;">“图片来源：SEED Thailand 青年网络及 Baan San Jai 主页”</strong>',
      mediaFooterNavTitle: "图库导航",
      mediaFooterFollowTitle: "关注 SEED Stories 青年团队",
      mediaFooterCopyRight: "图片来源：SEED Thailand 青年网络及 Baan San Jai 主页",
      toastCopied: "已复制署名文字："
    }
  };

  /* ========================================================================
     2. Structured Dataset Translations (EN & ZH)
     ======================================================================== */
  const DISTRICTS_TR = {
    en: {
      oldtown: {
        name: "Creative Old Town",
        enName: "Creative Old Town",
        tagline: "Historic wooden shophouses, Ho Phra Phanat Bodi, living street art, and Old Bus Station nostalgia",
        badge: "Architecture & Community",
        roots: "Tri-Cultural (Thai • Chinese • Lao Wiang)",
        bestTime: "07:00 – 17:00",
        summary:
          "The historic heart of Phanat Nikhom where century-old wooden shophouses, morning markets, and the Old Bus Station quarter (Community 8) blend Thai, Chinese, and Lao Wiang daily life with contemporary street art celebrating real local faces.",
        storyParagraphs: [
          "Phanat Nikhom carries roots stretching back to the Dvaravati era, anchored by 'Ho Phra Phanat Bodi'—the town's spiritual landmark standing gracefully over water. Steps away lies the Old Bus Station quarter (Community 8), once the bustling transport hub remembered fondly for its vintage orange buses and paper tickets.",
          "Rather than freezing in time, this historic district has blossomed into a 'Creative Old Town' through grassroots collaboration. Weathered walls now come alive with murals depicting real shopkeepers—most famously the beloved chicken-rice auntie who still welcomes visitors beside her painted red door every morning.",
          "Its true magic is an unhurried rhythm: hand-carved bilingual Thai–Chinese wooden shop signs, warm morning greetings, and a multicultural neighborhood inviting a new generation of youth storytellers."
        ],
        culturalHighlights: [
          { title: "Ho Phra Phanat Bodi Pavilion", desc: "Sacred white-and-gold landmark housing the replica Dvaravati-style Buddha standing on a mythical Phanat Bodi—the gateway to the town walking trail." },
          { title: "Old Bus Station (Community 8)", desc: "Nostalgic wooden shophouse quarter preserving memories of the iconic orange buses and vibrant local morning market culture." },
          { title: "Living Street Art", desc: "Community murals across heritage lanes portraying real merchants, craftspeople, and neighborhood stories." }
        ],
        creativeProduct: {
          name: "Phanat Bus Station Nostalgia Set",
          title: "Old Bus Station & Wooden Market Souvenir Collection",
          desc: "Lifestyle collectibles inspired by old town heritage—vintage orange bus keychains, watercolor shophouse postcards, retro bus-ticket bookmarks, and market life sticker sets."
        }
      },
      engkor: {
        name: "Engkor Cultural Street",
        enName: "Engkor Cultural Street",
        tagline: "The spirited heritage of 108 Liangshan heroes—passed from 1939 to Phanat Nikhom youth and Thai–Chinese exchange",
        badge: "Performing Arts & Faith",
        roots: "Teochew Heritage • Est. 1939",
        bestTime: "All day (Major festivals: Lunar New Year & Mid-Autumn)",
        summary:
          "The vibrant corridor preserving 'Engkor' (Yingge Dance)—Phanat Nikhom’s iconic performing art portraying the 108 heroes of Liangshan since 1939, now woven into Boonnyawittayakarn School’s curriculum and Thai–Chinese cultural diplomacy.",
        storyParagraphs: [
          "Brought by Teochew Chinese immigrants, the 'Engkor' (Yingge) warrior dance first appeared in Phanat Nikhom in 1939 at Sian Sue Shrine. Inspired by the 108 heroes of Water Margin, performers don vivid painted faces, warrior regalia, and rhythm sticks to ward off misfortune and bless the community.",
          "What makes Phanat Nikhom extraordinary is keeping Engkor alive in everyday youth life. Boonnyawittayakarn School integrates Engkor into its curriculum with an on-campus museum, face-painting workshops, and even morning 'Engkor aerobics' practiced by students.",
          "Lined with bold warrior murals and glowing red Mid-Autumn lanterns, Engkor Street serves as a cultural bridge to China—with Phanat Nikhom’s youth troupe performing in Puning, Guangdong, the ancestral birthplace of Yingge."
        ],
        culturalHighlights: [
          { title: "Living Faith Since 1939", desc: "A continuous Teochew tradition honoring the courage and solidarity of the 108 Liangshan heroes." },
          { title: "Youth Engkor Museum & Troupe", desc: "Boonnyawittayakarn School’s active learning hub teaching face painting, stick choreography, and heritage storytelling." },
          { title: "Thai–Chinese Cultural Bridge", desc: "Annual Mid-Autumn lantern parades, golden dragon dances, and youth exchanges with Puning, China." }
        ],
        creativeProduct: {
          name: "Phanat Engkor Faith & Art Collectibles",
          title: "Contemporary Engkor Hero Art & Collectibles",
          desc: "Reimagining dramatic 108-hero face patterns into miniature collectible figures, laser-cut pendants, graphic scarves, and DIY Engkor mask painting kits."
        }
      },
      basketry: {
        name: "Bamboo Basketry Market",
        enName: "Bamboo Basketry Market",
        tagline: "One of the world’s renowned bamboo weaving hubs—carrying Pikul mastery from Lao Wiang roots to global stages",
        badge: "GI Craftsmanship & Wisdom",
        roots: "Lao Wiang Artisans • Rama III Era",
        bestTime: "08:30 – 17:00",
        summary:
          "Thailand’s legendary bamboo basketry quarter rooted in Lao Wiang craftsmanship since the reign of King Rama III, famed worldwide for intricate 'Pikul' handbags, patented star-weave food covers, youth apprenticeship, and international exhibitions in China.",
        storyParagraphs: [
          "Phanat Nikhom’s bamboo basketry originated with Lao Wiang settlers during the Rama III era, who first split local bamboo into fishing traps and household vessels before refining the craft into museum-grade artistry supported by the SUPPORT Foundation since 1978.",
          "Walking down Basketry Market—past iconic shops like Vilaiphan Handicraft and Pleunjit—fills the air with warm bamboo aroma and hundreds of woven creations, from patented star-patterned food covers to exquisite fine-strip Pikul handbags crafted over months by master weavers.",
          "Today, this living wisdom passes from veteran mothers at the Bamboo Basketry Promotion Center to students at Tesaban 3 Wat Koh Kaew School, and shone internationally at the Dezhou, Shandong exhibition in China where four masterpiece handbags captivated over 1,000 visitors."
        ],
        culturalHighlights: [
          { title: "Pikul Handbags & Star-Weave Mastery", desc: "Signature fine-strip bamboo weaves recognized as prized royal craftsmanship and Phanat Nikhom geographical identity." },
          { title: "Basketry Market & Promotion Center", desc: "Historic craft shops alongside the open pavilion where local artisan mothers still weave bamboo by hand every day." },
          { title: "Youth Revival & Shandong Showcase", desc: "Apprenticeship programs at Tesaban 3 School and international exhibition of 4 masterpieces in Shandong, China." }
        ],
        creativeProduct: {
          name: "Phanat Pikul Contemporary Craft",
          title: "Modern Portable Bamboo Craft & Lifestyle Line",
          desc: "Translating intricate Pikul weaving into contemporary gift-ready pouches, woven charms, coffee sleeves, and minimalist home accents for younger buyers."
        }
      },
      food: {
        name: "Phanat Culinary Trail",
        enName: "Phanat Culinary Trail",
        tagline: "A century of Thai–Chinese–Lao flavors—80-year vintage coffee houses, legendary eateries, and heirloom recipes",
        badge: "Tri-Cultural Gastronomy",
        roots: "Thai • Teochew Chinese • Lao Wiang",
        bestTime: "05:30 – 15:00 (Morning & Lunch)",
        summary:
          "A delicious culinary journey uniting three ancestral kitchens—Thai, Chinese, and Lao—from 80-year-old vintage coffee houses and soft-boiled morning eggs to viral chicken rice, braised pork blood soup, and iconic 'Rad Na Yok Lor'.",
        storyParagraphs: [
          "Phanat Nikhom’s food scene tells the story of three cultures sharing one table. Signature heirloom dishes like 'Mee Daeng Kaeng Lao' (Chinese red noodles paired with Lao bamboo-shoot soup), Teochew pork terrine (Tue Kha Tang), and traditional desserts reflect centuries of harmonious coexistence.",
          "Dawn begins at classic kopitiams: 80-year-old Nam Thai Vintage Coffee and Ko Lin Coffee, where locals crack warm soft-boiled eggs beside vintage Thai movie posters before strolling to legendary eateries like Red-Door Chicken Rice, Jek Uan Roast Pork & Rad Na Yok Lor, Khon Phanat Pork Blood Soup, and Je Tiang Crispy Oyster Omelet.",
          "Through youth-led food reviews and viral 'How Old Is This Shop?' short reels, Phanat Nikhom’s culinary heritage has sparked fresh excitement among Gen Z travelers eager to taste the real town."
        ],
        culturalHighlights: [
          { title: "Heirloom Tri-Cultural Recipes", desc: "Rare local specialties blending Thai, Chinese, and Lao kitchens, plus over 50 renowned traditional Chinese banquet caterers." },
          { title: "80-Year Morning Kopitiam Culture", desc: "Nam Thai and Ko Lin vintage coffee shops preserving slow mornings, soft-boiled eggs, and neighborly conversation." },
          { title: "Six Legendary Local Eateries", desc: "Viral youth-documented favorites spanning chicken rice, crispy pork, Rad Na Yok Lor, pork blood soup, and sizzling oyster omelets." }
        ],
        creativeProduct: {
          name: "Phanat Taste of Memory Passport",
          title: "Tri-Cultural Foodie Map & Heritage Tasting Kit",
          desc: "An illustrated walking foodie passport paired with traditional roasted coffee sachets and heirloom recipe postcards co-created with local shopkeepers."
        }
      }
    },

    zh: {
      oldtown: {
        name: "创意老城街区",
        enName: "Creative Old Town",
        tagline: "百年木构骑楼、帕那波迪佛阁、社区真人街头壁画与老车站的温情记忆",
        badge: "建筑遗产与社区生活",
        roots: "三脉融合（泰 • 中 • 老挝万象）",
        bestTime: "07:00 – 17:00",
        summary:
          "帕那尼空的历史核心区。百年双层木屋、早市烟火与第八社区老汽车站，将泰、中、老挝万象三脉生活气息与描绘真实社区居民的街头艺术融为一体。",
        storyParagraphs: [
          "帕那尼空历史可追溯至陀罗钵地时期，矗立于水池中央的“帕那波迪佛阁”是全城的精神地标。不远处的第八社区老汽车站市场，曾是城中熙攘的交通枢纽，承载着橙色老巴士与怀旧车票的集体记忆。",
          "老城并未尘封于过去，而是在社区与青年共创下焕发“创意老城”新生机。斑驳木墙绘上了真实街坊的笑脸——其中最具人气的红门海南鸡饭阿姨壁画旁，阿姨本人至今每天仍在店前热情迎客。",
          "这里最动人的是不疾不徐的慢生活节奏：中泰双语手雕木招牌、清晨街坊的寒暄，以及敞开怀抱迎接青年创作者的多元文化社区。"
        ],
        culturalHighlights: [
          { title: "帕那波迪佛阁", desc: "帕那尼空最具代表性的白金泰式水上佛阁，供奉陀罗钵地风格帕那波迪佛像，是漫步之旅的起点。" },
          { title: "老汽车站街区（第八社区）", desc: "保留着橙色老巴士记忆、木构老商铺与社区早市活力的传统生活街区。" },
          { title: "活态社区街头壁画", desc: "遍布老街巷弄的壁画均以真实店主、匠人与街坊故事为原型，让艺术与生活零距离相连。" }
        ],
        creativeProduct: {
          name: "Phanat Bus Station Nostalgia Set",
          title: "老车站与木屋老街怀旧文创系列",
          desc: "以老城文化为灵感的文创礼盒，包含复古橙色巴士钥匙扣、木屋水彩明信片、老车票金属书签与市井生活贴纸。"
        }
      },
      engkor: {
        name: "英歌舞文化街",
        enName: "Engkor Cultural Street",
        tagline: "源自 1939 年的梁山一百零八好汉精神，校园薪火相传的中泰文化之桥",
        badge: "非遗演艺与信仰",
        roots: "潮汕文化传承 • 始于 1939 年",
        bestTime: "全天开放（大型节庆：春节与中秋节）",
        summary:
          "帕那尼空最具辨识度的潮汕“英歌舞”文化街区。自 1939 年扎根于此，如今不仅纳入 Boonnyawittayakarn 中学课程，更成为连接泰国与中国广东普宁的文化友谊桥梁。",
        storyParagraphs: [
          "潮汕传统演艺“英歌舞”于 1939 年首次在帕那尼空先师庙祈福仪式中亮相，取材自《水浒传》梁山一百零八好汉的忠义精神，以威武脸谱、华丽战袍与铿锵英歌槌舞动全城，驱邪纳福。",
          "帕那尼空的难能可贵在于让英歌舞在青少年日常生活中“活起来”。Boonnyawittayakarn 中学将英歌舞编入校本课程，建有校园英歌博物馆、脸谱彩绘课，甚至编创了每日晨间“英歌舞健身操”。",
          "沿街醒目的英歌壁画与中秋满街红灯笼，更见证着中泰情谊——帕那尼空青年英歌队曾受邀赴英歌舞发源地中国广东普宁交流演出，续写跨越山海的文化共鸣。"
        ],
        culturalHighlights: [
          { title: "始于 1939 年的信仰传承", desc: "自先师庙延续至今的潮汕英歌舞传统，凝聚社区团结与祈福文化。" },
          { title: "校园英歌博物馆与青年队", desc: "Boonnyawittayakarn 中学系统传授历史、脸谱彩绘与击槌步法，培养新生代传承人。" },
          { title: "中泰文化交流之桥", desc: "中秋红灯笼盛会、金龙醒狮巡游，以及赴中国广东普宁的青年文化交流。" }
        ],
        creativeProduct: {
          name: "Phanat Engkor Faith & Art Collectibles",
          title: "英歌百零八将潮流艺术文创",
          desc: "提炼英歌脸谱的浓烈色彩与图腾，延伸设计潮玩手办、镂空金属吊坠、印花丝巾与 DIY 英歌脸谱手绘礼盒。"
        }
      },
      basketry: {
        name: "竹编工艺市集",
        enName: "Bamboo Basketry Market",
        tagline: "享誉国际的泰国细竹编重镇，从老挝万象匠心到中国山东国际舞台",
        badge: "地理标志非遗工艺",
        roots: "老挝万象匠人 • 拉玛三世时期",
        bestTime: "08:30 – 17:00",
        summary:
          "传承自拉玛三世时期老挝万象先民的传奇竹编街区，以巧夺天工的“弹花纹（Pikul）”手提包、专利星纹罩盖享誉世界，并亮相中国山东国际文化交流周。",
        storyParagraphs: [
          "帕那尼空竹编源自拉玛三世时期迁居于此的老挝万象族群，最初用本地竹篾编织渔具与生活器皿，后在泰国皇家手工艺促进基金会支持下精进为国宝级细竹编艺术。",
          "漫步在竹编市集老街，Vilaiphan 与 Pleunjit 等老字号店铺飘散着清雅竹香，数百种手工竹器琳琅满目，更有匠人耗时数月编织的精细弹花纹（Pikul）收藏级手提包。",
          "如今这项技艺不仅在竹编工艺促进中心由社区阿妈们日日坚守，也走进第三市政学校培养青少年接班人；四件大师级竹编手包更远赴中国山东德州参展，赢得逾千名中国观众赞叹。"
        ],
        culturalHighlights: [
          { title: "弹花纹手包与专利星纹工艺", desc: "以纤细如丝的竹篾纯手工编织，是帕那尼空最具代表性的皇家级工艺名片。" },
          { title: "竹编市集与竹编工艺促进中心", desc: "集老字号竹艺商铺与开放式匠人编织工坊于一体，可近距离观摩阿妈们现场劈篾编织。" },
          { title: "校园薪火相传与山东国际展", desc: "第三市政学校青少年研学与四件精品竹编包亮相中国山东德州国际交流展。" }
        ],
        creativeProduct: {
          name: "Phanat Pikul Contemporary Craft",
          title: "轻奢便携竹编生活美学系列",
          desc: "将传统弹花纹竹编融入现代日常，打造便携小包、竹编挂饰、杯套与极简家居摆件，贴合年轻群体审美。"
        }
      },
      food: {
        name: "帕那寻味美食",
        enName: "Phanat Culinary Trail",
        tagline: "汇聚泰、中、老三脉百味，80年古早咖啡馆与世代相传的烟火老店",
        badge: "三脉融合饮食文化",
        roots: "泰式 • 潮汕中式 • 老挝风味",
        bestTime: "05:30 – 15:00（早市与午餐）",
        summary:
          "一城尝尽泰、中、老三种饮食智慧——从 80 年历史的古早咖啡馆与晨间温泉蛋，到爆红网络的红门鸡饭、猪血汤、炭烤叉烧“举轮烩面”与酥脆蚝烙。",
        storyParagraphs: [
          "帕那尼空的餐桌生动写照着多元族群的百年交融：中式红面配老挝酸笋汤的“红面老挝汤”、潮汕古法猪脚冻（猪脚冻肉）、传统点心以及全城五十余家闻名的中式流水席，共同构筑了独特风味地图。",
          "清晨从老字号古早咖啡馆开启：已有 80 年历史的 Nam Thai 咖啡杂货店与贴满经典电影海报的 Ko Lin 咖啡馆，配一碗热腾腾的半熟温泉蛋；随后打卡红门鸡饭、杰旺叉烧烩面、帕那猪血汤与济典蚝烙。",
          "通过青年团队拍摄的《这家老店开了多少年？》等爆款美食短视频，帕那尼空的百年好味道正吸引越来越多年轻食客专程前来寻味。"
        ],
        culturalHighlights: [
          { title: "泰中老三脉融合古法名菜", desc: "红面老挝汤、潮汕猪脚冻与传统甜点，以及享誉春武里的五十余家中式宴席世家。" },
          { title: "80 年古早咖啡馆慢生活", desc: "Nam Thai 与 Ko Lin 两家老牌茶室延续着清晨喝古早咖啡、磕温泉蛋聊家常的温情传统。" },
          { title: "六大青年实测传奇老店", desc: "涵盖红门鸡饭、炭烤叉烧举轮烩面、传统猪血汤与铁锅酥脆蚝烙等高人气名店。" }
        ],
        creativeProduct: {
          name: "Phanat Taste of Memory Passport",
          title: "三脉寻味打卡护照与老字号风味礼盒",
          desc: "结合手绘寻味地图护照、古早烘焙咖啡挂耳包与老店食谱明信片，打造边走边吃的美食体验。"
        }
      }
    }
  };

  const SPOTS_TR = {
    en: {
      "ho-phra-phanat": {
        name: "Ho Phra Phanat Bodi Pavilion",
        subtitle: "Spiritual heart & ancient Dvaravati symbol of Phanat Nikhom",
        districtName: "Creative Old Town",
        category: "Historic Landmark",
        time: "Daily 07:00 – 18:00",
        shortDesc: "An elegant white-and-gold water pavilion housing the replica Dvaravati-era Phra Phanat Bodi Buddha—the starting point of the town walking trail.",
        story: "Rising serenely in the center of a lotus pond in Phanat Nikhom Municipality, Ho Phra Phanat Bodi enshrines the replica Dvaravati Buddha standing atop a mythical winged creature (Phanat Bodi). It celebrates over a millennium of settlement history and serves as the iconic gathering point for youth cultural tours.",
        highlights: ["Symmetrical white-and-gold Thai pavilion over water", "Replica Dvaravati-era sacred Buddha", "Starting gateway of the 4-District Walking Trail"]
      },
      "old-bus-station": {
        name: "Old Bus Station (Community 8)",
        subtitle: "Vintage orange bus nostalgia & tri-cultural wooden shophouses",
        districtName: "Creative Old Town",
        category: "Old Town & Community",
        time: "Lively mornings 06:00 – 11:00",
        shortDesc: "Phanat Nikhom’s historic transport and trade hub preserving two-story wooden shophouses, bilingual shop signs, and neighborhood warmth.",
        story: "Community 8—affectionately known as the Old Bus Station Market—was once the bustling junction connecting Phanat Nikhom by iconic orange buses. Today its wooden shophouses and Thai–Chinese wooden signboards remain a living gallery of slow-paced community heritage.",
        highlights: ["Two-story wooden shophouses & bilingual signs", "Iconic orange bus & paper ticket memories", "Authentic slow-living cultural neighborhood"]
      },
      "oldtown-street-art": {
        name: "Old Town Living Street Art Trail",
        subtitle: "Murals where the real shopkeepers still smile beside their painted walls",
        districtName: "Creative Old Town",
        category: "Contemporary Art",
        time: "Open all day",
        shortDesc: "Historic lanes painted with portraits of real local merchants—linking contemporary street art directly with beloved townspeople.",
        story: "Visitors fall in love with Phanat Nikhom’s murals because every figure on the wall is a real community member. Most iconic is the red-door mural of the local chicken-rice auntie—you can greet and take photos with both the artwork and the smiling auntie herself!",
        highlights: ["Iconic Red-Door Chicken Rice Auntie mural", "Celebrates real community warmth & hospitality", "Walkable steps away from markets and eateries"]
      },
      "engkor-street-mural": {
        name: "Engkor Cultural Street Mural",
        subtitle: "Dynamic murals of the 108 heroes painted across vintage wooden walls",
        districtName: "Engkor Cultural Street",
        category: "Cultural Street",
        time: "Open all day",
        shortDesc: "The visual gateway to Phanat Nikhom’s Engkor heritage, celebrating painted warrior masks, rhythm sticks, and community unity.",
        story: "Along Engkor Cultural Street, weathered wooden shophouse walls burst with vibrant murals of dancing Engkor warriors paired with woven bamboo hats—symbolizing the seamless harmony between Teochew Chinese faith and local Phanat life since 1939.",
        highlights: ["Large-scale Engkor warrior wall mural", "Honors living heritage dating back to 1939", "Top photo stop for creators and cultural travelers"]
      },
      "boonnyawittayakarn-engkor": {
        name: "Boonnyawittayakarn School Engkor Museum",
        subtitle: "A living classroom passing Engkor mastery to the next generation",
        districtName: "Engkor Cultural Street",
        category: "Youth Learning Hub",
        time: "School hours (advance coordination recommended)",
        shortDesc: "The stronghold of youth Engkor training, displaying 108-hero masks, warrior costumes, and photos of cultural exchanges in Puning, China.",
        story: "Led by dedicated educators and local masters, Boonnyawittayakarn School weaves Engkor into school life—operating an exhibition museum, face-painting classes, and daily morning Engkor aerobics, while leading youth exchange performances in Puning, Guangdong.",
        highlights: ["Museum of 108 Liangshan hero masks & regalia", "Youth face-painting & stick choreography training", "Thai–Chinese cultural exchange with Puning, China"]
      },
      "midautumn-lantern-street": {
        name: "Mid-Autumn Lantern Street & Sian Sue Shrine",
        subtitle: "Glowing red lanterns, lion & golden dragon parades, and Engkor nights",
        districtName: "Engkor Cultural Street",
        category: "Annual Festival",
        time: "Major festivals (Mid-Autumn & Lunar New Year)",
        shortDesc: "Phanat Nikhom’s grand Chinese-Thai celebration filled with ornate moon altars, red lantern canopies, and spirited rain-or-shine Engkor dances.",
        story: "Every Mid-Autumn Festival and Lunar New Year, downtown Phanat Nikhom glows beneath rows of red lanterns. Families set elaborate moon-worship altars while youth Engkor troupes, lion dancers, and illuminated golden dragons parade through town with infectious devotion.",
        highlights: ["Historic red-lantern Mid-Autumn streetscape", "Backstage youth Engkor face-painting ritual", "Golden dragon parade & Sian Sue Shrine devotion"]
      },
      "basketry-market-vilaiphan": {
        name: "Basketry Market & Vilaiphan Handicraft",
        subtitle: "The iconic kingdom of handwoven bamboo craft in central Phanat Nikhom",
        districtName: "Bamboo Basketry Market",
        category: "Craft Market",
        time: "Daily 08:30 – 17:30",
        shortDesc: "One of the world’s richest collections of bamboo basketry—from everyday kitchenware and woven hats to stylish artisan home decor.",
        story: "Lining both sides of Basketry Market, beloved landmarks like Vilaiphan Handicraft stack hundreds of bamboo, rattan, and sedge creations floor to ceiling—serving as both a thriving craft market and a living museum of generational Thai handiwork.",
        highlights: ["Hundreds of handwoven bamboo styles in one street", "Classic heritage craft storefront for photography", "Directly supports local Phanat Nikhom artisans"]
      },
      "bamboo-craft-center": {
        name: "Bamboo Basketry Promotion Center",
        subtitle: "Interview with Khun Komkrit Boriboon, artisan mothers weaving live & Shandong masterpieces",
        districtName: "Bamboo Basketry Market",
        category: "Master Artisans & Center",
        time: "Mon – Sat 09:00 – 16:30",
        shortDesc: "The heart of royal-patronage fine bamboo weaving where local artisan mothers weave by hand daily—featuring our interview with Khun Komkrit Boriboon.",
        story: "Established under the SUPPORT Foundation in 1977, the Bamboo Basketry Promotion Center preserves Phanat Nikhom’s finest bamboo artistry. Inside the airy wooden pavilion, community mothers split and weave paper-thin bamboo strips every day. Our youth team interviewed Khun Komkrit Boriboon here and brought four signature Pikul handbags to the international showcase in Dezhou, Shandong, China, impressing over 1,000 international visitors.",
        highlights: ["Exclusive interview with Khun Komkrit & live mothers weaving", "Masterpiece Pikul handbags & giant woven golden Qilin", "Home of the 4 masterpieces exhibited in Shandong, China"],
        extraImages: [
          { src: "assets/images/spot8-komkrit-interview.jpg", caption: "Youth team interviewing Khun Komkrit Boriboon at the Bamboo Basketry Promotion Center" },
          { src: "assets/images/spot8-mothers-weaving.jpg", caption: "Local master artisan mother intricately weaving fine bamboo strips by hand" },
          { src: "assets/images/spot8-mothers-group.jpg", caption: "Community artisan mothers weaving together inside the center’s wooden pavilion" },
          { src: "assets/images/spot8-komkrit-bag.jpg", caption: "Khun Komkrit presenting the fine craftsmanship of Phanat Nikhom’s Pikul handbag" }
        ]
      },
      "tesaban3-youth-craft": {
        name: "Tesaban 3 School Youth Basketry Hub",
        subtitle: "Passing fine bamboo strips from master artisans to young hands",
        districtName: "Bamboo Basketry Market",
        category: "Youth Craft Heritage",
        time: "Academic term workshops",
        shortDesc: "Tesaban 3 Wat Koh Kaew School nurtures young bamboo weavers to preserve ancestral mastery and co-design portable modern souvenirs.",
        story: "Sustaining intricate basketry depends on inspiring young hands. Tesaban 3 Wat Koh Kaew School partners with senior artisans and the Promotion Center so students learn bamboo splitting, foundational patterns, and modern gift-sized craftwork.",
        highlights: ["Hands-on mentorship with senior local weavers", "Developing portable modern bamboo souvenirs", "Cultivating the next generation of Phanat artisans"]
      },
      "khaomankai-shrine": {
        name: "Red-Door Shrine Chicken Rice",
        subtitle: "70-year culinary legend right beside the iconic red-door mural",
        districtName: "Phanat Culinary Trail",
        category: "Heritage Eatery",
        time: "Morning – Noon (arrive early before sold out)",
        shortDesc: "Fragrant steamed rice, tender poached chicken, secret ginger-soybean sauce, and the warmest smile in the Old Market.",
        story: "Tucked next to the old town shrine, this humble 70-year-old chicken rice stall starred in PhanatVibes’ viral reel 'How Old Is This Shop?' with 14,000+ views. Beloved for aromatic grains, succulent chicken, and the unforgettable warmth of the auntie immortalized on the red wall next door.",
        highlights: ["Aromatic rice & heirloom ginger-bean dipping sauce", "Meet the real-life auntie behind the red-door mural", "Star of PhanatVibes’ most viral foodie reel"]
      },
      "namthai-kolin-coffee": {
        name: "Nam Thai (80 Yrs) & Ko Lin Vintage Coffee",
        subtitle: "Classic morning kopitiams, soft-boiled eggs & timeless nostalgia",
        districtName: "Phanat Culinary Trail",
        category: "Vintage Coffee House",
        time: "05:30 – 14:00",
        shortDesc: "Two iconic retro coffee shops keeping wooden shopfronts, vintage Thai film posters, iced tea, and morning soft-boiled eggs alive.",
        story: "To feel the true heartbeat of Phanat Nikhom, start your morning at 80-year-old Nam Thai Vintage Coffee run by Hia Daeng, or drop by Ko Lin Coffee surrounded by classic Thai cinema posters—cracking warm soft-boiled eggs alongside rich traditional Thai coffee and crispy fried dough.",
        highlights: ["Nam Thai: 80-year wooden kopitiam & retro grocery", "Ko Lin: traditional coffee, soft-boiled eggs & movie posters", "Authentic neighborhood morning gathering culture"]
      },
      "jeckuan-jetiang-food": {
        name: "Jek Uan • Khon Phanat Soup • Je Tiang",
        subtitle: "Three beloved culinary legends—Rad Na Yok Lor, heritage broth & sizzling oyster omelet",
        districtName: "Phanat Culinary Trail",
        category: "Culinary Trail Icons",
        time: "Morning – Afternoon (select shops open evenings)",
        shortDesc: "Must-try local icons from youth fieldwork: Jek Uan’s crispy pork & Rad Na Yok Lor, Khon Phanat pork blood soup, and Je Tiang’s crispy oyster omelet.",
        story: "Beyond rare tri-cultural heritage dishes, Phanat Nikhom shines with powerhouse local kitchens: Jek Uan famous for charcoal-roasted red pork and wok-kissed 'Rad Na Yok Lor', Khon Phanat Pork Blood Soup whose rich clear broth drew nearly 10,000 IG views, and Je Tiang’s sizzling crispy oyster omelet.",
        highlights: ["Jek Uan: Roast red pork & signature Rad Na Yok Lor", "Khon Phanat: Aromatic traditional pork blood soup", "Je Tiang: Crispy-edged sizzling oyster omelet"]
      }
    },

    zh: {
      "ho-phra-phanat": {
        name: "帕那波迪佛阁",
        subtitle: "帕那尼空的精神地标与千年陀罗钵地文明象征",
        districtName: "创意老城街区",
        category: "历史文化地标",
        time: "每日 07:00 – 18:00",
        shortDesc: "矗立于水池中央的白金泰式佛阁，供奉陀罗钵地时期帕那波迪佛像复制品，是探索帕那尼空的首站。",
        story: "帕那波迪佛阁位于帕那尼空市政中心水池之上，白墙金顶倒映水中，供奉脚踏神兽“帕那波迪”的陀罗钵地风格立佛，见证着此地逾千年的历史文脉，也是青年文化导览的标志性起点。",
        highlights: ["水中对称构图的白金泰式建筑美学", "千年陀罗钵地艺术风格帕那波迪佛像", "四大文化街区漫步路线的起点地标"]
      },
      "old-bus-station": {
        name: "老汽车站街区（第八社区）",
        subtitle: "复古橙色巴士记忆与三脉融合百年木屋",
        districtName: "创意老城街区",
        category: "老城与传统社区",
        time: "晨间早市最热闹 06:00 – 11:00",
        shortDesc: "昔日帕那尼空最繁华的交通与商贸中心，至今保留着双层木构老商铺、中泰招牌与淳朴人情味。",
        story: "第八社区又称老汽车站市场，曾是橙色老巴士南来北往的城市枢纽。尽管时代变迁，这里的双层木屋骑楼与中泰双语招牌依然完整保留着小城旧时光，并逐步发展为创意社区市集。",
        highlights: ["保存完好的双层木构商铺与中泰双语招牌", "承载橙色老巴士与怀旧车票的城市记忆", "感受原汁原味的泰国小城慢生活"]
      },
      "oldtown-street-art": {
        name: "老城活态街头壁画巷",
        subtitle: "画中真人店主依然在壁画旁微笑迎客的温暖街区",
        districtName: "创意老城街区",
        category: "当代社区艺术",
        time: "全天免费参观",
        shortDesc: "将真实街坊与老字号店主画上老墙的创意巷弄，让游客在打卡壁画的同时结识鲜活的当地人。",
        story: "帕那尼空老城壁画最动人之处在于“画中有真人”——每一幅画作都取材于社区真实商贩。最具人气的红门鸡饭阿姨壁画就在老店门旁，游客可以同时与壁画和笑盈盈的阿姨本人合影留念。",
        highlights: ["网红红门鸡饭阿姨真人同框壁画", "展现小城社区友善热情的人情温度", "步行数分钟即可串联美食与竹编街区"]
      },
      "engkor-street-mural": {
        name: "英歌舞文化街壁画",
        subtitle: "绘于木构老墙上的梁山一百零八好汉英姿",
        districtName: "英歌舞文化街",
        category: "非遗文化街",
        time: "全天开放",
        shortDesc: "帕那尼空英歌舞故事的视觉起点，在木质老墙上定格鲜艳脸谱、跃动舞步与竹编斗笠的和谐交融。",
        story: "漫步帕那尼空英歌舞文化街，古老木墙化作绚丽画布，描绘手持英歌槌凌空起舞的英歌好汉，与本地竹编斗笠相映成趣，诉说着自 1939 年以来潮汕文化与泰国小城的深厚情缘。",
        highlights: ["木构老墙上的巨幅英歌舞主题壁画", "致敬自 1939 年绵延至今的非遗信仰", "文旅达人与青年创作者必拍打卡点"]
      },
      "boonnyawittayakarn-engkor": {
        name: "Boonnyawittayakarn 中学英歌博物馆",
        subtitle: "让百年英歌舞在青少年手中薪火相传的活态课堂",
        districtName: "英歌舞文化街",
        category: "校园非遗传承基地",
        time: "学校办公时间（建议提前预约）",
        shortDesc: "帕那尼空青年英歌队大本营，馆藏一百零八将脸谱头冠、服饰道具及赴中国广东普宁交流珍贵影像。",
        story: "在校方与地方非遗导师推动下，Boonnyawittayakarn 中学将英歌舞融入日常教学，设立校园博物馆、开设脸谱彩绘与击槌训练课，更独创晨间“英歌健身操”，并带领学生远赴广东普宁寻根交流。",
        highlights: ["梁山 108 好汉脸谱头冠与服饰主题展馆", "专业导师教授青年英歌彩绘与鼓点阵法", "与英歌故里中国广东普宁开展文化交流"]
      },
      "midautumn-lantern-street": {
        name: "中秋红灯笼街与先师庙",
        subtitle: "漫街红灯笼、醒狮金龙巡游与风雨无阻的英歌之夜",
        districtName: "英歌舞文化街",
        category: "传统节庆盛典",
        time: "年度大节（中秋节与春节）",
        shortDesc: "帕那尼空华裔社区最隆重的年度庆典，张灯结彩设桌拜月，伴随青年英歌队与发光金龙震撼巡游。",
        story: "每逢中秋与春节，帕那尼空主街挂满红彤彤的灯笼，家家户户精心布置拜月神坛。入夜后，画好威武脸谱的青年英歌队、醒狮与夜光金龙沿街起舞，即便细雨纷飞也挡不住满城热忱与信仰。",
        highlights: ["古韵浓郁的中秋红灯笼老街夜景", "近距离直击青年英歌演员幕后勾画脸谱", "发光金龙巡游与先师庙百年民俗祈福"]
      },
      "basketry-market-vilaiphan": {
        name: "竹编市集与 Vilaiphan 竹艺老店",
        subtitle: "坐落于帕那尼空市中心的竹编手工艺王国",
        districtName: "竹编工艺市集",
        category: "非遗手工艺市集",
        time: "每日 08:30 – 17:30",
        shortDesc: "汇聚全球少见的丰富竹编制品，从传统生活器皿、竹编帽到现代家居摆件应有尽有。",
        story: "沿竹编市集主街而行，老字号 Vilaiphan 等店铺内从地面到天花板堆满手工竹编、藤编与草编佳作，既是挑选伴手礼的天堂，也是一座散发自然竹香的活态工艺博物馆。",
        highlights: ["一条街览尽数百款纯手工竹编好物", "复古绿棚老字号门面极富摄影质感", "消费直接支持帕那尼空本土手工艺人"]
      },
      "bamboo-craft-center": {
        name: "帕那尼空竹编工艺促进中心",
        subtitle: "专访 Komkrit 先生、阿妈们现场编织实景与赴山东参展精品诞生地",
        districtName: "竹编工艺市集",
        category: "非遗工坊与大师中心",
        time: "周一至周六 09:00 – 16:30",
        shortDesc: "泰国皇家手工艺体系成员工坊，每天可见社区阿妈们围坐劈篾编织，收录青年团队专访 Komkrit 先生的深度实拍。",
        story: "帕那尼空竹编工艺促进中心始于 1977 年，是保护与传承精细竹编艺术的核心基地。宽敞通风的木构凉亭内，社区阿妈们日复一日手工劈篾编织。团队在此专访了中心代表 Komkrit Boriboon 先生，并甄选四件国宝级弹花纹竹编手包赴中国山东德州参加国际交流周，吸引超千名中国观众驻足赞叹。",
        highlights: ["独家专访 Komkrit 先生及阿妈们现场手工编织实录", "近赏大师级弹花纹手包与巨型竹编金色麒麟", "远赴中国山东国际展的四件臻品诞生地"],
        extraImages: [
          { src: "assets/images/spot8-komkrit-interview.jpg", caption: "青年团队在竹编工艺促进中心专访 Komkrit Boriboon 先生" },
          { src: "assets/images/spot8-mothers-weaving.jpg", caption: "社区匠人阿妈在工坊内全神贯注手工编织细竹篾" },
          { src: "assets/images/spot8-mothers-group.jpg", caption: "木构工坊凉亭内阿妈们围坐编织的真实日常场景" },
          { src: "assets/images/spot8-komkrit-bag.jpg", caption: "Komkrit 先生展示并讲解帕那尼空弹花纹竹编手包的精湛工艺" }
        ]
      },
      "tesaban3-youth-craft": {
        name: "第三市政学校青少年竹编研学基地",
        subtitle: "将细竹篾技艺从老师傅手中传递至年轻一代",
        districtName: "竹编工艺市集",
        category: "青少年非遗传承",
        time: "学期制非遗研学课程",
        shortDesc: "瓦阁乔第三市政学校携手社区匠人培养青少年竹编技能，共创贴合现代审美的便携竹艺纪念品。",
        story: "非遗永续的关键在于青年接班人。瓦阁乔第三市政学校与竹编促进中心紧密合作，指导中小学生学习劈篾、基础花纹编织与便携文创小品设计，让百年竹艺焕发青春活力。",
        highlights: ["资深竹编匠人与教师联合手把手教学", "研发便携型现代竹编文创伴手礼", "培育帕那尼空新一代非遗工艺传承人"]
      },
      "khaomankai-shrine": {
        name: "古庙旁红门海南鸡饭",
        subtitle: "飘香逾 70 载的老市场传奇，紧邻网红红门壁画",
        districtName: "帕那寻味美食",
        category: "老字号传奇美食",
        time: "清晨至午间（建议早到以免售罄）",
        shortDesc: "油香粒粒分明的鸡油饭、鲜嫩白切鸡配祖传姜蓉豆酱，以及老市场最温暖的招牌笑容。",
        story: "藏身老城古庙旁的这家七十年鸡饭老摊，是 PhanatVibes 爆款短视频《这家店开了多少年？》的主角，全网播放量破 1.4 万次。鸡肉嫩滑、酱汁浓郁，更能在品尝美食后与红门壁画上的阿姨本人热情合影。",
        highlights: ["粒粒喷香鸡油饭配祖传姜蓉豆酱", "与红门街头壁画上的真实店主阿姨合影", "PhanatVibes 最高人气探店短视频同款"]
      },
      "namthai-kolin-coffee": {
        name: "Nam Thai (80年) & Ko Lin 古早咖啡馆",
        subtitle: "晨间老茶室、古早咖啡、半熟温泉蛋与怀旧电影时光",
        districtName: "帕那寻味美食",
        category: "古早咖啡馆",
        time: "05:30 – 14:00",
        shortDesc: "两家延续数十年的怀旧茶室，保留木构杂货铺与老电影海报墙，体验最地道的帕那早茶文化。",
        story: "想真正融入帕那尼空，清晨不妨走进已营业 80 年的 Nam Thai 古早咖啡杂货店，或来到挂满复古泰国电影海报的 Ko Lin 咖啡馆，点一杯醇厚古早泰茶配油条与半熟温泉蛋，听老街坊闲话家常。",
        highlights: ["Nam Thai：营业 80 载的木屋古早咖啡杂货铺", "Ko Lin：经典老电影海报墙与招牌半熟温泉蛋", "沉浸式体验泰国小城晨间慢茶室文化"]
      },
      "jeckuan-jetiang-food": {
        name: "杰旺叉烧烩面 • 帕那猪血汤 • 济典蚝烙",
        subtitle: "三大人气老字号集结：举轮烩面、清甜古法猪血汤与铁锅酥脆蚝烙",
        districtName: "帕那寻味美食",
        category: "寻味传奇名店",
        time: "清晨至午后（部分营业至晚间）",
        shortDesc: "青年团队实地严选的三大口碑老店：炭烤叉烧举轮烩面、近万播放量的老汤猪血汤与外酥里嫩铁锅蚝烙。",
        story: "除了红面老挝汤等三脉古法名菜，帕那尼空更以硬核小吃名店闻名：杰旺店的炭烤叉烧脆皮烧肉与锅气十足的“举轮烩面”、高汤清甜圈粉无数的帕那猪血汤，以及世代传承铁锅快炒的济典酥脆蚝烙。",
        highlights: ["杰旺老店：炭烤叉烧烧肉与招牌举轮烩面", "帕那猪血汤：古法清甜高汤配料十足", "济典蚝烙：传统铁锅大火现煎外酥里嫩"]
      }
    }
  };

  const CULINARY_TR = {
    en: [
      { name: "Red-Door Shrine Chicken Rice", tag: "Heritage Shop", era: "70+ Years", signature: "Tender poached chicken & heirloom ginger-bean sauce", note: "Right beside the iconic red-door mural; 11,100+ reel views" },
      { name: "Nam Thai Vintage Coffee (80 Yrs)", tag: "Vintage Coffee", era: "80+ Years", signature: "Traditional Thai coffee, soft-boiled eggs & retro grocery", note: "Run by Hia Daeng with original Thai–Chinese wooden signage" },
      { name: "Ko Lin Coffee & Soft-Boiled Eggs", tag: "Vintage Coffee", era: "Beloved Kopitiam", signature: "Vintage coffee, Ovaltine, crispy dough sticks & soft eggs", note: "Famous for classic Thai movie poster walls & warm morning vibes" },
      { name: "Jek Uan Roast Pork & Crispy Pork", tag: "Heritage Shop", era: "Generational Favorite", signature: "Charcoal-roasted red pork, crispy pork & Rad Na Yok Lor", note: "Origin of the signature wok-fried 'Rad Na Yok Lor' noodle dish" },
      { name: "Khon Phanat Pork Blood Soup", tag: "Heritage Shop", era: "Heirloom Broth", signature: "Clear aromatic pork blood & offal soup, rich traditional flavor", note: "Top 5 viral PhanatVibes reel with nearly 10,000 IG views" },
      { name: "Je Tiang Crispy Oyster Omelet", tag: "Heritage Shop", era: "Traditional Wok", signature: "Crispy-outside, tender-inside sizzling oyster omelet", note: "Generational sizzling wok craft cherished by Phanat locals" },
      { name: "Tri-Cultural Heritage Table (Thai • Chinese • Lao)", tag: "Tri-Cultural Cuisine", era: "Century-Old Legacy", signature: "Mee Daeng Kaeng Lao • Tue Kha Tang • Traditional Sweets", note: "Home to over 50 renowned traditional Chinese banquet caterers" }
    ],
    zh: [
      { name: "古庙旁红门海南鸡饭", tag: "百年老字号", era: "传承逾 70 年", signature: "鲜嫩白切鸡油饭配祖传姜蓉豆酱", note: "紧邻网红红门壁画，单条探店视频播放量超 11,100 次" },
      { name: "Nam Thai 80 年古早咖啡馆", tag: "古早咖啡馆", era: "营业逾 80 年", signature: "古早泰式咖啡、半熟温泉蛋与木屋怀旧杂货", note: "店主红哥悉心保留中泰双语老木招牌与旧日陈设" },
      { name: "Ko Lin 古早咖啡与温泉蛋", tag: "古早咖啡馆", era: "国民老茶室", signature: "古早咖啡、阿华田、现炸油条与半熟温泉蛋", note: "满墙复古泰国电影海报与温暖的街坊晨间氛围" },
      { name: "杰旺叉烧脆皮烧肉", tag: "百年老字号", era: "世代人气名店", signature: "炭烤蜜汁叉烧烧肉与招牌“举轮烩面”", note: "独创锅气满满的“举轮烩面”与秘制卤汁" },
      { name: "帕那古法猪血汤", tag: "百年老字号", era: "传统清甜老汤", signature: "配料丰盛的古法猪血汤，汤头鲜醇清甜", note: "PhanatVibes 热门前五短视频，IG 播放量近万次" },
      { name: "济典传统铁锅蚝烙", tag: "百年老字号", era: "古法铁锅现煎", signature: "外酥里嫩、鲜香四溢的传统铁锅蚝烙", note: "传承世代火候秘诀的帕那尼空街头人气美味" },
      { name: "泰中老三脉融合古法名菜", tag: "三脉融合美食", era: "百年饮食瑰宝", signature: "红面老挝汤 • 潮汕猪脚冻 • 传统古早糕点", note: "全城更汇聚 50 余家享誉春武里的传统中式宴席世家" }
    ]
  };

  const REPORTS_TR = {
    en: {
      "field-1": {
        badge: "Field Report #1 / 2026",
        date: "Saturday, 5 September 2026",
        timeRange: "08:30 – 16:30",
        title: "Physical Survey & Deep Community Documentation Across All 4 Districts",
        subtitle: "Mapping cultural walking routes, capturing 400+ high-res photographs, and verifying authentic local narratives.",
        participants: "11 participants: research team, media producers, school representatives & community elders",
        locations: [
          "Ho Phra Phanat Bodi & Old Bus Station quarter (Community 8)",
          "Historic eateries & traditional wooden shophouse lanes",
          "Bamboo Basketry Market & Bamboo Basketry Promotion Center",
          "Boonnyawittayakarn School (Engkor Museum & training pavilion)"
        ],
        objectives: [
          "Survey physical landmarks and select key filming locations across all 4 cultural districts",
          "Record oral histories from local artisans, shopkeepers, and lead educators",
          "Capture high-resolution archival photography and draft Storyboard v1"
        ],
        keyFindings: [
          { area: "Old Town & Old Bus Station", finding: "While the physical bus station has faded with changing times, community memory lives strongly through wooden shophouses and real-person street art—guiding our shift toward a 'Living Old Town' narrative." },
          { area: "Culinary Trail & Tri-Cultural Food", finding: "Several rare fusion recipes are fading, yet 50-to-80-year-old heritage eateries remain community anchors—so we paired legendary shop stories with tri-cultural food history." },
          { area: "Bamboo Basketry Market", finding: "The Bamboo Basketry Promotion Center showcases extraordinary royal-patronage mastery, forming a clear storytelling arc from local shops and Tesaban 3 School to senior artisans." },
          { area: "Engkor Cultural Street", finding: "Boonnyawittayakarn School offers strong institutional backing where students articulate Engkor’s heritage with pride under local masters’ guidance." }
        ],
        outcomes: [
          "Archived ~400 high-resolution photographs and foundational video footage",
          "Produced Storyboard drafts and released initial PhanatVibes EP.1–2 episodes",
          "Built school partnerships with Boonnyawittayakarn, Huathanonwittaya & Tesaban 3 Schools"
        ],
        galleryCaptions: [
          "Research and SEED Thailand youth team at Ho Phra Phanat Bodi",
          "Visiting the Engkor Museum and discussing preservation with Boonnyawittayakarn School leadership",
          "Documenting live kitchens and interviewing heritage shopkeepers"
        ]
      },
      "field-2": {
        badge: "Field Report #2 / 2026",
        date: "24 – 25 September 2026",
        timeRange: "Online Workshop & Fieldwork 04:15 – 21:00",
        title: "Youth Cultural Communicators: Dawn Market, 6 Legendary Eateries & Mid-Autumn Engkor Night",
        subtitle: "30 local youth filmed across 17 inspiring hours—from 4:15 AM morning markets to rain-soaked Mid-Autumn parades.",
        participants: "10 Boonnyawittayakarn students • 20 Huathanonwittaya students • 14 SEED Thailand staff",
        locations: [
          "Phanat Nikhom dawn fresh market & heritage wooden lanes",
          "6 legendary eateries (Red-Door Chicken Rice, Nam Thai 80 Yrs, Ko Lin, Jek Uan, Khon Phanat Soup, Je Tiang)",
          "Youth storytelling workshop & 1-minute vertical reel showcase",
          "Mid-Autumn Festival lantern street & Engkor backstage preparation"
        ],
        objectives: [
          "Train local youth in cultural storytelling, mobile filming, and respectful community interviewing ethics",
          "Film morning market life, 'Tastes of Memory' heritage eateries, and Mid-Autumn Engkor celebrations",
          "Host a 1-minute vertical short-video contest empowering Gen Z youth to narrate their hometown"
        ],
        keyFindings: [
          { area: "Voices of 6 Heritage Shopkeepers", finding: "All six shop owners warmly shared founding stories, secret recipes, and neighborhood bonds—helping youth document the origins of 'Rad Na Yok Lor' and morning soft-boiled eggs." },
          { area: "Engkor Devotion in the Rain", finding: "Despite continuous evening rain, residents and the Engkor troupe carried on Mid-Autumn rituals and parades wholeheartedly, teaching youth agile documentary filming." },
          { area: "Gen Z Cultural Storytelling", finding: "Playful formats like 'How Old Is This Shop?' and local dialect challenges dramatically increased audience engagement and real travel interest." }
        ],
        outcomes: [
          "Captured 40 vertical short-video clips, 10 horizontal videos, and a structured artisan/shop database",
          "Produced proud hometown short films created directly by Phanat Nikhom students",
          "Generated the project’s highest-performing viral Reels on Instagram and TikTok"
        ],
        galleryCaptions: [
          "Group photo of Phanat Nikhom kids, students, teachers & SEED Thailand in the workshop hall",
          "Youth briefing session planning storytelling across the 4 cultural capitals",
          "Local youth tasting and interviewing the auntie at Red-Door Shrine Chicken Rice",
          "Backstage documentation of youth Engkor warrior face-painting"
        ]
      },
      "field-shandong": {
        badge: "International Showcase",
        date: "9 – 21 November 2026",
        timeRange: "Phanat Nikhom ↔ Dezhou, Shandong, China",
        title: "Bringing Phanat Nikhom Bamboo Basketry to Shandong, China & Launching REDnote",
        subtitle: "Four masterpiece bamboo handbags captivated 1,000+ international visitors, returned safely intact, and sparked community debriefs.",
        participants: "Lead area researcher, SEED Thailand 4-region youth delegates, Khun Komkrit Boriboon & center artisans",
        locations: [
          "Bamboo Basketry Promotion Center, Phanat Nikhom (Handover Nov 9 & Return Nov 21, 2026)",
          "Dezhou International Convention Center, Shandong, China (Nov 11–15, 2026)",
          "Trilingual digital channel @PhanatVibes on REDnote (Xiaohongshu)"
        ],
        objectives: [
          "Receive 4 masterpiece woven bamboo handbags (Pikul, Pikul Ruang, oval & contemporary designs) with oral history interviews",
          "Host a Live Showcase booth at Yellow River–Mekong River Exchange Week 2026 and deliver a youth cultural speech",
          "Launch trilingual (TH–EN–ZH) outreach on REDnote and bring market feedback back to local artisans"
        ],
        keyFindings: [
          { area: "International Visitor Enthusiasm", finding: "Over 1,000 Chinese visitors marveled at the Pikul weave precision, asking deeply about its heritage, weaving hours, and portable souvenir editions." },
          { area: "Museum-Grade Piece Stewardship", finding: "Custom rigid transport cases and strict handover logs ensured all 4 one-of-a-kind masterpieces returned to the center in 100% pristine condition." },
          { area: "Expanding Youth Craft Capacity", finding: "Post-trip debriefs with Khun Komkrit and 6 artisans identified opportunities for portable gift lines and expanded youth training at Tesaban 3 School." }
        ],
        outcomes: [
          "Launched official @PhanatVibes account on REDnote with TH–EN–ZH cultural infographics",
          "Elevated Phanat Nikhom bamboo craftsmanship on the Thai–Chinese cultural exchange stage",
          "Formulated practical pathways for cultural business matching and contemporary souvenir design"
        ],
        galleryCaptions: [
          "Phanat Nikhom bamboo handbag showcase booth at Yellow River–Mekong River Exchange Week 2026 in Shandong",
          "SEED Thailand youth delegate presenting the fine Pikul woven bamboo handbag to Chinese visitors",
          "Sharing trilingual brochures and QR stories of Phanat Nikhom basketry in Shandong",
          "Close-up of masterpiece Phanat Nikhom Pikul woven bamboo handbags exhibited abroad"
        ]
      },
      "field-learning-loop": {
        badge: "Learning Loop & Public Impact",
        date: "August – December 2026",
        timeRange: "Learning Loops 1–2 & Cross-Platform Summary",
        title: "Community Elder Verification (Learning Loop) & Public Cultural Media Impact",
        subtitle: "Every story reviewed and verified by local experts before reaching 166,917+ cumulative views across social platforms.",
        participants: "10 core team members • 14+ community elders & lead teachers • 20+ youth storytellers",
        locations: [
          "Hybrid Learning Loop validation sessions (Boonnyawittayakarn School & Zoom)",
          "Public channels: Instagram • Facebook • TikTok • REDnote"
        ],
        objectives: [
          "Verify historical accuracy, Teochew culinary names, and Engkor terminology with community elders prior to release",
          "Analyze public response to tailor engaging, respectful cultural content for Gen Z and travelers"
        ],
        keyFindings: [
          { area: "Cultural Accuracy & Respect", finding: "On Nov 26, 2026, local experts and school leaders validated all food and Engkor video scripts for historical integrity and provided insights for upcoming episodes." },
          { area: "Cross-Platform Audience Impact", finding: "Across 52 published works (Aug–Nov 2026), content reached 166,917 views (Instagram 144,098 • TikTok 13,010 • Facebook 9,809), led by heritage eateries and local dialect games." },
          { area: "Next Chapter for Local Youth", finding: "Advancing into in-depth Pikul weaving documentaries, full Engkor training features, and self-sustaining youth-led Cultural Trails." }
        ],
        outcomes: [
          "52 public creative works generating 166,917 views, 3,884 likes, and 996 shares",
          "100% passed community Learning Loop accuracy validation across both rounds",
          "Forged lasting collaboration among youth, artisans, schools, and cultural economy partners"
        ],
        galleryCaptions: [
          "Youth cultural communicators blending Gen Z energy with deep heritage knowledge",
          "SEED Thailand youth network sharing Phanat Nikhom’s charm with wider audiences",
          "Collaborating closely with local shopkeepers to honor authentic community voices"
        ]
      }
    },

    zh: {
      "field-1": {
        badge: "实地调研报告 第1次/2026",
        date: "2026年9月5日（星期六）",
        timeRange: "08:30 – 16:30",
        title: "四大文化街区空间踏勘与社区深度采风",
        subtitle: "规划城市文化漫步路线、拍摄 400+ 张高清实景照片，还原帕那尼空真实社区脉络。",
        participants: "研究团队、影像制作团队、校方代表及社区耆老共 11 人",
        locations: [
          "帕那波迪佛阁与第八社区老汽车站街区",
          "历史老字号食肆与木构老商铺街巷",
          "竹编工艺市集与帕那尼空竹编工艺促进中心",
          "Boonnyawittayakarn 中学（英歌博物馆与训练场）"
        ],
        objectives: [
          "实地踏勘四大目标文化街区环境并确定重点取景坐标",
          "访谈社区非遗传承人、老字号店主与骨干教师，采集口述历史",
          "拍摄高质量文化档案照片并拟定创意脚本初稿"
        ],
        keyFindings: [
          { area: "创意老城与老汽车站", finding: "原老汽车站随时代演变已转为社区记忆，团队顺势将叙事拓展为“活态老城全景”与真人壁画故事，更具感染力。" },
          { area: "帕那寻味与三脉美食", finding: "部分传统古法融合菜肴渐趋稀少，但 50–80 年老字号食肆仍是街区灵魂，因此将老店传奇与三脉饮食源流结合呈现。" },
          { area: "竹编工艺市集", finding: "竹编工艺促进中心完整呈现大师级匠心，明确了“市集商铺—第三市政学校—促进中心”三层叙事脉络。" },
          { area: "英歌舞文化街", finding: "Boonnyawittayakarn 中学给予全力支持，学生在本地非遗导师指导下对英歌舞底蕴如数家珍。" }
        ],
        outcomes: [
          "采集约 400 张高清摄影素材及首轮视频影像档案",
          "完成脚本框架并发布首批作品 PhanatVibes EP.1–2",
          "与 Boonnyawittayakarn 中学、Huathanonwittaya 中学及第三市政学校建立联动机制"
        ],
        galleryCaptions: [
          "调研团队与 SEED Thailand 青年在帕那波迪佛阁合影",
          "参观校园英歌博物馆并与 Boonnyawittayakarn 中学校方共商传承方案",
          "深入老字号后厨实拍并访谈社区饮食传承人"
        ]
      },
      "field-2": {
        badge: "实地调研报告 第2次/2026",
        date: "2026年9月24日 – 25日",
        timeRange: "线上工作坊 & 实地采风 04:15 – 21:00",
        title: "青年文化传播行动：清晨早市、六大传奇老店与中秋英歌之夜",
        subtitle: "30 名本地青年历时 17 小时一线跟拍，从凌晨四点早市直至雨夜中秋英歌巡游。",
        participants: "Boonnyawittayakarn 中学 10 人 • Huathanonwittaya 中学 20 人 • SEED Thailand 团队 14 人",
        locations: [
          "帕那尼空早市与老城木屋街区",
          "六大传奇老店（红门鸡饭、Nam Thai 80年咖啡、Ko Lin 咖啡、杰旺老店、帕那猪血汤、济典蚝烙）",
          "青年叙事工作坊与 1 分钟竖屏短视频创作赛",
          "中秋灯会文化街及英歌队幕后化妆彩排点"
        ],
        objectives: [
          "为本地青少年培训文化叙事、移动端拍摄及尊重社区受访者的伦理规范",
          "实地拍摄清晨早市、“记忆中的味道”老字号及中秋英歌节庆实况",
          "举办 1 分钟竖屏短视频比赛，鼓励 Z 世代青年用自己的视角讲述家乡"
        ],
        keyFindings: [
          { area: "六大老字号店主的温情故事", finding: "六家老店店主热情分享创业历程与拿手秘方，让青少年深入记录下“举轮烩面”与晨间温泉蛋背后的社区情感。" },
          { area: "风雨无阻的中秋英歌信仰", finding: "即便傍晚细雨连绵，街坊与英歌队依然全情投入拜月与巡游，让青年团队收获了宝贵的临场纪实拍摄经验。" },
          { area: "Z 世代年轻化文化表达", finding: "采用“猜猜老店开了几年”与帕那方言挑战等轻快互动形式，显著激发了外地年轻网友实地打卡的兴趣。" }
        ],
        outcomes: [
          "产出 40 条竖屏短视频素材、10 条横屏纪录片段及社区老店/匠人资料库",
          "诞生多部由帕那尼空中学生亲手创作的家乡骄傲短片",
          "打造出项目在 Instagram 与 TikTok 互动量最高的爆款文化内容"
        ],
        galleryCaptions: [
          "帕那尼空青少年、学生、教师与 SEED Thailand 团队在工作坊会议厅大合影",
          "围绕四大文化资本展开的青年拍摄策划研讨现场",
          "当地中学生走进红门鸡饭老店品尝并采访店主阿姨",
          "记录青少年英歌演员登台前勾画传统脸谱的幕后瞬间"
        ]
      },
      "field-shandong": {
        badge: "国际文化交流专案",
        date: "2026年11月9日 – 21日",
        timeRange: "泰国帕那尼空 ↔ 中国山东德州",
        title: "帕那尼空非遗竹编惊艳亮相中国山东并正式入驻小红书",
        subtitle: "携四件大师级竹编手包亮相国际交流周吸引超千名观众，全部完好归还并开展社区复盘。",
        participants: "区域首席研究员、SEED Thailand 四区青年代表、Komkrit Boriboon 先生及中心匠人",
        locations: [
          "帕那尼空竹编工艺促进中心（11月9日交接 & 11月21日完好归还）",
          "中国山东省德州市国际会展中心（11月11日–15日）",
          "中泰英三语数字平台小红书（REDnote）官方账号 @PhanatVibes"
        ],
        objectives: [
          "承接四件大师级细竹编手包（弹花纹、落花纹、椭圆款及当代创新款）并录制皇家工艺传承访谈",
          "在 2026 黄河—湄公河交流周设立活态展位并发表青年文化交流演讲",
          "上线小红书三语文化账号，将国际市场反响带回社区共谋发展"
        ],
        keyFindings: [
          { area: "中国观众的高度赞誉", finding: "逾千名中国参观者对弹花纹竹编的极细工艺赞不绝口，深入询问编织耗时与历史，并对便携伴手礼表现出浓厚兴趣。" },
          { area: "国宝级展品全流程守护", finding: "团队定制硬质护箱并实行严格交接登记，四件孤品级竹编手包最终 100% 完好无损归还促进中心。" },
          { area: "青年工艺产能升级契机", finding: "与 Komkrit 先生及六位匠人复盘后，确立了开发轻巧伴手礼及扩大第三市政学校青年培训的长期方向。" }
        ],
        outcomes: [
          "正式开通小红书 @PhanatVibes 官方账号并发布泰中英三语文化图鉴",
          "在中泰文化交流国际舞台上显著提升了帕那尼空非遗竹编知名度",
          "形成面向文化商贸对接与现代文创开发的可落地建议方案"
        ],
        galleryCaptions: [
          "2026 山东黄河—湄公河交流周上的帕那尼空竹编手包展位",
          "SEED Thailand 青年代表向中国参观者手举展示帕那尼空弹花纹竹编手包",
          "现场通过三语折页与二维码向国际观众讲述帕那尼空竹编故事",
          "远赴中国参展的大师级帕那尼空细竹编手包工艺特写"
        ]
      },
      "field-learning-loop": {
        badge: "社区核验与传播成果",
        date: "2026年8月 – 12月",
        timeRange: "第1–2轮 Learning Loop 核验 & 全平台传播总结",
        title: "社区耆老内容把关（Learning Loop）与全平台文化传播成果",
        subtitle: "每条故事均经地方非遗专家与教师核验，跨平台累计收获 166,917+ 次观看。",
        participants: "核心工作团队 10 人 • 社区耆老与骨干教师 14+ 位 • 青年文化传播者 20+ 人",
        locations: [
          "线上线下融合 Learning Loop 核验会（Boonnyawittayakarn 中学 & Zoom）",
          "公开传播矩阵：Instagram • Facebook • TikTok • 小红书 (REDnote)"
        ],
        objectives: [
          "发布前由地方文化专家逐一核验历史年份、潮汕美食名称及英歌舞专业术语",
          "分析公众互动趋势，持续优化兼具文化深度与年轻吸引力的优质内容"
        ],
        keyFindings: [
          { area: "严谨核验与尊重本土", finding: "2026年11月26日，地方文化专家与校方负责人全面审校并认可美食与英歌舞系列脚本，确保内容真实且饱含敬意。" },
          { area: "跨平台高热度传播", finding: "8–11 月发布的 52 部作品累计播放 166,917 次（Instagram 144,098 • TikTok 13,010 • Facebook 9,809），老字号探店与方言挑战转发率居首。" },
          { area: "青年自主传承新篇章", finding: "持续推进弹花纹竹编工艺深拍、英歌训练纪实及由本地青年自主运营的文化漫步导览路线。" }
        ],
        outcomes: [
          "52 部公开文化作品累计 166,917 次播放、3,884 次点赞与 996 次转发",
          "前两轮全部内容 100% 通过社区专家 Learning Loop 准确性核验",
          "凝聚起青少年、匠人、学校与文化经济共建方的长效协作网络"
        ],
        galleryCaptions: [
          "青年文化传播者将年轻创意与深厚本土底蕴巧妙融合",
          "SEED Thailand 青年网络让更多人看见帕那尼空的迷人魅力",
          "与社区老店深入合作，真诚尊重并还原地方原声故事"
        ]
      }
    }
  };

  const QUIZ_TR = {
    en: [
      {
        q: "How many legendary heroes are portrayed in Phanat Nikhom’s ‘Engkor’ dance, and in what year did it first appear in town?",
        options: ["108 Heroes of Mount Liang • Since 1939", "36 Generals of the Three Kingdoms • Since 1967", "72 Southern Warriors • Since 1907", "8 Immortals Crossing the Sea • Since 1952"],
        district: "Engkor Cultural Street",
        explain: "Correct! Phanat Nikhom’s Engkor portrays the 108 heroes of Mount Liang, first performed in 1939 at Sian Sue Shrine and actively taught today at Boonnyawittayakarn School."
      },
      {
        q: "Which ancestral community settled in Phanat Nikhom during the Rama III era and laid the foundation for its world-famous bamboo basketry?",
        options: ["Mon of Phra Pradaeng", "Lao Wiang Artisans", "Chong of Chanthaburi", "Tai Yai Artisans"],
        district: "Bamboo Basketry Market",
        explain: "Spot on! Lao Wiang settlers brought bamboo weaving skills during the Rama III era—evolving everyday fishing traps into the world-renowned Pikul and star-weave masterpieces."
      },
      {
        q: "Which signature dishes showcase Phanat Nikhom’s unique ‘Tri-Cultural’ (Thai–Chinese–Lao) culinary heritage?",
        options: ["Khao Soi & Nam Prik Noom", "Mee Daeng Kaeng Lao (Red Noodles with Lao Soup) & Tue Kha Tang", "Southern Sour Curry & Khao Yam", "Luang Prabang Som Tum & Isan Sausage"],
        district: "Phanat Culinary Trail",
        explain: "Yes! ‘Mee Daeng Kaeng Lao’ marries Chinese red egg noodles with Lao bamboo-shoot soup, alongside Teochew pork terrine (Tue Kha Tang) and 50+ legendary Chinese banquet caterers."
      },
      {
        q: "What is the name of Hia Daeng’s iconic wooden vintage coffee house that has served Phanat Nikhom for over 80 years?",
        options: ["Nam Thai Vintage Coffee", "Rung Rueang Kopitiam", "Saeng Thong Phanat", "Chonburi Old Cafe"],
        district: "Phanat Culinary Trail",
        explain: "Nailed it! Nam Thai Vintage Coffee—run by Khun Charoen (Hia Daeng)—has preserved its wooden storefront and 80-year kopitiam heritage alongside Ko Lin Coffee."
      },
      {
        q: "Which nostalgic emblem of the Old Bus Station quarter (Community 8) inspired PhanatVibes’ Creative Old Town souvenir concept?",
        options: ["Phanat Canal Longtail Boat", "Vintage Orange Bus & Retro Paper Tickets", "King Rama V Electric Tram", "Chonburi Logging Elephant"],
        district: "Creative Old Town",
        explain: "True Phanat expert! The iconic orange bus and paper bus tickets of Community 8 inspired the ‘Phanat Bus Station Nostalgia Set’."
      }
    ],
    zh: [
      {
        q: "帕那尼空著名的“英歌舞”演绎的是多少位传奇好汉的故事？最早于哪一年出现在帕那尼空？",
        options: ["梁山 108 好汉 • 始于 1939 年", "三国 36 名将 • 始于 1967 年", "岭南 72 侠客 • 始于 1907 年", "八仙过海 • 始于 1952 年"],
        district: "英歌舞文化街",
        explain: "回答正确！帕那尼空英歌舞取材自《水浒传》梁山 108 好汉，1939 年首演于先师庙，如今在 Boonnyawittayakarn 中学代代相传。"
      },
      {
        q: "帕那尼空享誉世界的细竹编工艺，最早是由拉玛三世时期定居于此的哪一族群奠定基础的？",
        options: ["帕巴铃孟族", "老挝万象族群 (Lao Wiang)", "尖竹汶崇族", "泰雅族群"],
        district: "竹编工艺市集",
        explain: "太棒了！拉玛三世时期迁居于此的老挝万象先民以本地竹子编织渔具与日用品，逐步演进为闻名国际的弹花纹（Pikul）与专利星纹工艺。"
      },
      {
        q: "以下哪组代表性菜肴体现了帕那尼空独特的“泰、中、老三脉融合”饮食文化？",
        options: ["泰北咖喱面与青椒酱", "红面老挝汤 (Mee Daeng Kaeng Lao) 与潮汕猪脚冻", "泰南黄咖喱与香草拌饭", "琅勃拉邦青木瓜沙拉与东北香肠"],
        district: "帕那寻味美食",
        explain: "没错！“红面老挝汤”巧妙结合中式红面与老挝竹笋汤，再配上潮汕古法猪脚冻及 50 余家传统中式宴席，堪称多元融合典范。"
      },
      {
        q: "由红哥经营、至今已陪伴帕那尼空逾 80 年并保留木屋老招牌的古早咖啡馆叫什么名字？",
        options: ["Nam Thai (นำไทย) 古早咖啡馆", "Rung Rueang 咖啡室", "Saeng Thong 帕那茶室", "春武里怀旧咖啡"],
        district: "帕那寻味美食",
        explain: "答对了！已开业逾 80 年的 Nam Thai 古早咖啡馆与 Ko Lin 咖啡馆齐名，是体验帕那尼空晨间茶室文化的必去老店。"
      },
      {
        q: "第八社区“老汽车站街区”最具代表性、并被转化为创意老城文创灵感的怀旧符号是什么？",
        options: ["帕那运河长尾船", "复古橙色巴士与老式纸质车票", "拉玛五世有轨电车", "春武里运木大象"],
        district: "创意老城街区",
        explain: "真正的帕那尼空文化通！第八社区的复古橙色巴士与怀旧车票承载了小城共同记忆，也催生了老车站怀旧文创系列。"
      }
    ]
  };

  const REELS_TR = {
    en: {
      "reel-1": { ep: "REEL 01 • TOWN INTRO", title: "PhanatVibes EP.1: Meet Phanat Nikhom Through Youth Eyes", desc: "Explore the old town charm, community warmth, and all 4 living cultural districts with our youth storytellers.", badge: "Town Overview" },
      "reel-2": { ep: "REEL 02 • VIRAL FOODIE", title: "How Old Is This Shop? Khon Phanat Heritage Pork Blood Soup", desc: "Local youth taste-test and interview a beloved heritage eatery—9,990+ views on Instagram.", badge: "9,990+ IG Views" },
      "reel-3": { ep: "REEL 03 • ENGKOR STREET", title: "Mid-Autumn Lanterns & Living Engkor Spirit", desc: "Step into glowing red lantern streets, rain-or-shine parades, and backstage youth Engkor face painting.", badge: "Living Heritage" },
      "reel-4": { ep: "REEL 04 • GEN Z FUN", title: "This or That! Which Phanat Nikhom Delicacy Wins?", desc: "A playful Gen Z foodie game introducing iconic local dishes and inspiring travelers to visit.", badge: "Gen Z Storytelling" }
    },
    zh: {
      "reel-1": { ep: "短片 01 • 初识帕那尼空", title: "PhanatVibes EP.1 跟随青年视角认识帕那尼空", desc: "与青年文化传播团队一起漫步老城、感受社区烟火与四大街区独特魅力。", badge: "城市全景短片" },
      "reel-2": { ep: "短片 02 • 爆款寻味", title: "这家老店开了多少年？帕那古法猪血汤", desc: "青年实地探店专访老字号，清甜老汤圈粉无数，IG 播放量超 9,990 次。", badge: "9,990+ 播放" },
      "reel-3": { ep: "短片 03 • 英歌舞文化街", title: "帕那尼空中秋灯会与热忱英歌舞之夜", desc: "直击雨中红灯笼老街、金龙巡游与青年演员幕后勾画英歌脸谱的震撼现场。", badge: "活态非遗传承" },
      "reel-4": { ep: "短片 04 • Z世代互动", title: "二选一挑战！帕那尼空美食青年最爱哪一道？", desc: "用轻松有趣的 Z 世代互动游戏带你种草帕那尼空必吃地道风味。", badge: "青年创意叙事" }
    }
  };

  const SOCIAL_TR = {
    en: [
      { title: "How Old Is This Shop? (Red-Door Shrine Chicken Rice)", views: "11,100+ Views" },
      { title: "Heritage Foodie Stop: Khon Phanat Pork Blood Soup", views: "9,990+ Views" },
      { title: "True Phanat Locals Must Know These Dialect Words!", views: "7,710+ Views" },
      { title: "PhanatVibes EP.2: Engkor Performing Arts at Boonnyawittayakarn", views: "Watch on Facebook Reel" }
    ],
    zh: [
      { title: "猜猜这家店开了多少年？（古庙旁红门鸡饭）", views: "11,100+ 播放" },
      { title: "帕那尼空宝藏老店：古法猪血汤探店", views: "9,990+ 播放" },
      { title: "真正的帕那本地人一定懂这些方言词！", views: "7,710+ 播放" },
      { title: "PhanatVibes EP.2 校园英歌舞非遗传承故事", views: "前往 Facebook 观看" }
    ]
  };

  const MEDIA_VIDEOS_TR = {
    en: {
      "vid-ep1": { districtTag: "Creative Old Town", title: "PhanatVibes EP.1: Meet Phanat Nikhom Through Youth Eyes", desc: "Exploring the old town, community life, and all 4 cultural districts with local youth communicators." },
      "vid-ep2": { districtTag: "Engkor Cultural Street", title: "PhanatVibes EP.2: Inside Engkor Heritage at Boonnyawittayakarn School", desc: "Touring the 108-hero mask museum and seeing how Engkor thrives among Phanat Nikhom students." },
      "vid-01": { districtTag: "Creative Old Town", title: "Phanat Nikhom: 20 Years Ago vs Today", desc: "Looking back at how old market lanes, wooden shophouses, and memories evolved across two generations." },
      "vid-02": { districtTag: "Phanat Culinary Trail", title: "How Old Is This Shop? Red-Door Shrine Chicken Rice", desc: "The 70-year-old chicken rice legend beside the red-door mural—over 11,100+ views on Instagram." },
      "vid-03": { districtTag: "Creative Old Town", title: "Do You Know These Words? Phanat Nikhom Dialect Edition", desc: "A fun introduction to local vocabulary celebrating Thai, Chinese, and Lao Wiang cultural roots." },
      "vid-04": { districtTag: "Phanat Culinary Trail", title: "How Old Is This Shop? Khon Phanat Pork Blood Soup", desc: "Youth foodies interview the owner behind the beloved heirloom broth—nearly 10,000 IG views." },
      "vid-05": { districtTag: "Engkor Cultural Street", title: "Mid-Autumn Festival & Engkor Devotion in Phanat Nikhom", desc: "Red lanterns in the rain, golden dragon parades, and youth Engkor face painting behind the scenes." },
      "vid-06": { districtTag: "Phanat Culinary Trail", title: "How Old Is This Shop? Jek Uan Roast Pork & Rad Na Yok Lor", desc: "Uncovering the story behind Phanat Nikhom’s famous 'Rad Na Yok Lor' and charcoal-roasted pork." },
      "vid-07": { districtTag: "Phanat Culinary Trail", title: "How to Eat Phanat Soft-Boiled Eggs Like a True Local", desc: "Morning seasoning secrets paired with vintage Thai coffee at Phanat’s classic kopitiams." },
      "vid-08": { districtTag: "Phanat Culinary Trail", title: "How Long Has This Kopitiam Been Open? 80-Year Coffee Legacy", desc: "Stepping back in time inside an 80-year-old vintage coffee house loved across generations." },
      "vid-09": { districtTag: "Phanat Culinary Trail", title: "Woke Up Late in Phanat Nikhom? Here’s What to Eat!", desc: "A youth-curated late-riser foodie guide covering savory and sweet favorites across town." },
      "vid-10": { districtTag: "Phanat Culinary Trail", title: "This or That! Phanat Nikhom Foodie Edition", desc: "A fast-paced Gen Z game spotlighting iconic Phanat Nikhom dishes to try in person." },
      "vid-12": { districtTag: "Engkor Cultural Street", title: "This or That! Backstage with the Youth Engkor Troupe", desc: "Playful moments with young Engkor performers picking their favorite local hometown treats." },
      "vid-21": { districtTag: "Creative Old Town", title: "Special Episode: Postcards of Memory from Phanat Nikhom", desc: "Heartfelt visual postcards capturing highlights from every corner of the four districts." },
      "vid-shandong": { districtTag: "Bamboo Basketry Market", title: "Phanat Nikhom Bamboo Basketry Goes Global in Shandong", desc: "Showcasing handcrafted Phanat Nikhom bamboo handbags at the international exhibition in China." },
      "vid-hophra": { districtTag: "Creative Old Town", title: "Check-in Story: Ho Phra Phanat Bodi Pavilion", desc: "A crisp short story visiting the iconic white-and-gold water pavilion at the heart of town." }
    },
    zh: {
      "vid-ep1": { districtTag: "创意老城街区", title: "PhanatVibes EP.1 跟随青年视角认识帕那尼空", desc: "与青年文化传播团队一起探索老城魅力、社区烟火与四大街区。" },
      "vid-ep2": { districtTag: "英歌舞文化街", title: "PhanatVibes EP.2 探访校园英歌舞博物馆与传承故事", desc: "走进 Boonnyawittayakarn 中学，近距离感受梁山 108 好汉脸谱与校园传承。" },
      "vid-01": { districtTag: "创意老城街区", title: "帕那尼空 20 年前 vs 现在：变了多少？", desc: "回望老市场木屋与街区变迁，串联两代帕那人的共同城市记忆。" },
      "vid-02": { districtTag: "帕那寻味美食", title: "这家店开了多少年？古庙旁红门海南鸡饭", desc: "红门壁画旁的 70 年传奇鸡饭老摊，IG 播放量突破 11,100 次。" },
      "vid-03": { districtTag: "创意老城街区", title: "这些词你听过吗？帕那尼空地道方言挑战", desc: "趣味科普融合泰、中、老多元底蕴的帕那地方特色方言。" },
      "vid-04": { districtTag: "帕那寻味美食", title: "这家店开了多少年？帕那古法猪血汤", desc: "青年实地试吃并专访老汤店主，IG 累计播放近万次。" },
      "vid-05": { districtTag: "英歌舞文化街", title: "帕那尼空中秋灯会与英歌舞信仰之夜", desc: "雨夜红灯笼长街、发光金龙巡游与青年英歌队幕后彩绘实录。" },
      "vid-06": { districtTag: "帕那寻味美食", title: "这家店开了多少年？杰旺叉烧与举轮烩面", desc: "揭秘帕那尼空招牌“举轮烩面”与炭烤蜜汁叉烧背后的家族故事。" },
      "vid-07": { districtTag: "帕那寻味美食", title: "帕那半熟温泉蛋怎么吃最地道？古早茶室攻略", desc: "解锁古早咖啡馆晨间搭配半熟温泉蛋与油条的地道吃法。" },
      "vid-08": { districtTag: "帕那寻味美食", title: "这家茶室开了多少年？80 年古早咖啡传奇", desc: "走进陪伴数代帕那人成长的 80 年木屋古早咖啡杂货店。" },
      "vid-09": { districtTag: "帕那寻味美食", title: "在帕那尼空睡懒觉吃什么？年轻人觅食指南", desc: "睡到自然醒也能打卡的帕那尼空咸甜人气美食全攻略。" },
      "vid-10": { districtTag: "帕那寻味美食", title: "二选一挑战！帕那美食青年更爱哪一款？", desc: "用 Z 世代趣味游戏种草帕那尼空地道老字号好味道。" },
      "vid-12": { districtTag: "英歌舞文化街", title: "二选一挑战！英歌青年队幕后趣味问答", desc: "走近卸下威武气场的英歌青少年，看他们最爱的家乡美食清单。" },
      "vid-21": { districtTag: "创意老城街区", title: "特别篇：寄自帕那尼空的记忆明信片", desc: "珍藏四大文化街区的动人瞬间，由青年团队献上的城市情书。" },
      "vid-shandong": { districtTag: "竹编工艺市集", title: "帕那尼空细竹编出海亮相中国山东国际展", desc: "直击大师级帕那竹编手包惊艳中国山东国际交流周的高光时刻。" },
      "vid-hophra": { districtTag: "创意老城街区", title: "微故事打卡：帕那波迪水上佛阁", desc: "用轻快短视频带你打卡帕那尼空城市精神地标——白金水上佛阁。" }
    }
  };

  const PHOTO_CATEGORY_LABELS = {
    en: {
      oldtown: "Creative Old Town",
      engkor: "Engkor Cultural Street",
      basketry: "Bamboo Basketry Market",
      food: "Phanat Culinary Trail",
      field: "Youth & Fieldwork"
    },
    zh: {
      oldtown: "创意老城街区",
      engkor: "英歌舞文化街",
      basketry: "竹编工艺市集",
      food: "帕那寻味美食",
      field: "青年采风幕后"
    }
  };

  const BOARD_CAPTIONS = {
    en: {
      oldtown: { label: "Baan San Jai Map • Creative Old Town", caption: "Detailed Creative Old Town District Map (47 landmarks) — Baan San Jai Community Archive" },
      engkor: { label: "Baan San Jai Map • Engkor Cultural Street", caption: "Detailed Engkor Cultural Street Map (11 landmarks) — Baan San Jai Community Archive" },
      basketry: { label: "Baan San Jai Map • Bamboo Basketry Market", caption: "Detailed Bamboo Basketry Market Map (13 landmarks) — Baan San Jai Community Archive" },
      food: { label: "Baan San Jai Map • Phanat Culinary Trail", caption: "Detailed Phanat Culinary Trail Map (104 eateries) — Baan San Jai Community Archive" },
      overview: { label: "Phanat Nikhom 4 Cultural Districts Map", caption: "Phanat Nikhom Municipal 4-District Walking Map — Co-referenced with Baan San Jai (Khun Beer)" },
      tag: "Baan San Jai Community Map"
    },
    zh: {
      oldtown: { label: "Baan San Jai 详图 • 创意老城街区", caption: "创意老城街区详细地图（47 处地标）— Baan San Jai 社区项目文献" },
      engkor: { label: "Baan San Jai 详图 • 英歌舞文化街", caption: "英歌舞文化街详细地图（11 处地标）— Baan San Jai 社区项目文献" },
      basketry: { label: "Baan San Jai 详图 • 竹编工艺市集", caption: "竹编工艺市集详细地图（13 处地标）— Baan San Jai 社区项目文献" },
      food: { label: "Baan San Jai 详图 • 帕那寻味美食", caption: "帕那寻味美食详细地图（104 家食肆）— Baan San Jai 社区项目文献" },
      overview: { label: "帕那尼空四大文化街区漫步总图", caption: "帕那尼空市政四大文化街区总图 — 参考 Baan San Jai 社区项目（Beer 先生）" },
      tag: "Baan San Jai 社区文献"
    }
  };

  /* Photo captions by filename stem for crisp natural EN & ZH across all 116 photos */
  const PHOTO_CAPTION_BY_FILE = {
    "oldtown-ho-phra-phanat.jpg": ["Ho Phra Phanat Bodi — iconic water pavilion & gateway to Phanat Nikhom", "帕那波迪佛阁 — 帕那尼空标志性水上地标与漫步起点"],
    "oldtown-sign-ho-phra.jpg": ["Ho Phra Phanat Bodi entrance bridge plaque in downtown Phanat Nikhom", "帕那波迪佛阁水上长桥入口牌匾"],
    "oldtown-mural-auntie.jpg": ["Living street art — the real chicken-rice auntie beside her red-door mural", "活态街头壁画 — 红门鸡饭阿姨与本人壁画温暖同框"],
    "oldtown-street-art-duo.jpg": ["Warm smiles along the Old Market living street art alley", "老市场街头壁画巷中的灿烂笑容与社区温情"],
    "oldtown-street-life.jpg": ["Unrushed morning life along Phanat Nikhom’s historic wooden shophouses", "帕那尼空百年木构老街悠闲的清晨市井生活"],
    "oldtown-vintage-sign.jpg": ["Hand-carved bilingual Thai–Chinese wooden shopfront sign", "历经岁月的中泰双语手雕木质老招牌"],
    "oldtown-01-baansanjai-checkin.jpg": ["Baan San Jai check-in landmark in the heart of Creative Old Town", "创意老城核心区的 Baan San Jai 社区打卡地标"],
    "oldtown-02-old-bus-station-sign.jpg": ["‘Stroll the Old Bus Station — Community 8’ heritage wooden sign", "第八社区“漫步老汽车站”木质怀旧路牌"],
    "oldtown-03-bus-station-mural.jpg": ["Community life mural gracing a wooden facade at the Old Bus Station", "老汽车站木屋墙面上的社区生活主题壁画"],
    "oldtown-04-vintage-shophouse.jpg": ["Classic wooden shophouse & heritage photo studio in Old Town", "老城经典木构骑楼与怀旧照相馆老铺"],
    "oldtown-05-chinese-shrine-hall.jpg": ["Historic Chinese shrine anchoring community faith in Old Town", "守护社区信仰的帕那尼空百年中华古庙"],
    "oldtown-06-heritage-road.jpg": ["Two-story wooden shophouses lining Phanat Nikhom’s cultural road", "帕那尼空文化老街两侧的双层传统木构骑楼"],
    "oldtown-07-bicycle-mural.jpg": ["Vintage bicycle and everyday villager mural on an old town wall", "老街斑驳墙面上的复古单车与街坊生活壁画"],
    "oldtown-08-red-door-youth.jpg": ["Youth storytellers capturing memories beside the famous red-door mural", "青年文化传播者在红门壁画前与阿姨合影留念"],
    "oldtown-09-old-fresh-market.jpg": ["Bustling traditional fresh market at the heart of Phanat Nikhom", "充满烟火气的帕那尼空传统早市与老菜场"],
    "oldtown-10-hophra-bridge.jpg": ["Symmetrical morning view along the walkway to Ho Phra Phanat Bodi", "晨曦中通往帕那波迪佛阁的对称长桥景观"],
    "oldtown-11-hophra-spire.jpg": ["Intricate golden spire architecture of Ho Phra Phanat Bodi", "帕那波迪佛阁精美绝伦的金色泰式尖顶建筑"],
    "oldtown-12-wooden-alley.jpg": ["Quiet wooden shophouse lane adorned with lush potted greenery", "绿意盎然、宁静古朴的老城木屋小巷"],
    "oldtown-13-wooden-walkway.jpg": ["Youth explorers admiring traditional wooden vents and shophouse details", "青年采风团细赏老城传统木窗与建筑细节"],
    "oldtown-14-mural-blue-window.jpg": ["Old Town merchant street art framed by vintage sky-blue wooden shutters", "复古蓝木窗畔描绘老城商贩神韵的街头壁画"],
    "oldtown-15-mural-coffee-heritage.jpg": ["Wall mural celebrating Phanat Nikhom’s morning kopitiam coffee heritage", "致敬帕那尼空古早咖啡馆文化的街头壁画"],
    "oldtown-16-shrine-facade.jpg": ["Ornate tiled roof and entrance gate of a historic Old Town shrine", "老城百年中华古庙雕梁画栋的门楼建筑"],
    "oldtown-17-lantern-wooden-house.jpg": ["Red festival lanterns glowing above classic wooden shophouses", "高悬于传统木屋街道上空的喜庆红灯笼"],
    "oldtown-18-rainy-street-life.jpg": ["Everyday rainy-day charm along Phanat Nikhom’s old town lanes", "细雨微濛中别具韵味的帕那尼空老街生活"],
    "oldtown-19-wooden-row-lanterns.jpg": ["Row of heritage wooden houses draped with red lanterns", "挂满红灯笼与社区横幅的老街连排木屋"],
    "oldtown-20-vintage-metal-gate.jpg": ["Retro folding iron gate & vintage enamel signs of old Phanat Nikhom", "充满年代感的老式折叠铁门与复古铁皮招牌"],

    "engkor-street-art.jpg": ["Vibrant mural of the 108 Engkor heroes on a historic wooden wall", "木构老墙上气势磅礴的梁山 108 英歌好汉壁画"],
    "engkor-mask-closeup.jpg": ["Detailed warrior mask & headdress at Boonnyawittayakarn Engkor Museum", "Boonnyawittayakarn 校园博物馆馆藏精美英歌头冠与脸谱"],
    "engkor-museum-mask.jpg": ["Engkor mask and heritage showcase inside Boonnyawittayakarn School", "校园英歌博物馆脸谱与历史文物展陈"],
    "engkor-photobook.jpg": ["Archival album documenting Phanat Nikhom’s Engkor exchange in Puning, China", "记录帕那尼空英歌队赴中国广东普宁交流的珍贵影集"],
    "engkor-boonnya-team.jpg": ["Educators and PhanatVibes youth team at the School Engkor Museum", "校方导师与 PhanatVibes 青年团队在英歌博物馆合影"],
    "engkor-figurines-youth.jpg": ["Youth admiring miniature 108-hero Engkor collectible figurines", "青少年欣赏 108 好汉英歌主题微缩文创人偶"],
    "engkor-facepaint-1.jpg": ["Backstage youth Engkor face-painting before the festival performance", "节庆巡游登台前青年演员专注勾画英歌脸谱"],
    "engkor-facepaint-2.jpg": ["Bold colors & brushstrokes bringing heroic Engkor characters to life", "浓墨重彩的笔触勾勒出英气逼人的英歌好汉面容"],
    "engkor-lantern-street.jpg": ["Rain-slicked red lantern street during Phanat’s Mid-Autumn Festival", "中秋细雨中倒映红灯笼光芒的帕那尼空文化老街"],
    "engkor-lion-parade.jpg": ["Lion & golden dragon parade illuminating the Mid-Autumn night", "中秋之夜震撼全城的醒狮与发光金龙巡游"],
    "engkor-midautumn-costume.jpg": ["Youth celebrating Mid-Autumn traditions in festive Chinese attire", "身着传统华服欢庆帕那尼空中秋盛典的当地青年"],
    "engkor-01-museum-108-showcase.jpg": ["Display cabinet showcasing all 108 Liangshan hero models at the museum", "英歌博物馆完整陈列的梁山 108 好汉人物模型柜"],
    "engkor-02-warrior-costume.jpg": ["Full traditional Engkor warrior costume & regalia on display", "馆藏全套传统英歌舞武士战袍与行头"],
    "engkor-03-hero-collectible-box.jpg": ["Contemporary Engkor hero figurines in collector display boxes", "精美盒装英歌英雄主题当代艺术收藏品"],
    "engkor-04-teacher-interview.jpg": ["Youth storytellers interviewing an Engkor heritage teacher", "青年团队专访传承英歌舞课程的校园导师"],
    "engkor-05-helmet-calligraphy.jpg": ["Chinese calligraphy and fine painted motifs on an Engkor headdress", "英歌武士头盔背面细腻的汉字题铭与彩绘纹样"],
    "engkor-06-engkor-sticks-banner.jpg": ["Signature Engkor rhythm sticks and ceremonial troupe banner", "标志性英歌击槌与帕那尼空英歌队旗帜"],
    "engkor-07-prep-backstage.jpg": ["Backstage preparation of Engkor costumes and wooden rhythm sticks", "演出前幕后团队细心整理英歌服饰与击槌道具"],
    "engkor-08-youth-facepaint-closeup.jpg": ["Senior student painting intricate Engkor makeup for a younger performer", "高年级学姐细心为小队员描绘传统英歌脸谱"],
    "engkor-09-kid-warrior-makeup.jpg": ["Young Engkor performer wearing freshly painted warrior motifs", "画好威武脸谱、眼神坚定的帕那尼空少年英歌队员"],
    "engkor-10-youth-team-makeup.jpg": ["Teamwork and camaraderie backstage during Engkor makeup prep", "英歌舞幕后化妆间里默契十足的青少年队员"],
    "engkor-11-red-arch-lanterns.jpg": ["Ceremonial red archway and glowing lanterns along Festival Street", "中秋文化街上喜庆庄重的红色牌楼与大红灯笼"],
    "engkor-12-midautumn-street-arch.jpg": ["Phanat Nikhom Mid-Autumn Festival gateway welcoming visitors", "迎接八方来客的帕那尼空中秋民俗节庆主牌楼"],
    "engkor-13-red-lantern-bamboo.jpg": ["Auspicious red lanterns paired with fresh bamboo branches", "红灯笼与青竹枝相映成趣的中秋吉祥街景"],
    "engkor-14-midautumn-altar.jpg": ["Elaborate community Mid-Autumn moon-worship altar", "社区与学校精心布置的中秋传统拜月神坛"],
    "engkor-15-fullmoon-sculpture.jpg": ["Glowing full-moon lantern installation at the Mid-Autumn showcase", "中秋节庆现场流光溢彩的满月花灯艺术造景"],
    "engkor-16-troupe-rain-parade.jpg": ["Engkor troupe dancing energetically through the evening rain", "细雨中依旧气势如虹、激情起舞的帕那尼空英歌队"],
    "engkor-17-golden-dragon-night.jpg": ["Illuminated golden dragon gliding through downtown Phanat Nikhom", "夜色与雨幕中熠熠生辉的帕那尼空夜光金龙巡游"],

    "spot8-komkrit-interview.jpg": ["Youth team interviewing Khun Komkrit Boriboon at the Bamboo Basketry Promotion Center", "青年团队在竹编工艺促进中心专访 Komkrit Boriboon 先生"],
    "spot8-mothers-weaving.jpg": ["Local master artisan mother intricately weaving fine bamboo strips by hand", "社区匠人阿妈在工坊内全神贯注手工编织细竹篾"],
    "spot8-mothers-group.jpg": ["Community artisan mothers weaving together inside the center’s wooden pavilion", "木构工坊凉亭内阿妈们围坐编织的真实日常场景"],
    "spot8-komkrit-bag.jpg": ["Khun Komkrit presenting the fine craftsmanship of Phanat Nikhom’s Pikul handbag", "Komkrit 先生展示并讲解帕那尼空弹花纹竹编手包的精湛工艺"],
    "basketry-vilaiphan.jpg": ["Vilaiphan Handicraft — iconic landmark of Phanat Nikhom’s Basketry Market", "帕那尼空竹编市集标志性老字号 Vilaiphan 竹艺店"],
    "basketry-inside-shop.jpg": ["Floor-to-ceiling treasury of handwoven bamboo baskets, hats & food covers", "琳琅满目的手工竹篮、斗笠与星纹罩盖竹艺宝库"],
    "phanat-bamboo-bag-closeup.jpg": ["Masterpiece Phanat Nikhom Pikul woven bamboo handbag—Lao Wiang artistry", "大师级帕那尼空弹花纹细竹编手包近景特写"],
    "shandong-booth-display.jpg": ["Phanat Nikhom bamboo craft exhibition booth in Dezhou, Shandong, China", "亮相中国山东德州国际交流周的帕那尼空竹编展位"],
    "shandong-rep-holding-bag.jpg": ["SEED Thailand youth delegate showcasing a Pikul bamboo handbag in Shandong", "SEED Thailand 青年代表在山东展位手举展示帕那竹编手包"],
    "shandong-presenting-bags.jpg": ["Introducing Phanat bamboo heritage & trilingual QR guides to visitors in China", "在山东展位通过三语手册向国际观众介绍帕那非遗竹编"],
    "basketry-01-komkrit-dialogue.jpg": ["In-depth conversation with Khun Komkrit on Phanat’s bamboo weaving legacy", "与 Komkrit 先生深度交流帕那尼空细竹编的历史脉络"],
    "basketry-02-mother-weaving-detail.jpg": ["Skilled artisan hands shaping a fine bamboo vessel strip by strip", "匠人阿妈巧手将纤细竹篾逐缕编织成型"],
    "basketry-03-komkrit-showroom-tour.jpg": ["Khun Komkrit guiding youth through the center’s masterpiece showroom", "Komkrit 先生带领青年参观竹编中心大师级展厅"],
    "basketry-04-pikul-bags-shelf.jpg": ["Royal-patronage Pikul woven handbags displayed at the Promotion Center", "展厅中陈列的皇家工艺水准弹花纹细竹编手提包"],
    "basketry-05-woven-qilin-statue.jpg": ["Monumental handwoven golden bamboo Qilin sculpture at the center", "竹编促进中心镇馆之宝——巨型手工竹编金色麒麟"],
    "basketry-06-masterpiece-collection.jpg": ["Curated shelf of fine woven bamboo handbags & baskets by senior artisans", "资深匠人亲手打造的细竹编手包与器皿精品陈列架"],
    "basketry-07-natural-weave-tassel.jpg": ["Natural-tone woven bamboo texture finished with handcrafted tassels", "保留竹材本色的精细编织纹理与手工流苏挂饰"],
    "basketry-08-dyed-bamboo-boxes.jpg": ["Contemporary naturally-dyed woven bamboo canisters and gift boxes", "采用植物染色的当代色彩竹编收纳盒与礼罐"],
    "basketry-09-indigo-weave-pattern.jpg": ["Export-grade indigo-dyed fine bamboo geometric weave detail", "出口级靛蓝染色细竹编几何纹样特写"],
    "basketry-10-modern-bamboo-totes.jpg": ["Modern woven bamboo tote bags designed for contemporary lifestyles", "兼顾传统工艺与时尚审美的现代竹编手提托特包"],
    "basketry-11-showroom-handbags.jpg": ["Signature Phanat Nikhom bamboo handbag collection in the showroom", "展厅内独具特色的帕那尼空竹编手包系列"],
    "basketry-12-market-street-art.jpg": ["Basketry street art and woven displays along the craft market", "竹编市集街头彩绘与传统竹艺陈列景致"],
    "basketry-13-pleunjit-shop-sign.jpg": ["Heritage wooden sign of Pleunjit Basketry in Phanat Nikhom", "竹编市集老字号 Pleunjit 竹艺店的怀旧木招牌"],
    "basketry-14-center-interview-prep.jpg": ["Youth crew preparing cameras & questions at the Basketry Center", "青年摄制组在竹编促进中心筹备访谈拍摄"],
    "basketry-15-youth-filming-center.jpg": ["Youth presenter filming a cultural video introducing the Basketry Center", "青年主持人在竹编工坊现场录制文化科普短视频"],
    "basketry-16-youth-inspecting-bag.jpg": ["Youth storyteller examining fine bamboo weave craftsmanship up close", "青年创作者近距离品鉴细竹编手包的精致纹路"],
    "basketry-17-local-craft-bags.jpg": ["Community showcase corner of handwoven Phanat Nikhom bamboo bags", "帕那尼空本地社区竹编手包展示一隅"],
    "basketry-18-school-craft-exhibit.jpg": ["Student basketry exhibit & pattern showcase at Tesaban 3 School", "第三市政学校青少年竹编作品与花纹教学展"],

    "food-khaomankai-sauce.jpg": ["Heirloom Shrine Chicken Rice drizzled with rich ginger-soybean sauce", "古庙旁红门老店招牌鸡油饭配秘制姜蓉豆酱"],
    "food-auntie-serving.jpg": ["Warm smile of the beloved auntie serving chicken rice for decades", "数十年如一日温暖迎客的红门鸡饭老店阿姨"],
    "food-namthai-80yr.jpg": ["Nam Thai 80-Year Vintage Coffee & nostalgic wooden shopfront", "营业逾 80 年的 Nam Thai 古早咖啡馆与木屋店面"],
    "food-kolin-coffee.jpg": ["Ko Lin Vintage Coffee lined with classic Thai cinema posters", "贴满经典泰国老电影海报的 Ko Lin 古早咖啡馆"],
    "food-radna-mudaeng.jpg": ["Charcoal-roasted red pork & crispy pork alongside Rad Na Yok Lor at Jek Uan", "杰旺老店招牌炭烤叉烧烧肉与锅气举轮烩面"],
    "food-jeckuan-kitchen.jpg": ["Fiery traditional wok kitchen inside legendary Jek Uan eatery", "传奇老店杰旺烟火升腾的传统中式大灶后厨"],
    "food-jetiang-wok.jpg": ["Sizzling crispy oyster omelet pan-fried fresh at Je Tiang", "济典老店铁锅大火现煎的外酥里嫩传统蚝烙"],
    "food-interview-table.jpg": ["Youth foodies interviewing heritage shopkeepers over signature dishes", "青年团队围坐餐桌边品尝边专访老字号店主"],
    "food-softboiled-egg.jpg": ["Phanat’s cherished morning ritual: warm soft-boiled eggs & vintage coffee", "帕那尼空经典的晨间仪式：半熟温泉蛋配古早咖啡"],
    "food-street-drinks.jpg": ["Colorful retro beverage sidecar rolling through the morning market", "穿梭于老城早市的复古彩色饮品移动餐车"],
    "food-01-morning-local-kitchen.jpg": ["Traditional morning curry-and-stew storefront in the Old Market", "老市场清晨飘香的传统卤味与家常盖饭老铺"],
    "food-02-braised-heritage-dishes.jpg": ["Simmered heirloom dishes and spicy dips ready for early diners", "色泽诱人的传统慢炖卤菜与地道泰式蘸酱"],
    "food-03-crispy-market-snacks.jpg": ["Golden local fritters frying crisp in an old town market lane", "老街市集里现炸出锅的金黄酥脆地道小吃"],
    "food-04-kolin-coffee-counter.jpg": ["Classic stacked condensed milk cans at Ko Lin’s vintage coffee bar", "Ko Lin 古早咖啡馆吧台上标志性的炼乳罐阵"],
    "food-05-iced-thai-tea-cans.jpg": ["Rich traditional Thai iced tea perched atop vintage milk cans", "摆在复古炼乳罐上的醇厚手冲泰式冰奶茶"],
    "food-06-auntie-cracking-egg.jpg": ["Expertly cracking warm soft-boiled eggs for morning regulars", "店主阿姨娴熟地为早茶老客磕开热腾腾的温泉蛋"],
    "food-07-youth-kolin-group.jpg": ["Youth storytellers smiling with the family behind Ko Lin Coffee", "青年团队与 Ko Lin 古早咖啡馆店主一家温馨合影"],
    "food-08-namthai-owner-interview.jpg": ["Youth interviewing Hia Daeng on 80 years of Nam Thai Coffee", "青年专访 80 年老店 Nam Thai 咖啡馆店主红哥"],
    "food-09-jekuan-roast-pork-case.jpg": ["Glazed roast red pork & crispy pork hanging in Jek Uan’s showcase", "杰旺老店玻璃柜里色泽红亮的蜜汁叉烧与脆皮烧肉"],
    "food-10-wok-cooking-legend.jpg": ["Seasoned chef crafting heritage dishes over a blazing stove", "老字号大厨在炽热灶火前专注烹制招牌佳肴"],
    "food-11-radna-yoklor-closeup.jpg": ["Close-up of glossy, smoky ‘Rad Na Yok Lor’ noodles at Jek Uan", "杰旺老店浓香爽滑的招牌“举轮烩面”诱人特写"],
    "food-12-chopping-crispy-pork.jpg": ["Rhythmic chopping of crispy pork on a well-seasoned wooden block", "厚重老砧板上利落斩切炭烤叉烧与脆皮烧肉"],
    "food-13-twin-woks-kitchen.jpg": ["Twin blazing woks powering Phanat Nikhom’s bustling culinary trail", "帕那寻味老店后厨火力全开的双铁锅灶台"],
    "food-14-kaolao-pork-blood-soup.jpg": ["Steaming bowl of Khon Phanat heirloom pork blood soup", "热气腾腾、汤清味鲜的帕那古法猪血汤"],
    "food-15-tomyum-noodle-table.jpg": ["Zesty tom yum noodles and local plates from a classic Phanat eatery", "老字号面馆里酸辣开胃的冬阴功粉与地道配菜"],
    "food-16-morning-coffee-trio.jpg": ["Classic trio of Thai iced coffee, iced tea & black coffee at dawn", "古早泰式冰咖啡、泰茶与黑咖啡组成的经典早茶三件套"],
    "food-17-jekuan-wooden-shophouse.jpg": ["Iconic timber shophouse facade of Jek Uan Eatery in Phanat Nikhom", "帕那尼空杰旺老字号极具年代感的木构临街铺面"],

    "hero-youth-meeting.jpg": ["Phanat Nikhom kids, students, teachers & SEED Thailand team in the workshop hall", "帕那尼空青少年、学生、教师与 SEED Thailand 团队在工作坊会议厅合影"],
    "youth-meeting-workshop.jpg": ["Planning session mapping storytelling across the 4 cultural capitals", "青年共创会议：规划帕那尼空四大文化资本叙事蓝图"],
    "field-r1-team.jpg": ["SEED Thailand youth cultural communicators on Fieldwork Round 1/2026", "SEED Thailand 青年文化传播团队开展 2026 首轮实地采风"],
    "field-r1-youth.jpg": ["Youth media team capturing real neighborhood moments on foot", "青年影像团队徒步深入街巷记录帕那尼空真实瞬间"],
    "field-r2-morning-brief.jpg": ["Early-morning field briefing before filming Phanat Nikhom’s dawn market", "清晨四点踏访帕那早市前的青年摄制组行前部署"],
    "field-r2-youth-review.jpg": ["Local youth hosting food reviews and interviewing heritage shopkeepers", "当地青少年客串美食主播专访老字号店主"],
    "field-r2-workshop.jpg": ["Youth workshop sharpening cultural storytelling & ethical media skills", "帕那尼空青年文化叙事与伦理采风技能提升工作坊"]
  };

  /* ========================================================================
     3. Helper Functions Exposed on window.PHANAT_I18N
     ======================================================================== */
  function t(key) {
    return (UI[currentLang] && UI[currentLang][key]) || UI.th[key] || key;
  }

  function applyStaticTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (k) el.innerHTML = t(k);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k) el.setAttribute("placeholder", t(k));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const k = el.getAttribute("data-i18n-aria");
      if (k) el.setAttribute("aria-label", t(k));
    });

    // Sync cross-page links (media.html <-> news.html <-> index.html) with ?lang= while preserving #hash
    const syncPageHref = (selector, baseFile) => {
      document.querySelectorAll(selector).forEach((a) => {
        const prev = a.getAttribute("href") || baseFile;
        const hashIdx = prev.indexOf("#");
        const hash = hashIdx >= 0 ? prev.slice(hashIdx) : "";
        a.setAttribute("href", currentLang === "th" ? `${baseFile}${hash}` : `${baseFile}?lang=${currentLang}${hash}`);
      });
    };
    syncPageHref('a[href^="media.html"]', "media.html");
    syncPageHref('a[href^="news.html"]', "news.html");
    syncPageHref('a[href^="travel-guide.html"]', "travel-guide.html");
    syncPageHref('a[href^="basketry-3d.html"]', "basketry-3d.html");
    syncPageHref('a[href^="trip-3d2n.html"]', "trip-3d2n.html");
    syncPageHref('a[href^="index.html"]', "index.html");

    // Update switcher button active state
    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-switch") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update page title
    const isMediaPage = Boolean(document.getElementById("media-video-grid"));
    const isNewsPage = Boolean(document.getElementById("news-grid"));
    const isGuidePage = Boolean(document.getElementById("travel-guide-page"));
    const isBasketry3dPage = Boolean(document.getElementById("basketry-3d-page"));
    const isTrip3d2nPage = Boolean(document.getElementById("trip-3d2n-page"));
    document.title = isMediaPage
      ? t("pageTitleMedia")
      : isNewsPage
        ? t("pageTitleNews")
        : isGuidePage
          ? t("pageTitleGuide")
          : isBasketry3dPage
            ? t("pageTitleBasketry3d")
            : isTrip3d2nPage
              ? t("pageTitleTrip3d2n")
              : t("pageTitleHome");
  }

  function setLang(lang) {
    if (!VALID_LANGS.includes(lang)) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    applyDocumentLang(lang);
    applyStaticTranslations();
    listeners.forEach((fn) => {
      try {
        fn(lang);
      } catch {
        /* isolate listener error */
      }
    });
  }

  function bindSwitcherButtons() {
    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      if (btn.dataset.langBound === "1") return;
      btn.dataset.langBound = "1";
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang-switch")));
    });
  }

  function bindNavDropdowns() {
    const dropdowns = Array.from(document.querySelectorAll("[data-nav-dropdown]"));
    if (!dropdowns.length) return;

    const closeAll = (except) => {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        dd.classList.remove("is-open");
        dd.querySelector(".nav-dropdown-trigger")?.setAttribute("aria-expanded", "false");
      });
    };

    dropdowns.forEach((dd) => {
      if (dd.dataset.dropdownBound === "1") return;
      dd.dataset.dropdownBound = "1";
      const trigger = dd.querySelector(".nav-dropdown-trigger");
      trigger?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !dd.classList.contains("is-open");
        closeAll(dd);
        dd.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });

    if (!window.__phanatDropdownDocBound) {
      window.__phanatDropdownDocBound = true;
      document.addEventListener("click", (e) => {
        if (!e.target.closest?.("[data-nav-dropdown]")) closeAll();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeAll();
          if (document.activeElement?.closest?.("[data-nav-dropdown]")) {
            document.activeElement.blur();
          }
        }
      });
    }
  }

  function localizeDistrict(d) {
    if (!d || currentLang === "th") return d;
    const ov = DISTRICTS_TR[currentLang]?.[d.id];
    return ov ? { ...d, ...ov } : d;
  }

  function localizeSpot(s) {
    if (!s || currentLang === "th") return s;
    const ov = SPOTS_TR[currentLang]?.[s.id];
    return ov ? { ...s, ...ov } : s;
  }

  function localizeCulinary(item, index) {
    if (!item || currentLang === "th") return item;
    const ov = CULINARY_TR[currentLang]?.[index];
    return ov ? { ...item, ...ov } : item;
  }

  function localizeReport(rep) {
    if (!rep || currentLang === "th") return rep;
    const ov = REPORTS_TR[currentLang]?.[rep.id];
    if (!ov) return rep;
    const gallery = (rep.gallery || []).map((g, i) => ({
      ...g,
      caption: (ov.galleryCaptions && ov.galleryCaptions[i]) || g.caption
    }));
    return { ...rep, ...ov, gallery };
  }

  function localizeQuiz(q, index) {
    if (!q || currentLang === "th") return q;
    const ov = QUIZ_TR[currentLang]?.[index];
    return ov ? { ...q, ...ov } : q;
  }

  function localizeReel(reel) {
    if (!reel || currentLang === "th") return reel;
    const ov = REELS_TR[currentLang]?.[reel.id];
    return ov ? { ...reel, ...ov } : reel;
  }

  function localizeSocial(item, index) {
    if (!item || currentLang === "th") return item;
    const ov = SOCIAL_TR[currentLang]?.[index];
    return ov ? { ...item, ...ov } : item;
  }

  function localizeMediaVideo(v) {
    if (!v || currentLang === "th") return v;
    const ov = MEDIA_VIDEOS_TR[currentLang]?.[v.id];
    return ov ? { ...v, ...ov } : v;
  }

  function localizeMediaPhoto(p) {
    if (!p || currentLang === "th") return p;
    const file = (p.src || "").split("/").pop();
    const pair = PHOTO_CAPTION_BY_FILE[file];
    const caption = pair ? pair[currentLang === "zh" ? 1 : 0] : p.caption;
    const label = PHOTO_CATEGORY_LABELS[currentLang]?.[p.category] || p.label;
    return { ...p, label, caption };
  }

  function getBoardMeta(key) {
    if (currentLang === "th") return null;
    return BOARD_CAPTIONS[currentLang]?.[key] || null;
  }

  applyDocumentLang(currentLang);

  window.PHANAT_I18N = {
    getLang: () => currentLang,
    setLang,
    t,
    onChange: (fn) => listeners.add(fn),
    init: () => {
      bindSwitcherButtons();
      bindNavDropdowns();
      applyDocumentLang(currentLang);
      applyStaticTranslations();
    },
    localizeDistrict,
    localizeSpot,
    localizeCulinary,
    localizeReport,
    localizeQuiz,
    localizeReel,
    localizeSocial,
    localizeMediaVideo,
    localizeMediaPhoto,
    getBoardMeta
  };
})();

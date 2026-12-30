/**
 * PhanatVibes — 3 Days 2 Nights Interactive Trip & Content Studio Dataset
 * Combines:
 *  - All 4 Phanat Nikhom Cultural Districts (Old Town, Engkor, Basketry, Culinary)
 *  - All 7 User-curated PDF Check-in Spots & TikTok Inspiration Links
 *  - Top Lemon8-reviewed Cafes with verified opening hours, real review summaries & authentic comments
 *  - Step-by-step Content Creator Topics & Shot Lists (แบบร่างคอนเทนต์) for every single location
 */
window.PHANAT_TRIP_3D2N = {
  extraTiktokClips: [
    {
      labelTh: "คลิปแรงบันดาลใจเที่ยวพนัส #1",
      labelEn: "Phanat Trip Inspiration Clip #1",
      labelZh: "帕那尼空旅行灵感短片 #1",
      url: "https://vt.tiktok.com/ZStNVUQNF/"
    },
    {
      labelTh: "คลิปแรงบันดาลใจเที่ยวพนัส #2",
      labelEn: "Phanat Trip Inspiration Clip #2",
      labelZh: "帕那尼空旅行灵感短片 #2",
      url: "https://vt.tiktok.com/ZStNqHmar/"
    }
  ],

  districts: {
    oldtown: { nameTh: "ย่านเมืองเก่าสร้างสรรค์", nameEn: "Creative Old Town", nameZh: "创意老街区", color: "#C68B3C" },
    engkor: { nameTh: "ย่านวัฒนธรรมถนนเอ็งกอ", nameEn: "Engkor Cultural Street", nameZh: "英歌舞文化街", color: "#B9312A" },
    basketry: { nameTh: "ย่านตลาดจักสาน", nameEn: "Bamboo Basketry Market", nameZh: "竹编工艺市场", color: "#2E5E44" },
    food: { nameTh: "ย่านพนัสชวนชิม", nameEn: "Phanat Culinary Trail", nameZh: "美食寻味街区", color: "#C45B26" },
    cafe: { nameTh: "คาเฟ่แนะนำ Lemon8", nameEn: "Lemon8 Top Cafes", nameZh: "Lemon8 热门咖啡馆", color: "#7C4D0E" },
    temple: { nameTh: "แลนด์มาร์กรอบเมืองพนัส", nameEn: "Phanat Unseen Temples", nameZh: "周边秘境古寺", color: "#5B4A8A" }
  },

  presets: [
    {
      id: "classic3d2n",
      nameTh: "✨ แผนมาตรฐาน 3 วัน 2 คืน (ครบ 4 ย่าน + คาเฟ่ + ไหว้พระ)",
      nameEn: "✨ Signature 3D2N (All 4 Districts + Lemon8 Cafes + Temples)",
      nameZh: "✨ 经典 3天2晚（四大街区 + 网红咖啡 + 秘境寺庙）",
      descTh: "สมดุลครบทุกมิติ: วันแรกเมืองเก่า–สตรีทอาร์ต–คาเฟ่อาร์ต–เอ็งกอ–ม่ายู้ | วันที่ 2 กาแฟโบราณ–ตลาดจักสาน–TBHC–มัทฉะ–คาเฟ่ในสวน (+สเต็ก 80's เย็น) | วันที่ 3 วัดนามะตูม–วัดหลวงพี่แซม–คาเฟ่ขอกคุงค่า–ร่มรื่นรมย์",
      days: {
        1: ["ho-phra-phanat", "oldtown-streetart", "baby-coff", "engkor-street", "mayoo-dessert"],
        2: ["kolin-coffee", "basketry-market", "tbhc-center", "godang-matcha", "the13-coffee", "steak-80s"],
        3: ["wat-namatum", "wat-luangphisam", "kokuka-cafe", "romruenrom-cafe"]
      }
    },
    {
      id: "cafehopping",
      nameTh: "☕ สายคาเฟ่ Lemon8 & ถ่ายรูปเช็คอินจัดเต็ม",
      nameEn: "☕ Lemon8 Cafe Hopping & Photo Check-in Focus",
      nameZh: "☕ Lemon8 咖啡探店与拍照打卡专线",
      descTh: "เน้นเก็บครบทุกคาเฟ่ฮิตจาก Lemon8 + มุมถ่ายรูปสตรีทอาร์ตและขนมหวานสไตล์ฮ่องกง พร้อมเวลาเผื่อแต่งตัวถ่ายรูปจุใจ",
      days: {
        1: ["oldtown-streetart", "baby-coff", "mayoo-dessert"],
        2: ["kolin-coffee", "godang-matcha", "the13-coffee", "steak-80s"],
        3: ["wat-luangphisam", "kokuka-cafe", "romruenrom-cafe"]
      }
    },
    {
      id: "culture4",
      nameTh: "🏮 สายภาพรวมเมือง 4 ย่านวัฒนธรรม + วัดสวย Unseen",
      nameEn: "🏮 4 Cultural Districts & Heritage Deep Dive",
      nameZh: "🏮 四大文化街区深度人文之旅",
      descTh: "เจาะลึกอัตลักษณ์เมืองพนัส 3 สายเลือด ไทย–จีน–ลาวเวียง ครบทั้ง 4 ย่าน พร้อมวัดนามะตูมและถ้ำพญานาควัดหลวงพี่แซม",
      days: {
        1: ["ho-phra-phanat", "oldtown-streetart", "engkor-street", "khaomankai-legend"],
        2: ["kolin-coffee", "basketry-market", "tbhc-center", "mayoo-dessert"],
        3: ["wat-namatum", "wat-luangphisam", "kokuka-cafe"]
      }
    }
  ],

  places: [
    /* ===================== DAY 1 CORE: OLD TOWN, STREET ART, ART CAFE, ENGKOR, MA YOO ===================== */
    {
      id: "ho-phra-phanat",
      defaultDay: 1,
      district: "oldtown",
      category: "culture",
      badges: ["4 ย่านวัฒนธรรม", "จุดเริ่มต้นเมืองพนัส"],
      nameTh: "หอพระพนัสบดี & สวนสาธารณะกลางน้ำ",
      nameEn: "Ho Phra Phanat Bodi Pavilion",
      nameZh: "帕那菩提佛亭（城市地标）",
      areaTh: "ย่านเมืองเก่าสร้างสรรค์ • ถ.เมืองเก่า",
      lat: 13.451814,
      lng: 101.176966,
      image: "assets/images/oldtown-ho-phra-phanat.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 420,   // 07:00
      closeMin: 1080, // 18:00
      hoursTextTh: "เปิดทุกวัน 07:00 – 18:00 น.",
      hoursTextEn: "Daily 07:00 – 18:00",
      hoursTextZh: "每日 07:00 – 18:00",
      closedNote: "",
      visitMin: 30,
      photoMin: 20,
      rating: 4.6,
      reviewCountText: "Google Maps • 400+ รีวิว",
      reviewSource: "Google Maps",
      comments: [
        "“หอพระสีขาว–ทองกลางสระน้ำสวยมาก ตอนเช้าอากาศเย็น ลมพัดสบาย เหมาะเริ่มทริปไหว้พระขอพรก่อนเดินเข้าเมืองเก่า”",
        "“มุมถ่ายสะท้อนผิวน้ำตอน 8 โมงเช้าแสงละมุนสุดๆ เป็นแลนด์มาร์กคู่เมืองพนัสที่ต้องมาเช็คอิน”"
      ],
      highlights: ["พระพนัสบดีจำลองสมัยทวารวดี", "หอพระสีขาว–ทองกลางสระน้ำ", "จุดตั้งต้นเดินเชื่อมตลาดเก่าใน 3 นาที"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=หอพระพนัสบดี+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.google.com/maps/search/?api=1&query=หอพระพนัสบดี+พนัสนิคม+ชลบุรี",
      tiktokUrl: "",
      content: {
        topics: [
          "เปิดทริป 3 วัน 2 คืนพนัสนิคม! ไหว้พระพนัสบดีศิลปะทวารวดีพันปีกลางน้ำ",
          "เมืองรองชลบุรีที่สวยเกินคาด — 8 โมงเช้าที่หอพระพนัสบดี"
        ],
        bestLight: "08:00 – 09:30 น. แสงเช้าเฉียงอ่อนๆ สะท้อนน้ำเป็นประกายทอง",
        outfitTip: "โทนขาว ครีม น้ำตาลอ่อน หรือผ้าฝ้ายพริ้วๆ ตัดกับหอพระสีขาว–ทอง",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตั้งกล้องมุมกว้างริมสระ เดินผ่านเฟรมช้าๆ เห็นหอพระสีขาว–ทองเต็มหลังพร้อมเงาสะท้อนน้ำ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายภาพนิ่งแนวตั้ง (3:4 / 9:16) กลางสะพานทางเดินเข้าหอพระ จัดองค์ประกอบสมมาตรซ้าย–ขวา" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "ถ่ายใกล้ลวดลายปูนปั้นสีทอง มือยกพวงมาลัยสักการะ และป้ายประวัติพระพนัสบดีสมัยทวารวดี" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "หันกล้องพาเดินข้ามถนนเข้าสู่ตรอกเรือนไม้เมืองเก่า — ตัดต่อ Transition เข้าสู่จุดที่ 2" }
        ]
      }
    },
    {
      id: "oldtown-streetart",
      defaultDay: 1,
      district: "oldtown",
      category: "culture",
      badges: ["PDF แนะนำ", "4 ย่านวัฒนธรรม"],
      nameTh: "ย่านตลาดเก่าพนัสนิคม & Street Art พนัสนิคม",
      nameEn: "Phanat Old Market & Living Street Art",
      nameZh: "帕那尼空老市场与活态街头壁画",
      areaTh: "ย่านเมืองเก่าสร้างสรรค์ • ชุมชนย่อยที่ 8 / คิวรถเก่า",
      lat: 13.4501,
      lng: 101.1794,
      image: "assets/images/trip/trip-streetart-corner.jpg",
      secondaryImage: "assets/images/oldtown-mural-auntie.jpg",
      imageSourceNote: "ภาพจริงจากลิสต์เช็คอิน & ทีมพื้นที่ SEED",
      openMin: 390,   // 06:30
      closeMin: 1140, // 19:00
      hoursTextTh: "เดินชมได้ทุกวัน 06:30 – 19:00 น. (ตลาดเช้าคึกคัก 07:00–10:30 น.)",
      hoursTextEn: "Daily 06:30 – 19:00 (lively morning market 07:00–10:30)",
      hoursTextZh: "每日 06:30 – 19:00（早市 07:00–10:30 最热闹）",
      closedNote: "",
      visitMin: 40,
      photoMin: 35,
      rating: 4.5,
      reviewCountText: "Google Maps & TikTok • 300+ รีวิว",
      reviewSource: "TikTok / Google Maps",
      comments: [
        "“บ้านไม้เก่าหลังคาฟ้ากับกำแพงสตรีทอาร์ตรูปยักษ์และเครื่องจักสานถ่ายรูปขึ้นมาก เดินเพลินได้ทั้งซอยเลย”",
        "“ไฮไลต์คือภาพวาดคุณป้าข้างประตูแดงที่มีคุณป้าตัวจริงยืนยิ้มให้ถ่ายรูปคู่ ฟีลอบอุ่นมาก”"
      ],
      highlights: ["บ้านไม้หัวมุมหลังคาฟ้า + ผนังสตรีทอาร์ต", "เรือนแถวไม้โบราณ & ป้ายร้านไทย–จีน", "ภาพวาดคนจริงในชุมชนย่อยที่ 8"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Street+Art+พนัสนิคม+ตลาดเก่า+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStNqoDLR/",
      tiktokUrl: "https://vt.tiktok.com/ZStNqoDLR/",
      extraLinkLabel: "ดูคลิปย่านตลาดเก่า ↗",
      extraLinkUrl: "https://vt.tiktok.com/ZStNVhbVe/",
      content: {
        topics: [
          "เดินหลงในตรอกสตรีทอาร์ตเมืองเก่าพนัส — ศิลปะที่มี 'คนจริง' ยืนยิ้มข้างกำแพง!",
          "มุมลับเมืองพนัสนิคม: เรือนไม้โบราณหลังคาฟ้า & ตลาดเก่าคลาสสิก"
        ],
        bestLight: "08:30 – 10:30 น. แสงแดดเฉียงไม่ร้อนจัด ไม่ย้อนแสงหน้าบ้านไม้",
        outfitTip: "ยีนส์ + เสื้อเชิ้ตสีขาว/ครีม หรือแนวสตรีทวินเทจ พร้อมกระเป๋าสานใบเล็กเป็นพร็อพ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตแพนจากมุมถนนกว้างให้เห็นบ้านไม้หัวมุมหลังคาสีฟ้าและกำแพงสตรีทอาร์ตลายยักษ์–จักสาน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยืนโพสท่าพิงจักรยานหรือมุมประตูไม้สีแดงคู่กับภาพวาดสตรีทอาร์ต ใช้เลนส์ 1× หรือ 2× หน้าชัดหลังละลาย" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "เก็บรายละเอียดป้ายไม้สองภาษาไทย–จีน บรรยากาศพ่อค้าแม่ค้าตลาดเช้า และรอยยิ้มคนท้องถิ่น" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "ถ่ายภาพสลับไว (Quick Cut 0.4 วิ) 3 กำแพงสตรีทอาร์ตติดต่อกันตามจังหวะเพลง Lo-fi / City Pop" }
        ]
      }
    },
    {
      id: "baby-coff",
      defaultDay: 1,
      district: "cafe",
      category: "cafe",
      badges: ["คาเฟ่ Lemon8 ฮิต", "Art & Vinyl"],
      nameTh: "BABY COFF (Gallery Event & Vinyl)",
      nameEn: "BABY COFF (Gallery, Event & Vinyl)",
      nameZh: "BABY COFF 艺术画廊黑胶咖啡馆",
      areaTh: "โซนหนองเหียง / ซอยไทรคู่ 13 • อ.พนัสนิคม",
      lat: 13.475586,
      lng: 101.246338,
      image: "assets/images/trip/cafe-baby-coff.jpg",
      imageSourceNote: "ภาพบรรยากาศคอนเซปต์ตามรีวิว Lemon8",
      openMin: 579,   // 09:39
      closeMin: 939,  // 15:39 (ส.-อา. 16:39)
      hoursTextTh: "อ.–ศ. 09:39–15:39 น. | ส.–อา. 09:39–16:39 น. (หยุดวันจันทร์)",
      hoursTextEn: "Tue–Fri 09:39–15:39 | Sat–Sun 09:39–16:39 (Closed Mon)",
      hoursTextZh: "周二至五 09:39–15:39 | 周末 09:39–16:39（周一休）",
      closedNote: "หยุดทุกวันจันทร์ • วันธรรมดาปิด 15:39 น.",
      visitMin: 40,
      photoMin: 35,
      rating: 4.8,
      reviewCountText: "Lemon8 รีวิวฮิต • 4.8★ (80+ รีวิว)",
      reviewSource: "Lemon8 / Google Maps",
      comments: [
        "“ไวบ์ดีมากก เป็นปูนเปลือยผสม Art Gallery มีมุมแผ่นเสียงวินเทจ ถ่ายออกมาสวยทุกมุม กาแฟดีราคาหลักสิบ!” — รีวิวจาก Lemon8",
        "“เค้กกล้วยหอมอบชีสอร่อยมาก ซอยทางเข้าลึกนิดหน่อยแต่ขับตามแมพมาไม่หลงแน่นอน คุ้มค่าการแวะ” — รีวิวจาก Lemon8"
      ],
      highlights: ["คาเฟ่ลอฟท์ปูนเปลือย + Art Gallery หมุนเวียน", "มุมเครื่องเล่นแผ่นเสียงวินเทจสุดเท่", "กาแฟคุณภาพราคาหลักสิบ + เค้กกล้วยหอมอบชีส"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=BABY+COFF+gallery+event+and+vinyl+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/baby%20coff%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "คาเฟ่ลับสายอาร์ตในพนัสนิคม! BABY COFF ปูนเปลือย+แผ่นเสียง มู้ดอย่างกับโซล",
          "Review คาเฟ่เปิด 09:39 น.! กาแฟดีราคาหลักสิบ มุมถ่ายรูปปังทุกจุด"
        ],
        bestLight: "10:00 – 12:30 น. แสงธรรมชาติส่องผ่านกระจกเข้าผนังปูนเปลือยสวยมาก",
        outfitTip: "คุมโทน All-Black, เทา, ขาว หรือ Earth Tone สไตล์ Minimal / Art Gallery",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ถ่าย Close-up เข็มแผ่นเสียงหมุนหรือป้ายร้าน 09:39 น. พร้อมเสียงดนตรีวินเทจคลอ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยืนชมงานศิลปะหันหลังหรือเอียงข้าง 45° หน้าผนัง Art Gallery และนั่งข้างชั้นแผ่นเสียง" },
          { step: "Shot 3 (B-Roll เมนูเด็ด)", detail: "ถ่ายมุม Top View แก้วกาแฟวางข้างเค้กกล้วยหอมอบชีส และจังหวะตักเค้ก/เทนมลงกาแฟ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แปะเวลาเปิดสุดเก๋ '09:39 น.' และเตือนเพื่อนๆ ว่าร้านหยุดวันจันทร์ในแคปชัน Lemon8" }
        ]
      }
    },
    {
      id: "engkor-street",
      defaultDay: 1,
      district: "engkor",
      category: "culture",
      badges: ["4 ย่านวัฒนธรรม", "อัตลักษณ์ไทย–จีน"],
      nameTh: "ย่านวัฒนธรรมถนนเอ็งกอ & พิพิธภัณฑ์เอ็งกอ",
      nameEn: "Engkor Cultural Street & Youth Museum",
      nameZh: "英歌舞文化街与博物馆",
      areaTh: "ย่านวัฒนธรรมถนนเอ็งกอ • รร.บุญญวิทยาคาร & ซุ้มโคมแดง",
      lat: 13.4488,
      lng: 101.1816,
      image: "assets/images/engkor-lantern-street.jpg",
      secondaryImage: "assets/images/engkor-mask-closeup.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 480,   // 08:00
      closeMin: 1020, // 17:00
      hoursTextTh: "ถนนสตรีทอาร์ตชมได้ตลอดวัน • พิพิธภัณฑ์เอ็งกอ จ.–ศ. 08:30–16:00 น.",
      hoursTextEn: "Street Art daily • Engkor Museum Mon–Fri 08:30–16:00",
      hoursTextZh: "文化街全天开放 • 博物馆 周一至五 08:30–16:00",
      closedNote: "พิพิธภัณฑ์ใน รร.บุญญวิทยาคาร แนะนำติดต่อวันราชการ",
      visitMin: 35,
      photoMin: 25,
      rating: 4.7,
      reviewCountText: "ชุมชน & Google Maps • 120+ รีวิว",
      reviewSource: "Google Maps / SEED Field",
      comments: [
        "“ได้เห็นหน้ากากเอ็งกอ 108 ผู้กล้าของจริงสวยและขลังมาก เด็กเยาวชนที่นี่สืบสานศิลปะเก่าแก่ตั้งแต่ปี 2482”",
        "“สตรีทอาร์ตเอ็งกอกับโคมแดงถ่ายรูปได้ฟีลจีนแต้จิ๋วคลาสสิกมาก”"
      ],
      highlights: ["สตรีทอาร์ตขบวนผู้กล้าเอ็งกอ 108 วีรบุรุษ", "โคมแดงวัฒนธรรมไทย–จีน พ.ศ. 2482", "พิพิธภัณฑ์หน้ากากและชุดเอ็งกอเยาวชน"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=โรงเรียนบุญญวิทยาคาร+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.google.com/maps/search/?api=1&query=ศาลเจ้าเซียนซือ+พนัสนิคม+ชลบุรี",
      tiktokUrl: "",
      content: {
        topics: [
          "รู้จัก 'เอ็งกอ' ไหม? ศิลปะ 108 ผู้กล้าที่ยังมีลมหายใจกลางเมืองพนัสนิคม!",
          "มุมถ่ายรูปโคมแดง & สตรีทอาร์ตเอ็งกอ ฟีลจีนวินเทจไม่ต้องบินไกล"
        ],
        bestLight: "13:00 – 15:30 น. แสงส่องหน้ากำแพงสตรีทอาร์ตสีแดงสดชัด",
        outfitTip: "เสื้อขาว ครีม หรือดำเรียบ เพื่อให้สีแดง–ทองของโคมและภาพเอ็งกอเด่นสุดๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ถ่ายมุมเงย (Low Angle) ใต้แนวโคมแดงหรือสตรีทอาร์ตเอ็งกอพร้อมเสียงกลอง/ไม้เคาะจังหวะเอ็งกอ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "โพสท่าคู่ผนังสตรีทอาร์ตเอ็งกอบนตึกแถวไม้เก่า เก็บคู่ลายเส้นสีสันจัดจ้าน" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "ซูมรายละเอียดหน้ากาก หมวกขุนพล และเรื่องราว 108 วีรบุรุษเขาเหลียงซานที่สืบสานกว่า 85 ปี" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "ปิดด้วยการเดินจากโคมแดงเอ็งกอต่อเนื่องไปยังโรงเตี๊ยมขนมหวานจีน 'ม่ายู้' ได้มู้ดเดียวกันเป๊ะ!" }
        ]
      }
    },
    {
      id: "mayoo-dessert",
      defaultDay: 1,
      district: "food",
      category: "cafe",
      badges: ["PDF แนะนำ", "Lemon8 ฮิต"],
      nameTh: "ม่ายู้ (如 Ma Yoo) ขนมหวานสไตล์จีนฮ่องกง",
      nameEn: "Ma Yoo (如) Chinese-Hong Kong Dessert Cafe",
      nameZh: "Ma Yoo 如 港风中式甜品馆",
      areaTh: "ย่านพนัสชวนชิม • หัวมุมวงเวียนหอนาฬิกา ตลาดใหม่",
      lat: 13.4472,
      lng: 101.1829,
      image: "assets/images/trip/trip-mayoo-dessert.jpg",
      secondaryImage: "assets/images/trip/trip-mayoo-menu.jpg",
      imageSourceNote: "ภาพจริงจากลิสต์เช็คอิน & รีวิว Lemon8",
      openMin: 690,   // 11:30
      closeMin: 1245, // 20:45
      hoursTextTh: "พฤ.–อ. 11:30 – 20:45 น. (หยุดวันพุธ)",
      hoursTextEn: "Thu–Tue 11:30 – 20:45 (Closed Wed)",
      hoursTextZh: "周四至周二 11:30 – 20:45（周三休）",
      closedNote: "หยุดทุกวันพุธ • เปิด 11:30 น. (เหมาะแวะบ่ายหรือเย็น)",
      visitMin: 35,
      photoMin: 25,
      rating: 4.8,
      reviewCountText: "Lemon8 & TikTok • 150+ รีวิว",
      reviewSource: "Lemon8 / TikTok",
      comments: [
        "“ร้านหัวมุมโทนแดง–เขียว โคมไฟจีนถ่ายรูปเหมือนหลุดไปฮ่องกง! บิงซูน้ำลำไยกับบัวลอยนมสดหวานกำลังดีไม่ตัดขา” — รีวิวจาก Lemon8",
        "“ไอศกรีมบ๊วยซอร์เบพริกเกลือสดชื่นมาก มีมุมเสี่ยงเซียมซีเล่นด้วย เครื่องแน่นราคาน่ารัก” — รีวิวจาก Lemon8"
      ],
      highlights: ["มุมหัวมุมตึกโคมไฟแดงฟีลโรงเตี๊ยมฮ่องกง", "บัวลอยไส้ทะลัก / บิงซูชาไต้หวัน–น้ำลำไย", "ไอศกรีมบ๊วยพริกเกลือ & มุมเสี่ยงเซียมซี"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ม่ายู้+ขนมหวาน+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/ม่ายู้%20พนัสนิคม",
      tiktokUrl: "https://www.tiktok.com/@mayoodessert?_r=1&_t=ZS-9CZrtPEuIVB",
      content: {
        topics: [
          "นึกว่าอยู่ฮ่องกง! 'ม่ายู้' คาเฟ่ขนมหวานจีนใจกลางพนัสนิคม บัวลอย+บิงซูเครื่องแน่น",
          "ลองเมนูแปลกแต่ปัง! ไอศกรีมบ๊วยพริกเกลือ & บิงซูน้ำลำไยที่ร้านม่ายู้ พนัส"
        ],
        bestLight: "14:30 – 16:00 น. แสงเข้ากระจกพื้นตารางหมากรุกสวย หรือ 18:00 น. เปิดไฟโคมแดงสุดปัง",
        outfitTip: "สีขาว แดงเบอกันดี ดำ หรือสไตล์ Y2K / Modern Chinese ถ่ายคู่โคมแดงและพื้นหมากรุกขึ้นกล้องมาก",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตั้งกล้องหน้าหัวมุมตึกให้เห็นป้ายไฟ 'ม่ายู้ 如' และโคมแดงเรียงสองข้าง เดินผลักประตูไม้เข้าร้าน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "นั่งโต๊ะติดผนังแดง–เขียวเห็นพื้นลายตารางหมากรุก ถือถ้วยบิงซูหรือแก้วชานมไข่มุกจิ๋ว" },
          { step: "Shot 3 (B-Roll อาหารยั่วน้ำลาย)", detail: "ช็อตตักบัวลอยไส้งาดำ/ไข่เค็มยืดๆ ช็อตเทนมราดบิงซู และช็อตเขย่ากระบอกเซียมซีเล่นในร้าน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ให้คะแนนรสชาติ (ความหวานพอดี) ปักหมุดวงเวียนหอนาฬิกา และโน้ตไว้ว่าร้านหยุดวันพุธ" }
        ]
      }
    },

    /* ===================== DAY 2 CORE: VINTAGE COFFEE, BASKETRY, TBHC, MATCHA, GARDEN CAFE, 80's STEAK ===================== */
    {
      id: "kolin-coffee",
      defaultDay: 2,
      district: "food",
      category: "food",
      badges: ["4 ย่านวัฒนธรรม", "ตำนาน 80 ปี"],
      nameTh: "โกหลิน กาแฟโบราณ & ร้านนำไทย (80 ปี)",
      nameEn: "Kolin & Nam Thai 80-Year Heritage Coffee",
      nameZh: "80 年古法咖啡馆（高林 & 南泰老店）",
      areaTh: "ย่านพนัสชวนชิม • ตลาดเก่าพนัสนิคม",
      lat: 13.4494,
      lng: 101.1802,
      image: "assets/images/food-kolin-coffee.jpg",
      secondaryImage: "assets/images/food-softboiled-egg.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 360,   // 06:00
      closeMin: 840,  // 14:00
      hoursTextTh: "เปิดทุกวัน 06:00 – 14:00 น. (แนะนำ 08:00 น. บรรยากาศสภากาแฟคลาสสิก)",
      hoursTextEn: "Daily 06:00 – 14:00 (best vintage morning vibe at 08:00)",
      hoursTextZh: "每日 06:00 – 14:00（推荐 08:00 体验传统早茶氛围）",
      closedNote: "",
      visitMin: 35,
      photoMin: 20,
      rating: 4.7,
      reviewCountText: "Google Maps & SEED • 160+ รีวิว",
      reviewSource: "Google Maps / SEED Stories",
      comments: [
        "“เริ่มเช้าวันใหม่ที่พนัสต้องมากินไข่ลวกคู่กาแฟโบราณและปาท่องโก๋ โปสเตอร์หนังไทยเก่าในร้านคลาสสิกสุดๆ”",
        "“กาแฟชงถุงโบราณหอมเข้มข้น เจ้าของร้านใจดีคุยสนุก เป็นเสน่ห์ Slow Life ของคนพนัสแท้ๆ”"
      ],
      highlights: ["กาแฟโบราณชงถุง & ไข่ลวกสูตรดั้งเดิม", "ผนังโปสเตอร์ภาพยนตร์ไทยยุคเก่า", "เปิดเช้าพร้อมเริ่มต้นทริป 08:00 น."],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านนำไทย+กาแฟโบราณ+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.google.com/maps/search/?api=1&query=กาแฟโบราณ+พนัสนิคม+ชลบุรี",
      tiktokUrl: "",
      content: {
        topics: [
          "ตื่น 8 โมงเช้ามากินอะไรที่พนัสนิคม? เปิดวันด้วยสภากาแฟโบราณ 80 ปี & ไข่ลวก!",
          "ฟีลหนังไทยยุค 90! คาเฟ่วินเทจของจริงที่ไม่ต้องเซ็ตฉาก"
        ],
        bestLight: "08:00 – 09:00 น. แสงเช้าเฉียงผ่านประตูไม้บานเฟี้ยมเกิดลำแสงสวยมาก",
        outfitTip: "เสื้อเชิ้ตผ้าลินินหรือเสื้อยืดสีพื้นโทนอบอุ่น เข้ากับบรรยากาศโต๊ะหินอ่อนและโปสเตอร์เก่า",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อต ASMR เสียงเคาะไข่ลวกใส่แก้ว เหยาะซอสแม็กกี้+พริกไทย และควันหอมจากกาแฟร้อน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมย้อนแสงหน้าประตูบานเฟี้ยมหรือหน้าผนังโปสเตอร์หนังเก่า ถือแก้วกาแฟโบราณ" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "ถ่ายคุณลุง/คุณป้าชงกาแฟผ่านถุงชงโบราณ รินชาเย็นสีส้มสดสลับแก้วไปมา" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "จิบกาแฟแล้วหันกล้องเดินออกหน้าร้านมุ่งหน้าสู่ 'ถนนตลาดจักสาน' ที่อยู่ห่างไปแค่ 3 นาที" }
        ]
      }
    },
    {
      id: "basketry-market",
      defaultDay: 2,
      district: "basketry",
      category: "culture",
      badges: ["PDF แนะนำ", "4 ย่านวัฒนธรรม"],
      nameTh: "ตลาดจักสานพนัสนิคม (ถนนอินทอาษา • ร้านวิไลภัณฑ์)",
      nameEn: "Phanat Nikhom Bamboo Basketry Market",
      nameZh: "帕那尼空竹编工艺市场（因塔阿萨路）",
      areaTh: "ย่านตลาดจักสาน • ถ.อินทอาษา",
      lat: 13.4475,
      lng: 101.1833,
      image: "assets/images/basketry-vilaiphan.jpg",
      secondaryImage: "assets/images/basketry-inside-shop.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 510,   // 08:30
      closeMin: 1020, // 17:00
      hoursTextTh: "เปิดทุกวัน 08:30 – 17:00 น.",
      hoursTextEn: "Daily 08:30 – 17:00",
      hoursTextZh: "每日 08:30 – 17:00",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 4.5,
      reviewCountText: "Google Maps & TikTok • 500+ รีวิว",
      reviewSource: "Google Maps / TikTok",
      comments: [
        "“ละลานตามาก! เครื่องจักสานเรียงเต็มผนังทั้งตะกร้า กระเป๋า ฝาชี โคมไฟ ราคาเริ่มต้นหลักสิบ ได้ของฝากสวยๆ กลับเพียบ”",
        "“ถ่ายรูปหน้าร้านที่แขวนกระเป๋าสานเต็มกำแพงออกมาฟีล Editorial ญี่ปุ่น/มินิมอลมาก แนะนำเลย”"
      ],
      highlights: ["หนึ่งในแหล่งรวมจักสานไม้ไผ่ที่ใหญ่ที่สุดในโลก", "ช้อปกระเป๋าสาน ตะกร้า โคมไฟพร็อพแต่งบ้าน", "มุมถ่ายรูปผนังงานสานเต็มเฟรมสุดยูนีค"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ตลาดจักสานพนัสนิคม+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStNVGmP5/",
      tiktokUrl: "https://vt.tiktok.com/ZStNVGmP5/",
      content: {
        topics: [
          "ช้อปกระเป๋าสานหลักร้อยถึงหลักหมื่น! ตลาดจักสานพนัสนิคมที่ใหญ่ระดับโลก",
          "ได้พร็อพถ่ายรูปคาเฟ่แล้ว! พาเดินเลือกกระเป๋าไม้ไผ่มินิมอลที่ตลาดจักสาน"
        ],
        bestLight: "09:00 – 11:00 น. แสงเข้าหน้าร้านพอดี เห็นสีทองของไม้ไผ่และหวายชัด",
        outfitTip: "ชุดเดรสผ้าฝ้าย ลินินสีขาว–ครีม หรือเอิร์ธโทน ถือตะกร้าสานถ่ายรูปเข้าชุดสุดๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินเลื่อนกล้องผ่านแนวตะกร้าและโคมไฟจักสานที่แขวนเรียงสูงจากพื้นจรดเพดาน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยืนถือกระเป๋าสานใบโปรดหน้ากำแพงเครื่องจักสานแน่นๆ (เหมือนปกนิตยสารท่องเที่ยว)" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "ถ่าย Close-up พื้นผิวเส้นตอกไม้ไผ่ ลองจับลองสะพายกระเป๋าสัก 3 ทรงเปรียบเทียบกัน" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "โชว์ของฝากที่สอยได้จริง พร้อมชวนไปดูเบื้องหลังฝีมือครูช่างระดับ GI ที่จุดถัดไป" }
        ]
      }
    },
    {
      id: "tbhc-center",
      defaultDay: 2,
      district: "basketry",
      category: "culture",
      badges: ["GI พ.ศ. 2548", "SACIT #167"],
      nameTh: "ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่ (TBHC 1978)",
      nameEn: "Traditional Bamboo Handicraft Center (TBHC 1978)",
      nameZh: "传统竹编手工艺中心（TBHC 1978）",
      areaTh: "ย่านตลาดจักสาน • 36 ถ.อินทอาษา (คุณคมกฤช บริบูรณ์)",
      lat: 13.4469,
      lng: 101.1846,
      image: "assets/images/spot8-mothers-weaving.jpg",
      secondaryImage: "assets/images/spot8-komkrit-bag.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 540,   // 09:00
      closeMin: 1020, // 17:00
      hoursTextTh: "เปิดทุกวัน 09:00 – 17:00 น. (เข้าชมฟรี • โทร 038-461-313)",
      hoursTextEn: "Daily 09:00 – 17:00 (Free admission • Tel 038-461-313)",
      hoursTextZh: "每日 09:00 – 17:00（免费参观）",
      closedNote: "",
      visitMin: 40,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "Google Maps & SACIT • 110+ รีวิว",
      reviewSource: "Google Maps / SACIT",
      comments: [
        "“ได้เห็นแม่ๆ ช่างฝีมือสานตอกไม้ไผ่เส้นเล็ก 1.5 มม. กับตาตัวเอง ทึ่งมาก! กระเป๋าลายพิกุลสวยระดับแบรนด์หรู”",
        "“ศูนย์เรียนรู้เปิดให้เข้าชมฟรี คุณคมกฤชและทีมต้อนรับอบอุ่น ได้เข้าใจคุณค่าหัตถศิลป์ GI พนัสนิคมแท้จริง”"
      ],
      highlights: ["ชมแม่ๆ ช่างฝีมือสานลายดอกพิกุล GI สดๆ", "โชว์รูมกระเป๋าบ้านปราณี & บริบูรณ์ ระดับ APEC", "ดูเพิ่มเติมในแท็บ 'หัตถศิลป์จักสานพนัสนิคม'"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่+พนัสนิคม+ชลบุรี",
      reviewUrl: "basketry-3d.html",
      tiktokUrl: "",
      content: {
        topics: [
          "ทำไมกระเป๋าไม้ไผ่พนัสนิคมใบละหลักหมื่น? พาดูฝีมือแม่ๆ สานตอก 1.5 มม. สดๆ!",
          "เบื้องหลังหัตถศิลป์ไทยระดับ APEC 2022 ที่ศูนย์ TBHC 1978 พนัสนิคม"
        ],
        bestLight: "10:00 – 12:00 น. แสงธรรมชาติในศาลาจักสานนุ่มนวล เห็นรายละเอียดมือสานชัด",
        outfitTip: "ชุดสุภาพสบายๆ โทนสีกลาง เพื่อไม่แย่งซีนความเงางามของเส้นตอกไม้ไผ่สีทอง",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อต Macro ใกล้สุดๆ เห็นนิ้วมือแม่ช่างฝีมือสอดเส้นตอก 1.5 มม. ขึ้นลายดอกพิกุลทีละดอก" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายภาพบรรยากาศกลุ่มแม่ๆ นั่งล้อมวงจักสาน และมุมโชว์รูมกระเป๋าจักสานรุ่น Masterpiece" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "ถ่ายเปรียบเทียบไม้ไผ่นวล → เส้นตอกละเอียด → กระเป๋าใบสำเร็จบุผ้าไหมไทย" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เล่าความประทับใจภูมิปัญญา 48 ปีตั้งแต่ปี 2521 พร้อมแปะลิงก์หน้าหัตถศิลป์จักสานฯ" }
        ]
      }
    },
    {
      id: "godang-matcha",
      defaultDay: 2,
      district: "cafe",
      category: "cafe",
      badges: ["คาเฟ่ Lemon8 ฮิต", "สายมัทฉะห้ามพลาด"],
      nameTh: "โกดัง Matcha & Board Game (Godang Matcha)",
      nameEn: "Godang Matcha & Board Game Cafe",
      nameZh: "Godang 仓库抹茶与桌游馆",
      areaTh: "13/2 ซอยศรีกุญชร 4 • ตัวเมืองพนัสนิคม (ห่างตลาดจักสาน 4 นาที)",
      lat: 13.4452,
      lng: 101.1862,
      image: "assets/images/trip/cafe-godang-matcha.jpg",
      imageSourceNote: "ภาพบรรยากาศคอนเซปต์ตามรีวิว Lemon8",
      openMin: 480,   // 08:00
      closeMin: 990,  // 16:30
      hoursTextTh: "เปิดทุกวัน 08:00 – 16:30 น. (สังเกตรั้วสีดำ ป้าย MATCHA)",
      hoursTextEn: "Daily 08:00 – 16:30",
      hoursTextZh: "每日 08:00 – 16:30",
      closedNote: "ปิด 16:30 น. • เหมาะแวะช่วงเที่ยงถึงบ่ายต้นๆ",
      visitMin: 40,
      photoMin: 25,
      rating: 4.9,
      reviewCountText: "Lemon8 & Wongnai • 5.0★ (30+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai",
      comments: [
        "“สายมัทฉะต้องมา! มีมัทฉะหลายโทนเกรดพิธีการ ชงละเมียดมาก แนะนำ Matcha Coconut กับ Matcha Yuzu Soda ไม่ขมโดด” — รีวิวจาก Lemon8",
        "“ร้านลับบรรยากาศอบอุ่น มีห้องบอร์ดเกมให้นั่งเล่นกับเพื่อน และมีน้องหมาน้องแมวสุดน่ารักมาต้อนรับด้วย Pet-friendly!” — รีวิวจาก Lemon8"
      ],
      highlights: ["มัทฉะเกรดพิธีการชงสดด้วยแปรงไม้ไผ่", "Matcha Coconut & Matcha Yuzu Soda ยอดฮิต", "โซน Board Game + Pet-friendly น้องหมาน้องแมว"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=โกดัง+Matcha+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/โกดัง%20matcha%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "เจอมัทฉะลับระดับเทพในพนัสนิคม! 'โกดัง Matcha' ชงสดเกรดพิธีการ + เล่นบอร์ดเกม",
          "สายชาเขียวห้ามพลาด — Matcha Coconut ที่นัวที่สุดในชลบุรี"
        ],
        bestLight: "11:30 – 14:00 น. แสงอบอุ่นในบาร์ไม้ญี่ปุ่น ถ่ายสีเขียวมัทฉะสดขึ้นกล้องมาก",
        outfitTip: "โทนขาว ครีม เขียวมัทฉะ หรือน้ำตาลมูจิ ให้มู้ดคาเฟ่ญี่ปุ่น",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อต Slow-motion ตีผงมัทฉะด้วยแปรงชะเซนในชามเซรามิกแล้วรินลงแก้วน้ำมะพร้าวใส่น้ำแข็ง" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมหน้าป้าย MATCHA รั้วสีดำสไตล์โกดังญี่ปุ่น และมุมเคาน์เตอร์บาร์ชงชา" },
          { step: "Shot 3 (B-Roll กิจกรรม)", detail: "ถ่ายบรรยากาศหยิบบอร์ดเกมมาเล่นกับเพื่อน + ช็อตเล่นกับน้องหมาน้องแมวในร้าน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "รีวิวโน้ตกลิ่นมัทฉะ (สาหร่าย/ถั่ว/หอมนัว) พร้อมบอกพิกัดซอยศรีกุญชร 4" }
        ]
      }
    },
    {
      id: "the13-coffee",
      defaultDay: 2,
      district: "cafe",
      category: "cafe",
      badges: ["คาเฟ่ Lemon8 ฮิต", "สวนน้ำตก & ละอองน้ำ"],
      nameTh: "The 13 Coffee & Chill",
      nameEn: "The 13 Coffee & Chill Garden Cafe",
      nameZh: "The 13 森林瀑布喷雾咖啡馆",
      areaTh: "ต.นาเริก • อ.พนัสนิคม (คาเฟ่ในสวนร่มรื่น)",
      lat: 13.379438,
      lng: 101.270813,
      image: "assets/images/trip/cafe-the13-garden.jpg",
      imageSourceNote: "ภาพบรรยากาศคอนเซปต์ตามรีวิว Lemon8",
      openMin: 540,   // 09:00
      closeMin: 1020, // 17:00
      hoursTextTh: "เปิดทุกวัน 09:00 – 17:00 น. (ครัวปิด 16:00 น. / เครื่องดื่มปิด 16:30 น.)",
      hoursTextEn: "Daily 09:00 – 17:00 (Kitchen closes 16:00)",
      hoursTextZh: "每日 09:00 – 17:00（厨房 16:00 截单）",
      closedNote: "แนะนำเช็กวันหยุดพิเศษกับเพจร้าน • ครัวปิด 16:00 น.",
      visitMin: 45,
      photoMin: 30,
      rating: 4.6,
      reviewCountText: "Lemon8 & Google Maps • 4.6★ (220+ รีวิว)",
      reviewSource: "Lemon8 / Google Maps",
      comments: [
        "“ร่มรื่นสมชื่อมาก ต้นไม้เขียวชอุ่ม มีน้ำตกจำลองกับละอองน้ำพ่นตลอดเย็นสบายแม้อากาศร้อน” — รีวิวจาก Lemon8",
        "“คาปูชิโน่เย็นเข้มข้น ครัวซองต์อัลมอนด์กับขนมปังกระเทียมอบสดใหม่หอมมาก เมี่ยงก๋วยเตี๋ยวก็อร่อย” — รีวิวจาก Lemon8"
      ],
      highlights: ["สวนป่าสีเขียว + มุมน้ำตกและละอองน้ำคลายร้อน", "คาปูชิโน่เย็น ครัวซองต์อัลมอนด์ & ขนมปังกระเทียม", "มุมพักผ่อนเงียบสงบถ่ายรูปฟีลเขาใหญ่ใกล้เมืองพนัส"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=THE+13+Coffee+and+Chill+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/the%2013%20coffee%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "ยกเขาใหญ่มาไว้พนัสนิคม! The 13 Coffee คาเฟ่ในสวนน้ำตกมีละอองหมอกเย็นฉ่ำ",
          "หนีร้อนมานั่งชิล! รีวิวครัวซองต์อัลมอนด์ & คาเฟ่ป่าลับชลบุรี"
        ],
        bestLight: "13:30 – 15:30 น. แสงแดดส่องทะลุใบไม้กระทบละอองหมอกเป็นลำแสง Tyndall สุดฟุ้ง!",
        outfitTip: "เดรสขาว ครีม เหลืองอ่อน หรือชุดมินิมอลสีสว่าง ตัดกับฉากหลังสวนป่าสีเขียวเข้ม",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ถ่ายมุมแสงแดดทะลุละอองน้ำหมอกในสวนเฟิร์น เคลื่อนกล้องช้าๆ เหมือนเดินเข้าป่าเทพนิยาย" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายภาพเต็มตัวบนทางเดินไม้ข้างน้ำตกจำลอง หรือนั่งโต๊ะไม้ท่ามกลางต้นไม้เขียว" },
          { step: "Shot 3 (B-Roll เมนูเด็ด)", detail: "ช็อตฉีกครัวซองต์อัลมอนด์กรอบๆ คู่คาปูชิโน่เย็นและขนมปังกระเทียมอบใหม่" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "ปิดบรรยากาศการพักผ่อนช่วงบ่ายก่อนขับรถกลับเข้าเมืองพนัสรับลมเย็นมื้อค่ำ" }
        ]
      }
    },
    {
      id: "steak-80s",
      defaultDay: 2,
      district: "food",
      category: "food",
      isEveningBonus: true,
      badges: ["PDF แนะนำ", "ดินเนอร์พิเศษ 16:00–21:00"],
      nameTh: "ร้านสเต็กพนัสนิคม (คลาสสิค ฟังเพลงยุค 80's)",
      nameEn: "Phanat Classic 80's Steakhouse",
      nameZh: "帕那尼空 80 年代复古牛排馆",
      areaTh: "แถวตลาดจักสาน • ตัวเมืองพนัสนิคม",
      lat: 13.4480,
      lng: 101.1826,
      image: "assets/images/trip/food-steak-80s.jpg",
      imageSourceNote: "ภาพบรรยากาศคอนเซปต์ 80's ตามโน้ต PDF",
      openMin: 960,   // 16:00
      closeMin: 1260, // 21:00
      hoursTextTh: "เปิดช่วงเย็น 16:00 – 21:00 น. (ต่อท้ายตาราง 08:00–16:00 น. ได้พอดี!)",
      hoursTextEn: "Evening 16:00 – 21:00 (Ideal dinner after 16:00 schedule)",
      hoursTextZh: "晚间 16:00 – 21:00（衔接 16:00 后晚餐绝佳选择）",
      closedNote: "เปิด 16:00 น. • เหมาะเป็นมื้อเย็นปิดท้ายวัน",
      visitMin: 55,
      photoMin: 20,
      rating: 4.6,
      reviewCountText: "TikTok & Local Review • ยอดนิยมคนพนัส",
      reviewSource: "TikTok / Lemon8",
      comments: [
        "“บรรยากาศคลาสสิคมาก เปิดเพลงยุค 80's คลอทั้งร้าน อยู่แถวตลาดจักสาน มากินสเต็กตอนเย็นคือได้ฟีลสุดๆ” — จากโพสต์แนะนำ TikTok",
        "“สเต็กย่างร้อนๆ ราคาเป็นมิตร นั่งชิลคุยกับเพื่อนยาวๆ หลังเที่ยวคาเฟ่ครบทั้งวัน”"
      ],
      highlights: ["บรรยากาศเรโทรคลาสสิค เปิดเพลงยุค 80's", "ทำเลใกล้ย่านตลาดจักสานเดินทางสะดวก", "เปิด 16:00 น. ต่อจากตารางเที่ยว 08:00–16:00 น. พอดีเป๊ะ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านสเต็กพนัสนิคม+ตลาดจักสาน+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStN4stxd/",
      tiktokUrl: "https://vt.tiktok.com/ZStN4stxd/",
      content: {
        topics: [
          "ปิดท้ายวันที่ 2 แบบเท่ๆ! ร้านสเต็กแนวคลาสสิคฟังเพลงยุค 80's แถวตลาดจักสานพนัส",
          "Hidden Gem มื้อเย็นพนัสนิคม — สเต็กร้อนๆ กับเพลย์ลิสต์ 80's สุดอบอุ่น"
        ],
        bestLight: "17:00 – 19:00 น. แสงไฟโทนอุ่น (Warm Tungsten) ในร้านส่องจานสเต็กดูน่ากินมาก",
        outfitTip: "ลุค Smart Casual / Retro 80's แจ็กเก็ตยีนส์หรือเสื้อโทนเข้ม",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดคลิปด้วยเสียงเพลง 80's คลอเบาๆ พร้อมช็อตไอน้ำร้อนลอยจากจานสเต็กเพิ่งเสิร์ฟ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมโต๊ะไม้ใต้ไฟสีส้มอุ่นๆ เห็นของตกแต่งแนวคลาสสิคในร้านเป็นฉากหลัง" },
          { step: "Shot 3 (B-Roll อาหาร)", detail: "ช็อตมีดหั่นสเต็กเนื้อ/หมูให้เห็นความฉ่ำ ราดซอสพริกไทยดำ และชนแก้วเครื่องดื่ม" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปความฟินของวันที่ 2 พร้อมโน้ตเวลาเปิด 16:00–21:00 น. ให้เพื่อนๆ ตามมาถูกเวลา" }
        ]
      }
    },

    /* ===================== DAY 3 CORE: WAT NA MATUM, WAT LUANG PHI SAM, KOKUKA, ROMRUENROM ===================== */
    {
      id: "wat-namatum",
      defaultDay: 3,
      district: "temple",
      category: "culture",
      badges: ["PDF แนะนำ", "Unseen พนัสนิคม"],
      nameTh: "วัดนามะตูม (พระมหาเจดีย์พุทธรัตนะศรีพนัสนิคม)",
      nameEn: "Wat Na Matum (White Pagoda)",
      nameZh: "纳玛敦寺（白塔金殿）",
      areaTh: "ต.นามะตูม • อ.พนัสนิคม (ห่างตัวเมือง 8 นาที)",
      lat: 13.4215,
      lng: 101.18786,
      image: "assets/images/trip/trip-wat-namatum.jpg",
      imageSourceNote: "ภาพจริงจากลิสต์เช็คอิน PDF",
      openMin: 480,   // 08:00
      closeMin: 1020, // 17:00
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น.",
      hoursTextEn: "Daily 08:00 – 17:00",
      hoursTextZh: "每日 08:00 – 17:00",
      closedNote: "",
      visitMin: 35,
      photoMin: 25,
      rating: 4.7,
      reviewCountText: "Google Maps & TikTok • 700+ รีวิว",
      reviewSource: "Google Maps / TikTok",
      comments: [
        "“พระมหาเจดีย์สีขาวตัดลายทองและฟ้าใสอลังการมาก! ถ่ายลอดซุ้มระเบียงสีทองเข้าไปเห็นองค์เจดีย์เต็มตา สวยเกินคาด”",
        "“วัดสะอาด กว้างขวาง เงียบสงบ มีท้าวเวสสุวรรณให้สักการะ เหมาะเริ่มเช้าวันสุดท้ายแบบอิ่มบุญ”"
      ],
      highlights: ["พระมหาเจดีย์ทรงระฆังคว่ำสีขาว–ทองสุดวิจิตร", "มุมเฟรมซุ้มลายกนกทองรับองค์เจดีย์", "บรรยากาศสงบ สะอาด ลานจอดรถกว้าง"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=วัดนามะตูม+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStNXRyB4/",
      tiktokUrl: "https://vt.tiktok.com/ZStNXRyB4/",
      content: {
        topics: [
          "Unseen พนัสนิคม! วัดนามะตูม เจดีย์สีขาว–ทองตัดฟ้าใส สวยอลังการทุกมุม",
          "มุมถ่ายรูปซุ้มทองวัดนามะตูม — กดชัตเตอร์ตรงไหนก็เหมือนภาพวาด!"
        ],
        bestLight: "08:00 – 09:30 น. ท้องฟ้าสีน้ำเงินเข้มตัดกับเจดีย์สีขาวและลายทองสวยที่สุดของวัน",
        outfitTip: "ชุดสุภาพสีขาว ครีม หรือผ้าไทยร่วมสมัย งดเสื้อเปิดไหล่/กางเกงขาสั้นเพื่อความเหมาะสม",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตั้งเลนส์มุมกว้าง (0.5×) กดมุมต่ำกลางช่องซุ้มประตูสีทองให้สองข้างกรอบเป็นเฟรมนำสายตาสู่ยอดเจดีย์ขาว" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยืนมององค์เจดีย์หันข้างเบาๆ ตรงระเบียงทอง แสงเช้าสะท้อนพื้นหินอ่อนเงาสวยมาก" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "ถ่ายลวดลายปูนปั้นรอบฐานเจดีย์ กราบพระในอุโบสถสีขาว และปิดทอง/ไหว้ขอพร" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "แชร์ทริคมา 8 โมงเช้าคนน้อยไม่ร้อน ก่อนมุ่งหน้าสู่ถ้ำพญานาควัดหลวงพี่แซม" }
        ]
      }
    },
    {
      id: "wat-luangphisam",
      defaultDay: 3,
      district: "temple",
      category: "culture",
      badges: ["PDF แนะนำ", "ถ้ำพญานาค Unseen"],
      nameTh: "วัดหลวงพี่แซม (ถ้ำลอดมหาจักรพรรดิ)",
      nameEn: "Wat Luang Phi Sam (Naga Cave)",
      nameZh: "龙披森寺（七头那伽地下圣洞）",
      areaTh: "ถ.สาย 331 กม.100 ต.หนองปรือ • อ.พนัสนิคม",
      lat: 13.506766,
      lng: 101.2614,
      image: "assets/images/trip/trip-wat-luangphisam.jpg",
      imageSourceNote: "ภาพจริงจากลิสต์เช็คอิน PDF",
      openMin: 480,   // 08:00
      closeMin: 1020, // 17:00
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น. (ลานจอดรถกว้างขวาง)",
      hoursTextEn: "Daily 08:00 – 17:00",
      hoursTextZh: "每日 08:00 – 17:00",
      closedNote: "",
      visitMin: 45,
      photoMin: 25,
      rating: 4.6,
      reviewCountText: "Google Maps & Lemon8 • 1,200+ รีวิว",
      reviewSource: "Google Maps / Lemon8",
      comments: [
        "“ถ้ำลอดมหาจักรพรรดิอลังการและขลังมาก! ภายในเย็นสบาย มีแสงธรรมชาติส่องจากด้านบนลงบ่อน้ำพญานาค 7 เศียร”",
        "“ไหว้หลวงพ่อยิ้มเปิดฟ้าและลอดถ้ำพญานาคเสร็จ เดินออกมาหน้าวัดเจอคาเฟ่ ขอก-คุง-ค่า นั่งพักได้เลย สะดวกมาก”"
      ],
      highlights: ["ถ้ำลอดมหาจักรพรรดิ จำลองเมืองบาดาลพญานาค 7 เศียร", "กราบไหว้หลวงพ่อยิ้มเปิดฟ้า & ถวายลูกแก้วปู่อันตนาคราช", "เดินเชื่อมไปคาเฟ่ ขอก-คุง-ค่า ได้ทันทีในจุดเดียว"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=วัดหลวงพี่แซม+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      tiktokUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      content: {
        topics: [
          "ตื่นตาเมืองบาดาลพญานาค 7 เศียร! ถ้ำลอดมหาจักรพรรดิ วัดหลวงพี่แซม พนัสนิคม",
          "ทริปสายบุญ + คาเฟ่ในจุดเดียว! ไหว้พระวัดหลวงพี่แซม ต่อด้วยคาเฟ่ลับในวัด"
        ],
        bestLight: "09:30 – 11:30 น. ลำแสงธรรมชาติจากปากถ้ำส่องลงบ่อน้ำพญานาคสวยงาม",
        outfitTip: "แต่งกายสุภาพโทนขาว ครีม หรือผ้าไทยสบายๆ พร้อมรองเท้าถอดใส่ง่าย",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินถือกล้องผ่านปากถ้ำเข้าสู่โถงถ้ำลอดมหาจักรพรรดิ เผยให้เห็นองค์พญานาค 7 เศียรและบ่อน้ำเรืองแสง" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมกว้างด้านหลังตอนนั่งพนมมือสักการะหน้าเสื่อริมบ่อน้ำพญานาค (ได้ความขลังและสเกลถ้ำเต็มเฟรม)" },
          { step: "Shot 3 (B-Roll เล่าเรื่อง)", detail: "เก็บช็อตหินงอกหินย้อยจำลอง หลวงพ่อยิ้มเปิดฟ้า และบรรยากาศผู้คนทำบุญอย่างสงบ" },
          { step: "Shot 4 (คำพูดปิด/Transition)", detail: "เดินออกจากปากถ้ำตัดภาพตรงเข้าสู่โซนสวนสีเขียวของ 'คาเฟ่ ขอก-คุง-ค่า' ที่อยู่ติดกัน!" }
        ]
      }
    },
    {
      id: "kokuka-cafe",
      defaultDay: 3,
      district: "cafe",
      category: "cafe",
      badges: ["PDF แนะนำ", "คาเฟ่ Lemon8 ฮิต"],
      nameTh: "คาเฟ่ ขอก-คุง-ค่า (KOKUKA Cafe @ วัดหลวงพี่แซม)",
      nameEn: "KOKUKA Cafe (Wat Luang Phi Sam)",
      nameZh: "KOKUKA 寺畔日式森林咖啡馆",
      areaTh: "บริเวณวัดหลวงพี่แซม ถ.สาย 331 • อ.พนัสนิคม",
      lat: 13.5071,
      lng: 101.2618,
      image: "assets/images/trip/trip-kokuka-cafe.jpg",
      imageSourceNote: "ภาพจริงจากลิสต์เช็คอิน PDF (รีวิว Lemon8)",
      openMin: 480,   // 08:00
      closeMin: 1020, // 17:00
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น. (Pet-friendly • มีห้องแอร์ & สวนน้ำตก)",
      hoursTextEn: "Daily 08:00 – 17:00 (Pet-friendly • Indoor AC & Waterfall Garden)",
      hoursTextZh: "每日 08:00 – 17:00（宠物友好 • 室内空调与瀑布花园）",
      closedNote: "",
      visitMin: 40,
      photoMin: 30,
      rating: 4.5,
      reviewCountText: "Lemon8 & Wongnai • 4.5★ (90+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai",
      comments: [
        "“คาเฟ่ลับในวัดที่มู้ดดีมากกก! สไตล์มินิมอลญี่ปุ่นโทนไม้ มีน้ำตกในสวนและกำแพงข้อความ 'เติบโตแล้วไปต่อ / เคลียร์ใจแล้วไปต่อ'” — รีวิวจาก Lemon8",
        "“เครื่องดื่มกับเบเกอรี่ราคามิตรภาพ เริ่มต้น 35–40 บาท มีโซนห้องแอร์เย็นสบาย พาน้องหมาเข้าโซนสวนได้ด้วย” — รีวิวจาก Lemon8 & Wongnai"
      ],
      highlights: ["ทางเดินไม้โค้งมินิมอลญี่ปุ่นโอบล้อมสวนน้ำตก", "กำแพงซุ้มโค้งป้ายฮีลใจ 'เติบโตแล้วไปต่อ'", "เครื่องดื่มราคามิตรภาพเริ่ม 35–40 บาท + Pet-friendly"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=KOKUKA+Cafe+ขอกคุงค่า+วัดหลวงพี่แซม+พนัสนิคม",
      reviewUrl: "https://www.lemon8-app.com/discover/ขอกคุงค่า%20วัดหลวงพี่แซม",
      tiktokUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      content: {
        topics: [
          "คาเฟ่ลับในวัดพนัสนิคม! 'ขอก-คุง-ค่า' มู้ดญี่ปุ่นเต็มสิบ แก้วละ 40 บาทแต่วิวหลักล้าน",
          "มุมถ่ายรูปฮีลใจ 'เติบโตแล้วไปต่อ' ที่ KOKUKA Cafe วัดหลวงพี่แซม"
        ],
        bestLight: "10:30 – 13:30 น. แสงธรรมชาติส่องผ่านหลังคาไม้โค้งและต้นไม้เขียวฉ่ำ",
        outfitTip: "ชุดมินิมอลโทนขาว เบจ เขียวมะกอก หรือน้ำตาล เข้ากับผนังปูนเบจและงานไม้ญี่ปุ่น",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินถ่ายตามแนวทางเดินไม้โค้งริมสวนสีเขียว เห็นเรือนกระจกไม้สไตล์ญี่ปุ่นเต็มเฟรม" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยืนถ่ายหน้ากำแพงซุ้มโค้งสีเบจที่มีข้อความ 'เติบโตแล้วไปต่อ' (มุมซิกเนเจอร์ที่ชาว Lemon8 ห้ามพลาด!)" },
          { step: "Shot 3 (B-Roll ผ่อนคลาย)", detail: "ถ่ายเสียงน้ำตกไหลในสวน วางแก้วกาแฟบนเคาน์เตอร์ไม้ และบรรยากาศ Sharing Zone สบายๆ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แชร์คำคมฮีลใจจากป้ายในร้าน พร้อมรีวิวราคาสุดน่ารักหลักสิบ" }
        ]
      }
    },
    {
      id: "romruenrom-cafe",
      defaultDay: 3,
      district: "cafe",
      category: "cafe",
      badges: ["คาเฟ่ Lemon8 ฮิต", "เรือนกระจก + ไซบีเรียน"],
      nameTh: "ร่มรื่นรมย์ คาเฟ่ (Romruenrom Cafe & หมูล่องเรือ)",
      nameEn: "Romruenrom Glasshouse Cafe & Boat Noodles",
      nameZh: "Romruenrom 玻璃屋花园咖啡馆",
      areaTh: "กลางซอยลังเล (ถ.เทศบาลพัฒนา) ใกล้ห้าแยกพนัสนิคม",
      lat: 13.4525,
      lng: 101.1835,
      image: "assets/images/trip/cafe-romruenrom.jpg",
      imageSourceNote: "ภาพบรรยากาศคอนเซปต์ตามรีวิว Lemon8",
      openMin: 540,   // 09:00
      closeMin: 1110, // 18:30
      hoursTextTh: "เปิดทุกวัน 09:00 – 18:30 น. (โซนก๋วยเตี๋ยวเรือเปิดถึง ~20:00 น.)",
      hoursTextEn: "Daily 09:00 – 18:30 (Boat noodle zone until ~20:00)",
      hoursTextZh: "每日 09:00 – 18:30（船面区营业至约 20:00）",
      closedNote: "",
      visitMin: 50,
      photoMin: 30,
      rating: 4.5,
      reviewCountText: "Lemon8 4.7★ • Wongnai 3.9★ (60+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai",
      comments: [
        "“ครบจบในที่เดียว! กินก๋วยเตี๋ยวเรือหมูล่องเรือเข้มข้นเสร็จเดินเข้าคาเฟ่เรือนกระจกต่อได้เลย ใต้ต้นหูกระจงใหญ่ร่มรื่นมาก” — รีวิวจาก Lemon8",
        "“ไฮไลต์คือน้องหมาไซบีเรียนตัวโตใจดี ให้เข้าไปเล่นถ่ายรูปฟรีไม่เสียค่าเข้า น่ารักมาก!” — รีวิวจาก Lemon8 & Wongnai"
      ],
      highlights: ["Glass House เรือนกระจกใต้ต้นไม้ใหญ่ร่มรื่น", "ครบทั้งมื้อเที่ยง (ก๋วยเตี๋ยวเรือ) + คาเฟ่ขนมหวาน", "น้องหมาไซบีเรียนใจดีถ่ายรูปเล่นได้ฟรี"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร่มรื่นรมย์+คาเฟ่+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/ร่มรื่นรมย์%20คาเฟ่%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "ปิดทริป 3 วัน 2 คืนแบบฟินสุด! คาเฟ่เรือนกระจก + ก๋วยเตี๋ยวเรือ + น้องไซบีเรียนใจดี",
          "จบครบในที่เดียวที่ 'ร่มรื่นรมย์ คาเฟ่' พนัสนิคม — กินคาว ตบหวาน เล่นกับน้องหมา!"
        ],
        bestLight: "13:00 – 15:30 น. แสงบ่ายนุ่มๆ ส่องผ่านต้นหูกระจงใหญ่เข้ามาในเรือนกระจก",
        outfitTip: "ชุดสบายๆ ลุคแคชชวลสดใส สีฟ้าอ่อน ขาว หรือครีม ถ่ายคู่เรือนกระจกและน้องหมาไซบีเรียนน่ารักมาก",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตมุมกว้างเรือนกระจก Glass House ใต้ร่มเงาต้นไม้ใหญ่ ตัดสลับช็อตทักทายน้องหมาไซบีเรียน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "นั่งจิบเครื่องดื่มข้างกระจกใสเห็นสวนเขียวด้านนอก และถ่ายรูปคู่แก๊งน้องไซบีเรียน" },
          { step: "Shot 3 (B-Roll คาว–หวานครบ)", detail: "ถ่ายชามก๋วยเตี๋ยวเรือเข้มข้นตอนมื้อเที่ยง แล้วตัดสแนปนิ้วเป็นเค้กและกาแฟในโซนคาเฟ่" },
          { step: "Shot 4 (คำพูดปิดทริป 3 วัน 2 คืน)", detail: "สรุปความประทับใจทริปพนัสนิคม 3 วัน 2 คืนครบทั้ง 4 ย่านและคาเฟ่ พร้อมชวนคนดูเซฟแพลนตามรอย!" }
        ]
      }
    },

    /* ===================== OPTIONAL EXTRA PICKS (USER CAN ADD TO ANY DAY!) ===================== */
    {
      id: "khaomankai-legend",
      defaultDay: 0, // Optional pool (included in Culture 4 preset)
      district: "food",
      category: "food",
      badges: ["4 ย่านวัฒนธรรม", "ไวรัล 11,100+ วิว"],
      nameTh: "ลายแทงพนัสชวนชิม: ข้าวมันไก่ข้างศาลเจ้า & เจ๊กอ้วน",
      nameEn: "Phanat Heritage Food Trail (Shrine Chicken Rice & Jeck Uan)",
      nameZh: "帕那尼空传奇老味（神庙鸡饭 & 杰旺烧腊）",
      areaTh: "ย่านพนัสชวนชิม • ตลาดเก่าพนัสนิคม",
      lat: 13.4503,
      lng: 101.1799,
      image: "assets/images/food-khaomankai-sauce.jpg",
      secondaryImage: "assets/images/food-radna-mudaeng.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 420,   // 07:00
      closeMin: 900,  // 15:00
      hoursTextTh: "เปิดทุกวัน 07:00 – 15:00 น. (แนะนำก่อน 13:30 น. ของหมดไว)",
      hoursTextEn: "Daily 07:00 – 15:00 (arrive before 13:30)",
      hoursTextZh: "每日 07:00 – 15:00（建议 13:30 前抵达）",
      closedNote: "",
      visitMin: 45,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "SEED Stories & Local • 11,100+ วิว",
      reviewSource: "SEED Stories / Google Maps",
      comments: [
        "“ข้าวมันไก่น้ำจิ้มเต้าเจี้ยวรสเด็ดมาก คุณป้าน่ารักใจดี ถ่ายรูปคู่สตรีทอาร์ตหน้าร้านได้เลย”",
        "“ต่อด้วยราดหน้ายกล้อกับข้าวหมูแดงหมูกรอบร้านเจ๊กอ้วน คือตำนานรสชาติ 3 สายเลือดของพนัสนิคมแท้ๆ”"
      ],
      highlights: ["ข้าวมันไก่ข้างศาลเจ้าสูตรดั้งเดิม", "ราดหน้ายกล้อ & ข้าวหมูแดงร้านเจ๊กอ้วน", "หอยทอดกระทะร้อนร้านเจ้เตียง"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านเจ๊กอ้วน+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ตะลุยกิน 3 ร้านตำนานเมืองพนัสใน 1 ชั่วโมง! ข้าวมันไก่ศาลเจ้า–ราดหน้ายกล้อ–หอยทอด",
          "กินจริงไม่อวย! รสชาติ 3 สายเลือด ไทย–จีน–ลาวเวียง ที่อยู่คู่พนัสนิคมมากว่า 50 ปี"
        ],
        bestLight: "11:00 – 13:00 น. แสงสว่างหน้าร้านชัด เห็นควันร้อนจากกระทะผัด",
        outfitTip: "แต่งตัวชิลล์ๆ สบายคล่องตัวพร้อมเดินชิมในตลาดเก่า",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตสับไก่ลงจานและตักน้ำจิ้มเต้าเจี้ยวราดเยิ้มๆ แบบ Close-up" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถือจานข้าวมันไก่/ข้าวหมูแดงถ่ายหน้าร้านไม้เก่าและทักทายเจ้าของร้าน" },
          { step: "Shot 3 (B-Roll กระทะร้อน)", detail: "ถ่ายควันฉ่าๆ จากกระทะราดหน้ายกล้อร้านเจ๊กอ้วนหรือหอยทอดเจ้เตียง" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "จัดอันดับ 3 เมนูห้ามพลาดพร้อมปักพิกัดเดินต่อถึงกันใน 5 นาที" }
        ]
      }
    },
    {
      id: "dats-cafe-bar",
      defaultDay: 0, // Optional pool (Cafe Hopping extra)
      district: "cafe",
      category: "cafe",
      badges: ["คาเฟ่ Lemon8 ฮิต", "Cafe & Bar OOTD"],
      nameTh: "DATS Cafe & Bar พนัสนิคม",
      nameEn: "DATS Cafe & Bar Phanat Nikhom",
      nameZh: "DATS 日咖夜酒设计感空间",
      areaTh: "ถ.จารุวรคุฎโง้ง ใกล้แยกโพธิ์ตาก • อ.พนัสนิคม",
      lat: 13.4556,
      lng: 101.1742,
      image: "assets/images/trip/cafe-dats-bar.jpg",
      imageSourceNote: "ภาพบรรยากาศคอนเซปต์ตามรีวิว Lemon8",
      openMin: 660,   // 11:00
      closeMin: 1020, // 17:00 (Bar 18:00–24:00)
      hoursTextTh: "พฤ.–อ. โซนคาเฟ่ 11:00–17:00 น. | โซนบาร์ 18:00–24:00 น. (หยุดพุธ)",
      hoursTextEn: "Thu–Tue Cafe 11:00–17:00 | Bar 18:00–24:00 (Closed Wed)",
      hoursTextZh: "周四至周二 咖啡 11:00–17:00 | 酒吧 18:00–24:00（周三休）",
      closedNote: "หยุดทุกวันพุธ • โซนคาเฟ่เปิด 11:00 น.",
      visitMin: 40,
      photoMin: 30,
      rating: 4.7,
      reviewCountText: "Lemon8 ฮิต • 4.7★ (70+ รีวิว)",
      reviewSource: "Lemon8 / TikTok",
      comments: [
        "“ดีไซน์เท่มาก เฟอร์นิเจอร์สีสันสดใส แสงในร้านถ่ายรูป OOTD ปังสุดๆ ชูโรสดริปช็อกโกแลตกับมัทฉะยูสุอร่อยมาก” — รีวิวจาก Lemon8",
        "“กลางวันเป็นคาเฟ่นั่งชิล ตกเย็นเปิดไฟเปลี่ยนฟีลเป็นบาร์มู้ดดีมาก เหมาะกับสายคอนเทนต์” — รีวิวจาก Lemon8"
      ],
      highlights: ["คาเฟ่ดีไซน์เฟอร์นิเจอร์สีจัดจ้าน สาย OOTD", "ชูโรสดริปช็อกโกแลต & มัทฉะยูสุ/มะพร้าว", "กลางคืนเปลี่ยนฟีลเป็นบาร์ชิลล์เปิดถึงเที่ยงคืน"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=DATS+Cafe+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/dats%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "สาย OOTD ต้องมา! DATS คาเฟ่สุดเท่พนัสนิคม กลางวันจิบชา กลางคืนเป็นบาร์",
          "แต่งตัวคุมโทนมาถ่ายรูปแสงสวยที่ DATS พนัสนิคม — ชูโรสดริปดีมาก"
        ],
        bestLight: "11:30 – 14:30 น. แสงธรรมชาติส่องกระทบเฟอร์นิเจอร์สีสดคมชัด",
        outfitTip: "ลุคแฟชั่น Street / Minimal ขาว–ดำ–เงิน ตัดกับเฟอร์นิเจอร์สีสดของร้าน",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ถ่ายมุมกระจกเงาเช็คชุด OOTD หรือเดินผ่านโซนเฟอร์นิเจอร์สีสันสดใส" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "นั่งโพสท่าเก๋ๆ บนเก้าอี้ดีไซน์สีสดริมหน้าต่างแสงเข้าข้าง" },
          { step: "Shot 3 (B-Roll ขนมเด็ด)", detail: "ช็อตจิ้มชูโรสลงซอสช็อกโกแลตดริปและถ่ายเครื่องดื่มวางบนโต๊ะมินิมอล" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "บอกพิกัดใกล้แยกโพธิ์ตาก และเตือนว่าร้านหยุดวันพุธ" }
        ]
      }
    }
  ]
};

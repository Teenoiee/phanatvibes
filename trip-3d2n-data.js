/**
 * PhanatVibes — 3 Days 2 Nights Interactive Trip Planner Dataset (v2 — 36 Verified Spots)
 * Combines:
 *  - Official 4 Cultural Districts & Baan San Jai Maps (ย่านเมืองเก่าฯ, ถนนเอ็งกอ, ตลาดจักสาน, พนัสชวนชิม)
 *  - All 7 spots & TikTok links from user's PDF (พนัสนิคม checkkk)
 *  - Top Lemon8 / Wongnai / Google Maps reviewed cafes + Breakfast, Lunch & Dinner restaurants
 *  - Emoji map pin icons + 7 full-day lifestyle presets + 4-shot Content Creator Blueprints
 */
window.PHANAT_TRIP_3D2N = {
  districts: {
    oldtown: {
      id: "oldtown",
      emoji: "🎨",
      nameTh: "ย่านเมืองเก่าสร้างสรรค์",
      nameEn: "Creative Old Town",
      nameZh: "创意老城区",
      color: "#C68B3C"
    },
    engkor: {
      id: "engkor",
      emoji: "🏮",
      nameTh: "ย่านวัฒนธรรมถนนเอ็งกอ",
      nameEn: "Engkor Cultural Street",
      nameZh: "英歌文化街",
      color: "#B9312A"
    },
    basketry: {
      id: "basketry",
      emoji: "🧺",
      nameTh: "ย่านตลาดจักสาน",
      nameEn: "Bamboo Basketry Market",
      nameZh: "竹编市场区",
      color: "#2E5E44"
    },
    food: {
      id: "food",
      emoji: "🍜",
      nameTh: "ย่านพนัสชวนชิม",
      nameEn: "Phanat Culinary Trail",
      nameZh: "帕那美食街区",
      color: "#C45B26"
    },
    cafe: {
      id: "cafe",
      emoji: "☕",
      nameTh: "คาเฟ่ฮิต Lemon8 & โซนชิลล์",
      nameEn: "Lemon8 Cafes & Chill Zone",
      nameZh: "Lemon8 网红咖啡馆",
      color: "#6B4E3D"
    },
    temple: {
      id: "temple",
      emoji: "🛕",
      nameTh: "วัดสวย & Unseen พนัสนิคม",
      nameEn: "Unseen Temples & Landmarks",
      nameZh: "秘境寺庙与地标",
      color: "#8D5B2D"
    }
  },

  mapEmojiLegend: [
    { emoji: "☕", labelTh: "คาเฟ่/กาแฟ", labelEn: "Cafe", labelZh: "咖啡馆" },
    { emoji: "🍳", labelTh: "อาหารเช้า", labelEn: "Breakfast", labelZh: "早餐" },
    { emoji: "🍜", labelTh: "อาหารกลางวัน", labelEn: "Lunch", labelZh: "午餐" },
    { emoji: "🍽️", labelTh: "อาหารเย็น", labelEn: "Dinner", labelZh: "晚餐" },
    { emoji: "🍧", labelTh: "ขนมหวาน", labelEn: "Dessert", labelZh: "甜品" },
    { emoji: "🛕", labelTh: "วัด/หอพระ", labelEn: "Temple", labelZh: "寺庙" },
    { emoji: "🧺", labelTh: "จักสาน/คราฟต์", labelEn: "Craft", labelZh: "竹编手作" },
    { emoji: "🎨", labelTh: "สตรีทอาร์ต/ย่านเก่า", labelEn: "Art & Old Town", labelZh: "老城街艺" },
    { emoji: "🏮", labelTh: "ถนนเอ็งกอ", labelEn: "Engkor", labelZh: "英歌街" }
  ],

  extraTiktokClips: [
    {
      labelTh: "คลิปแรงบันดาลใจเที่ยวพนัส #1",
      labelEn: "Phanat Trip Inspo Clip #1",
      labelZh: "帕那尼空打卡灵感 #1",
      url: "https://vt.tiktok.com/ZStNVUQNF/"
    },
    {
      labelTh: "คลิปแรงบันดาลใจเที่ยวพนัส #2",
      labelEn: "Phanat Trip Inspo Clip #2",
      labelZh: "帕那尼空打卡灵感 #2",
      url: "https://vt.tiktok.com/ZStNqHmar/"
    }
  ],

  /* 7 Full-Day Lifestyle Presets (Every day packed 08:00–16:00+ with Breakfast, Lunch, Cafes, Sights & Dinner) */
  presets: [
    {
      id: "signature-all",
      icon: "✨",
      nameTh: "ครบไฮไลต์ 4 ย่าน + คาเฟ่ + วัดสวย",
      nameEn: "All-in-One: 4 Districts + Cafes + Temples",
      nameZh: "全能经典：四大街区 + 咖啡馆 + 秘境寺庙",
      tagTh: "แนะนำ • เต็มวัน 3 มื้อ",
      descTh: "จัดเต็ม 08:00–19:00 น. ครบทุกย่านวัฒนธรรม คาเฟ่ Lemon8 ดัง วัดสวย Unseen พร้อมมื้อเช้า–กลางวัน–เย็นครบทั้ง 3 วัน",
      descEn: "Full-day 08:00–19:00 itinerary uniting all 4 cultural districts, top Lemon8 cafes, unseen temples, and all 3 meals daily.",
      descZh: "全天 08:00–19:00 深度游：打卡四大文化街区、Lemon8 人气咖啡馆、秘境寺庙与每日三餐。",
      days: {
        1: ["kolin-coffee-breakfast", "ho-phra-phanat", "oldtown-street-art", "khaomankai-shrine", "baby-coff", "engkor-cultural-street", "krua-wanphen"],
        2: ["namthai-80yr", "basketry-market", "tbhc-1978-center", "jeckuan-radna", "godang-matcha", "the13-coffee-chill", "phanat-steak-80s"],
        3: ["forfern-patonggo", "wat-namatum", "wat-luangphisam", "kokuka-cafe", "shrimp-kamolchanok", "romruenrom-cafe", "mayoo-dessert"]
      }
    },
    {
      id: "cafe-ootd",
      icon: "☕",
      nameTh: "สายคาเฟ่ฮอปปิ้ง & ถ่ายรูป OOTD (Lemon8)",
      nameEn: "Lemon8 Cafe Hopping & OOTD Photo Tour",
      nameZh: "Lemon8 咖啡探店 & OOTD 出片之旅",
      tagTh: "สายคาเฟ่ 10+ ร้าน",
      descTh: "รวมทุกคาเฟ่ตัวท็อปจาก Lemon8 ครบทุกมู้ด (วินเทจไวนิล, มัทฉะ, เรือนกระจกไซบีเรียน, ลับประตูน้ำเงิน, Slow Bar) พร้อมมื้ออร่อยไม่หลุดธีม",
      descEn: "All viral Lemon8 cafes across every aesthetic (vinyl gallery, matcha loft, glasshouse huskies, slow bar) paired with photogenic dining.",
      descZh: "网罗 Lemon8 高赞咖啡馆（黑胶画廊、抹茶Loft、哈士奇玻璃房、手冲慢吧），配高颜值餐饮。",
      days: {
        1: ["prarot-roasters", "oldtown-street-art", "shrimp-kamolchanok", "baby-coff", "dats-cafe-bar", "mayoo-dessert"],
        2: ["godang-matcha", "basketry-market", "craftper-bakery", "jeprae-khotlayum", "gmt7-cafe", "phanat-steak-80s"],
        3: ["book-kof-201", "wat-luangphisam", "kokuka-cafe", "jeckuan-radna", "the13-coffee-chill", "romruenrom-cafe", "shabuta-organic"]
      }
    },
    {
      id: "foodie-3meals",
      icon: "🍜",
      nameTh: "สายกินตะลุยของอร่อย (เช้า–กลางวัน–เย็น)",
      nameEn: "Phanat Foodie Feast (Breakfast–Lunch–Dinner)",
      nameZh: "帕那美食巡礼（早中晚三餐打卡）",
      tagTh: "สายกินร้านตำนาน",
      descTh: "จัดเต็มลายแทงพนัสชวนชิมจากแผนที่บ้านสานใจ + Lemon8 ครบอาหาร 3 สายเลือด ไทย–จีน–ลาวเวียง เช้าจรดค่ำไม่มีหิว",
      descEn: "Non-stop Baan San Jai & Lemon8 culinary trail showcasing 3-bloodline heritage dishes from sunrise breakfast to night street food.",
      descZh: "沿着 Baan San Jai 美食地图从清晨老茶室吃到深夜糖水，尝遍泰中老三脉风味。",
      days: {
        1: ["forfern-patonggo", "ho-phra-phanat", "khaomankai-shrine", "prarot-roasters", "jetiang-hoitod", "mayoo-dessert", "heng-jaewhon"],
        2: ["kolin-coffee-breakfast", "baansanjai-oldbus", "meedaeng-kaenglao", "godang-matcha", "basketry-market", "jok-oldmarket-night"],
        3: ["khonphanat-kaolao", "oldtown-street-art", "jeckuan-radna", "craftper-bakery", "jeprae-khotlayum", "krua-wanphen"]
      }
    },
    {
      id: "temple-unseen",
      icon: "🛕",
      nameTh: "สายมู ไหว้พระ วัดสวย & Unseen พนัส",
      nameEn: "Sacred Temples, Shrines & Unseen Heritage",
      nameZh: "祈福古刹 & 秘境文化之旅",
      tagTh: "ไหว้พระขอพร + พักคาเฟ่",
      descTh: "เส้นทางสิริมงคลสักการะหอพระพนัสบดี วัดนามะตูม ถ้ำพญานาควัดหลวงพี่แซม ศาลเจ้าเซียนซือ และวัดประวัติศาสตร์ พักจิบกาแฟชิลล์ตลอดวัน",
      descEn: "Peaceful spiritual trail uniting Ho Phra Phanat, Wat Namatum, Naga Cave at Wat Luang Phi Sam, Xian Shi Shrine & historic temples.",
      descZh: "串连帕那佛塔、那玛敦寺、龙婆桑寺七头那伽洞与仙师庙，搭配悠闲茶歇。",
      days: {
        1: ["kolin-coffee-breakfast", "ho-phra-phanat", "wat-phlab-kokaew", "khaomankai-shrine", "prarot-roasters", "engkor-cultural-street", "krua-wanphen"],
        2: ["forfern-patonggo", "wat-namatum", "wat-luangphisam", "kokuka-cafe", "shrimp-kamolchanok", "romruenrom-cafe", "shabuta-organic"],
        3: ["namthai-80yr", "tbhc-1978-center", "basketry-market", "meedaeng-kaenglao", "the13-coffee-chill", "mayoo-dessert", "heng-jaewhon"]
      }
    },
    {
      id: "creator-reels",
      icon: "🎬",
      nameTh: "สายอาร์ต & ครีเอเตอร์ (ถ่าย Reels / TikTok)",
      nameEn: "Art & Content Creator Studio (Reels / TikTok)",
      nameZh: "艺术与短视频创作者专线",
      tagTh: "มุมถ่ายปังทุกชั่วโมง",
      descTh: "คัดเฉพาะพิกัดแสงสวย สตรีทอาร์ตมีชีวิต งานจักสาน GI ศิลปะม้วนกระดาษ และคาเฟ่มู้ดดี วางลำดับตามทิศแสงจริงเช้า–บ่าย–เย็น",
      descEn: "Curated around golden-hour light directions—living murals, GI bamboo artisans, paper quilling studio, and moody retro cafes.",
      descZh: "按早午晚黄金光线排布：老街涂鸦、GI竹编工坊、衍纸艺术与复古光影咖啡馆。",
      days: {
        1: ["namthai-80yr", "oldtown-street-art", "baansanjai-oldbus", "khaomankai-shrine", "baby-coff", "engkor-cultural-street", "phanat-steak-80s"],
        2: ["kolin-coffee-breakfast", "tbhc-1978-center", "basketry-market", "jeckuan-radna", "beautiful-quilling", "dats-cafe-bar", "mayoo-dessert"],
        3: ["prarot-roasters", "wat-namatum", "wat-luangphisam", "kokuka-cafe", "shrimp-kamolchanok", "gmt7-cafe", "krua-wanphen"]
      }
    },
    {
      id: "family-slowlife",
      icon: "🌿",
      nameTh: "สายชิลล์ ครอบครัว & สโลว์ไลฟ์",
      nameEn: "Family Slow-Life, Gardens & Relaxed Dining",
      nameZh: "亲子慢生活与花园休闲游",
      tagTh: "เดินง่าย นั่งสบาย",
      descTh: "ทริปสบายๆ ไม่เร่งรีบ เหมาะกับครอบครัวและทุกวัย เน้นสวนสาธารณะ คาเฟ่ในสวนมีน้องหมา/น้องแมว ร้านอาหารห้องแอร์กว้างขวาง",
      descEn: "Easy-paced family-friendly route with lakeside parks, pet-friendly garden cafes, short walking hops, and spacious local restaurants.",
      descZh: "轻松不赶路的亲子路线：水岸公园、宠物友好花园咖啡馆与宽敞舒适的本地餐厅。",
      days: {
        1: ["khonphanat-kaolao", "ho-phra-phanat", "baansanjai-oldbus", "shrimp-kamolchanok", "romruenrom-cafe", "basketry-market", "shabuta-organic"],
        2: ["forfern-patonggo", "wat-namatum", "the13-coffee-chill", "jeckuan-radna", "craftper-bakery", "krua-wanphen"],
        3: ["kolin-coffee-breakfast", "wat-luangphisam", "kokuka-cafe", "jetiang-hoitod", "book-kof-201", "mayoo-dessert", "heng-jaewhon"]
      }
    },
    {
      id: "craft-workshop",
      icon: "🧺",
      nameTh: "สายงานคราฟต์ จักสาน GI & ช้อปของฝาก",
      nameEn: "GI Bamboo Craft, Workshops & Local Makers",
      nameZh: "GI竹编非遗手作与在地好物采买",
      tagTh: "เจาะลึกภูมิปัญญาพนัส",
      descTh: "เจาะลึกงานฝีมือเมืองพนัสตั้งแต่ศูนย์ส่งเสริมฝีมือจักสาน TBHC 1978 ตลาดจักสาน บ้านกระดาษสวย พิพิธภัณฑ์เอ็งกอ และร้านหนังสือ/Slow Bar",
      descEn: "Deep dive into Phanat Nikhom's living artisans: TBHC 1978 GI bamboo weaving, Basketry Market, Beautiful Quilling, Engkor Museum & indie cafes.",
      descZh: "深度探访非遗匠人：TBHC 1978竹编中心、竹编市场、衍纸工作室、英歌博物馆与独立书咖。",
      days: {
        1: ["namthai-80yr", "tbhc-1978-center", "basketry-market", "meedaeng-kaenglao", "beautiful-quilling", "book-kof-201", "phanat-steak-80s"],
        2: ["kolin-coffee-breakfast", "baansanjai-oldbus", "oldtown-street-art", "khaomankai-shrine", "godang-matcha", "engkor-cultural-street", "jok-oldmarket-night"],
        3: ["prarot-roasters", "ho-phra-phanat", "wat-phlab-kokaew", "shrimp-kamolchanok", "craftper-bakery", "romruenrom-cafe", "krua-wanphen"]
      }
    }
  ],

  /* 36 Verified Curated Places (Breakfast, Lunch, Dinner, Lemon8 Cafes, Desserts & 4-District Landmarks) */
  places: [
    /* ========================================================================
       A. อาหารเช้า (BREAKFAST — 4 ร้าน)
       ======================================================================== */
    {
      id: "kolin-coffee-breakfast",
      district: "food",
      category: "breakfast",
      mealSlot: "breakfast",
      emoji: "🍳",
      sourceTag: "บ้านสานใจ #45",
      badges: ["🍳 อาหารเช้า", "บ้านสานใจ #45", "กาแฟโบราณ"],
      nameTh: "ร้านกาแฟโบราณโกหลิ่น (ไข่ลวก–ปาท่องโก๋)",
      nameEn: "Kolin Heritage Coffee & Soft-Boiled Eggs",
      nameZh: "哥林复古咖啡与溏心蛋早餐",
      areaTh: "ย่านพนัสชวนชิม • ตลาดเก่าพนัสนิคม",
      lat: 13.4508,
      lng: 101.1812,
      image: "assets/images/food-kolin-coffee.jpg",
      secondaryImage: "assets/images/food-softboiled-egg.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 330,  // 05:30
      closeMin: 840, // 14:00
      hoursTextTh: "เปิดทุกวัน 05:30 – 14:00 น. (คึกคักสุดช่วง 06:30–09:00 น.)",
      hoursTextEn: "Daily 05:30 – 14:00 (lively morning 06:30–09:00)",
      hoursTextZh: "每日 05:30 – 14:00（早市 06:30–09:00 最热闹）",
      closedNote: "",
      visitMin: 35,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ & Local • 4.8★ (80+ รีวิว)",
      reviewSource: "บ้านสานใจ / SEED Stories",
      comments: [
        "“เริ่มเช้าวันใหม่ที่พนัสต้องตอกไข่ลวกคู่กาแฟโบราณและปาท่องโก๋ที่ร้านโกหลิ่น โปสเตอร์หนังไทยยุคเก่าบนผนังคลาสสิกมาก”",
        "“บรรยากาศสภากาแฟแท้ๆ คุณลุงคุณป้าเป็นกันเอง ราคาหลักสิบแต่ฟีลลิ่งหลักล้าน”"
      ],
      highlights: ["สภากาแฟโบราณ & ไข่ลวกยามเช้าคู่เมืองพนัส", "ผนังโปสเตอร์ภาพยนตร์ไทยคลาสสิก", "พิกัด #45 บนแผนที่ย่านพนัสชวนชิม บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านโกหลิ่น+กาแฟโบราณ+พนัสนิคม",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "08:00 น. ตื่นเช้ากินอะไรที่พนัส? สภากาแฟโบราณโกหลิ่น โปสเตอร์หนังเก่า & ไข่ลวก",
          "พิธีกรรมยามเช้าของคนพนัสนิคม: โกปี้ร้อน–ไข่ลวก–ปาท่องโก๋ ในงบไม่ถึงร้อย"
        ],
        bestLight: "07:00 – 09:00 น. แสงเช้าเฉียงเข้าหน้าร้านเห็นควันชา/กาแฟลอยสวย",
        outfitTip: "ชุดวินเทจเรียบง่ายหรือเสื้อเชิ้ตลินินเข้ากับโต๊ะไม้เก่า",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เสียงตอกไข่ลวกสดๆ ลงแก้วและโรยพริกไทยซีอิ๊วแบบ ASMR" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมกว้างโต๊ะกาแฟโบราณมีฉากหลังเป็นผนังโปสเตอร์หนังเก่า" },
          { step: "Shot 3 (B-Roll วิถีท้องถิ่น)", detail: "ถ่ายช็อตชงกาแฟถุงโบราณและผู้คนพูดคุยทักทายยามเช้า" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปความอร่อยและชวนเดินต่อไปหอพระพนัสบดีใน 3 นาที" }
        ]
      }
    },
    {
      id: "namthai-80yr",
      district: "food",
      category: "breakfast",
      mealSlot: "breakfast",
      emoji: "🍳",
      sourceTag: "ตำนาน 80 ปี",
      badges: ["🍳 อาหารเช้า", "ตำนาน 80 ปี", "4 ย่านวัฒนธรรม"],
      nameTh: "ร้านนำไทย กาแฟโบราณ & ของชำ 80 ปี",
      nameEn: "Namthai 80-Year Heritage Coffee & Grocery",
      nameZh: "南泰 80 年老字号古早咖啡杂货店",
      areaTh: "ถ.ศรีกุญชร • ย่านตลาดเก่าพนัสนิคม",
      lat: 13.4501,
      lng: 101.1819,
      image: "assets/images/food-namthai-80yr.jpg",
      secondaryImage: "assets/images/gallery/food-08-namthai-owner-interview.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 360,  // 06:00
      closeMin: 900, // 15:00
      hoursTextTh: "เปิดทุกวัน 06:00 – 15:00 น. (แนะนำช่วงเช้า 07:30–10:00 น.)",
      hoursTextEn: "Daily 06:00 – 15:00 (best 07:30–10:00)",
      hoursTextZh: "每日 06:00 – 15:00（推荐 07:30–10:00）",
      closedNote: "",
      visitMin: 35,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "SEED Stories • 4.8★ (ตำนาน 80 ปี)",
      reviewSource: "SEED Stories / Local",
      comments: [
        "“เหมือนได้ย้อนเวลากลับไป 80 ปี ตู้ไม้โชห่วยและกลิ่นกาแฟโบราณหอมอบอุ่นมาก เจ้าของร้านใจดีเล่าเรื่องเมืองพนัสสนุกมาก”",
        "“โอวัลตินร้อนกับขนมปังปิ้ง-ไข่ลวกยามเช้า คือจุดสตาร์ททริปพนัสที่คลาสสิกที่สุด”"
      ],
      highlights: ["ร้านกาแฟโบราณและของชำคู่เมืองพนัสนิคมกว่า 80 ปี", "ตู้ไม้เรือนแถวโบราณถ่ายรูปโทนฟิล์มสวยมาก", "อยู่ใจกลางตลาดเก่า เดินเชื่อมตลาดจักสานได้"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านนำไทย+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ร้านกาแฟโบราณ 80 ปีกลางเมืองพนัส! บรรยากาศย้อนยุคของจริงไม่เซ็ตฉาก",
          "จิบโอเลี้ยงยามเช้า ฟังเรื่องเล่าคนพนัสยุคคิวรถเก่าที่ร้านนำไทย"
        ],
        bestLight: "07:30 – 09:30 น. แสงแดดอ่อนส่องผ่านประตูบานเฟี้ยมไม้",
        outfitTip: "เสื้อเชิ้ตครีมหรือกางเกงยีนส์คลาสสิกให้เข้ากับโทนไม้สีเข้ม",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนจากป้ายไม้หน้าร้านนำไทยเดินลอดประตูบานเฟี้ยมเข้าไป" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "นั่งโต๊ะหินอ่อนจิบกาแฟโบราณโดยมีชั้นวางของชำโบราณเป็นฉากหลัง" },
          { step: "Shot 3 (B-Roll รายละเอียด)", detail: "โคลสอัพกระป๋องนมข้น ใบชา และรอยยิ้มคุณลุงเจ้าของร้าน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "บอกต่อความอบอุ่นของเมืองรองที่ยังคงวิถีชีวิตดั้งเดิม" }
        ]
      }
    },
    {
      id: "forfern-patonggo",
      district: "food",
      category: "breakfast",
      mealSlot: "breakfast",
      emoji: "🍳",
      sourceTag: "Wongnai / Lemon8",
      badges: ["🍳 อาหารเช้า", "ปาท่องโก๋เจ้าดัง", "Wongnai ฮิต"],
      nameTh: "ฟอ.เฟิร์น ปาท่องโก๋ & น้ำเต้าหู้ทรงเครื่อง",
      nameEn: "For-Fern Crispy Patonggo & Soy Milk",
      nameZh: "For-Fern 现炸油条与古早豆浆",
      areaTh: "ถ.ศรีจารุสัมพันธ์ • ต.กุฎโง้ง อ.พนัสนิคม",
      lat: 13.4529,
      lng: 101.1795,
      image: "assets/images/trip/cafe-patonggo-breakfast.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว Wongnai",
      openMin: 300,  // 05:00
      closeMin: 570, // 09:30
      hoursTextTh: "เปิดทุกวัน 05:00 – 09:30 น. (รีบไปเช้าก่อนหมด!)",
      hoursTextEn: "Daily 05:00 – 09:30 (sells out early!)",
      hoursTextZh: "每日 05:00 – 09:30（热门早点售完即止）",
      closedNote: "ขายเฉพาะช่วงเช้า 05:00–09:30 น.",
      visitMin: 30,
      photoMin: 15,
      rating: 4.7,
      reviewCountText: "Wongnai • 4.7★ (60+ รีวิว)",
      reviewSource: "Wongnai / Local",
      comments: [
        "“ปาท่องโก๋ทอดร้อนๆ กรอบนอกนุ่มในไม่อมน้ำมัน จิ้มสังขยาใบเตยคู่กับน้ำเต้าหู้เครื่องแน่นคือที่สุดของเช้าเมืองพนัส” — รีวิว Wongnai",
        "“ต้องมาเช้าหน่อยก่อน 9 โมงเพราะคนท้องถิ่นต่อคิวเยอะมาก อร่อยคุ้มราคา”"
      ],
      highlights: ["ปาท่องโก๋ทอดสดใหม่กรอบนอกนุ่มใน + สังขยาหอม", "น้ำเต้าหู้ร้อนทรงเครื่องแน่นๆ", "มื้อเช้ายอดนิยมก่อนออกตะลุยวัดสวยนอกเมือง"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ฟอ.เฟิร์น+ปาท่องโก๋+พนัสนิคม",
      reviewUrl: "https://www.wongnai.com/restaurants?q=ฟอ.เฟิร์น+พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "ตื่นเช้าล่าปาท่องโก๋เจ้าดังพนัสนิคม! ทอดใหม่กรอบฟูคู่น้ำเต้าหู้ทรงเครื่อง",
          "มื้อเช้างบประหยัดที่คนพนัสต่อคิวกินทุกวัน ก่อนออกทริปวัดสวย"
        ],
        bestLight: "07:00 – 08:30 น. ควันร้อนจากกระทะทอดปาท่องโก๋ชัดมาก",
        outfitTip: "แต่งตัวลุคสบายพร้อมเดินทางต่อ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "โคลสอัพคีบปาท่องโก๋สีทองขึ้นจากกระทะและบิให้ได้ยินเสียงกรอบ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถือถ้วยน้ำเต้าหู้ร้อนๆ คู่ปาท่องโก๋จิ้มสังขยาหน้าร้าน" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตตักเครื่องน้ำเต้าหู้ (แมงลัก ลูกเดือย สาคู) แบบจัดเต็ม" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ย้ำเวลาเปิด 05:00–09:30 น. แนะนำมาเช้าแล้วขับต่อไปวัดนามะตูม" }
        ]
      }
    },
    {
      id: "khonphanat-kaolao",
      district: "food",
      category: "breakfast",
      mealSlot: "breakfast",
      emoji: "🍳",
      sourceTag: "บ้านสานใจ #47",
      badges: ["🍳 อาหารเช้า", "บ้านสานใจ #47", "ซุปเด็ดยามเช้า"],
      nameTh: "เกาเหลาเลือดหมู ฅนพนัส & ตี๋เล็กซี่โครงอ่อน",
      nameEn: "Khon Phanat Pork Blood Soup & Tender Ribs",
      nameZh: "帕那古早猪血汤与软骨排骨煲",
      areaTh: "ย่านตลาดเก่า–คิวรถเก่า • อ.พนัสนิคม",
      lat: 13.4505,
      lng: 101.1806,
      image: "assets/images/gallery/food-14-kaolao-pork-blood-soup.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 390,  // 06:30
      closeMin: 810, // 13:30
      hoursTextTh: "เปิดทุกวัน 06:30 – 13:30 น. (แนะนำช่วงเช้าซุปหอมมาก)",
      hoursTextEn: "Daily 06:30 – 13:30 (fresh broth in the morning)",
      hoursTextZh: "每日 06:30 – 13:30（早晨现熬高汤最鲜美）",
      closedNote: "",
      visitMin: 35,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ & Wongnai • 4.8★ (55+ รีวิว)",
      reviewSource: "บ้านสานใจ / Wongnai",
      comments: [
        "“น้ำซุปหอมหวานกระดูกหมู ซี่โครงอ่อนเปื่อยนุ่มละลายในปาก กินกับข้าวสวยร้อนๆ ยามเช้าฟินมาก”",
        "“เครื่องในสะอาดไม่มีกลิ่นคาว เลือดหมูนุ่มเด้ง เป็นร้านมื้อเช้าขวัญใจชาวพนัสนิคม”"
      ],
      highlights: ["เกาเหลาเลือดหมูใบตำลึงซุปหวานกระดูกหมู", "ซี่โครงหมูอ่อนตุ๋นเปื่อยละลายในปาก", "พิกัดแนะนำบนแผนที่ย่านพนัสชวนชิม บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=เกาเหลาเลือดหมู+ฅนพนัส+พนัสนิคม",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ซดซุปร้อนๆ ยามเช้า! เกาเหลาเลือดหมูซี่โครงอ่อนเจ้าเด็ดเมืองพนัส",
          "อาหารเช้าสไตล์คนท้องถิ่นพนัสนิคม อิ่มอุ่นท้องพร้อมลุยเที่ยวทั้งวัน"
        ],
        bestLight: "07:30 – 09:30 น. ควันซุปตัดกับแสงเช้าในร้าน",
        outfitTip: "ลุคชิลล์สบายๆ พร้อมเดินตลาดต่อ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตตักน้ำซุปเดือดๆ ราดลงชามเกาเหลาเครื่องแน่นเห็นควันลอย" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "คีบซี่โครงหมูอ่อนเปื่อยๆ กับข้าวสวยร้อนๆ โชว์หน้ากล้อง" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศคึกคักหน้าร้านตอนเช้าและคนพนัสแวะมากิน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ให้คะแนนความกลมกล่อมและปักพิกัดใกล้ตลาดเก่า" }
        ]
      }
    },

    /* ========================================================================
       B. อาหารกลางวัน (LUNCH — 6 ร้าน)
       ======================================================================== */
    {
      id: "khaomankai-shrine",
      district: "food",
      category: "lunch",
      mealSlot: "lunch",
      emoji: "🍜",
      sourceTag: "บ้านสานใจ #24",
      badges: ["🍜 อาหารกลางวัน", "บ้านสานใจ #24", "ไวรัล 11,100+ วิว"],
      nameTh: "ข้าวมันไก่ข้างศาลเจ้าตลาดเก่า (สูตรพนัสนิคม)",
      nameEn: "Old-Market Shrine Chicken Rice",
      nameZh: "老市场神庙旁招牌海南鸡饭",
      areaTh: "ย่านพนัสชวนชิม • ข้างศาลเจ้าตลาดเก่า",
      lat: 13.4503,
      lng: 101.1799,
      image: "assets/images/food-khaomankai-sauce.jpg",
      secondaryImage: "assets/images/food-auntie-serving.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 420,  // 07:00
      closeMin: 840, // 14:00
      hoursTextTh: "เปิดทุกวัน 07:00 – 14:00 น. (แนะนำก่อน 13:00 น. ของหมดไว)",
      hoursTextEn: "Daily 07:00 – 14:00 (arrive before 13:00)",
      hoursTextZh: "每日 07:00 – 14:00（建议 13:00 前抵达）",
      closedNote: "",
      visitMin: 40,
      photoMin: 15,
      rating: 4.9,
      reviewCountText: "SEED Stories • 11,100+ วิว • 4.9★",
      reviewSource: "SEED Stories / บ้านสานใจ",
      comments: [
        "“ข้าวมันเม็ดร่วนหอมขิงกระเทียม ไก่ต้มเนื้อนุ่ม น้ำจิ้มเต้าเจี้ยวพริกขิงเด็ดมาก แถมถ่ายรูปคู่คุณป้ากับภาพสตรีทอาร์ตหน้าร้านได้ด้วย”",
        "“ร้านในตำนานที่ต้องมากินให้ได้ถ้ามาเดินตลาดเก่าพนัส อร่อยและคุณป้าใจดีสุดๆ”"
      ],
      highlights: ["ข้าวมันไก่สูตรโบราณ น้ำจิ้มเต้าเจี้ยวรสเด็ด", "ติดสตรีทอาร์ตประตูแดงที่คุณป้าตัวจริงยืนต้อนรับ", "คลิปเยาวชน SEED Stories ยอดชมกว่า 11,100+ วิว"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ข้าวมันไก่+ตลาดเก่า+พนัสนิคม",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ข้าวมันไก่ไวรัล 11,000 วิว! กินข้าวมันไก่ข้างศาลเจ้าคู่สตรีทอาร์ตคุณป้าตัวจริง",
          "มื้อเที่ยงในตำนานตลาดเก่าพนัส ข้าวมันหอมๆ น้ำจิ้มเต้าเจี้ยวแซ่บถึงใจ"
        ],
        bestLight: "10:30 – 13:00 น. แสงสว่างหน้าประตูไม้สีแดงชัดมาก",
        outfitTip: "แต่งตัวชิลล์สบาย เดินตลาดเก่าต่อได้คล่องตัว",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตสับไก่เนื้อฉ่ำลงจานแล้วตักน้ำจิ้มเต้าเจี้ยวราด Close-up" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายรูปคู่กับภาพสตรีทอาร์ตคุณป้าและร้านจริงข้างประตูแดง" },
          { step: "Shot 3 (B-Roll)", detail: "ตักคำแรกโชว์ข้าวมันเม็ดร่วนและซุปฟักร้อนๆ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนแวะก่อน 13:00 น. เพราะของหมดไวมาก" }
        ]
      }
    },
    {
      id: "jeckuan-radna",
      district: "food",
      category: "lunch",
      mealSlot: "lunch",
      emoji: "🍜",
      sourceTag: "บ้านสานใจ #52",
      badges: ["🍜 อาหารกลางวัน", "บ้านสานใจ #52", "ราดหน้ายกล้อ"],
      nameTh: "ร้านเจ๊กอ้วน (ราดหน้ายกล้อ & ข้าวหมูแดงหมูกรอบ)",
      nameEn: "Jeck Uan — Flying-Wheel Radna & Crispy Roast Pork",
      nameZh: "杰旺老店（招牌滑蛋河粉 & 脆皮烧肉饭）",
      areaTh: "ย่านพนัสชวนชิม • ตลาดคิวรถเก่าพนัสนิคม",
      lat: 13.4496,
      lng: 101.1816,
      image: "assets/images/gallery/food-11-radna-yoklor-closeup.jpg",
      secondaryImage: "assets/images/gallery/food-09-jekuan-roast-pork-case.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 540,  // 09:00
      closeMin: 930, // 15:30
      hoursTextTh: "เปิดทุกวัน 09:00 – 15:30 น. (ช่วง 12:00 น. คนแน่น แนะนำ 11:30 น.)",
      hoursTextEn: "Daily 09:00 – 15:30 (peak at noon)",
      hoursTextZh: "每日 09:00 – 15:30（午间高峰建议 11:30 抵达）",
      closedNote: "",
      visitMin: 45,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ & Wongnai • 4.8★ (120+ รีวิว)",
      reviewSource: "บ้านสานใจ / Wongnai",
      comments: [
        "“ราดหน้ายกล้อเส้นหอมกลิ่นกระทะมาก น้ำราดกลมกล่อมไม่ต้องปรุงเพิ่ม ข้าวหมูแดงหมูกรอบหนังกรอบกริ๊บ”",
        "“ตำนานตัวจริงของพนัสนิคม ใครมาเที่ยวตลาดจักสานต้องแวะฝากท้องมื้อกลางวันที่นี่”"
      ],
      highlights: ["เมนูซิกเนเจอร์ 'ราดหน้ายกล้อ' หอมกลิ่นกระทะเหล็ก", "ข้าวหมูแดงหมูกรอบสูตรเตาถ่านดั้งเดิม", "พิกัด #52 บนแผนที่บ้านสานใจ เดินจากตลาดจักสาน 3 นาที"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านเจ๊กอ้วน+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ราดหน้ายกล้อคืออะไร?! พามากินร้านตำนานเจ๊กอ้วน พนัสนิคม",
          "ข้าวหมูกรอบ-หมูแดง + ราดหน้ากระทะเหล็ก มื้อเที่ยงตัวตึงย่านตลาดจักสาน"
        ],
        bestLight: "11:00 – 13:00 น. เห็นไฟกระทะและตู้หมูแดงหน้าเรือนไม้สวยชัด",
        outfitTip: "แต่งตัวชิลล์สบายพร้อมกินอร่อย",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตผัดเส้นในกระทะเหล็กไฟลุกกับเสียงฉ่าๆ ชวนหิว" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยกจานราดหน้ายกล้อคู่ข้าวหมูแดงหมูกรอบหน้าร้านไม้คลาสสิก" },
          { step: "Shot 3 (B-Roll)", detail: "สับหมูกรอบในตู้กระจกและตักเส้นราดหน้ายืดๆ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปรสชาติและแนะนำให้เดินต่อตลาดจักสานหรือโกดัง Matcha" }
        ]
      }
    },
    {
      id: "jetiang-hoitod",
      district: "food",
      category: "lunch",
      mealSlot: "lunch",
      emoji: "🍜",
      sourceTag: "บ้านสานใจ #30",
      badges: ["🍜 อาหารกลางวัน", "บ้านสานใจ #30", "กระทะร้อนตำนาน"],
      nameTh: "หอยทอดเจ๊เตียง กระทะร้อนตำนานตลาดเก่า",
      nameEn: "Je Tiang Crispy Mussel Pancake (Heritage Wok)",
      nameZh: "เจ๊เตียง 传统铁锅脆皮蚝煎",
      areaTh: "ย่านพนัสชวนชิม • ตลาดเก่าพนัสนิคม",
      lat: 13.4500,
      lng: 101.1802,
      image: "assets/images/food-jetiang-wok.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 570,  // 09:30
      closeMin: 900, // 15:00
      hoursTextTh: "เปิดทุกวัน 09:30 – 15:00 น.",
      hoursTextEn: "Daily 09:30 – 15:00",
      hoursTextZh: "每日 09:30 – 15:00",
      closedNote: "",
      visitMin: 35,
      photoMin: 15,
      rating: 4.7,
      reviewCountText: "บ้านสานใจ & SEED • 4.7★ (65+ รีวิว)",
      reviewSource: "บ้านสานใจ / SEED Stories",
      comments: [
        "“แป้งทอดกรอบกำลังดีไม่อมน้ำมัน หอยแมลงภู่สดหวาน ผัดสดใหม่ทีละจานบนกระทะแบนใบใหญ่หอมมาก”",
        "“ร้านเก่าแก่คู่เมืองพนัส กินคู่ซอสพริกสูตรร้านอร่อยจนต้องเบิ้ล”"
      ],
      highlights: ["หอยทอดแป้งกรอบ-ออลั่วะผัดสดทีละกระทะ", "สูตรเก่าแก่คู่ตลาดเก่าพนัสนิคม", "พิกัด #30 บนแผนที่ย่านพนัสชวนชิม บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=หอยทอดเจ๊เตียง+พนัสนิคม",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "เสียงกระทะหอยทอดเจ๊เตียง! ตำนานแป้งกรอบหอยแน่นกลางตลาดเก่าพนัส",
          "ASMR หอยทอดกระทะแบนโบราณ ของดีพนัสชวนชิมที่ต้องแวะ"
        ],
        bestLight: "11:00 – 14:00 น. เห็นสีทองกรอบของแป้งหอยทอดชัดเจน",
        outfitTip: "ลุคสตรีทฟู้ดสบายๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เสียงเทแป้งหอยทอดลงกระทะร้อนฉ่าพร้อมตอกไข่สด" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "คีบแป้งกรอบและหอยแมลงภู่จิ้มซอสพริกเยิ้มๆ" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายฝีมือการควงตะหลิวของเจ๊เตียงแบบสโลว์โมชัน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ปักพิกัดตลาดเก่าพนัสพร้อมคะแนนความกรอบ" }
        ]
      }
    },
    {
      id: "meedaeng-kaenglao",
      district: "food",
      category: "lunch",
      mealSlot: "lunch",
      emoji: "🍜",
      sourceTag: "บ้านสานใจ #89",
      badges: ["🍜 อาหารกลางวัน", "บ้านสานใจ #89", "อาหาร 3 สายเลือด"],
      nameTh: "หมี่แดงแกงลาวคุณยาย & ขนมก้นถั่วพื้นถิ่น",
      nameEn: "Grandma's Red Noodles with Lao Curry & Kanom Kon Tua",
      nameZh: "帕那特色红面配老挝咖喱 & 古早豆底糕",
      areaTh: "ย่านพนัสชวนชิม • ตลาดเก่าพนัสนิคม",
      lat: 13.4486,
      lng: 101.1823,
      image: "assets/images/gallery/food-02-braised-heritage-dishes.jpg",
      secondaryImage: "assets/images/gallery/food-03-crispy-market-snacks.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 480,  // 08:00
      closeMin: 870, // 14:30
      hoursTextTh: "เปิด 08:00 – 14:30 น. (เมนูพื้นถิ่นหาทานยาก แนะนำก่อนเที่ยง)",
      hoursTextEn: "08:00 – 14:30 (rare local heritage dish, arrive early)",
      hoursTextZh: "08:00 – 14:30（稀有地道传统菜，建议中午前品尝）",
      closedNote: "",
      visitMin: 40,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ #89 & #28 • เมนูอัตลักษณ์",
      reviewSource: "บ้านสานใจ / SEED Stories",
      comments: [
        "“หมี่แดงแกงลาวคืออัตลักษณ์อาหาร 3 สายเลือดของพนัสนิคมแท้ๆ เส้นหมี่แดงตำรับจีนราดแกงลาวหน่อไม้หอมใบย่านาง เข้ากันอย่างไม่น่าเชื่อ”",
        "“อย่าลืมซื้อขนมก้นถั่วและขนมเทียนแก้วในตลาดติดมือกลับบ้าน หอมหวานกำลังดีหาทานที่อื่นไม่ได้”"
      ],
      highlights: ["หมี่แดงแกงลาว — จานอัตลักษณ์ 3 สายเลือด ไทย–จีน–ลาวเวียง", "ขนมก้นถั่ว & ขนมเทียนแก้วพื้นถิ่นพนัส", "พิกัด #89 และ #28 บนแผนที่บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=หมี่แดงแกงลาว+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "เมนูที่มีแค่ที่พนัสนิคม! รู้จัก 'หมี่แดงแกงลาว' อาหาร 3 สายเลือด ไทย–จีน–ลาวเวียง",
          "ตามล่าของกินหาทานยากในตลาดพนัส: หมี่แดงแกงลาว + ขนมก้นถั่วสูตรโบราณ"
        ],
        bestLight: "10:00 – 12:30 น. สีชมพูแดงของเส้นหมี่ตัดกับแกงลาวสีเขียวสวยสะดุดตา",
        outfitTip: "แต่งตัวสบายๆ พร้อมเล่าเรื่องวัฒนธรรมอาหาร",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตักแกงลาวหน่อไม้ราดลงบนเส้นหมี่สีแดงชมพูสดใส Close-up" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ชิมคำแรกพร้อมอธิบายความเข้ากันของเส้นจีน + แกงลาวเวียง" },
          { step: "Shot 3 (B-Roll ขนมพื้นถิ่น)", detail: "ถ่ายขนมก้นถั่วและขนมเทียนแก้วเรียงในถาดใบตอง" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนคนรุ่นใหม่มาชิมและช่วยกันอนุรักษ์อาหารพื้นถิ่นเมืองพนัส" }
        ]
      }
    },
    {
      id: "shrimp-kamolchanok",
      district: "food",
      category: "lunch",
      mealSlot: "lunch",
      emoji: "🍜",
      sourceTag: "บ้านสานใจ #98 + Lemon8",
      badges: ["🍜 อาหารกลางวัน", "บ้านสานใจ #98", "Lemon8 แนะนำ"],
      nameTh: "ชริม by Kamolchanok (ผัดไทยกุ้งสด–ข้าวแช่–คาเฟ่ในสวน)",
      nameEn: "Shrimp by Kamolchanok (Thai Heritage Dining & Garden Cafe)",
      nameZh: "Shrimp by Kamolchanok 花园泰餐与古法冰饭",
      areaTh: "ซอยลังเล • อ.พนัสนิคม (บ้านสานใจ #98)",
      lat: 13.4438,
      lng: 101.1856,
      image: "assets/images/trip/food-padthai-shrimp.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว Lemon8",
      openMin: 600,  // 10:00
      closeMin: 1080,// 18:00
      hoursTextTh: "เปิด 10:00 – 18:00 น. (ข้าวแช่มีพิเศษช่วงเสาร์–อาทิตย์)",
      hoursTextEn: "10:00 – 18:00 (Khao Chae special on Sat–Sun)",
      hoursTextZh: "10:00 – 18:00（周末限定传统泰式冰泡饭）",
      closedNote: "แนะนำเช็กเพจร้านก่อนเดินทางหากต้องการสั่งข้าวแช่",
      visitMin: 55,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "Lemon8 & บ้านสานใจ #98 • 4.8★ (130+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai / บ้านสานใจ",
      comments: [
        "“อาหารไทยรสเด็ดมาก! ผัดไทยกุ้งสด ส้มตำทอด และข้าวแช่เสาร์-อาทิตย์คือห้ามพลาด มีเค้กโฮมเมดเข้มข้นด้วย” — รีวิว Lemon8",
        "“ร้านร่มรื่นอบอุ่นเหมือนมากินข้าวบ้านเพื่อน พาครอบครัวมาก็ปลื้ม สายคาเฟ่ก็ได้รูปสวย” — รีวิว Wongnai"
      ],
      highlights: ["ผัดไทยกุ้งสด & ส้มตำทอดสูตรเด็ด", "ข้าวแช่ชาววัง (เสาร์–อาทิตย์) & เค้กโฮมเมด", "ติดทั้งลิสต์บ้านสานใจ #98 และร้านดัง Lemon8"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ชริม+by+Kamolchanok+พนัสนิคม",
      reviewUrl: "https://www.lemon8-app.com/discover/ชริม%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "ร้านอาหารไทยในสวนสุดลับพนัสนิคม! ชริม by Kamolchanok ผัดไทยกุ้งสด–ข้าวแช่เด็ดมาก",
          "มื้อเที่ยงฟีลครอบครัวที่ครบทั้งอาหารไทยรสจัดและเค้กโฮมเมดในร้านเดียว"
        ],
        bestLight: "11:30 – 14:00 น. แสงสว่างในสวนสวย ถ่าย Flat-lay บนโต๊ะอาหารคมชัด",
        outfitTip: "ชุดเดรสหรือเสื้อผ้าสีขาว/เบจเข้ากับสวนสีเขียว",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "Top-view อาหารเต็มโต๊ะ: ผัดไทยกุ้งสด ส้มตำทอด และเครื่องเคียงข้าวแช่" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "บีบมะนาวลงผัดไทยกุ้งตัวโตๆ แล้วยกชิมโชว์บรรยากาศสวนร่มรื่น" },
          { step: "Shot 3 (B-Roll ของหวาน)", detail: "ตักเค้กโฮมเมดและเครื่องดื่มเย็นๆ ปิดมื้อเที่ยง" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "บอกต่อเมนูเสาร์-อาทิตย์อย่างข้าวแช่ที่ต้องจองล่วงหน้า" }
        ]
      }
    },
    {
      id: "jeprae-khotlayum",
      district: "food",
      category: "lunch",
      mealSlot: "lunch",
      emoji: "🍜",
      sourceTag: "Lemon8 / Wongnai",
      badges: ["🍜 อาหารกลางวัน", "สายแซ่บ Lemon8", "ซุ้มริมน้ำ"],
      nameTh: "เจ๊แพร โครต-ละ-ยำ ซุ้มริมน้ำ พนัสนิคม",
      nameEn: "Je Prae Khot-La-Yum (Waterside Spicy Salad Pavilion)",
      nameZh: "Je Prae 河畔招牌海鲜凉拌沙拉",
      areaTh: "ต.บ้านเซิด (ใกล้ปั๊ม PT) • อ.พนัสนิคม",
      lat: 13.4385,
      lng: 101.1645,
      image: "assets/images/trip/food-spicy-yum.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว Lemon8",
      openMin: 570,  // 09:30
      closeMin: 1260,// 21:00
      hoursTextTh: "เปิดทุกวัน 09:30 – 21:00 น. (ที่จอดรถกว้าง มีซุ้มริมน้ำ)",
      hoursTextEn: "Daily 09:30 – 21:00 (spacious parking & waterside gazebos)",
      hoursTextZh: "每日 09:30 – 21:00（停车方便，含水岸凉亭座）",
      closedNote: "",
      visitMin: 50,
      photoMin: 15,
      rating: 4.7,
      reviewCountText: "Lemon8 & Wongnai • 4.7★ (180+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai",
      comments: [
        "“สายแซ่บต้องมา! ยำจานยักษ์เครื่องล้นทั้งปูไข่ดอง แซลมอน หมูกรอบ น้ำปลาร้านัวสะใจมาก” — รีวิว Lemon8",
        "“บรรยากาศดีมีซุ้มและแคร่ริมน้ำนั่งชิลรับลม ราคาคุ้มค่ามากเมื่อเทียบกับปริมาณ” — รีวิว Wongnai"
      ],
      highlights: ["ยำจานยักษ์ 'โครตละยำ' ปูไข่ดอง–แซลมอน–หมูกรอบ", "ซุ้มและแคร่ริมน้ำนั่งชิลรับลม", "ทานได้ทั้งมื้อกลางวันและมื้อเย็น"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=เจ๊แพร+โครตละยำ+พนัสนิคม",
      reviewUrl: "https://www.lemon8-app.com/discover/เจ๊แพร%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "สายแซ่บห้ามพลาด! เจ๊แพร โครต-ละ-ยำ ซุ้มริมน้ำพนัสนิคม เครื่องล้นจานยักษ์",
          "ปูไข่ดอง-แซลมอน-หมูกรอบ! รีวิวยำตัวตึงแห่งพนัสนิคมที่คน Lemon8 ป้ายยา"
        ],
        bestLight: "12:00 – 16:30 น. แสงสะท้อนน้ำในซุ้มสวยและสีจานยำสดจัด",
        outfitTip: "แต่งตัวชิลล์สบายพร้อมแซ่บ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ราดน้ำยำปลาร้าฉ่ำๆ ลงบนจานยำปูไข่ดอง-แซลมอนแบบจัดเต็ม" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถือถาดยำยักษ์ถ่ายในซุ้มริมน้ำเห็นบรรยากาศชิลล์ๆ" },
          { step: "Shot 3 (B-Roll)", detail: "รีแอคชันคำแรกแซ่บนัวและคีบหมูกรอบกรอบๆ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "บอกพิกัด ต.บ้านเซิด ใกล้ปั๊ม PT และเวลาเปิดยาวถึง 21:00 น." }
        ]
      }
    },

    /* ========================================================================
       C. อาหารเย็น / มื้อค่ำ (DINNER — 5 ร้าน)
       ======================================================================== */
    {
      id: "phanat-steak-80s",
      district: "food",
      category: "dinner",
      mealSlot: "dinner",
      emoji: "🍽️",
      sourceTag: "ลิสต์ PDF",
      badges: ["🍽️ อาหารเย็น", "ลิสต์ PDF", "เพลงยุค 80's"],
      nameTh: "ร้านสเต็กพนัสนิคม แถวตลาดจักสาน (ยุค 80's)",
      nameEn: "Phanat Nikhom Classic 80's Steakhouse",
      nameZh: "帕那尼空 80 年代复古牛排馆",
      areaTh: "แถวตลาดจักสาน • อ.พนัสนิคม (ช่วงเย็น)",
      lat: 13.4478,
      lng: 101.1839,
      image: "assets/images/trip/food-steak-80s.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว TikTok",
      openMin: 960,  // 16:00
      closeMin: 1260,// 21:00
      hoursTextTh: "เปิดช่วงเย็น 16:00 – 21:00 น. (มื้อค่ำสุดคลาสสิกหลังจบทริป 16:00 น.)",
      hoursTextEn: "Evening only 16:00 – 21:00 (classic retro dinner)",
      hoursTextZh: "晚间营业 16:00 – 21:00（80年代怀旧晚餐）",
      closedNote: "เปิด 16:00 น. • เหมาะเป็นมื้อเย็นปิดทริป",
      visitMin: 55,
      photoMin: 20,
      rating: 4.7,
      reviewCountText: "TikTok & Local • 4.7★ (65+ รีวิว)",
      reviewSource: "TikTok / Wongnai",
      comments: [
        "“บรรยากาศร้านคลาสสิกมาก เปิดเพลงยุค 80's คลอเบาๆ สเต็กจานร้อนราคาดี นั่งคุยยาวๆ หลังเดินเที่ยวตลาดจักสาน” — รีวิว TikTok",
        "“มื้อเย็นฟีลอบอุ่นย้อนยุค แสงไฟสีส้มถ่ายคลิปปิด Vlog ทริปพนัสนิคมสวยมาก”"
      ],
      highlights: ["สเต็กคลาสสิกสไตล์ยุค 80's แถวตลาดจักสาน", "เปิดเพลงเก่าฟีลอบอุ่นหลังเดินเที่ยวทั้งวัน", "มื้อเย็นสุดคลาสสิกจากลิสต์ PDF"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร้านสเต็ก+ตลาดจักสาน+พนัสนิคม",
      reviewUrl: "https://vt.tiktok.com/ZStN4stxd/",
      tiktokUrl: "https://vt.tiktok.com/ZStN4stxd/",
      content: {
        topics: [
          "ปิดทริปพนัสนิคมด้วยร้านสเต็กลับยุค 80's แถวตลาดจักสาน! ฟีลคลาสสิกมาก",
          "16:00 น. ค่อยเปิด! พามานั่งฟังเพลงยุค 80's กินสเต็กจานร้อนหลังเดินเที่ยวทั้งวัน"
        ],
        bestLight: "17:00 – 19:00 น. แสงไฟวอร์มโทนตัดกับท้องฟ้าพลบค่ำ",
        outfitTip: "ลุคเรโทร / แจ็กเก็ตยีนส์เข้ากับเพลงยุค 80's",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "หั่นสเต็กร้อนๆ ควันฉุยพร้อมเสียงเพลงยุค 80's คลอ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมโต๊ะอาหารและไฟวอร์มโทนย้อนยุคในร้าน" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายป้ายร้านคลาสสิกและการชนแก้วปิดวัน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปความประทับใจตลอดวันในพนัสนิคม" }
        ]
      }
    },
    {
      id: "krua-wanphen",
      district: "food",
      category: "dinner",
      mealSlot: "dinner",
      emoji: "🍽️",
      sourceTag: "Lemon8 / Wongnai",
      badges: ["🍽️ อาหารเย็น", "ร้านดังในตำนาน", "ซีฟู้ด & แซลมอนดอง"],
      nameTh: "ครัววันเพ็ญ พนัสนิคม (ซีฟู้ดสด–แซลมอนดอง–อาหารไทย)",
      nameEn: "Krua Wanphen (Legendary Thai & Seafood Dinner)",
      nameZh: "万佩泰式海鲜传奇餐厅",
      areaTh: "ต.หนองเหียง (เลยห้าแยกพนัสนิคม) • อ.พนัสนิคม",
      lat: 13.4582,
      lng: 101.2015,
      image: "assets/images/trip/food-seafood-dinner.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว Wongnai",
      openMin: 660,  // 11:00
      closeMin: 1380,// 23:00
      hoursTextTh: "เปิดทุกวัน 11:00 – 23:00 น. (แนะนำจองโต๊ะช่วงเย็นวันหยุด)",
      hoursTextEn: "Daily 11:00 – 23:00 (book ahead on weekends)",
      hoursTextZh: "每日 11:00 – 23:00（周末晚餐建议提前订位）",
      closedNote: "",
      visitMin: 65,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "Wongnai & Lemon8 • 4.8★ (240+ รีวิว)",
      reviewSource: "Wongnai / Lemon8",
      comments: [
        "“ร้านอาหารไทย-ซีฟู้ดในตำนานพนัส! แซลมอนดอง ยำเนื้อปูไข่ปู ปลากะพงทอดน้ำปลา และไข่ตุ๋นทะเลหม้อไฟสดอร่อยมาก ราคากันเอง” — รีวิว Lemon8",
        "“พื้นที่กว้างขวาง เหมาะกับการปิดทริปมื้อเย็นกับเพื่อนหรือครอบครัว อาหารออกไวและรสจัดจ้านถึงใจ” — รีวิว Wongnai"
      ],
      highlights: ["แซลมอนดอง & ยำเนื้อปูไข่ปูรสจัดจ้าน", "ปลากะพงทอดน้ำปลา & ไข่ตุ๋นทะเลหม้อไฟ", "ร้านกว้างบรรยากาศดี เหมาะสำหรับมื้อเย็นทุกกลุ่ม"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ครัววันเพ็ญ+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.wongnai.com/restaurants?q=ครัววันเพ็ญ+พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "มื้อเย็นต้องที่นี่! ครัววันเพ็ญ พนัสนิคม ร้านตำนานซีฟู้ดสดและแซลมอนดองที่คนรีวิวแน่น",
          "กินหรูราคากันเอง! เปิดโต๊ะ 4 เมนูเด็ดครัววันเพ็ญปิดทริปเมืองพนัส"
        ],
        bestLight: "17:30 – 19:30 น. แสงไฟอบอุ่นเห็นสีสันอาหารซีฟู้ดน่ากินมาก",
        outfitTip: "ชุดสบายๆ พร้อมจัดเต็มมื้อค่ำ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตักไข่ตุ๋นทะเลหม้อไฟเดือดๆ ควันลอยและราดน้ำจิ้มซีฟู้ดลงแซลมอนดอง" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมกว้างโต๊ะอาหารไทยจัดเต็ม 4–5 จานพร้อมรอยยิ้มร่วมโต๊ะ" },
          { step: "Shot 3 (B-Roll)", detail: "ตักเนื้อปูแน่นๆ และปลากะพงทอดน้ำปลากรอบฟู" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปความคุ้มค่าและแนะนำให้โทรจองช่วงเย็นเสาร์-อาทิตย์" }
        ]
      }
    },
    {
      id: "heng-jaewhon",
      district: "food",
      category: "dinner",
      mealSlot: "dinner",
      emoji: "🍽️",
      sourceTag: "บ้านสานใจ #6",
      badges: ["🍽️ อาหารเย็น", "บ้านสานใจ #6", "หม้อดินสมุนไพร"],
      nameTh: "เฮงแจ่วฮ้อน พนัสนิคม (หม้อดินน้ำซุปสมุนไพร)",
      nameEn: "Heng Jaew Hon Clay-Pot Herbal Hotpot",
      nameZh: "恒记泰式草本瓦煲火锅",
      areaTh: "ถ.ศุขประยูร ใกล้แยกจันทร์อำนวย • อ.พนัสนิคม",
      lat: 13.4564,
      lng: 101.1725,
      image: "assets/images/trip/food-hotpot-jaewhon.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว Wongnai",
      openMin: 900,  // 15:00
      closeMin: 1380,// 23:00
      hoursTextTh: "เปิดทุกวัน 15:00 – 23:00 น. (เปิดช่วงบ่ายแก่–ดึก)",
      hoursTextEn: "Daily 15:00 – 23:00",
      hoursTextZh: "每日 15:00 – 23:00",
      closedNote: "เปิดตั้งแต่ 15:00 น. เหมาะเป็นมื้อเย็น",
      visitMin: 60,
      photoMin: 15,
      rating: 4.7,
      reviewCountText: "บ้านสานใจ #6 & Wongnai • 4.7★ (110+ รีวิว)",
      reviewSource: "บ้านสานใจ / Wongnai",
      comments: [
        "“น้ำซุปแจ่วฮ้อนหอมสมุนไพรตะไคร้ใบมะกรูดเข้มข้นมาก น้ำจิ้มแจ่วขม/ไม่ขมเด็ดทั้งคู่ กินเย็นๆ ลมพัดชิลล์สุดๆ” — รีวิว Wongnai",
        "“อยู่ในแผนที่บ้านสานใจ #6 มื้อเย็นของคนพนัสที่อร่อยคุ้มราคา”"
      ],
      highlights: ["แจ่วฮ้อนหม้อดินน้ำซุปสมุนไพรเข้มข้น", "ชุดเนื้อ/หมูสไลซ์สดใหม่ & น้ำจิ้มแจ่วสูตรเด็ด", "พิกัด #6 บนแผนที่ย่านพนัสชวนชิม บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=เฮงแจ่วฮ้อน+พนัสนิคม",
      reviewUrl: "https://www.wongnai.com/restaurants?q=เฮงแจ่วฮ้อน+พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "ตกเย็นซดร้อนๆ! เฮงแจ่วฮ้อน พนัสนิคม หม้อดินสมุนไพรหอมทะลุจอ",
          "มื้อค่ำสายแซ่บของคนพนัส แจ่วฮ้อนเดือดปุดๆ ปิดทริปวันเหนื่อยๆ"
        ],
        bestLight: "17:30 – 19:30 น. ควันจากหม้อดินตัดกับแสงค่ำสวยมาก",
        outfitTip: "แต่งตัวชิลล์สบายสำหรับมื้อเย็น",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "คีบหมู/เนื้อจุ่มลงหม้อดินแจ่วฮ้อนเดือดปุดๆ Close-up" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ตักจุ่มน้ำจิ้มแจ่วหอมข้าวคั่วพร้อมฉากโต๊ะอาหารเต็มอิ่ม" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายควันสมุนไพรและผักสดเต็มถาด" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ปักพิกัดถนนศุขประยูรเปิดยาวถึง 23:00 น." }
        ]
      }
    },
    {
      id: "shabuta-organic",
      district: "food",
      category: "dinner",
      mealSlot: "dinner",
      emoji: "🍽️",
      sourceTag: "บ้านสานใจ #2 + Lemon8",
      badges: ["🍽️ อาหารเย็น", "บ้านสานใจ #2", "Lemon8 สายชาบู"],
      nameTh: "ชาบูตะ Organic พนัสนิคม (หมู S-Pure & น้ำซุปญี่ปุ่น)",
      nameEn: "Shabuta Organic Shabu Phanat Nikhom",
      nameZh: "Shabuta 有机日式涮涮锅",
      areaTh: "ย่านพนัสชวนชิม • อ.พนัสนิคม (บ้านสานใจ #2)",
      lat: 13.4552,
      lng: 101.1758,
      image: "assets/images/trip/food-shabu-organic.jpg",
      imageSourceNote: "ภาพอาหารประกอบตามรีวิว Lemon8",
      openMin: 690,  // 11:30
      closeMin: 1200,// 20:00
      hoursTextTh: "เปิดทุกวัน 11:30 – 20:00 น. (ห้องแอร์เย็นสบาย มีหุ่นยนต์เสิร์ฟ)",
      hoursTextEn: "Daily 11:30 – 20:00 (air-conditioned, robot delivery)",
      hoursTextZh: "每日 11:30 – 20:00（空调舒适，机器人送餐）",
      closedNote: "",
      visitMin: 65,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "Lemon8 & บ้านสานใจ #2 • 4.8★ (140+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai / บ้านสานใจ",
      comments: [
        "“สายชาบูรักสุขภาพต้องเลิฟ! ใช้หมู S-Pure วัตถุดิบสะอาดมาก น้ำซุปน้ำดำกับทงคัตสึหอมนัว มีซูชิและของหวานครบ” — รีวิว Lemon8",
        "“สั่งผ่านแอปและมีน้องหุ่นยนต์มาเสิร์ฟถึงโต๊ะ เด็กๆ กับครอบครัวชอบมาก” — รีวิว Wongnai"
      ],
      highlights: ["หมูออร์แกนิก S-Pure & เนื้อวัวพรีเมียม", "น้ำซุปน้ำดำ–น้ำใส–ทงคัตสึ & หุ่นยนต์เสิร์ฟ", "ติดทั้งแผนที่บ้านสานใจ #2 และรีวิว Lemon8"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ชาบูตะ+Organic+พนัสนิคม",
      reviewUrl: "https://www.lemon8-app.com/discover/ชาบูตะ%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "ชาบูออร์แกนิกกลางเมืองพนัส! ชาบูตะ Organic หมู S-Pure มีน้องหุ่นยนต์เสิร์ฟ",
          "มื้อเย็นห้องแอร์เย็นฉ่ำ ปิดทริปพนัสแบบอิ่มฟินทั้งครอบครัว"
        ],
        bestLight: "17:00 – 19:30 น. แสงในร้านสว่างสะอาด ถ่ายเนื้อสไลซ์สวยน่ากิน",
        outfitTip: "แต่งตัวสบายๆ พร้อมอิ่มบุฟเฟ่ต์",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "จุ่มหมู S-Pure ลงหม้อซุปน้ำดำแล้วจุ่มไข่สดเยิ้มๆ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายตอนน้องหุ่นยนต์วิ่งมาเสิร์ฟคอนโดถาดหมูถึงโต๊ะ" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายไลน์ของทอด ซูชิ และไอศกรีมปิดท้าย" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ย้ำเวลาปิด 20:00 น. แนะนำมาช่วง 17:30–18:00 น." }
        ]
      }
    },
    {
      id: "jok-oldmarket-night",
      district: "food",
      category: "dinner",
      mealSlot: "dinner",
      emoji: "🍽️",
      sourceTag: "บ้านสานใจ #42 & #51",
      badges: ["🍽️ อาหารเย็น", "บ้านสานใจ #42/#51", "สตรีทฟู้ดเย็น"],
      nameTh: "โจ๊กหมูหน้าตลาดเก่า & บัวลอยไข่หวานหน้ากรุงไทย",
      nameEn: "Old-Market Pork Congee & Warm Bua Loy Street Food",
      nameZh: "老市场晚间猪杂粥 & 暖心汤圆街头美食",
      areaTh: "หน้าตลาดเก่า–คิวรถเก่า • อ.พนัสนิคม",
      lat: 13.4506,
      lng: 101.1815,
      image: "assets/images/gallery/food-15-tomyum-noodle-table.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 960,  // 16:00
      closeMin: 1230,// 20:30
      hoursTextTh: "เปิดช่วงเย็น 16:00 – 20:30 น. (โจ๊กหยุดบางวันอาทิตย์)",
      hoursTextEn: "Evening 16:00 – 20:30",
      hoursTextZh: "晚间 16:00 – 20:30",
      closedNote: "ขายช่วงเย็น 16:00 น. เป็นต้นไป",
      visitMin: 45,
      photoMin: 15,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ #42 & #51 • สตรีทฟู้ดขวัญใจคนพนัส",
      reviewSource: "บ้านสานใจ / Local",
      comments: [
        "“โจ๊กเนื้อเนียนนุ่ม หมูสับก้อนเด้งหอมพริกไทย ตบท้ายด้วยบัวลอยไข่หวานหน้ากรุงไทย กะทิหอมหวานกำลังดี”",
        "“มื้อเย็นสตรีทฟู้ดสไตล์คนพนัสแท้ๆ ราคาหลักสิบแต่อบอุ่นท้องมาก”"
      ],
      highlights: ["โจ๊กหมูสับเนื้อเนียนขวัญใจตลาดเก่า (บ้านสานใจ #42)", "ต่อด้วยบัวลอยไข่หวานหน้ากรุงไทย (บ้านสานใจ #51)", "บรรยากาศเดินเล่นตลาดเก่ายามเย็น"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ตลาดเก่าพนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ตะลุยสตรีทฟู้ดยามเย็นเมืองพนัส! โจ๊กหมูตลาดเก่า + บัวลอยไข่หวานในงบ 100 บาท",
          "ชีวิตยามค่ำสุดชิลล์หน้าตลาดเก่าพนัสนิคม ของอร่อยที่คนพื้นที่กินทุกวัน"
        ],
        bestLight: "17:30 – 19:30 น. แสงไฟตลาดและควันร้อนจากหม้อโจ๊กได้ฟีลสตรีทฟู้ดมาก",
        outfitTip: "ลุคเดินตลาดสบายๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตอกไข่ลวกลงชามโจ๊กหมูสับร้อนๆ โรยขิงซอยและหมี่กรอบ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "เดินต่อไปตักบัวลอยไข่หวานสีพาสเทลร้อนๆ หน้ากรุงไทย" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศผู้คนแวะซื้อของกินยามเย็นในย่านตลาดเก่า" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปงบประหยัดและฟีลอบอุ่นของมื้อค่ำพนัสนิคม" }
        ]
      }
    },

    /* ========================================================================
       D. คาเฟ่ฮิต Lemon8 & บ้านสานใจ + ของหวาน (CAFES & DESSERTS — 11 ร้าน)
       ======================================================================== */
    {
      id: "baby-coff",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "☕",
      sourceTag: "Lemon8 #1 ฮิต",
      badges: ["☕ คาเฟ่ Lemon8 #1", "แผ่นเสียง & แกลเลอรี"],
      nameTh: "BABY COFF (Gallery Event & Vinyl)",
      nameEn: "BABY COFF (Gallery Event & Vinyl Cafe)",
      nameZh: "BABY COFF 黑胶画廊复古咖啡馆",
      areaTh: "ต.หมอนนาง • อ.พนัสนิคม (ขับจากตัวเมือง 12 นาที)",
      lat: 13.475586,
      lng: 101.246338,
      image: "assets/images/trip/cafe-baby-coff.jpg",
      imageSourceNote: "ภาพบรรยากาศกาแฟตามรีวิว Lemon8",
      openMin: 579,  // 09:39
      closeMin: 939, // 15:39 (ส–อา 16:39)
      hoursTextTh: "อ.–ศ. 09:39–15:39 น. | ส.–อา. 09:39–16:39 น. (หยุดวันจันทร์)",
      hoursTextEn: "Tue–Fri 09:39–15:39 | Sat–Sun 09:39–16:39 (Closed Mon)",
      hoursTextZh: "周二至周五 09:39–15:39 | 周末 09:39–16:39（周一休）",
      closedNote: "หยุดทุกวันจันทร์ • วันธรรมดาปิด 15:39 น.",
      visitMin: 40,
      photoMin: 35,
      rating: 4.8,
      reviewCountText: "Lemon8 & Google • 4.8★ (120+ รีวิว)",
      reviewSource: "Lemon8 / Google Maps",
      comments: [
        "“คาเฟ่แนวอาร์ตๆ เปิดแผ่นเสียงวินเทจ มุมถ่ายรูปเพียบทั้งแนวสตรีทและมินิมอล ลาเต้กับกาแฟส้มคือดีมาก!” — รีวิว Lemon8",
        "“แสงเข้าในร้านสวยทุกมุม เหมือนแกลเลอรีลับกลางพนัสนิคม ใครสาย OOTD ต้องมาเช็คอิน” — รีวิว Lemon8"
      ],
      highlights: ["มุมเปิดแผ่นเสียงไวนิล & โซนแกลเลอรี", "เวลาเปิดสุดเก๋ 09:39 น. ถ่ายรูปได้ทั้งสตรีท-มินิมอล", "กาแฟดี & เมนู Non-coffee สวยขึ้นกล้อง"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.475586,101.246338",
      reviewUrl: "https://www.lemon8-app.com/discover/baby%20coff%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "คาเฟ่ลับพนัสนิคมที่เปิด 09:39 น.! BABY COFF แกลเลอรี+แผ่นเสียง สาย OOTD ต้องมา",
          "มุมถ่ายรูป 5 ช็อตปังๆ ที่ BABY COFF พนัสนิคม ฟีลเหมือนอยู่โซล"
        ],
        bestLight: "10:00 – 12:30 น. แสงธรรมชาติส่องผ่านกระจกร้านละมุนสุดๆ",
        outfitTip: "Y2K / สตรีทโทนขาว-ดำ-ยีนส์ หรือแจ็กเก็ตโอเวอร์ไซส์",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "วางเข็มลงแผ่นเสียงไวนิล + ซูมแก้วกาแฟบนโต๊ะไม้" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมมุมแกลเลอรีและกระจกบานใหญ่แบบเต็มตัวโชว์ OOTD" },
          { step: "Shot 3 (B-Roll เครื่องดื่ม)", detail: "เทเอสเพรสโซ่ลงนม/น้ำส้มในแก้วใสแบบสโลว์โมชัน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เตือนคนดูว่าร้านหยุดวันจันทร์และเปิด 09:39 น." }
        ]
      }
    },
    {
      id: "godang-matcha",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "🍵",
      sourceTag: "Lemon8 / Wongnai 5.0★",
      badges: ["🍵 คาเฟ่ Lemon8 5.0★", "มัทฉะ & บอร์ดเกม"],
      nameTh: "โกดัง Matcha & Board Game พนัสนิคม",
      nameEn: "Kodang Matcha & Board Game Cafe",
      nameZh: "仓库抹茶 & 桌游咖啡馆",
      areaTh: "ใจกลางเมืองพนัสนิคม (ใกล้ตลาดจักสาน)",
      lat: 13.4452,
      lng: 101.1862,
      image: "assets/images/trip/cafe-godang-matcha.jpg",
      imageSourceNote: "ภาพมัทฉะประกอบตามรีวิว Wongnai",
      openMin: 480,  // 08:00
      closeMin: 990, // 16:30
      hoursTextTh: "เปิดทุกวัน 08:00 – 16:30 น. (สายมัทฉะแท้ห้ามพลาด)",
      hoursTextEn: "Daily 08:00 – 16:30 (Authentic Ceremonial Matcha)",
      hoursTextZh: "每日 08:00 – 16:30（正宗宇治抹茶与桌游）",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 5.0,
      reviewCountText: "Wongnai & Lemon8 • 5.0★ (35+ รีวิว)",
      reviewSource: "Wongnai / Lemon8",
      comments: [
        "“สายมัทฉะห้ามพลาด! ผงมัทฉะนำเข้าจากญี่ปุ่นหลายเกรด ชงตีแปรงไม้ไผ่สดทุกแก้ว มีบอร์ดเกมให้เล่นกับเพื่อนด้วย” — รีวิว Wongnai",
        "“ร้านแนวโกดังลอฟท์เท่ๆ ถ่ายรูปโทนเขียวเข้ม-ปูนเปลือยสวยมาก ราคาดีเกินคาด” — รีวิว Lemon8"
      ],
      highlights: ["มัทฉะเกรดพิธีชงสดด้วยแปรงไม้ไผ่", "มุมบอร์ดเกมชิลล์กับเพื่อนในโกดังลอฟท์", "ได้คะแนนรีวิว Wongnai 5.0★ เต็ม"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=โกดัง+Matcha+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/โกดัง%20matcha%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "5.0 ดาวเต็ม! พาชิม 'โกดัง Matcha' พนัสนิคม มัทฉะตีสด + บอร์ดเกมสุดเท่",
          "สายชาเขียวต้องกรี๊ด! คาเฟ่โกดังลับใกล้ย่านตลาดจักสานพนัสนิคม"
        ],
        bestLight: "10:00 – 15:00 น. แสงธรรมชาติตัดผนังปูนเปลือยเห็นสีเขียวมัทฉะสด",
        outfitTip: "เสื้อผ้าสีขาว ครีม ดำ หรือเอิร์ธโทนตัดกับสีเขียวมัทฉะ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตตีมัทฉะด้วยแปรงชะเซนแล้วเทลงแก้วนมสดเป็นชั้นสีเขียว-ขาว" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถือแก้วมัทฉะถ่ายหน้าเคาน์เตอร์บาร์สไตล์โกดังลอฟท์" },
          { step: "Shot 3 (B-Roll)", detail: "บรรยากาศนั่งเล่นบอร์ดเกมกับเพื่อนๆ ในร้าน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "รีวิวโน้ตกลิ่นถั่ว/สาหร่ายของมัทฉะและแนะนำจุดแวะใกล้ตลาดจักสาน" }
        ]
      }
    },
    {
      id: "kokuka-cafe",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "☕",
      sourceTag: "ลิสต์ PDF + Lemon8",
      badges: ["☕ คาเฟ่ PDF + Lemon8", "สวนน้ำตก & ไผ่"],
      nameTh: "คาเฟ่ ขอก-คุง-ค่า (KOKUKA) @ วัดหลวงพี่แซม",
      nameEn: "KOKUKA Cafe @ Wat Luang Phi Sam",
      nameZh: "KOKUKA 瀑布竹林禅意咖啡馆",
      areaTh: "ติดวัดหลวงพี่แซม • ต.หนองปรือ อ.พนัสนิคม",
      lat: 13.5071,
      lng: 101.2618,
      image: "assets/images/trip/trip-kokuka-cafe.jpg",
      imageSourceNote: "ภาพจริงจากไฟล์แนะนำเส้นทางพนัสนิคม",
      openMin: 480,  // 08:00
      closeMin: 1020,// 17:00
      hoursTextTh: "เปิดทุกวัน 08:00 – 17:00 น. (แวะพักได้ทันทีหลังไหว้พระ)",
      hoursTextEn: "Daily 08:00 – 17:00 (right beside Wat Luang Phi Sam)",
      hoursTextZh: "每日 08:00 – 17:00（紧邻龙婆桑寺，参拜后即达）",
      closedNote: "",
      visitMin: 40,
      photoMin: 30,
      rating: 4.6,
      reviewCountText: "Lemon8 & TikTok • 4.6★ (150+ รีวิว)",
      reviewSource: "Lemon8 / TikTok / Wongnai",
      comments: [
        "“บรรยากาศร่มรื่นสุดๆ ตกแต่งด้วยงานไม้ไผ่และสวนน้ำตก ลมพัดเย็นตลอดวัน ถ่ายรูปมุมไหนก็สดชื่น” — รีวิว Lemon8",
        "“ไหว้พระถ้ำพญานาควัดหลวงพี่แซมเสร็จ เดินมาจิบกาแฟเย็นๆ ที่ KOKUKA ต่อได้เลย สะดวกมาก” — รีวิว TikTok"
      ],
      highlights: ["คาเฟ่เรือนไม้ไผ่ริมสวนน้ำตกและละอองน้ำเย็นฉ่ำ", "อยู่ติดวัดหลวงพี่แซม เดินเชื่อมกันได้ทันที", "มุมถ่ายรูปสไตล์ญี่ปุ่น-ทรอปิคอล"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ขอกคุงค่า+คาเฟ่+พนัสนิคม",
      reviewUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      tiktokUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      content: {
        topics: [
          "ไหว้พระเสร็จจิบกาแฟต่อได้เลย! คาเฟ่ ขอก-คุง-ค่า (KOKUKA) สวนน้ำตกติดวัดหลวงพี่แซม",
          "หลบร้อนพนัสนิคมเข้าคาเฟ่สวนป่าไม้ไผ่ บรรยากาศร่มรื่นถ่ายรูปปังทุกมุม"
        ],
        bestLight: "10:00 – 15:00 น. แสงแดดลอดใบไม้ตกกระทบน้ำตกสวยมาก",
        outfitTip: "ชุดขาว/ครีม/เอิร์ธโทน ตัดกับต้นไม้สีเขียวและงานไม้ไผ่",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินจากวัดหลวงพี่แซมเข้าซุ้มไม้ไผ่ KOKUKA พร้อมเสียงน้ำตก" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "นั่งถือแก้วกาแฟริมสวนน้ำตกและสะพานไม้" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายดีเทลงานไม้ไผ่ เค้กโฮมเมด และละอองน้ำเย็นๆ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำให้จัดคู่กับวัดหลวงพี่แซมในวันเดียวกัน" }
        ]
      }
    },
    {
      id: "romruenrom-cafe",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "🌿",
      sourceTag: "บ้านสานใจ #73 + Lemon8",
      badges: ["🌿 บ้านสานใจ #73", "Lemon8 เรือนกระจก & ไซบีเรียน"],
      nameTh: "ร่มรื่นรมย์ คาเฟ่ (เรือนกระจก & แก๊งไซบีเรียน)",
      nameEn: "Romruenrom Glasshouse Cafe (Siberian Huskies)",
      nameZh: "绿荫玻璃房咖啡馆（哈士奇店宠）",
      areaTh: "ใจกลางเมืองพนัสนิคม (บ้านสานใจ #73)",
      lat: 13.4525,
      lng: 101.1835,
      image: "assets/images/trip/cafe-romruenrom.jpg",
      imageSourceNote: "ภาพบรรยากาศเรือนกระจกตามรีวิว Lemon8",
      openMin: 540,  // 09:00
      closeMin: 1110,// 18:30
      hoursTextTh: "เปิดทุกวัน 09:00 – 18:30 น. (เรือนกระจกแอร์เย็น + สวนร่มรื่น)",
      hoursTextEn: "Daily 09:00 – 18:30 (AC glasshouse & lush garden)",
      hoursTextZh: "每日 09:00 – 18:30（空调玻璃房与绿意花园）",
      closedNote: "",
      visitMin: 45,
      photoMin: 30,
      rating: 4.7,
      reviewCountText: "Lemon8 & บ้านสานใจ #73 • 4.7★ (130+ รีวิว)",
      reviewSource: "Lemon8 / บ้านสานใจ",
      comments: [
        "“คาเฟ่เรือนกระจกกลางสวนเขียวขจี มีน้องๆ แก๊งไซบีเรียนขนฟูน่ารักมาก มาต้อนรับลูกค้าถึงโต๊ะ!” — รีวิว Lemon8",
        "“แอร์เย็นสบาย แสงในเรือนกระจกถ่ายรูปละมุนสุดๆ เป็นคาเฟ่ที่พาครอบครัวมาพักเหนื่อยได้ดีมาก” — รีวิว Lemon8"
      ],
      highlights: ["Glasshouse เรือนกระจกกลางสวนสีเขียว", "แก๊งน้องหมาไซบีเรียนขนฟูสุดน่ารัก", "ติดทั้งแผนที่บ้านสานใจ #73 และรีวิว Lemon8"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ร่มรื่นรมย์+คาเฟ่+พนัสนิคม",
      reviewUrl: "https://www.lemon8-app.com/discover/ร่มรื่นรมย์%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "คาเฟ่เรือนกระจกที่มีแก๊งไซบีเรียนต้อนรับ! ร่มรื่นรมย์ คาเฟ่ พนัสนิคม",
          "มุมถ่ายรูป Glasshouse แสงละมุนกลางเมืองพนัส พักร้อนชิลล์ๆ ยามบ่าย"
        ],
        bestLight: "13:30 – 16:30 น. แสงบ่ายส่องผ่านเรือนกระจกฟุ้งละมุนสวยมาก",
        outfitTip: "ชุดพาสเทล ครีม หรือเดรสขาวเข้ากับสวนและเรือนกระจก",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดประตูเรือนกระจกแล้วแพนหาน้องหมาไซบีเรียนสุดคิวท์" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมย้อนแสงอ่อนๆ ริมกระจกที่มีต้นไม้เขียวด้านนอก" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายเค้กและเครื่องดื่มเย็นๆ บนโต๊ะหินอ่อน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปความร่มรื่นและปักพิกัดใกล้กลางเมืองพนัส" }
        ]
      }
    },
    {
      id: "the13-coffee-chill",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "☕",
      sourceTag: "Lemon8 ฮิต",
      badges: ["☕ คาเฟ่ Lemon8", "สวนละอองน้ำ & ครัวซองต์"],
      nameTh: "The 13 Coffee & Chill",
      nameEn: "The 13 Coffee & Chill (Misty Garden Cafe)",
      nameZh: "The 13 喷雾森林花园咖啡馆",
      areaTh: "ต.เกาะโพธิ์ / โซนธรรมชาติ • อ.พนัสนิคม",
      lat: 13.379438,
      lng: 101.270813,
      image: "assets/images/trip/cafe-the13-garden.jpg",
      imageSourceNote: "ภาพบรรยากาศกาแฟและขนมตามรีวิว Lemon8",
      openMin: 540,  // 09:00
      closeMin: 1020,// 17:00
      hoursTextTh: "เปิดทุกวัน 09:00 – 17:00 น. (ครัวอาหารปิด 16:00 น.)",
      hoursTextEn: "Daily 09:00 – 17:00 (kitchen closes 16:00)",
      hoursTextZh: "每日 09:00 – 17:00（热食厨房 16:00 截止）",
      closedNote: "ครัวอาหารปิด 16:00 น.",
      visitMin: 45,
      photoMin: 30,
      rating: 4.6,
      reviewCountText: "Lemon8 & Google • 4.6★ (110+ รีวิว)",
      reviewSource: "Lemon8 / Google Maps",
      comments: [
        "“คาเฟ่ในสวนที่มีระบบพ่นละอองน้ำคลายร้อน ร่มรื่นทั้งวัน เมนูเด็ดคือคาปูชิโน่เย็น ขนมปังกระเทียม และครัวซองต์อัลมอนด์” — รีวิว Lemon8",
        "“พื้นที่กว้างนั่งสบายมาก มีทั้งอาหารคาวและขนมอบหอมๆ” — รีวิว Google Maps"
      ],
      highlights: ["คาเฟ่ในสวนพ่นละอองน้ำร่มรื่นตลอดวัน", "คาปูชิโน่เย็น ขนมปังกระเทียม & ครัวซองต์อัลมอนด์", "มีโซนสวนธรรมชาติถ่ายรูปสวยทุกฤดู"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.379438,101.270813",
      reviewUrl: "https://www.lemon8-app.com/discover/the%2013%20coffee%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "คาเฟ่สวนพ่นหมอกคลายร้อนพนัสนิคม! The 13 Coffee & Chill ครัวซองต์อัลมอนด์หอมมาก",
          "นั่งชิลล์ในสวนสีเขียวที่ The 13 คาเฟ่ที่ Lemon8 แนะนำว่าต้องแวะ"
        ],
        bestLight: "10:00 – 15:30 น. แสงแดดส่องผ่านละอองน้ำเป็นลำแสงฟุ้งสวย",
        outfitTip: "ชุดสีอ่อน ลินิน หรือลุคปิกนิกสบายๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินเข้าทางเดินสวนที่มีละอองน้ำเย็นๆ ลอยผ่านแสงแดด" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถือแก้วคาปูชิโน่เย็นคู่ครัวซองต์อัลมอนด์บนโต๊ะไม้กลางสวน" },
          { step: "Shot 3 (B-Roll)", detail: "ฉีกขนมปังกระเทียมร้อนๆ และแพนบรรยากาศสวนร่มรื่น" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แจ้งเวลาเปิด 09:00–17:00 น. (ครัวปิด 16:00 น.)" }
        ]
      }
    },
    {
      id: "dats-cafe-bar",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "☕",
      sourceTag: "Lemon8 OOTD ฮิต",
      badges: ["☕ คาเฟ่ Lemon8", "Cafe & Bar OOTD"],
      nameTh: "DATS Cafe & Bar พนัสนิคม",
      nameEn: "DATS Cafe & Bar Phanat Nikhom",
      nameZh: "DATS 日咖夜酒设计感空间",
      areaTh: "ถ.จารุวรคุฎโง้ง ใกล้แยกโพธิ์ตาก • อ.พนัสนิคม",
      lat: 13.4556,
      lng: 101.1742,
      image: "assets/images/trip/cafe-dats-bar.jpg",
      imageSourceNote: "ภาพบรรยากาศกาแฟและขนมตามรีวิว Lemon8",
      openMin: 660,  // 11:00
      closeMin: 1020,// 17:00 (Bar 18:00–24:00)
      hoursTextTh: "พฤ.–อ. โซนคาเฟ่ 11:00–17:00 น. | โซนบาร์ 18:00–24:00 น. (หยุดพุธ)",
      hoursTextEn: "Thu–Tue Cafe 11:00–17:00 | Bar 18:00–24:00 (Closed Wed)",
      hoursTextZh: "周四至周二 咖啡 11:00–17:00 | 酒吧 18:00–24:00（周三休）",
      closedNote: "หยุดทุกวันพุธ • โซนคาเฟ่เปิด 11:00 น.",
      visitMin: 40,
      photoMin: 30,
      rating: 4.7,
      reviewCountText: "Lemon8 & TikTok • 4.7★ (85+ รีวิว)",
      reviewSource: "Lemon8 / TikTok",
      comments: [
        "“ดีไซน์เท่มาก เฟอร์นิเจอร์สีสันสดใส แสงในร้านถ่ายรูป OOTD ปังสุดๆ ชูโรสดริปช็อกโกแลตกับมัทฉะยูสุอร่อยมาก” — รีวิว Lemon8",
        "“กลางวันเป็นคาเฟ่นั่งชิล ตกเย็นเปิดไฟเปลี่ยนฟีลเป็นบาร์มู้ดดีมาก เหมาะกับสายคอนเทนต์” — รีวิว Lemon8"
      ],
      highlights: ["คาเฟ่ดีไซน์เฟอร์นิเจอร์สีจัดจ้าน สาย OOTD", "ชูโรสดริปช็อกโกแลต & มัทฉะยูสุ", "ตกเย็นเปลี่ยนมู้ดเป็นบาร์สุดชิลล์เปิดถึงเที่ยงคืน"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=DATS+Cafe+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/dats%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "กลางวันคาเฟ่ กลางคืนบาร์! DATS Cafe & Bar พนัสนิคม ดีไซน์เท่ถ่ายรูป OOTD ปังมาก",
          "ชูโรสดริปช็อกโกแลต + มัทฉะยูสุ คาเฟ่สายแฟชั่นกลางเมืองพนัส"
        ],
        bestLight: "13:00 – 16:30 น. แสงธรรมชาติส่องเฟอร์นิเจอร์สีสดคมชัด",
        outfitTip: "ลุคสตรีทแฟชั่น โทนดำ-ขาว หรือสีตัดกับเฟอร์นิเจอร์ร้าน",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "จิ้มชูโรสลงซอสช็อกโกแลตเข้มข้นแบบ Close-up" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "นั่งโพส OOTD บนเก้าอี้ดีไซน์สีสันจัดจ้านประจำร้าน" },
          { step: "Shot 3 (B-Roll)", detail: "แพนดีเทลเคาน์เตอร์บาร์และแก้วมัทฉะยูสุสีสด" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ย้ำว่าร้านหยุดวันพุธ และเปิดบาร์ต่อถึงเที่ยงคืน" }
        ]
      }
    },
    {
      id: "craftper-bakery",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "🥐",
      sourceTag: "Lemon8 โฮมคาเฟ่ลับ",
      badges: ["🥐 คาเฟ่ Lemon8", "โฮมเมดเบเกอรี & น้องแมว"],
      nameTh: "Craftper (Homemade Bakery & Greenhouse)",
      nameEn: "Craftper Homemade Bakery & Greenhouse",
      nameZh: "Craftper 森林木屋手作烘焙咖啡馆",
      areaTh: "หลัง รร.พนัสพิทยาคาร • อ.พนัสนิคม",
      lat: 13.4431,
      lng: 101.1794,
      image: "assets/images/trip/cafe-craftper-bakery.jpg",
      imageSourceNote: "ภาพเบเกอรีประกอบตามรีวิว Lemon8",
      openMin: 480,  // 08:00 (ส-อา 09:30)
      closeMin: 1140,// 19:00
      hoursTextTh: "จ.–ศ. 08:00–19:00 น. | ส.–อา. 09:30–19:00 น. (หยุดวันพุธ)",
      hoursTextEn: "Mon–Fri 08:00–19:00 | Sat–Sun 09:30–19:00 (Closed Wed)",
      hoursTextZh: "周一至周五 08:00–19:00 | 周末 09:30–19:00（周三休）",
      closedNote: "หยุดทุกวันพุธ • เสาร์–อาทิตย์เปิด 09:30 น.",
      visitMin: 45,
      photoMin: 25,
      rating: 4.8,
      reviewCountText: "Lemon8 • 4.8★ (95+ รีวิว)",
      reviewSource: "Lemon8 / Google Maps",
      comments: [
        "“โฮมคาเฟ่ลับสไตล์ลอฟท์ผสมงานไม้ อบอุ่นเหมือนมาเที่ยวบ้านเพื่อน มีน้องแมวและน้องกระรอกคอยต้อนรับด้วย!” — รีวิว Lemon8",
        "“เบเกอรีโฮมเมดและเมนู Matcha Oreo อร่อยมาก ราคาน่ารัก มีทั้งโซนแอร์และสวนต้นไม้” — รีวิว Lemon8"
      ],
      highlights: ["โฮมคาเฟ่ลอฟท์งานไม้ร่มรื่นหลัง รร.พนัสพิทยาคาร", "Matcha Oreo & เบเกอรีโฮมเมดอบสดใหม่", "มีน้องแมวและน้องกระรอกสุดน่ารัก"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Craftper+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/craftper%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "โฮมคาเฟ่ลับหลังโรงเรียนพนัสฯ! Craftper เบเกอรีโฮมเมด & น้องแมวต้อนรับ",
          "ฟีลมาเที่ยวบ้านเพื่อนกลางสวน! ชิม Matcha Oreo และขนมอบสดที่ Craftper"
        ],
        bestLight: "09:30 – 15:30 น. แสงธรรมชาติส่องผ่านต้นไม้เข้าโซนเรือนไม้",
        outfitTip: "ชุดเอิร์ธโทน น้ำตาล ครีม หรือชุดลำลองอบอุ่น",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "หั่นขนมอบโฮมเมดสดใหม่และโชว์แก้ว Matcha Oreo" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมเรือนไม้ท่ามกลางต้นไม้เขียวและทักทายน้องแมวประจำร้าน" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตมุมหนังสือและโซน Indoor-Outdoor สุดโฮมมี่" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ย้ำวันหยุดพุธและเวลาเปิดวันธรรมดา 08:00 / ส-อา 09:30 น." }
        ]
      }
    },
    {
      id: "prarot-roasters",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "☕",
      sourceTag: "บ้านสานใจ #84 + Lemon8",
      badges: ["☕ บ้านสานใจ #84", "Lemon8 โรงคั่วกาแฟ"],
      nameTh: "Prarot Roasters (พระรถการคั่ว • หอนาฬิกา)",
      nameEn: "Prarot Roasters (Specialty Coffee Roastery)",
      nameZh: "帕罗精品咖啡烘焙工坊",
      areaTh: "ย่านวงเวียนหอนาฬิกา ถ.ศรีจารุสัมพันธ์ • อ.พนัสนิคม",
      lat: 13.4519,
      lng: 101.1828,
      image: "assets/images/trip/cafe-prarot-roasters.jpg",
      imageSourceNote: "ภาพโรงคั่วกาแฟประกอบตามรีวิว Lemon8",
      openMin: 480,  // 08:00
      closeMin: 1020,// 17:00
      hoursTextTh: "เปิด 08:00 – 17:00 น. (แนะนำเช็กเพจร้านวันหยุดพิเศษ)",
      hoursTextEn: "08:00 – 17:00 (specialty beans roasted in-house)",
      hoursTextZh: "08:00 – 17:00（自家烘焙单品咖啡豆）",
      closedNote: "",
      visitMin: 40,
      photoMin: 25,
      rating: 4.9,
      reviewCountText: "Lemon8 & บ้านสานใจ #84 • 4.9★ (110+ รีวิว)",
      reviewSource: "Lemon8 / Wongnai / บ้านสานใจ",
      comments: [
        "“สวรรค์ของสาย Specialty Coffee ในพนัสนิคม! มีเมล็ดคั่วเองให้เลือกเยอะมาก กาแฟส้มปั่นกับชิโอะปังวันหยุดอร่อยสุดๆ” — รีวิว Lemon8",
        "“ตกแต่งอิฐแดงตัดปูนเปลือยและงานไม้เท่มาก เดินจากวงเวียนหอนาฬิกาถึงเลย” — รีวิว Wongnai"
      ],
      highlights: ["โรงคั่วกาแฟ Specialty ใจกลางเมืองพนัส (บ้านสานใจ #84)", "กาแฟส้มปั่นซิกเนเจอร์ & ชิโอะปัง/พายโฮมเมด", "ดีไซน์อิฐแดง–ปูนเปลือย–งานไม้สุดคูล"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Prarot+Roasters+พนัสนิคม",
      reviewUrl: "https://www.lemon8-app.com/discover/prarot%20roasters",
      tiktokUrl: "",
      content: {
        topics: [
          "คอกาแฟตัวจริงห้ามพลาด! Prarot Roasters โรงคั่วกาแฟอิฐแดงกลางวงเวียนหอนาฬิกาพนัส",
          "ชิมกาแฟส้มปั่นและชิโอะปังอบใหม่ที่ร้านดัง Lemon8 & บ้านสานใจ #84"
        ],
        bestLight: "08:30 – 11:30 น. แสงเช้ากระทบผนังอิฐแดงและเครื่องคั่วกาแฟสวยมาก",
        outfitTip: "มินิมอลเท่ๆ โทนดำ เทา ยีนส์ หรือน้ำตาลคาเมล",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตสกัดเอสเพรสโซ่ครีมาทองคำและราดลงน้ำส้มปั่นเย็นฉ่ำ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายหน้าร้าน/มุมอิฐแดงถือแก้วกาแฟและถุงเมล็ดคั่วพระรถ" },
          { step: "Shot 3 (B-Roll)", detail: "ฉีกชิโอะปังหอมเนยและแพนดูเมล็ดกาแฟคั่วอ่อน-กลาง" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "แนะนำคอกาแฟที่อยากซื้อเมล็ดคั่วพนัสกลับไปดริปที่บ้าน" }
        ]
      }
    },
    {
      id: "gmt7-cafe",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "☕",
      sourceTag: "Lemon8 คาเฟ่ลับ",
      badges: ["☕ คาเฟ่ Lemon8", "ประตูน้ำเงินกรอบเหลือง"],
      nameTh: "GMT+7 คาเฟ่ลับโฮมมี่พนัสนิคม",
      nameEn: "GMT+7 Hidden Homie Art Cafe",
      nameZh: "GMT+7 蓝门复古艺术小咖啡馆",
      areaTh: "ซ่อนตัวในเขตตัวเมือง • อ.พนัสนิคม",
      lat: 13.4538,
      lng: 101.1808,
      image: "assets/images/trip/cafe-gmt7-homie.jpg",
      imageSourceNote: "ภาพเครื่องดื่มประกอบตามรีวิว Lemon8",
      openMin: 510,  // 08:30
      closeMin: 1020,// 17:00
      hoursTextTh: "พ.–จ. 08:30 – 17:00 น. (หยุดทุกวันอังคาร)",
      hoursTextEn: "Wed–Mon 08:30 – 17:00 (Closed Tue)",
      hoursTextZh: "周三至周一 08:30 – 17:00（周二休）",
      closedNote: "หยุดทุกวันอังคาร",
      visitMin: 40,
      photoMin: 25,
      rating: 4.8,
      reviewCountText: "Lemon8 • 4.8★ (70+ รีวิว)",
      reviewSource: "Lemon8",
      comments: [
        "“คาเฟ่ลับขนาดเล็กแต่น่ารักสดใสมาก! โดดเด่นด้วยประตูสีน้ำเงินเข้มตัดหน้าต่างกรอบเหลือง ถ่ายรูปแนวอาร์ตๆ ขึ้นกล้องสุด” — รีวิว Lemon8",
        "“ฟีลอบอุ่นเป็นกันเองเหมือนนั่งบ้านเพื่อน กาแฟและขนมราคาน่ารักมาก” — รีวิว Lemon8"
      ],
      highlights: ["มุมเช็คอินซิกเนเจอร์: ประตูสีน้ำเงินเข้ม + กรอบหน้าต่างสีเหลือง", "สไตล์โฮมมี่อาร์ตๆ สดใสมีเอกลักษณ์", "กาแฟ & Non-Coffee ราคามิตรภาพ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=GMT+7+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.lemon8-app.com/discover/gmt+7%20พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "คาเฟ่ลับประตูน้ำเงินกลางพนัสนิคม! GMT+7 มุมอาร์ตสีสดใสที่ชาว Lemon8 หวงมาก",
          "เช็คอินคาเฟ่โฮมมี่สุดคิวท์ GMT+7 นั่งชิลล์จิบกาแฟราคาเป็นมิตร"
        ],
        bestLight: "09:30 – 15:00 น. แสงสว่างหน้าประตูสีน้ำเงิน-กรอบเหลืองสีสดชัด",
        outfitTip: "แต่งตัวโทนสีสันสดใสหรือสีขาว-เดนิมให้ตัดกับกรอบหน้าต่างเหลือง",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เปิดประตูสีน้ำเงินเข้มพร้อมมุมมองเข้าสู่ร้านอาร์ตๆ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "โพสท่าคู่หน้าต่างกรอบเหลืองถือแก้วกาแฟ" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายของตกแต่งอาร์ตๆ และเครื่องดื่มแก้วสวยบนโต๊ะ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เตือนคนดูว่าร้านหยุดวันอังคารและปักพิกัด GMT+7 พนัสนิคม" }
        ]
      }
    },
    {
      id: "book-kof-201",
      district: "cafe",
      category: "cafe",
      mealSlot: "cafe",
      emoji: "📚",
      sourceTag: "บ้านสานใจ #72 & #78",
      badges: ["📚 บ้านสานใจ #72/#78", "ร้านหนังสือ & Slow Bar"],
      nameTh: "BOOK KOF คาเฟ่ร้านหนังสือ & 201 Slow Bar",
      nameEn: "BOOK KOF Book Cafe & 201 Slow Bar",
      nameZh: "BOOK KOF 独立书咖 & 201 手冲慢吧",
      areaTh: "ถ.ศรีกุญชร ใกล้ตลาดใหม่ • อ.พนัสนิคม",
      lat: 13.4514,
      lng: 101.1846,
      image: "assets/images/trip/cafe-bookkof-slowbar.jpg",
      imageSourceNote: "ภาพดริปกาแฟประกอบตามรีวิว Wongnai",
      openMin: 510,  // 08:30
      closeMin: 1050,// 17:30
      hoursTextTh: "เปิด 08:30 – 17:30 น. (มุมอ่านหนังสือเงียบสงบ & กาแฟดริป)",
      hoursTextEn: "08:30 – 17:30 (quiet bookshop cafe & V60 slow bar)",
      hoursTextZh: "08:30 – 17:30（静谧书店咖啡与手冲慢吧）",
      closedNote: "",
      visitMin: 40,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ #72/#78 & Wongnai • 4.8★",
      reviewSource: "บ้านสานใจ / Wongnai",
      comments: [
        "“BOOK KOF คือคาเฟ่ร้านหนังสือในตำนานของพนัสนิคม เงียบสงบอบอุ่น เค้กและกาแฟราคาย่อมเยา” — รีวิว Wongnai",
        "“สายดริปแวะต่อ 201 Slow Bar ใกล้ๆ กันได้เลย กาแฟดริป ยูสุ และครอฟเฟิลหอมมาก” — รีวิว Wongnai"
      ],
      highlights: ["BOOK KOF คาเฟ่กึ่งร้านหนังสือสุดคลาสสิก (บ้านสานใจ #78)", "201 Slow Bar กาแฟดริป ยูสุ & ครอฟเฟิล (บ้านสานใจ #72)", "พื้นที่สโลว์ไลฟ์สำหรับคนรักการอ่านและกาแฟดริป"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=BOOK+KOF+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.wongnai.com/restaurants?q=BOOK+KOF+พนัสนิคม",
      tiktokUrl: "",
      content: {
        topics: [
          "คาเฟ่ร้านหนังสือในตำนานเมืองพนัส! BOOK KOF + ต่อกาแฟดริป 201 Slow Bar",
          "มุมสโลว์ไลฟ์หลบความวุ่นวาย: อ่านหนังสือจิบดริปที่พนัสนิคม"
        ],
        bestLight: "09:00 – 16:00 น. แสงนุ่มๆ ริมชั้นหนังสือและบาร์ดริปกาแฟ",
        outfitTip: "ลุค Dark Academia / เสื้อคาร์ดิแกนหรือเชิ้ตสบายๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ช็อตเทน้ำร้อนดริปกาแฟ V60 วนช้าๆ แบบ ASMR" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "หยิบหนังสืออ่านริมโต๊ะไม้คู่เค้กโฮมเมดและกาแฟดริป" },
          { step: "Shot 3 (B-Roll)", detail: "แพนชั้นหนังสือแน่นๆ และครอฟเฟิลอบใหม่" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนคนรักหนังสือมาสนับสนุนร้านหนังสืออิสระในเมืองรอง" }
        ]
      }
    },
    {
      id: "mayoo-dessert",
      district: "food",
      category: "dessert",
      mealSlot: "dessert",
      emoji: "🍧",
      sourceTag: "PDF + บ้านสานใจ #81 + Lemon8",
      badges: ["🍧 ขนมหวาน", "PDF + บ้านสานใจ #81", "Lemon8 ฮิต"],
      nameTh: "ม่ายู้ (如 Ma Yoo) บัวลอย บิงซู ชานมสไตล์จีน",
      nameEn: "Ma Yoo (如) Heritage Chinese Dessert & Bingsu",
      nameZh: "如 Ma Yoo 中式复古甜品与汤圆冰沙",
      areaTh: "ใจกลางเมืองพนัสนิคม (บ้านสานใจ #81)",
      lat: 13.4472,
      lng: 101.1829,
      image: "assets/images/trip/trip-mayoo-dessert.jpg",
      secondaryImage: "assets/images/trip/trip-mayoo-menu.jpg",
      imageSourceNote: "ภาพจริงจากไฟล์แนะนำเส้นทางพนัสนิคม",
      openMin: 690,  // 11:30
      closeMin: 1245,// 20:45
      hoursTextTh: "พฤ.–อ. 11:30 – 20:45 น. (หยุดทุกวันพุธ • ค่ำๆ โคมแดงสวยมาก)",
      hoursTextEn: "Thu–Tue 11:30 – 20:45 (Closed Wed • red lanterns glow at dusk)",
      hoursTextZh: "周四至周二 11:30 – 20:45（周三休 • 傍晚红灯笼超美）",
      closedNote: "หยุดทุกวันพุธ • เปิด 11:30 น.",
      visitMin: 40,
      photoMin: 25,
      rating: 4.8,
      reviewCountText: "Lemon8 & บ้านสานใจ #81 • 4.8★ (160+ รีวิว)",
      reviewSource: "Lemon8 / TikTok / บ้านสานใจ",
      comments: [
        "“ร้านขนมหวานสไตล์จีนโบราณสีสันสดใสมาก! บัวลอย บิงซู ไอศกรีมกะทิอบควันเทียนอาม่า และชานมไข่มุกอร่อยทุกอย่าง” — รีวิว Lemon8",
        "“มุมโคมแดงหน้าร้านถ่ายรูปเหมือนอยู่ไต้หวัน/เยาวราช ปิดบ่ายหรือเย็นที่นี่คือฟินมาก” — รีวิว TikTok"
      ],
      highlights: ["บัวลอย บิงซู & ไอศกรีมกะทิอบควันเทียนอาม่า", "เรือนจีนโคมแดงถ่ายรูปปังทั้งบ่ายและค่ำ", "ติดครบทั้ง PDF, Lemon8 และบ้านสานใจ #81"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ม่ายู้+พนัสนิคม+ชลบุรี",
      reviewUrl: "https://www.tiktok.com/@mayoodessert?_r=1&_t=ZS-9CZrtPEuIVB",
      tiktokUrl: "https://www.tiktok.com/@mayoodessert?_r=1&_t=ZS-9CZrtPEuIVB",
      content: {
        topics: [
          "ร้านขนมหวานโคมแดงที่ฮิตสุดในพนัส! ม่ายู้ (Ma Yoo) บัวลอย–บิงซู–ไอติมกะทิอาม่า",
          "ฟีลเหมือนหลุดไปโรงน้ำชาไต้หวัน! เช็คอินร้านม่ายู้หลังเดินตลาดจักสาน"
        ],
        bestLight: "15:00 – 19:00 น. ช่วงเริ่มเปิดไฟโคมแดงหน้าร้านได้มู้ดจีนคลาสสิกที่สุด",
        outfitTip: "ชุดจีนประยุกต์ สีขาว ครีม หรือแดงเข้ม ถ่ายกับโคมแดงปังมาก",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "ตักบัวลอยงาดำไส้เยิ้มและบิงซูฟูๆ Close-up" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายหน้าร้านใต้โคมแดงคำว่า '如' และผนังสีสดด้านใน" },
          { step: "Shot 3 (B-Roll)", detail: "ตักไอศกรีมกะทิอบควันเทียนอาม่าและชานมไข่มุก" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เตือนคนดูว่าร้านหยุดวันพุธและเปิดยาวถึง 20:45 น." }
        ]
      }
    },

    /* ========================================================================
       E. แลนด์มาร์ก 4 ย่านวัฒนธรรม & วัดสวย UNSEEN (SIGHTS — 10 แห่ง)
       ======================================================================== */
    {
      id: "ho-phra-phanat",
      district: "oldtown",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "บ้านสานใจ #6 & #46",
      badges: ["🛕 4 ย่านวัฒนธรรม", "บ้านสานใจ #6", "แลนด์มาร์กคู่เมือง"],
      nameTh: "หอพระพนัสบดี & สวนสาธารณะเทศบาลกลางน้ำ",
      nameEn: "Ho Phra Phanat Bodi Pavilion & Lakeside Park",
      nameZh: "帕那佛亭与市政水岸公园",
      areaTh: "ย่านเมืองเก่าสร้างสรรค์ • ใจกลางเมืองพนัสนิคม",
      lat: 13.451814,
      lng: 101.176966,
      image: "assets/images/oldtown-ho-phra-phanat.jpg",
      secondaryImage: "assets/images/gallery/oldtown-10-hophra-bridge.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 420,  // 07:00
      closeMin: 1080,// 18:00
      hoursTextTh: "เปิดให้สักการะทุกวัน 07:00 – 18:00 น. (เข้าชมฟรี)",
      hoursTextEn: "Daily 07:00 – 18:00 (Free admission)",
      hoursTextZh: "每日 07:00 – 18:00（免费参观）",
      closedNote: "",
      visitMin: 30,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "Google Maps • 4.8★ (320+ รีวิว)",
      reviewSource: "Google Maps / บ้านสานใจ",
      comments: [
        "“หอพระสีขาวลายทองกลางสระน้ำสวยสง่ามาก เป็นจุดเริ่มต้นการไหว้พระขอพรและถ่ายรูปเช็คอินของคนมาพนัสนิคมทุกคน”",
        "“รอบๆ เป็นสวนสาธารณะร่มรื่น ลมเย็น เดินเชื่อมต่อไปย่านเมืองเก่าและตลาดเก่าได้ใกล้มาก”"
      ],
      highlights: ["หอพระสีขาว-ทองกลางน้ำ ศิลปะทวารวดี", "สะพานข้ามน้ำจุดถ่ายภาพสมมาตรยอดฮิต", "จุดสตาร์ทเส้นทาง Cultural Walking Trail (บ้านสานใจ #6)"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.451814,101.176966",
      reviewUrl: "index.html#interactive-map",
      tiktokUrl: "",
      content: {
        topics: [
          "มาพนัสนิคมต้องเริ่มที่นี่! หอพระพนัสบดี ศิลปะทวารวดีกลางสระน้ำ",
          "เปิดทริปเมืองพนัส 3 วัน 2 คืน ด้วยมุมสมมาตรสุดอลังการที่หอพระพนัสบดี"
        ],
        bestLight: "08:00 – 10:00 น. แสงเช้าสีทองส่องสะท้อนเงาหอพระบนผิวน้ำสวยที่สุด",
        outfitTip: "ชุดสุภาพสีขาว ครีม หรือผ้าไทยประยุกต์",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินบนสะพานเข้าหาหอพระพนัสบดีมุมสมมาตรเต็มเฟรม" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมสะท้อนเงาหอพระบนสระน้ำคู่ป้ายชื่อเมืองพนัสนิคม" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตสักการะพระพนัสบดีและบรรยากาศร่มรื่นรอบสวน" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เล่าความหมายชื่อเมืองพนัสแล้วชวนเดินต่อไปสตรีทอาร์ตตลาดเก่า" }
        ]
      }
    },
    {
      id: "oldtown-street-art",
      district: "oldtown",
      category: "sight",
      mealSlot: "sight",
      emoji: "🎨",
      sourceTag: "PDF + บ้านสานใจ #29",
      badges: ["🎨 ลิสต์ PDF", "บ้านสานใจ #29", "สตรีทอาร์ตมีชีวิต"],
      nameTh: "ย่านตลาดเก่าพนัสนิคม & Street Art มีชีวิต",
      nameEn: "Phanat Old Market & Living Street Art Alleys",
      nameZh: "帕那老市场与活态街头艺术街区",
      areaTh: "ย่านเมืองเก่าสร้างสรรค์ • ตลาดเก่าพนัสนิคม",
      lat: 13.4504,
      lng: 101.1805,
      image: "assets/images/trip/trip-streetart-corner.jpg",
      secondaryImage: "assets/images/oldtown-mural-auntie.jpg",
      imageSourceNote: "ภาพจริงจากไฟล์แนะนำเส้นทางพนัสนิคม",
      openMin: 390,  // 06:30
      closeMin: 1140,// 19:00
      hoursTextTh: "เดินชมได้ทุกวัน 06:30 – 19:00 น. (ตลาดเช้าคึกคัก 07:00–10:30 น.)",
      hoursTextEn: "Daily 06:30 – 19:00 (lively morning market 07:00–10:30)",
      hoursTextZh: "每日 06:30 – 19:00（早市 07:00–10:30 最热闹）",
      closedNote: "",
      visitMin: 40,
      photoMin: 35,
      rating: 4.8,
      reviewCountText: "TikTok & Lemon8 • 4.8★ (210+ รีวิว)",
      reviewSource: "TikTok / Lemon8 / บ้านสานใจ",
      comments: [
        "“บ้านไม้หัวมุมหลังคาฟ้าและกำแพงสตรีทอาร์ตถ่ายรูปสวยมาก! เจอคุณป้าตัวจริงยืนยิ้มข้างภาพวาดของตัวเองเลย” — รีวิว TikTok",
        "“เดินเล่นชิลล์ๆ ในตลาดเก่า ได้ฟีลสโลว์ไลฟ์เมืองรองที่มีเสน่ห์มาก” — รีวิว Lemon8"
      ],
      highlights: ["บ้านไม้โบราณหัวมุม & สตรีทอาร์ตคนจริงทั่วตรอก", "ตลาดเก่าเรือนแถวไม้ป้ายไทย–จีนอายุร้อยปี", "รวม 2 พิกัดเด็ดจากลิสต์ PDF"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ตลาดเก่าพนัสนิคม+Street+Art+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStNqoDLR/",
      tiktokUrl: "https://vt.tiktok.com/ZStNqoDLR/",
      content: {
        topics: [
          "เดินล่า Street Art มีชีวิตกลางตลาดเก่าพนัสนิคม! วาดจากคนจริงที่ยังเปิดร้านทุกวัน",
          "เมืองเก่า 100 ปีใกล้กรุงเทพฯ ที่ถ่ายรูปสวยทุกหัวมุมตึกไม้"
        ],
        bestLight: "08:30 – 10:30 น. แสงเช้าไม่แรงเกิน สีผนังสตรีทอาร์ตและไม้เก่าสวยสด",
        outfitTip: "ลุคสตรีทแฟชั่น กางเกงยีนส์ หรือเดรสสีสดตัดผนังไม้",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินเลี้ยวหัวมุมบ้านไม้หลังคาฟ้าเข้าสู่ตรอกสตรีทอาร์ต" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายภาพคู่สตรีทอาร์ตคุณป้าประตูแดงและสตรีทอาร์ตจักรยาน" },
          { step: "Shot 3 (B-Roll)", detail: "แพนป้ายร้านไม้สองภาษาไทย-จีนและรอยยิ้มคนตลาดเก่า" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนแวะชิมข้าวมันไก่ข้างศาลเจ้าที่อยู่ติดกัน" }
        ]
      }
    },
    {
      id: "baansanjai-oldbus",
      district: "oldtown",
      category: "sight",
      mealSlot: "sight",
      emoji: "🚌",
      sourceTag: "บ้านสานใจ #34",
      badges: ["🚌 บ้านสานใจ #34", "ชุมชนย่อยที่ 8", "คิวรถเก่า"],
      nameTh: "บ้านสานใจ & ย่านตลาดคิวรถเก่า (ชุมชนย่อยที่ 8)",
      nameEn: "Baan San Jai & Historic Orange-Bus Station Quarter",
      nameZh: "Baan San Jai 社区空间与复古橙色巴士老站",
      areaTh: "ย่านเมืองเก่าสร้างสรรค์ • ชุมชนย่อยที่ 8",
      lat: 13.4494,
      lng: 101.1814,
      image: "assets/images/gallery/oldtown-01-baansanjai-checkin.jpg",
      secondaryImage: "assets/images/gallery/oldtown-03-bus-station-mural.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 480,  // 08:00
      closeMin: 1020,// 17:00
      hoursTextTh: "เดินชมได้ทุกวัน 08:00 – 17:00 น. (ศูนย์ข้อมูลชุมชน & สตรีทอาร์ตคิวรถ)",
      hoursTextEn: "Daily 08:00 – 17:00 (Community hub & bus-station murals)",
      hoursTextZh: "每日 08:00 – 17:00（社区文化驿站与巴士站壁画）",
      closedNote: "",
      visitMin: 35,
      photoMin: 25,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ & SEED • 4.8★ (ศูนย์รวมเรื่องเล่า)",
      reviewSource: "บ้านสานใจ / SEED Stories",
      comments: [
        "“จุดเริ่มต้นทำความรู้จักเมืองพนัสจากคนท้องถิ่นตัวจริง มีป้ายเช็คอินบ้านสานใจและภาพวาดรถเมล์สีส้มคิวรถเก่าสุดคลาสสิก”",
        "“ชุมชนย่อยที่ 8 น่ารักมาก เต็มไปด้วยเรื่องเล่าความทรงจำและมุมถ่ายรูปเรโทร”"
      ],
      highlights: ["ป้ายเช็คอินบ้านสานใจ & ข้อมูลเดินเมือง 4 ย่าน", "สตรีทอาร์ตรถเมล์สีส้มย่านตลาดคิวรถเก่า", "เรือนแถวไม้สองชั้นและร้านค้าดั้งเดิม"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ตลาดคิวรถเก่า+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ย้อนความทรงจำรถเมล์สีส้ม! เดินย่านตลาดคิวรถเก่า & เช็คอินบ้านสานใจพนัสนิคม",
          "ศูนย์รวมเรื่องเล่า 4 ย่านวัฒนธรรม รู้จักพนัสให้ลึกขึ้นที่ชุมชนย่อยที่ 8"
        ],
        bestLight: "08:30 – 11:00 น. แสงสว่างหน้าร้านไม้และภาพวาดรถเมล์สีส้มชัด",
        outfitTip: "ชุดวินเทจสบายๆ ถ่ายกับรถเมล์สีส้มขึ้นกล้องมาก",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เช็คอินหน้าป้าย 'บ้านสานใจ' แล้วแพนเข้าสู่ย่านคิวรถเก่า" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "โพสท่ากับภาพสตรีทอาร์ตรถเมล์สีส้มและป้ายคิวรถเก่า" },
          { step: "Shot 3 (B-Roll)", detail: "เดินชมสถาปัตยกรรมเรือนไม้และทักทายชาวชุมชนย่อยที่ 8" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เชื่อมต่อไปกินข้าวร้านเจ๊กอ้วนที่อยู่ใกล้ๆ" }
        ]
      }
    },
    {
      id: "engkor-cultural-street",
      district: "engkor",
      category: "sight",
      mealSlot: "sight",
      emoji: "🏮",
      sourceTag: "บ้านสานใจ ย่านเอ็งกอ",
      badges: ["🏮 4 ย่านวัฒนธรรม", "บ้านสานใจ ย่านเอ็งกอ", "108 ผู้กล้า"],
      nameTh: "ถนนวัฒนธรรมเอ็งกอ ศาลเจ้าเซียนซือ & พิพิธภัณฑ์ รร.บุญญวิทยาคาร",
      nameEn: "Engkor Street, Xian Shi Shrine & Youth Museum",
      nameZh: "英歌文化街、仙师庙与青年英歌博物馆",
      areaTh: "ย่านวัฒนธรรมถนนเอ็งกอ • อ.พนัสนิคม",
      lat: 13.4488,
      lng: 101.1785,
      image: "assets/images/engkor-lantern-street.jpg",
      secondaryImage: "assets/images/engkor-museum-mask.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 510,  // 08:30
      closeMin: 1050,// 17:30
      hoursTextTh: "ถนนเอ็งกอและศาลเจ้าเปิดทุกวัน 08:30–17:30 น. (พิพิธภัณฑ์ในเวลาราชการ)",
      hoursTextEn: "Street & Shrine daily 08:30–17:30 (Museum on school weekdays)",
      hoursTextZh: "文化街与仙师庙每日 08:30–17:30（博物馆工作日开放）",
      closedNote: "พิพิธภัณฑ์ รร.บุญญวิทยาคาร แนะนำประสานงานในวันราชการ",
      visitMin: 45,
      photoMin: 25,
      rating: 4.9,
      reviewCountText: "บ้านสานใจ ย่านเอ็งกอ #1–10 • 4.9★",
      reviewSource: "SEED Stories / บ้านสานใจ",
      comments: [
        "“ถนนสายโคมแดงและสตรีทอาร์ต 108 ผู้กล้าเอ็งกอทรงพลังมาก สืบสานมาตั้งแต่ พ.ศ. 2482”",
        "“ศาลเจ้าเซียนซือและศาลเจ้าแปะกงศักดิ์สิทธิ์มาก เดินถ่ายรูปสตรีทอาร์ตตลอดแนวได้ฟีลจีนแต้จิ๋วแท้ๆ”"
      ],
      highlights: ["สตรีทอาร์ตเอ็งกอบนผนังไม้เก่า & โคมแดง", "ศาลเจ้าเซียนซือ (จุดกำเนิดเอ็งกอพนัส พ.ศ. 2482)", "พิพิธภัณฑ์หน้ากาก 108 วีรบุรุษ รร.บุญญวิทยาคาร"],
      mapsUrl: "https://maps.app.goo.gl/6H7Bed5Qwgjgcf1m9",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "พลังศรัทธา 108 ผู้กล้า! พาเดินถนนวัฒนธรรมเอ็งกอ & ศาลเจ้าเซียนซือ พนัสนิคม",
          "เอ็งกอไม่ได้อยู่แค่ในจีน! ชมมรดกเอ็งกอเยาวชนพนัสนิคมตั้งแต่ พ.ศ. 2482"
        ],
        bestLight: "14:30 – 17:00 น. แสงบ่ายส่องโคมแดงและภาพวาดเอ็งกอสีแดงสดทรงพลัง",
        outfitTip: "เสื้อผ้าสีขาว ดำ หรือสไตล์จีนร่วมสมัยเข้ากับโคมแดง",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนเงยขึ้นแนวโคมแดงและภาพวาดนักรบเอ็งกอบนผนังไม้" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมหน้าศาลเจ้าเซียนซือและสตรีทอาร์ตขบวนผู้กล้า" },
          { step: "Shot 3 (B-Roll)", detail: "ดีเทลลวดลายหน้ากากและไม้พลองเอ็งกอ (หากเข้าชมพิพิธภัณฑ์)" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เล่าความเชื่อมโยงไทย–จีนกับเมืองผู่หนิงและเทศกาลไหว้พระจันทร์" }
        ]
      }
    },
    {
      id: "basketry-market",
      district: "basketry",
      category: "sight",
      mealSlot: "sight",
      emoji: "🧺",
      sourceTag: "PDF + บ้านสานใจ #5/#10",
      badges: ["🧺 ลิสต์ PDF", "บ้านสานใจ ย่านจักสาน", "แหล่งใหญ่ระดับโลก"],
      nameTh: "ตลาดจักสานพนัสนิคม (ร้านวิไลภัณฑ์ & เพลินจิตต์)",
      nameEn: "Phanat Nikhom Bamboo Basketry Market",
      nameZh: "帕那尼空竹编工艺市场",
      areaTh: "ย่านตลาดจักสาน • ใจกลางเมืองพนัสนิคม",
      lat: 13.4475,
      lng: 101.1833,
      image: "assets/images/basketry-vilaiphan.jpg",
      secondaryImage: "assets/images/basketry-inside-shop.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 510,  // 08:30
      closeMin: 1020,// 17:00
      hoursTextTh: "เปิดทุกวัน 08:30 – 17:00 น. (ช้อปของฝากและถ่ายรูปหน้าร้าน)",
      hoursTextEn: "Daily 08:30 – 17:00",
      hoursTextZh: "每日 08:30 – 17:00",
      closedNote: "",
      visitMin: 45,
      photoMin: 30,
      rating: 4.8,
      reviewCountText: "TikTok & Google • 4.8★ (290+ รีวิว)",
      reviewSource: "TikTok / Google Maps / บ้านสานใจ",
      comments: [
        "“แหล่งเครื่องจักสานที่ใหญ่และหลากหลายที่สุดแห่งหนึ่งของโลก! ทั้งกระเป๋าสาน ตะกร้า โคมไฟ หมวกสาน ราคาน่ารักมาก” — รีวิว TikTok",
        "“กลิ่นไม้ไผ่หอมฟุ้ง ถ่ายรูปหน้าร้านวิไลภัณฑ์กับโคมไฟสานสวยเก๋เหมือนอยู่งานคราฟต์แฟร์” — รีวิว Google Maps"
      ],
      highlights: ["ศูนย์รวมเครื่องจักสานนับร้อยรูปแบบ (ร้านวิไลภัณฑ์, เพลินจิตต์, ป้าปู)", "ของฝากงานคราฟต์แต่งบ้านและกระเป๋าแฟชั่นราคาชุมชน", "1 ใน 4 ย่านหลักและพิกัด PDF"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ตลาดจักสานพนัสนิคม+ชลบุรี",
      reviewUrl: "https://vt.tiktok.com/ZStNVGmP5/",
      tiktokUrl: "https://vt.tiktok.com/ZStNVGmP5/",
      content: {
        topics: [
          "แหล่งจักสานใหญ่ระดับโลกอยู่ใกล้กรุงเทพฯ แค่นี้! พาช้อปตลาดจักสานพนัสนิคม",
          "ของแต่งบ้านมินิมอลราคาหลักสิบ-หลักร้อย ที่ตลาดจักสานพนัสฯ"
        ],
        bestLight: "09:00 – 11:30 น. แสงธรรมชาติส่องเครื่องจักสานสีทองอบอุ่น",
        outfitTip: "ชุดลินิน เดรสครีม หรือสไตล์มูจิถือกระเป๋าสานเข้ากันสุดๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินเข้าซุ้มโคมไฟและตะกร้าสานห้อยเรียงเต็มเพดานร้าน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ลองถือกระเป๋าจักสานและหมวกสานถ่ายหน้าร้านวิไลภัณฑ์" },
          { step: "Shot 3 (B-Roll)", detail: "โคลสอัพเส้นตอกไผ่สีทองและงานสานฝาชีลายดาว" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "โชว์ของฝากที่ได้ติดมือพร้อมชวนไปดูงาน GI ที่ TBHC 1978" }
        ]
      }
    },
    {
      id: "tbhc-1978-center",
      district: "basketry",
      category: "sight",
      mealSlot: "sight",
      emoji: "🎋",
      sourceTag: "บ้านสานใจ #37 • GI 2548",
      badges: ["🎋 หัตถศิลป์ GI 2548", "บ้านสานใจ #37", "TBHC 1978"],
      nameTh: "ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่ (TBHC 1978)",
      nameEn: "Traditional Bamboo Handicraft Center (TBHC 1978 — GI 2005)",
      nameZh: "帕那尼空传统竹编工艺中心（TBHC 1978 非遗）",
      areaTh: "36 ถ.อินทอาษา • อ.พนัสนิคม (บ้านสานใจ #37)",
      lat: 13.4484,
      lng: 101.1812,
      image: "assets/images/spot8-mothers-weaving.jpg",
      secondaryImage: "assets/images/spot8-komkrit-bag.jpg",
      imageSourceNote: "ภาพถ่ายจริงในพื้นที่ • SEED Thailand",
      openMin: 510,  // 08:30
      closeMin: 990, // 16:30
      hoursTextTh: "เปิด 08:30 – 16:30 น. (ชมแม่ๆ นั่งสานตอก 1.5 มม. & งานระดับศิลปาชีพ)",
      hoursTextEn: "08:30 – 16:30 (watch master artisans weave 1.5mm bamboo strips)",
      hoursTextZh: "08:30 – 16:30（观摩非遗匠人编织 1.5 毫米极细竹丝）",
      closedNote: "",
      visitMin: 45,
      photoMin: 25,
      rating: 4.9,
      reviewCountText: "SACIT #167 & บ้านสานใจ #37 • 4.9★",
      reviewSource: "SACIT / TBHC 1978 / SEED",
      comments: [
        "“ได้เห็นคุณแม่ครูช่างนั่งสานกระเป๋าลายพิกุลจากตอกไม้ไผ่บางแค่ 1.5 มม. ด้วยตาตัวเอง งานละเอียดระดับงานศิลปะโลก”",
        "“ก่อตั้งตั้งแต่ปี 2521 ภายใต้โครงการศิลปาชีพ ปัจจุบันคุณคมกฤช บริบูรณ์ นำงานดีไซน์สถาปัตยกรรมมาต่อยอดสู่ APEC และเวทีนานาชาติ”"
      ],
      highlights: ["ชมแม่ๆ ครูช่างสานตอก 1.5 มม. ลายพิกุล GI 2548", "ผลงานคุณคมกฤช บริบูรณ์ (ทายาทช่างศิลปหัตถกรรม SACIT)", "เชื่อมโยงนิทรรศการหัตถศิลป์จักสานบนเว็บ PhanatVibes"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=ศูนย์ส่งเสริมฝีมือจักสานด้วยไม้ไผ่+พนัสนิคม",
      reviewUrl: "basketry-3d.html",
      tiktokUrl: "",
      content: {
        topics: [
          "ตอกไม้ไผ่บางแค่ 1.5 มิล! บุกดูเบื้องหลังกระเป๋าจักสาน GI พนัสนิคมที่ไปไกลถึงเวทีโลก",
          "เปิดใจแม่ๆ ครูช่าง TBHC 1978 กว่าจะได้กระเป๋าลายพิกุล 1 ใบต้องเตรียมตอกนาน 2 สัปดาห์"
        ],
        bestLight: "09:30 – 15:00 น. แสงส่องผ่านหน้าต่างเข้าหามือครูช่างที่กำลังสานตอก",
        outfitTip: "แต่งตัวสุภาพเรียบง่าย เคารพพื้นที่ครูช่าง",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "Macro Close-up มือครูช่างสอดเส้นตอกไม้ไผ่ 1.5 มม. ทีละเส้น" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "โชว์กระเป๋าจักสานลายพิกุลรุ่น Masterpiece ในโชว์รูม TBHC 1978" },
          { step: "Shot 3 (B-Roll)", detail: "ถ่ายบรรยากาศกลุ่มแม่ๆ นั่งสานร่วมกันอย่างอบอุ่น" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนกดดูรายละเอียดทั้ง 226 ภาพต่อในแท็บ 'หัตถศิลป์จักสานพนัสนิคม'" }
        ]
      }
    },
    {
      id: "beautiful-quilling",
      district: "oldtown",
      category: "sight",
      mealSlot: "sight",
      emoji: "✂️",
      sourceTag: "บ้านสานใจ #43",
      badges: ["✂️ บ้านสานใจ #43", "คราฟต์ม้วนกระดาษ"],
      nameTh: "บ้านกระดาษสวย (Beautiful Quilling Craft Studio)",
      nameEn: "Beautiful Quilling Paper-Art Studio",
      nameZh: "精致衍纸艺术手作工坊",
      areaTh: "ถ.ศรีกุญชร • ย่านเมืองเก่าสร้างสรรค์ (บ้านสานใจ #43)",
      lat: 13.4492,
      lng: 101.1822,
      image: "assets/images/gallery/oldtown-15-mural-coffee-heritage.jpg",
      imageSourceNote: "ภาพศิลปะสร้างสรรค์ในพื้นที่ • SEED Thailand",
      openMin: 540,  // 09:00
      closeMin: 1080,// 18:00
      hoursTextTh: "เปิด 09:00 – 18:00 น. (แนะนำนัดหมายล่วงหน้าหากทำเวิร์กช็อป)",
      hoursTextEn: "09:00 – 18:00 (call ahead for craft workshops)",
      hoursTextZh: "09:00 – 18:00（手作体验建议提前预约）",
      closedNote: "",
      visitMin: 40,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ #43 • งานคราฟต์สร้างสรรค์",
      reviewSource: "บ้านสานใจ / MGR Online",
      comments: [
        "“สตูดิโอศิลปะม้วนกระดาษ Paper Quilling สุดประณีตของเมืองพนัส ชิ้นงาน 3 มิติสวยแปลกตา เหมาะซื้อเป็นของขวัญ”",
        "“ซ่อนตัวอยู่ในย่านเมืองเก่าสร้างสรรค์ สายงานคราฟต์และ DIY ต้องแวะมาชม”"
      ],
      highlights: ["ศิลปะการม้วนกระดาษ Paper Quilling แฮนด์เมด 3 มิติ", "ของตกแต่งบ้านและของขวัญเอกลักษณ์เฉพาะตัว", "พิกัด #43 บนแผนที่ย่านเมืองเก่าสร้างสรรค์ บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=บ้านกระดาษสวย+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ไม่ได้มีแค่จักสาน! พาชม 'บ้านกระดาษสวย' ศิลปะม้วนกระดาษสุดประณีตกลางเมืองพนัส",
          "Hidden Craft Studio พนัสนิคม งานแฮนด์เมด 3 มิติที่สายคราฟต์ต้องหลงรัก"
        ],
        bestLight: "10:00 – 16:00 น. ถ่ายโคลสอัพมิติความนูนของลวดลายกระดาษชัดมาก",
        outfitTip: "ลุคครีเอทีฟมินิมอล",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "Macro Close-up ปลายเข็มม้วนเส้นกระดาษสีสดเป็นกลีบดอกไม้" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "โชว์กรอบภาพศิลปะม้วนกระดาษ 3 มิติคู่กับมุมสตูดิโอ" },
          { step: "Shot 3 (B-Roll)", detail: "โคลสอัพเฉดสีกระดาษเรียงไล่โทนสวยงาม" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "สรุปความหลากหลายของเมืองเศรษฐกิจวัฒนธรรมพนัสนิคม" }
        ]
      }
    },
    {
      id: "wat-namatum",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "PDF + Lemon8 Unseen",
      badges: ["🛕 ลิสต์ PDF", "Lemon8 Unseen", "เจดีย์สีขาวทอง"],
      nameTh: "วัดนามะตูม (เจดีย์สีขาวทองศิลปะลังกา)",
      nameEn: "Wat Namatum (White-Gold Sri Lankan Pagoda)",
      nameZh: "那玛敦寺（纯白金饰兰卡风佛塔）",
      areaTh: "ต.นามะตูม • อ.พนัสนิคม (ขับจากตัวเมือง 8 นาที)",
      lat: 13.4215,
      lng: 101.18786,
      image: "assets/images/trip/trip-wat-namatum.jpg",
      imageSourceNote: "ภาพจริงจากไฟล์แนะนำเส้นทางพนัสนิคม",
      openMin: 420,  // 07:00
      closeMin: 1080,// 18:00
      hoursTextTh: "เปิดทุกวัน 07:00 – 18:00 น. (เงียบสงบ ถ่ายรูปสวยมาก)",
      hoursTextEn: "Daily 07:00 – 18:00 (serene & photogenic)",
      hoursTextZh: "每日 07:00 – 18:00（清幽壮观）",
      closedNote: "",
      visitMin: 40,
      photoMin: 35,
      rating: 4.8,
      reviewCountText: "Lemon8 & TikTok • 4.8★ (190+ รีวิว)",
      reviewSource: "Lemon8 / TikTok / Google Maps",
      comments: [
        "“เจดีย์สีขาวทองสวยอลังการมาก! มุมมองลอดซุ้มประตูสีทองเห็นองค์เจดีย์ตัดกับฟ้าคือปังสุดๆ” — รีวิว Lemon8",
        "“วัดสวยสงบคนไม่แน่น ถ่ายรูปสวยทุกมุมและมีรูปปั้นสัตว์หิมพานต์ละเอียดมาก” — รีวิว TikTok"
      ],
      highlights: ["พระมหาเจดีย์สีขาว–ทองศิลปะลังกาอันวิจิตร", "มุมถ่ายภาพลอดซุ้มประตูทองซิกเนเจอร์", "1 ในพิกัดไฮไลต์จากลิสต์ PDF & Lemon8"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.4215,101.18786",
      reviewUrl: "https://vt.tiktok.com/ZStNXRyB4/",
      tiktokUrl: "https://vt.tiktok.com/ZStNXRyB4/",
      content: {
        topics: [
          "Unseen พนัสนิคม! วัดนามะตูม เจดีย์สีขาวทองอลังการ มุมลอดซุ้มประตูถ่ายรูปปังมาก",
          "วัดสวยใกล้กรุงเทพฯ ที่คนยังไม่ค่อยรู้! ไหว้พระขอพรวัดนามะตูม ชลบุรี"
        ],
        bestLight: "08:30 – 10:30 น. หรือ 15:30 – 17:00 น. ท้องฟ้าสีฟ้าสดตัดเจดีย์สีขาวทอง",
        outfitTip: "ชุดสุภาพสีขาว ครีม หรือพาสเทล (ไม่สวมกางเกงขาสั้น/สายเดี่ยว)",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินลอดซุ้มประตูสีทองแล้วเผยให้เห็นองค์เจดีย์สีขาวทองตั้งตระหง่าน" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ยืนมุมสมมาตรกลางทางเดินลอดซุ้มประตูถ่ายเต็มตัว" },
          { step: "Shot 3 (B-Roll)", detail: "โคลสอัพประติมากรรมพญานาคและลวดลายทองรอบเจดีย์" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "ชวนขับต่อไปวัดหลวงพี่แซมและคาเฟ่ KOKUKA" }
        ]
      }
    },
    {
      id: "wat-luangphisam",
      district: "temple",
      category: "sight",
      mealSlot: "sight",
      emoji: "🐉",
      sourceTag: "PDF + Lemon8 Unseen",
      badges: ["🐉 ลิสต์ PDF", "Lemon8 สายมู", "ถ้ำพญานาค 7 เศียร"],
      nameTh: "วัดหลวงพี่แซม (ถ้ำลอดมหาจักรพรรดิ พญานาค 7 เศียร)",
      nameEn: "Wat Luang Phi Sam (Subterranean 7-Headed Naga Cave)",
      nameZh: "龙婆桑寺（地下七头那伽溶洞奇观）",
      areaTh: "ต.หนองปรือ • อ.พนัสนิคม (ติดคาเฟ่ KOKUKA)",
      lat: 13.506766,
      lng: 101.2614,
      image: "assets/images/trip/trip-wat-luangphisam.jpg",
      imageSourceNote: "ภาพจริงจากไฟล์แนะนำเส้นทางพนัสนิคม",
      openMin: 450,  // 07:30
      closeMin: 1050,// 17:30
      hoursTextTh: "เปิดทุกวัน 07:30 – 17:30 น. (อยู่ติดคาเฟ่ KOKUKA เดินถึงกันได้)",
      hoursTextEn: "Daily 07:30 – 17:30 (walk straight to KOKUKA Cafe)",
      hoursTextZh: "每日 07:30 – 17:30（步行即达 KOKUKA 咖啡馆）",
      closedNote: "",
      visitMin: 45,
      photoMin: 35,
      rating: 4.8,
      reviewCountText: "Lemon8 & Google • 4.8★ (450+ รีวิว)",
      reviewSource: "Lemon8 / TikTok / Google Maps",
      comments: [
        "“ถ้ำลอดมหาจักรพรรดิและพญานาค 7 เศียรอลังการมาก! ภายในติดไฟเรืองแสงสวยเหมือนเมืองบาดาล สายมูห้ามพลาด” — รีวิว Lemon8",
        "“ไหว้พระเสร็จเดินไปพักจิบกาแฟที่คาเฟ่ ขอก-คุง-ค่า ติดวัดได้เลย ฟินมาก” — รีวิว TikTok"
      ],
      highlights: ["ถ้ำลอดมหาจักรพรรดิประดับแสงสีวิจิตร", "พญานาค 7 เศียรและองค์พระพุทธเจ้าปางเปิดโลก", "เดินเชื่อมต่อไปคาเฟ่ KOKUKA ได้ทันที"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=13.506766,101.2614",
      reviewUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      tiktokUrl: "https://vt.tiktok.com/ZStN4kvhA/",
      content: {
        topics: [
          "เหมือนหลุดเข้าเมืองบาดาล! ถ้ำลอดมหาจักรพรรดิพญานาค 7 เศียร วัดหลวงพี่แซม พนัสนิคม",
          "Unseen ชลบุรีสายมูต้องมา! ไหว้พระถ้ำพญานาคแล้วจิบกาแฟต่อที่ KOKUKA"
        ],
        bestLight: "ในถ้ำมีแสงสีสวยงามตลอดวัน (09:00 – 15:00 น. ด้านนอกสว่างถ่ายสวย)",
        outfitTip: "แต่งกายสุภาพเรียบร้อยสำหรับเข้าศาสนสถาน",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "เดินเข้าปากถ้ำพญานาคแล้วแพนเผยโถงถ้ำเรืองแสงอลังการ" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ถ่ายมุมกว้างองค์พญานาค 7 เศียรสะท้อนแสงไฟในถ้ำ" },
          { step: "Shot 3 (B-Roll)", detail: "ช็อตไหว้พระขอพรและชมหินงอกหินย้อยประดับไฟ" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เดินออกข้างวัดเข้าคาเฟ่ KOKUKA ต่อใน 1 นาที" }
        ]
      }
    },
    {
      id: "wat-phlab-kokaew",
      district: "oldtown",
      category: "sight",
      mealSlot: "sight",
      emoji: "🛕",
      sourceTag: "บ้านสานใจ #31 & #33",
      badges: ["🛕 บ้านสานใจ #31/#33", "วัดประวัติศาสตร์คู่เมือง"],
      nameTh: "วัดพลับ & วัดเกาะแก้วนครสวรรค์ (วัดเก่าแก่คู่เมืองพนัส)",
      nameEn: "Wat Phlab & Wat Ko Kaeo Nakhon Sawan (Historic Temples)",
      nameZh: "帕拉寺与高แก้ว历史古刹",
      areaTh: "ย่านเมืองเก่าสร้างสรรค์ • อ.พนัสนิคม",
      lat: 13.4507,
      lng: 101.1838,
      image: "assets/images/gallery/oldtown-05-chinese-shrine-hall.jpg",
      imageSourceNote: "ภาพศาสนสถานในพื้นที่ • SEED Thailand",
      openMin: 390,  // 06:30
      closeMin: 1050,// 17:30
      hoursTextTh: "เปิดทุกวัน 06:30 – 17:30 น. (เงียบสงบ ใกล้ตลาดจักสาน)",
      hoursTextEn: "Daily 06:30 – 17:30 (tranquil, near Basketry Market)",
      hoursTextZh: "每日 06:30 – 17:30（清幽古朴，近竹编市场）",
      closedNote: "",
      visitMin: 35,
      photoMin: 20,
      rating: 4.8,
      reviewCountText: "บ้านสานใจ #31/#33 • วัดสำคัญคู่เมือง",
      reviewSource: "บ้านสานใจ / Local Heritage",
      comments: [
        "“วัดพลับเป็นวัดเกจิอาจารย์ชื่อดังคู่เมืองพนัสนิคม ส่วนวัดเกาะแก้วนครสวรรค์เคยเป็นโลเคชันถ่ายทำหนังดังอย่าง 2499 อันธพาลครองเมืองด้วย”",
        "“สงบร่มรื่นและอยู่ใกล้ย่านเมืองเก่า เดินเชื่อมไปตลาดจักสานและ รร.เทศบาล 3 แหล่งเรียนจักสานเยาวชนได้”"
      ],
      highlights: ["วัดพลับ — วัดเก่าแก่สายเกจิอาจารย์พระครูศรีพนัสนิคม", "วัดเกาะแก้วนครสวรรค์ — โลเคชันประวัติศาสตร์และศูนย์จักสานเยาวชน รร.เทศบาล 3", "พิกัด #31 และ #33 บนแผนที่ย่านเมืองเก่า บ้านสานใจ"],
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=วัดพลับ+พนัสนิคม+ชลบุรี",
      reviewUrl: "index.html#districts-explorer",
      tiktokUrl: "",
      content: {
        topics: [
          "ตามรอยวัดประวัติศาสตร์คู่เมืองพนัส! วัดพลับ & วัดเกาะแก้วนครสวรรค์ โลเคชันหนัง 2499",
          "ไหว้พระเสริมสิริมงคลใจกลางเมืองเก่าพนัสนิคม ก่อนเดินช้อปตลาดจักสาน"
        ],
        bestLight: "08:30 – 11:00 น. แสงเช้าส่องอุโบสถเก่าและต้นไม้ร่มรื่น",
        outfitTip: "ชุดสุภาพสบายๆ",
        shots: [
          { step: "Shot 1 (0–3 วิ เปิดคลิป)", detail: "แพนมุมกว้างซุ้มประตูและอุโบสถเก่าแก่ของวัดพลับ/วัดเกาะแก้ว" },
          { step: "Shot 2 (มุมเช็คอินหลัก)", detail: "ช็อตไหว้พระทำบุญและชมงานสถาปัตยกรรมเก่าแก่" },
          { step: "Shot 3 (B-Roll)", detail: "เล่าเกร็ดประวัติศาสตร์เกจิอาจารย์และฉากหนังดัง 2499" },
          { step: "Shot 4 (คำพูดปิด/แคปชัน)", detail: "เดินเชื่อมต่อไปตลาดจักสานหรือคาเฟ่ใกล้เคียงใน 3 นาที" }
        ]
      }
    }
  ]
};

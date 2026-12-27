/**
 * PhanatVibes — Ultra-High-Resolution Interactive 3D Basketry Art Engine
 * Three.js WebGL2 PBR + Procedural 2048x2048 Bamboo Weave Maps + Odama.io Kinetic Motion
 * Grounded in SACIT Archive #167 (Komkrit Borriboon) & TBHC 1978 (tbhc1978.com)
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const I18N = window.PHANAT_I18N;
const getLang = () => (I18N ? I18N.getLang() : "th");
const pick = (th, en, zh) => (getLang() === "zh" ? zh : getLang() === "en" ? en : th);

/* ============================================================================
   1. 5 Authentic Phanat Nikhom Basketry Bag Definitions (SACIT #167 & TBHC 1978)
   ============================================================================ */
const BAG_CATALOG = [
  {
    id: "oval-pikul",
    code: "[01/05] OVAL PIKUL",
    idx: "01",
    tag: {
      th: "SIGNATURE #01 • SACIT ARCHIVE #167",
      en: "SIGNATURE #01 • SACIT ARCHIVE #167",
      zh: "经典 #01 • SACIT 档案 #167"
    },
    name: {
      th: "กระเป๋าสานลายดอกพิกุลรูปไข่",
      en: "Signature Oval Pikul Handbag",
      zh: "经典椭圆皮坤花竹编手提包"
    },
    sub: {
      th: "โครงหวายม้วนห่วงข้าง • ลายดอกพิกุลทองบนตอกดำ",
      en: "Curled rattan arch handle • Golden Pikul stars on dark bamboo",
      zh: "卷曲香藤拱形提手 • 黑底金花皮坤纹"
    },
    desc: {
      th: "ผลงานไอคอนิกของอำเภอพนัสนิคมและศูนย์ TBHC 1978 โครงสร้างทรงไข่สมมาตรหุ้มขอบหวายหอมถัก 3 ชั้น ประดับตัวล็อกทรงหยดน้ำและหูหิ้วหวายม้วนห่วงข้างอันอ่อนช้อย ตัวกระเป๋าสานตอกดำละเอียดสลับดอกพิกุลทอง 6 กลีบทั่วทั้งใบ",
      en: "The iconic Phanat Nikhom silhouette from TBHC 1978 and SACIT Archive. A symmetrical ovoid body framed in triple-braided fragrant rattan, crowned with a woven teardrop clasp, curled spiral rattan handle mounts, and luminous 6-petal golden Pikul stars over obsidian bamboo.",
      zh: "帕那尼空与 TBHC 1978 的标志性典藏款。对称椭圆包身配三层精编香藤包边、水滴形编织搭扣及优雅卷藤提手，深色竹丝底面上密布立体金色六瓣皮坤花纹。"
    },
    metrics: [
      { k: { th: "ลวดลาย GI", en: "GI Pattern", zh: "GI 纹样" }, v: { th: "ดอกพิกุลทอง 6 กลีบ", en: "6-Petal Pikul Lattice", zh: "六瓣皮坤花纹" } },
      { k: { th: "ขนาดเส้นตอก", en: "Strip Gauge", zh: "竹丝规格" }, v: { th: "1.0 – 1.5 มม. (ไผ่นวล)", en: "1.0 – 1.5 mm Nuan Bamboo", zh: "1.0–1.5 毫米精选竹丝" } },
      { k: { th: "โครงและหูหิ้ว", en: "Frame & Handle", zh: "骨架与提手" }, v: { th: "หวายหอมถักม้วนห่วง", en: "Braided Fragrant Rattan", zh: "手工绕编香藤" } },
      { k: { th: "แหล่งต้นแบบ", en: "Reference", zh: "原型出处" }, v: { th: "SACIT #167 & เวทีซานตง", en: "SACIT #167 & Shandong Expo", zh: "SACIT #167 与山东展" } }
    ],
    realPhoto: "assets/images/basketry/sacit-pikul-oval.jpg",
    realSrc: "SACIT Archive #167",
    realCaption: {
      th: "กระเป๋าสานลายดอกพิกุลรูปไข่ขนาดกลาง (คุณคมกฤช บริบูรณ์)",
      en: "Medium Oval Pikul Bamboo Handbag (Komkrit Borriboon)",
      zh: "中型椭圆皮坤花竹编手提包（孔克里大师）"
    },
    macroTarget: [0, 0.02, 0.25],
    macroCam: [0.22, 0.14, 1.38]
  },
  {
    id: "trapezoid-arch",
    code: "[02/05] TRAPEZOID ARCH",
    idx: "02",
    tag: {
      th: "ARCHITECTURAL #02 • MASTER KOMKRIT ICON",
      en: "ARCHITECTURAL #02 • MASTER KOMKRIT ICON",
      zh: "建筑美学 #02 • 孔克里大师代表作"
    },
    name: {
      th: "กระเป๋าทรงคางหมูหูหวายโค้ง",
      en: "Architectural Trapezoid Handbag",
      zh: "建筑几何梯形拱柄竹编包"
    },
    sub: {
      th: "ทรงสถาปัตยกรรมสันคม • ตอกปื้นลายขัดละเอียดสีทอง",
      en: "Sculpted A-line silhouette • Fine golden diagonal twill",
      zh: "利落梯形轮廓 • 细腻金色斜纹竹丝"
    },
    desc: {
      th: "สะท้อนแนวคิดสถาปัตยกรรม 3 มิติของคุณคมกฤช บริบูรณ์ (IIT สหรัฐฯ) ฐานกว้างสอบขึ้นรับปากกระเป๋าโค้งเว้า ประดับกระดุมสานทรงรี หุ้มสันขอบหวายเฉียบคม เป็นทรงเดียวกับที่คุณคมกฤชและรองกงสุลใหญ่ ณ เมืองชิงต่าวถือโชว์บนเวทีนานาชาติ",
      en: "Born from Komkrit Borriboon's architectural training at IIT. Crisp A-line trapezoid planes taper to a gracefully scooped top lip with an oval woven bamboo clasp and single sweeping rattan handle—the signature bag held by Master Komkrit and the Thai Deputy Consul-General in Qingdao.",
      zh: "融入孔克里大师美国伊利诺伊理工学院（IIT）的建筑三维设计理念。底部稳重、向上微收并搭配优雅弧形包口与椭圆竹编扣，正是大师本人及泰国驻青岛副总领事展示的标志性款式。"
    },
    metrics: [
      { k: { th: "ลวดลาย", en: "Weave", zh: "编织工艺" }, v: { th: "ลายขัดสองละเอียด (ตอกปื้น)", en: "Fine Diagonal 2/2 Twill", zh: "二压二极细斜纹" } },
      { k: { th: "ขนาดเส้นตอก", en: "Strip Gauge", zh: "竹丝规格" }, v: { th: "1.5 มม. ผิวไผ่ชั้นนอก", en: "1.5 mm Outer Bamboo Skin", zh: "1.5 毫米头层竹青" } },
      { k: { th: "ภายใน", en: "Interior", zh: "内衬" }, v: { th: "บุผ้าไหมไทย & ตัวล็อกแม่เหล็ก", en: "Thai Silk & Magnetic Clasp", zh: "泰丝内衬配磁吸扣" } },
      { k: { th: "แหล่งต้นแบบ", en: "Reference", zh: "原型出处" }, v: { th: "แบรนด์บริบูรณ์ • TBHC 1978", en: "Borriboon • TBHC 1978", zh: "Borriboon • TBHC 1978" } }
    ],
    realPhoto: "assets/images/basketry/komkrit-sacit.jpg",
    realSrc: "SACIT Archive #167",
    realCaption: {
      th: "คุณคมกฤช บริบูรณ์ ถือกระเป๋าทรงคางหมูเอกลักษณ์",
      en: "Master Komkrit Borriboon with the signature Trapezoid Handbag",
      zh: "孔克里·波里汶大师手持标志性梯形竹编包"
    },
    macroTarget: [0, -0.05, 0.24],
    macroCam: [0.3, 0.1, 1.42]
  },
  {
    id: "barrel-clutch",
    code: "[03/05] PIKUL CLUTCH",
    idx: "03",
    tag: {
      th: "EVENING #03 • SAN-KHAI FILIGREE",
      en: "EVENING #03 • SAN-KHAI FILIGREE",
      zh: "晚宴典藏 #03 • 蛋脊皮坤手拿包"
    },
    name: {
      th: "กระเป๋าคลัทช์ลายดอกพิกุลสันไข่",
      en: "Pikul Barrel Evening Clutch",
      zh: "皮坤花蛋脊圆筒晚宴手拿包"
    },
    sub: {
      th: "ทรงกระบอกออกงาน • ดอกพิกุลจิ๋วระยิบระยับ",
      en: "Sculpted evening cylinder • Micro Pikul filigree stars",
      zh: "雕塑感圆筒轮廓 • 微型金色皮坤星花"
    },
    desc: {
      th: "ยกระดับเครื่องจักสานพื้นบ้านสู่กระเป๋าคลัทช์ออกงานราตรี ทรงกระบอกหน้าตัดรี (สันไข่) ปิดหัวท้ายด้วยกรอบหวายหอมถักสามชั้น เผยความคมชัดของลายดอกพิกุลขนาดจิ๋วเรียงตัวแน่นสม่ำเสมอทุกตารางมิลลิเมตร",
      en: "Elevating heritage wickerwork into black-tie eveningwear. An elongated oval-barrel minaudière capped with triple-braided golden rattan collars, wrapped end-to-end in micro-gauge golden Pikul stars over jet-black bamboo.",
      zh: "将传统竹编升华为高级晚宴手拿包。修长椭圆圆筒造型，两端配三道编织金藤包边，全包铺满微型金色皮坤花星点，光泽细腻迷人。"
    },
    metrics: [
      { k: { th: "ลวดลาย GI", en: "GI Pattern", zh: "GI 纹样" }, v: { th: "ดอกพิกุลสันไข่จิ๋ว", en: "Micro San-Khai Pikul", zh: "微型蛋脊皮坤花" } },
      { k: { th: "ความละเอียด", en: "Precision", zh: "精细度" }, v: { th: "ตอกชักเลียด 1.0 มม.", en: "1.0 mm Drawn Strips", zh: "1.0 毫米精拉竹丝" } },
      { k: { th: "โครงขอบ", en: "Trim", zh: "包边" }, v: { th: "หวายถัก 3 แถวหัว–ท้าย", en: "Triple-Row Rattan Caps", zh: "三道精编藤环" } },
      { k: { th: "แหล่งต้นแบบ", en: "Reference", zh: "原型出处" }, v: { th: "SACIT Archive #167", en: "SACIT Archive #167", zh: "SACIT 档案 #167" } }
    ],
    realPhoto: "assets/images/basketry/sacit-clutch-sankhai.jpg",
    realSrc: "SACIT Archive #167",
    realCaption: {
      th: "กระเป๋าคลัทช์ลายดอกพิกุลสันไข่ (SACIT #167)",
      en: "San-Khai Pikul Bamboo Evening Clutch (SACIT #167)",
      zh: "蛋脊皮坤花晚宴竹编手拿包（SACIT #167）"
    },
    macroTarget: [0, 0.0, 0.28],
    macroCam: [0.28, 0.22, 1.32]
  },
  {
    id: "obsidian-box",
    code: "[04/05] OBSIDIAN DIAMOND",
    idx: "04",
    tag: {
      th: "CONTEMPORARY #04 • TBHC 1978",
      en: "CONTEMPORARY #04 • TBHC 1978",
      zh: "当代设计 #04 • TBHC 1978"
    },
    name: {
      th: "กระเป๋าทรงกล่องลายขิด–เฉลวดำทอง",
      en: "Obsidian & Gold Diamond Box Bag",
      zh: "黑金菱格现代方盒竹编包"
    },
    sub: {
      th: "ตอกย้อมดำด้าน • ตัดลายข้าวหลามตัดไผ่ธรรมชาติ",
      en: "Matte black bamboo • Natural straw diamond cross-weave",
      zh: "哑光黑染竹丝 • 天然金竹菱形交叉纹"
    },
    desc: {
      th: "ดีไซน์ร่วมสมัยสไตล์มินิมอลของศูนย์ TBHC 1978 ใช้ตอกไผ่ย้อมดำสนิทเป็นพื้น สอดแทรกลายขิด–เฉลวสีไผ่ธรรมชาติตัดเป็นตารางข้าวหลามตัดคมชัด ผสานฝาครอบทรงกล่องเหลี่ยมลบมุมและหูหิ้วหวายดำสุดเท่",
      en: "A bold contemporary geometric design from TBHC 1978. Matte obsidian-dyed bamboo twill contrasted with hand-interlaced natural golden diamond cross-motifs, framed as a chamfered architectural box bag with sleek black rattan hardware.",
      zh: "TBHC 1978 的先锋现代几何款式。以哑光深黑竹编斜纹为底，手工穿插天然金黄色竹丝构成利落菱形格纹，搭配切角方盒包身与深色藤柄，极具当代时尚张力。"
    },
    metrics: [
      { k: { th: "ลวดลาย", en: "Pattern", zh: "纹样" }, v: { th: "ลายขิด–เฉลวข้าวหลามตัด", en: "Khit-Chaleo Diamond", zh: "菱格星芒交叉纹" } },
      { k: { th: "โทนสี", en: "Palette", zh: "配色" }, v: { th: "ดำออบซิเดียน × ไผ่ธรรมชาติ", en: "Obsidian × Natural Gold", zh: "曜石黑 × 原色金竹" } },
      { k: { th: "กันมอด", en: "Treatment", zh: "防蛀工艺" }, v: { th: "แช่น้ำสะเดา 7 วัน", en: "7-Day Neem Soak", zh: "天然苦楝水浸泡7天" } },
      { k: { th: "แหล่งต้นแบบ", en: "Reference", zh: "原型出处" }, v: { th: "TBHC 1978 Gallery", en: "TBHC 1978 Gallery", zh: "TBHC 1978 馆藏" } }
    ],
    realPhoto: "assets/images/basketry/tbhc-diamond-tote.jpg",
    realSrc: "TBHC 1978",
    realCaption: {
      th: "งานจักสานลายขิด–เฉลวดำธรรมชาติ (TBHC 1978)",
      en: "Black & Natural Diamond-Weave Box (TBHC 1978)",
      zh: "黑金菱格竹编盒（TBHC 1978）"
    },
    macroTarget: [0.1, 0.04, 0.34],
    macroCam: [0.52, 0.34, 1.48]
  },
  {
    id: "royal-tote",
    code: "[05/05] ROYAL STAR TOTE",
    idx: "05",
    tag: {
      th: "HEIRLOOM #05 • DAO LOM DUAN",
      en: "HEIRLOOM #05 • DAO LOM DUAN",
      zh: "传世珍藏 #05 • 众星捧月托特包"
    },
    name: {
      th: "กระเป๋าถือทรงสูงลายพิกุลดาวล้อมเดือน",
      en: "Royal Star-Moon Heritage Tote",
      zh: "众星捧月皮坤纹传世托特包"
    },
    sub: {
      th: "หูหวายคู่ทรงโค้งสูง • ลายดาวล้อมเดือน & ซิกแซกโบราณ",
      en: "Twin arched rattan handles • Star-Moon heritage band",
      zh: "双拱高弧香藤提手 • 古典星月几何纹带"
    },
    desc: {
      th: "ทรงกระเป๋าถือขนาดใช้งานจริงที่โดดเด่นอยู่ในห้องแสดงผลงานบ้านปราณี ผสานพื้นไผ่นวลสีน้ำผึ้งอบอุ่นกับแถบลาย “ดาวล้อมเดือน” และลายฟันปลาสีน้ำตาลไหม้ พร้อมหูหวายหอมคู่โค้งรับมืออย่างสง่างาม",
      en: "An heirloom structured tote showcased inside the Baan Pranee showroom. Warm honey bamboo walls inlaid with roasted-umber 'Star-Surrounded-by-Moon' medallions and zigzag bands, finished with twin soaring fragrant rattan arch handles.",
      zh: "陈列于班帕尼展示馆的传世实用托特包型。温润蜂蜜色竹编包身织入深焙棕色“众星捧月”星花与锯齿几何纹带，配对称双拱高弧香藤提手，典雅大气。"
    },
    metrics: [
      { k: { th: "ลวดลาย GI", en: "GI Pattern", zh: "GI 纹样" }, v: { th: "พิกุลดาวล้อมเดือน", en: "Dao Lom Duan Star", zh: "众星捧月纹" } },
      { k: { th: "หูหิ้ว", en: "Handles", zh: "提手" }, v: { th: "หวายหอมคู่รัดปล้อง", en: "Twin Bound Rattan Arches", zh: "双拱扎节香藤柄" } },
      { k: { th: "การใช้งาน", en: "Usage", zh: "适用场景" }, v: { th: "ทำงาน / ทำบุญ / ออกงาน", en: "Work / Temple / Resort", zh: "通勤 / 礼佛 / 度假" } },
      { k: { th: "แหล่งต้นแบบ", en: "Reference", zh: "原型出处" }, v: { th: "โชว์รูมบ้านปราณี TBHC", en: "Baan Pranee Showroom", zh: "班帕尼展示馆" } }
    ],
    realPhoto: "assets/images/basketry/sacit-pikul-laithai.jpg",
    realSrc: "SACIT Archive #167",
    realCaption: {
      th: "งานสานลายดอกพิกุลลายไทย–ดาวล้อมเดือน (SACIT #167)",
      en: "Traditional Pikul & Star-Motif Basketry (SACIT #167)",
      zh: "传统皮坤花星月竹编作品（SACIT #167）"
    },
    macroTarget: [0, 0.08, 0.32],
    macroCam: [0.35, 0.16, 1.5]
  }
];

/* ============================================================================
   2. Ultra-High-Resolution Procedural 2048x2048 PBR Weave Texture Generator
   ============================================================================ */
const pbrCache = new Map();

function createCanvasPair(size = 1024) {
  const cCol = document.createElement("canvas");
  const cBmp = document.createElement("canvas");
  const cRgh = document.createElement("canvas");
  cCol.width = cBmp.width = cRgh.width = size;
  cCol.height = cBmp.height = cRgh.height = size;
  return {
    size,
    cCol,
    cBmp,
    cRgh,
    col: cCol.getContext("2d"),
    bmp: cBmp.getContext("2d"),
    rgh: cRgh.getContext("2d")
  };
}

function finalizePBR(pair, repeatX, repeatY, maxAniso) {
  const mk = (canvas, isColor) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = maxAniso;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };
  return {
    map: mk(pair.cCol, true),
    bumpMap: mk(pair.cBmp, false),
    roughnessMap: mk(pair.cRgh, false)
  };
}

function drawBambooGrain(ctx, x, y, w, h, horizontal, toneA, toneB) {
  const grad = horizontal
    ? ctx.createLinearGradient(x, y, x, y + h)
    : ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, toneB);
  grad.addColorStop(0.28, toneA);
  grad.addColorStop(0.72, toneA);
  grad.addColorStop(1, toneB);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  if (horizontal) {
    ctx.fillRect(x, y + h * 0.25, w, Math.max(1, h * 0.14));
  } else {
    ctx.fillRect(x + w * 0.25, y, Math.max(1, w * 0.14), h);
  }
}

function getWeavePBR(type, maxAniso) {
  if (pbrCache.has(type)) return pbrCache.get(type);

  // Use 1536px for razor-sharp weave fibers while staying instant to synthesize (<60ms)
  const S = 1536;
  const pair = createCanvasPair(S);
  const { col, bmp, rgh } = pair;

  if (type === "pikul-gold" || type === "pikul-barrel") {
    const dense = type === "pikul-barrel";
    // Deep roasted dark bamboo base substrate
    col.fillStyle = "#1d1711";
    col.fillRect(0, 0, S, S);
    bmp.fillStyle = "#222222";
    bmp.fillRect(0, 0, S, S);
    rgh.fillStyle = "#b8b8b8";
    rgh.fillRect(0, 0, S, S);

    // Underlying crisp dark twill strips
    const cell = dense ? 24 : 32;
    const count = S / cell;
    for (let gy = 0; gy < count; gy++) {
      for (let gx = 0; gx < count; gx++) {
        const horiz = (gx + gy) % 2 === 0;
        const x = gx * cell;
        const y = gy * cell;
        drawBambooGrain(col, x + 1, y + 1, cell - 2, cell - 2, horiz, "#33281d", "#1b140d");
        bmp.fillStyle = horiz ? "#585858" : "#444444";
        bmp.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      }
    }

    // Intricate golden 6-petal Pikul star blossoms on hexagonal lattice
    const stepX = dense ? 48 : 64;
    const stepY = dense ? 42 : 56;
    const radius = dense ? 16.5 : 22.5;
    for (let row = -1; row <= Math.ceil(S / stepY) + 1; row++) {
      const offsetX = (row % 2) * (stepX * 0.5);
      for (let c = -1; c <= Math.ceil(S / stepX) + 1; c++) {
        const cx = c * stepX + offsetX;
        const cy = row * stepY;

        // 3 interlaced golden strips crossing at 0°, 60°, 120° forming authentic Pikul flower
        for (let k = 0; k < 3; k++) {
          const ang = (k * Math.PI) / 3;
          const drawPetal = (ctx, fill, lw, rad) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.moveTo(-rad, -lw * 0.35);
            ctx.quadraticCurveTo(0, -lw * 1.12, rad, -lw * 0.35);
            ctx.lineTo(rad, lw * 0.35);
            ctx.quadraticCurveTo(0, lw * 1.12, -rad, lw * 0.35);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          };
          drawPetal(col, "#7f581d", radius * 0.36, radius * 1.06);
          drawPetal(col, "#e3bc67", radius * 0.27, radius * 0.96);
          drawPetal(col, "#f7dc94", radius * 0.12, radius * 0.78);
          drawPetal(bmp, "#ececec", radius * 0.28, radius * 0.98);
          drawPetal(rgh, "#565656", radius * 0.27, radius * 0.96);
        }

        // Tiny dark center eyelet & bright woven ring
        col.beginPath();
        col.arc(cx, cy, radius * 0.24, 0, Math.PI * 2);
        col.fillStyle = "#261c12";
        col.fill();
        col.lineWidth = dense ? 2.2 : 3;
        col.strokeStyle = "#f2d07e";
        col.stroke();

        bmp.beginPath();
        bmp.arc(cx, cy, radius * 0.22, 0, Math.PI * 2);
        bmp.fillStyle = "#181818";
        bmp.fill();
      }
    }
    const res = finalizePBR(pair, dense ? 3.4 : 2.6, dense ? 2.4 : 2.6, maxAniso);
    pbrCache.set(type, res);
    return res;
  }

  if (type === "fine-twill") {
    // Master Komkrit signature ultra-fine 1.5mm golden bamboo diagonal 2/2 twill
    col.fillStyle = "#7a5422";
    col.fillRect(0, 0, S, S);
    bmp.fillStyle = "#1e1e1e";
    bmp.fillRect(0, 0, S, S);
    rgh.fillStyle = "#909090";
    rgh.fillRect(0, 0, S, S);

    const cell = 24;
    const n = S / cell;
    for (let gy = 0; gy < n; gy++) {
      for (let gx = 0; gx < n; gx++) {
        const phase = (gx + gy) % 4;
        const horiz = phase < 2;
        const x = gx * cell;
        const y = gy * cell;
        const vJitter = ((gx * 37 + gy * 17) % 11) - 5;
        const cA = horiz
          ? `rgb(${216 + vJitter}, ${174 + vJitter}, ${98 + vJitter})`
          : `rgb(${202 + vJitter}, ${158 + vJitter}, ${84 + vJitter})`;
        const cB = horiz
          ? `rgb(${156 + vJitter}, ${114 + vJitter}, ${50 + vJitter})`
          : `rgb(${144 + vJitter}, ${102 + vJitter}, ${44 + vJitter})`;
        drawBambooGrain(col, x + 1, y + 1, cell - 2, cell - 2, horiz, cA, cB);

        // Micro-shadow at over/under weave edge
        col.fillStyle = "rgba(48, 28, 8, 0.28)";
        if (horiz && phase === 0) col.fillRect(x + 1, y + 1, 3, cell - 2);
        if (horiz && phase === 1) col.fillRect(x + cell - 4, y + 1, 3, cell - 2);
        if (!horiz && phase === 2) col.fillRect(x + 1, y + 1, cell - 2, 3);
        if (!horiz && phase === 3) col.fillRect(x + 1, y + cell - 4, cell - 2, 3);

        // Smooth cylindrical bump crown per bamboo strip
        const bg = horiz
          ? bmp.createLinearGradient(x, y, x, y + cell)
          : bmp.createLinearGradient(x, y, x + cell, y);
        bg.addColorStop(0, "#404040");
        bg.addColorStop(0.5, "#f0f0f0");
        bg.addColorStop(1, "#404040");
        bmp.fillStyle = bg;
        bmp.fillRect(x + 1, y + 1, cell - 2, cell - 2);

        rgh.fillStyle = horiz ? "#585858" : "#686868";
        rgh.fillRect(x + 1, y + 1, cell - 2, cell - 2);
      }
    }
    const res = finalizePBR(pair, 3.0, 2.2, maxAniso);
    pbrCache.set(type, res);
    return res;
  }

  if (type === "obsidian-diamond") {
    // TBHC 1978 Matte Black Bamboo + Natural Golden Diamond Khit-Chaleo Lattice
    col.fillStyle = "#111010";
    col.fillRect(0, 0, S, S);
    bmp.fillStyle = "#202020";
    bmp.fillRect(0, 0, S, S);
    rgh.fillStyle = "#a8a8a8";
    rgh.fillRect(0, 0, S, S);

    const cell = 24;
    const n = S / cell;
    for (let gy = 0; gy < n; gy++) {
      for (let gx = 0; gx < n; gx++) {
        const horiz = ((gx + gy) % 4) < 2;
        const x = gx * cell;
        const y = gy * cell;
        // Diamond lattice math (period 16 cells)
        const d1 = (gx + gy) % 16;
        const d2 = (gx - gy + 64) % 16;
        const isGold =
          d1 === 0 || d1 === 1 || d2 === 0 || d2 === 1 ||
          ((d1 === 2 || d1 === 15) && (d2 === 2 || d2 === 15));

        if (isGold) {
          drawBambooGrain(col, x + 1, y + 1, cell - 2, cell - 2, horiz, "#edd086", "#bc9343");
          bmp.fillStyle = "#f2f2f2";
          bmp.fillRect(x + 1, y + 1, cell - 2, cell - 2);
          rgh.fillStyle = "#484848";
          rgh.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        } else {
          drawBambooGrain(col, x + 1, y + 1, cell - 2, cell - 2, horiz, "#282725", "#151413");
          bmp.fillStyle = horiz ? "#787878" : "#626262";
          bmp.fillRect(x + 1, y + 1, cell - 2, cell - 2);
          rgh.fillStyle = "#969696";
          rgh.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        }
      }
    }
    const res = finalizePBR(pair, 2.2, 1.8, maxAniso);
    pbrCache.set(type, res);
    return res;
  }

  if (type === "royal-star") {
    // Baan Pranee Heirloom Honey Bamboo + Dark Umber Dao Lom Duan Star Band
    col.fillStyle = "#6e4b22";
    col.fillRect(0, 0, S, S);
    bmp.fillStyle = "#222222";
    bmp.fillRect(0, 0, S, S);
    rgh.fillStyle = "#787878";
    rgh.fillRect(0, 0, S, S);

    const cell = 24;
    const n = S / cell;
    for (let gy = 0; gy < n; gy++) {
      for (let gx = 0; gx < n; gx++) {
        const horiz = ((gx + gy) % 4) < 2;
        const x = gx * cell;
        const y = gy * cell;
        const bandY = gy % 32;
        const bx = gx % 16;
        // Zigzag chevron top & bottom + 8-pointed star in middle band
        const zigTop = Math.abs(bx - 8) === Math.abs(bandY - 6);
        const zigBot = Math.abs(bx - 8) === Math.abs(bandY - 26);
        const starDist = Math.abs(bx - 8) + Math.abs(bandY - 16);
        const isStar =
          (bandY >= 11 && bandY <= 21 && (bx === 8 || bandY === 16 || Math.abs(bx - 8) === Math.abs(bandY - 16))) &&
          starDist <= 6;
        const isDark = zigTop || zigBot || isStar || bandY === 2 || bandY === 30;

        if (isDark) {
          drawBambooGrain(col, x + 1, y + 1, cell - 2, cell - 2, horiz, "#5c3b1e", "#38210f");
          bmp.fillStyle = "#eaeaea";
          bmp.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        } else {
          drawBambooGrain(col, x + 1, y + 1, cell - 2, cell - 2, horiz, "#dfb872", "#b3843c");
          bmp.fillStyle = horiz ? "#bcbcbc" : "#9c9c9c";
          bmp.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        }
        rgh.fillStyle = isDark ? "#767676" : "#565656";
        rgh.fillRect(x + 1, y + 1, cell - 2, cell - 2);
      }
    }
    const res = finalizePBR(pair, 2.5, 1.5, maxAniso);
    pbrCache.set(type, res);
    return res;
  }

  // Braided Fragrant Rattan Trim & Handles ("rattan" or "rattan-dark")
  const dark = type === "rattan-dark";
  col.fillStyle = dark ? "#161514" : "#8b6024";
  col.fillRect(0, 0, S, S);
  bmp.fillStyle = "#282828";
  bmp.fillRect(0, 0, S, S);
  rgh.fillStyle = "#626262";
  rgh.fillRect(0, 0, S, S);

  const bands = 64;
  const bw = S / bands;
  for (let i = -bands; i < bands * 2; i++) {
    const x0 = i * bw;
    col.save();
    col.beginPath();
    col.moveTo(x0, 0);
    col.lineTo(x0 + bw * 0.84, 0);
    col.lineTo(x0 + bw * 0.84 + S * 0.35, S);
    col.lineTo(x0 + S * 0.35, S);
    col.closePath();
    col.fillStyle = dark ? (i % 2 === 0 ? "#2d2b29" : "#22201e") : (i % 2 === 0 ? "#e6c172" : "#d0a24b");
    col.fill();
    col.restore();

    bmp.save();
    bmp.beginPath();
    bmp.moveTo(x0 + bw * 0.12, 0);
    bmp.lineTo(x0 + bw * 0.72, 0);
    bmp.lineTo(x0 + bw * 0.72 + S * 0.35, S);
    bmp.lineTo(x0 + bw * 0.12 + S * 0.35, S);
    bmp.closePath();
    bmp.fillStyle = "#f2f2f2";
    bmp.fill();
    bmp.restore();
  }
  const res = finalizePBR(pair, 4, 1, maxAniso);
  pbrCache.set(type, res);
  return res;
}

/* ============================================================================
   3. Sculpted High-Poly 3D Phanat Nikhom Bag Builders
   ============================================================================ */
function makeMaterial(type, maxAniso, opts = {}) {
  const pbr = getWeavePBR(type, maxAniso);
  return new THREE.MeshStandardMaterial({
    map: pbr.map,
    bumpMap: pbr.bumpMap,
    bumpScale: opts.bumpScale ?? 0.045,
    roughnessMap: pbr.roughnessMap,
    roughness: opts.roughness ?? 0.56,
    metalness: opts.metalness ?? 0.06,
    side: opts.doubleSided ? THREE.DoubleSide : THREE.FrontSide
  });
}

function makeTube(points, radius, mat, tubularSegs = 96, radialSegs = 16, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed, "catmullrom", 0.5);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, radius, radialSegs, closed);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildOvalPikulBag(maxAniso) {
  const g = new THREE.Group();
  const bodyMat = makeMaterial("pikul-gold", maxAniso, { bumpScale: 0.056, roughness: 0.5 });
  const rattanMat = makeMaterial("rattan", maxAniso, { bumpScale: 0.04, roughness: 0.38 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc99c47, metalness: 0.78, roughness: 0.28 });

  // Sculpted Ovoid Lenticular Body (egg-oval silhouette matching sacit-pikul-oval.jpg)
  const geo = new THREE.SphereGeometry(1, 96, 72);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    // Egg taper: slightly narrower at top, fuller at bottom
    const eggScale = 1 - 0.16 * y - 0.04 * y * y;
    x *= 0.86 * eggScale;
    y *= 1.02;
    // Flat-ish elegant lenticular depth
    z *= 0.36 * (1 - 0.12 * y);
    if (y < -0.92) y = -0.92 + (y + 0.92) * 0.2;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  const body = new THREE.Mesh(geo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Triple-braided perimeter rattan rim (front, center seam, back)
  const rimPts = [];
  for (let i = 0; i < 64; i++) {
    const t = (i / 64) * Math.PI * 2;
    const ny = Math.sin(t);
    const nx = Math.cos(t);
    const egg = 1 - 0.16 * ny - 0.04 * ny * ny;
    let ry = ny * 1.03;
    if (ry < -0.92) ry = -0.92;
    rimPts.push(new THREE.Vector3(nx * 0.875 * egg, ry, 0));
  }
  g.add(makeTube(rimPts, 0.046, rattanMat, 128, 16, true));

  const frontLip = rimPts.map((p) => new THREE.Vector3(p.x * 0.96, p.y * 0.96, 0.14));
  const backLip = rimPts.map((p) => new THREE.Vector3(p.x * 0.96, p.y * 0.96, -0.14));
  g.add(makeTube(frontLip, 0.024, rattanMat, 112, 12, true));
  g.add(makeTube(backLip, 0.024, rattanMat, 112, 12, true));

  // Signature Teardrop Braided Clasp Medallion on Front Top
  const tearPts = [];
  for (let i = 0; i <= 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const rx = Math.sin(a) * (0.145 * (1 - 0.36 * Math.cos(a)));
    const ry = 0.78 + Math.cos(a) * 0.185;
    tearPts.push(new THREE.Vector3(rx, ry, 0.25 + (1 - Math.abs(Math.cos(a))) * 0.05));
  }
  g.add(makeTube(tearPts, 0.032, rattanMat, 64, 12, true));

  // Sweeping Arched Rattan Handle + Double Spiral Curled Volute Loops on Both Sides
  const handlePts = [
    new THREE.Vector3(-0.77, 0.44, 0),
    new THREE.Vector3(-0.88, 0.56, 0),
    new THREE.Vector3(-0.79, 0.72, 0),
    new THREE.Vector3(-0.92, 0.98, 0),
    new THREE.Vector3(-0.78, 1.48, 0),
    new THREE.Vector3(-0.42, 1.84, 0),
    new THREE.Vector3(0, 1.94, 0),
    new THREE.Vector3(0.42, 1.84, 0),
    new THREE.Vector3(0.78, 1.48, 0),
    new THREE.Vector3(0.92, 0.98, 0),
    new THREE.Vector3(0.79, 0.72, 0),
    new THREE.Vector3(0.88, 0.56, 0),
    new THREE.Vector3(0.77, 0.44, 0)
  ];
  g.add(makeTube(handlePts, 0.042, rattanMat, 128, 16, false));

  // Left & right curled spiral rattan rings (exact SACIT signature)
  [-1, 1].forEach((side) => {
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.026, 14, 36), rattanMat);
    curl.position.set(side * 0.81, 0.65, 0);
    curl.castShadow = true;
    g.add(curl);
  });

  // Twin small bamboo feet
  [-0.24, 0.24].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.09, 20), rattanMat);
    foot.position.set(fx, -0.96, 0);
    foot.castShadow = true;
    g.add(foot);
  });

  // Tiny brass hinge studs on side
  [-0.86, 0.86].forEach((sx) => {
    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 16), brassMat);
    stud.position.set(sx, 0.06, 0);
    g.add(stud);
  });

  g.position.y = -0.35;
  return g;
}

function buildTrapezoidBag(maxAniso) {
  const g = new THREE.Group();
  const bodyMat = makeMaterial("fine-twill", maxAniso, { bumpScale: 0.046, roughness: 0.52 });
  const rattanMat = makeMaterial("rattan", maxAniso, { bumpScale: 0.042, roughness: 0.36 });
  const silkMat = new THREE.MeshStandardMaterial({ color: 0x2d1e15, roughness: 0.78, metalness: 0.05 });

  // Architectural A-line Trapezoid Prism (exact Master Komkrit & Post #3 silhouette!)
  const geo = new THREE.BoxGeometry(2.0, 1.18, 0.68, 48, 36, 20);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const ny = (y + 0.59) / 1.18; // 0 at bottom, 1 at top
    // Taper cleanly toward top (A-line trapezoid)
    const widthFactor = 1.0 - 0.34 * ny;
    const depthFactor = 1.0 - 0.42 * ny;
    x *= widthFactor;
    z *= depthFactor;
    // Gentle pillow fullness in belly
    const belly = Math.sin(ny * Math.PI) * Math.cos((x / 1.0) * 1.1) * 0.065;
    z += Math.sign(z) * belly;
    // Graceful concave dip along top rim
    if (ny > 0.72) {
      const dip = (1 - Math.min(1, (x * x) / 0.44)) * 0.11 * ((ny - 0.72) / 0.28);
      y -= dip;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  const body = new THREE.Mesh(geo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Dark Thai silk inner opening rim
  const inner = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.32), silkMat);
  inner.position.set(0, 0.49, 0);
  g.add(inner);

  // Crisp braided rattan edge piping framing every trapezoid corner
  const cornersBot = [
    new THREE.Vector3(-1.01, -0.59, 0.35),
    new THREE.Vector3(1.01, -0.59, 0.35),
    new THREE.Vector3(1.01, -0.59, -0.35),
    new THREE.Vector3(-1.01, -0.59, -0.35)
  ];
  const cornersTop = [
    new THREE.Vector3(-0.67, 0.58, 0.2),
    new THREE.Vector3(0.67, 0.58, 0.2),
    new THREE.Vector3(0.67, 0.58, -0.2),
    new THREE.Vector3(-0.67, 0.58, -0.2)
  ];

  // Base rectangular frame
  g.add(makeTube(cornersBot, 0.036, rattanMat, 72, 12, true));

  // Front & back concave dipped top lips
  [0.2, -0.2].forEach((zSide) => {
    const lip = [
      new THREE.Vector3(-0.67, 0.58, zSide),
      new THREE.Vector3(-0.32, 0.51, zSide * 1.03),
      new THREE.Vector3(0, 0.48, zSide * 1.04),
      new THREE.Vector3(0.32, 0.51, zSide * 1.03),
      new THREE.Vector3(0.67, 0.58, zSide)
    ];
    g.add(makeTube(lip, 0.032, rattanMat, 48, 12, false));
  });

  // 4 slanted architectural corner ribs
  for (let i = 0; i < 4; i++) {
    g.add(makeTube([cornersBot[i], cornersTop[i]], 0.032, rattanMat, 24, 12, false));
  }

  // Signature Oval Woven Bamboo Button Clasp on Front Center Dip
  const clasp = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.05, 32), rattanMat);
  clasp.rotation.x = Math.PI / 2;
  clasp.scale.set(0.86, 1, 1.15);
  clasp.position.set(0, 0.43, 0.25);
  clasp.castShadow = true;
  g.add(clasp);

  // Single Sweeping Arched Rattan Handle (exact Komkrit silhouette!)
  const handlePts = [
    new THREE.Vector3(-0.54, 0.56, 0),
    new THREE.Vector3(-0.64, 0.72, 0),
    new THREE.Vector3(-0.56, 1.1, 0),
    new THREE.Vector3(-0.28, 1.36, 0),
    new THREE.Vector3(0, 1.44, 0),
    new THREE.Vector3(0.28, 1.36, 0),
    new THREE.Vector3(0.56, 1.1, 0),
    new THREE.Vector3(0.64, 0.72, 0),
    new THREE.Vector3(0.54, 0.56, 0)
  ];
  g.add(makeTube(handlePts, 0.044, rattanMat, 96, 16, false));

  // Small rattan anchor rings on top corners
  [-0.56, 0.56].forEach((hx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.018, 12, 24), rattanMat);
    ring.position.set(hx, 0.62, 0);
    g.add(ring);
  });

  g.position.y = -0.25;
  return g;
}

function buildBarrelClutchBag(maxAniso) {
  const g = new THREE.Group();
  const bodyMat = makeMaterial("pikul-barrel", maxAniso, { bumpScale: 0.052, roughness: 0.48 });
  const rattanMat = makeMaterial("rattan", maxAniso, { bumpScale: 0.042, roughness: 0.36 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9ad54, metalness: 0.82, roughness: 0.22 });

  // Elongated oval-barrel horizontal cylinder (matching sacit-clutch-sankhai.jpg)
  const bodyGeo = new THREE.CylinderGeometry(0.56, 0.56, 2.04, 72, 32, false);
  bodyGeo.rotateZ(Math.PI / 2);
  bodyGeo.scale(1, 1.0, 0.78);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Softly domed end caps (woven Pikul)
  [-1, 1].forEach((side) => {
    const capGeo = new THREE.SphereGeometry(0.56, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5);
    capGeo.rotateZ(side > 0 ? -Math.PI / 2 : Math.PI / 2);
    capGeo.scale(0.32, 1.0, 0.78);
    const cap = new THREE.Mesh(capGeo, bodyMat);
    cap.position.x = side * 1.02;
    cap.castShadow = true;
    g.add(cap);

    // Triple braided golden rattan collar rings at each end
    [0.89, 0.96, 1.03].forEach((rx, idx) => {
      const ringGeo = new THREE.TorusGeometry(0.57 - idx * 0.006, 0.032, 14, 64);
      ringGeo.rotateY(Math.PI / 2);
      ringGeo.scale(1, 1.0, 0.79);
      const ring = new THREE.Mesh(ringGeo, rattanMat);
      ring.position.x = side * rx;
      ring.castShadow = true;
      g.add(ring);
    });
  });

  // Top & Bottom Longitudinal Braided Rattan Spine Ribs
  [1, -1].forEach((s) => {
    const spine = [
      new THREE.Vector3(-0.98, s * 0.56, 0),
      new THREE.Vector3(0, s * 0.57, 0),
      new THREE.Vector3(0.98, s * 0.56, 0)
    ];
    g.add(makeTube(spine, 0.034, rattanMat, 48, 12, false));
  });

  // Subtle brass clasp pearl on top ridge + 3 tiny base feet
  const clasp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 24), brassMat);
  clasp.position.set(0, 0.62, 0.04);
  g.add(clasp);

  [-0.55, 0, 0.55].forEach((fx) => {
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 16), rattanMat);
    bead.position.set(fx, -0.58, 0);
    g.add(bead);
  });

  g.rotation.z = 0.06;
  return g;
}

function buildObsidianBoxBag(maxAniso) {
  const g = new THREE.Group();
  const bodyMat = makeMaterial("obsidian-diamond", maxAniso, { bumpScale: 0.048, roughness: 0.62 });
  const darkRattan = makeMaterial("rattan-dark", maxAniso, { bumpScale: 0.042, roughness: 0.42 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xdab059, metalness: 0.8, roughness: 0.25 });

  // Sculpted Chamfered Rectangular Box Bag (TBHC 1978 Black & Natural Diamond)
  const makeRoundedBox = (w, h, d, r) => {
    const shape = new THREE.Shape();
    const hw = w / 2 - r;
    const hd = d / 2 - r;
    shape.moveTo(-hw, -d / 2);
    shape.lineTo(hw, -d / 2);
    shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -hd);
    shape.lineTo(w / 2, hd);
    shape.quadraticCurveTo(w / 2, d / 2, hw, d / 2);
    shape.lineTo(-hw, d / 2);
    shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, hd);
    shape.lineTo(-w / 2, -hd);
    shape.quadraticCurveTo(-w / 2, -d / 2, -hw, -d / 2);
    const ext = new THREE.ExtrudeGeometry(shape, {
      depth: h,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 4,
      bevelSize: 0.04,
      bevelThickness: 0.04
    });
    ext.rotateX(-Math.PI / 2);
    ext.center();
    return ext;
  };

  // Lower box base
  const lower = new THREE.Mesh(makeRoundedBox(1.56, 0.96, 0.96, 0.14), bodyMat);
  lower.position.y = -0.14;
  lower.castShadow = true;
  lower.receiveShadow = true;
  g.add(lower);

  // Precision-fitted woven lid slightly overlapping top seam
  const lid = new THREE.Mesh(makeRoundedBox(1.64, 0.34, 1.04, 0.15), bodyMat);
  lid.position.y = 0.42;
  lid.castShadow = true;
  lid.receiveShadow = true;
  g.add(lid);

  // Hand-bound dark rattan perimeter rims on lid & base
  const mkRectPts = (hw, hd, y) => [
    new THREE.Vector3(-hw, y, hd),
    new THREE.Vector3(hw, y, hd),
    new THREE.Vector3(hw, y, -hd),
    new THREE.Vector3(-hw, y, -hd)
  ];
  g.add(makeTube(mkRectPts(0.84, 0.54, 0.24), 0.03, darkRattan, 72, 12, true));
  g.add(makeTube(mkRectPts(0.8, 0.5, -0.62), 0.028, darkRattan, 72, 12, true));

  // Sleek Contemporary Dark Rattan Top Arch Handle
  const hPts = [
    new THREE.Vector3(-0.46, 0.62, 0),
    new THREE.Vector3(-0.44, 0.98, 0),
    new THREE.Vector3(-0.22, 1.15, 0),
    new THREE.Vector3(0, 1.18, 0),
    new THREE.Vector3(0.22, 1.15, 0),
    new THREE.Vector3(0.44, 0.98, 0),
    new THREE.Vector3(0.46, 0.62, 0)
  ];
  g.add(makeTube(hPts, 0.042, darkRattan, 72, 14, false));

  // Brass geometric clasp bar & mount studs
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.06), brassMat);
  clasp.position.set(0, 0.24, 0.56);
  g.add(clasp);

  [-0.46, 0.46].forEach((hx) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.08, 20), brassMat);
    pin.position.set(hx, 0.62, 0);
    g.add(pin);
  });

  g.position.y = -0.18;
  return g;
}

function buildRoyalToteBag(maxAniso) {
  const g = new THREE.Group();
  const bodyMat = makeMaterial("royal-star", maxAniso, { bumpScale: 0.046, roughness: 0.52 });
  const rattanMat = makeMaterial("rattan", maxAniso, { bumpScale: 0.042, roughness: 0.36 });
  const silkMat = new THREE.MeshStandardMaterial({ color: 0x3b2316, roughness: 0.8 });

  // Tall Gently Flared Showroom Basket Tote (seen behind Master Komkrit!)
  const geo = new THREE.BoxGeometry(1.72, 1.46, 0.74, 48, 42, 20);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const ny = (y + 0.73) / 1.46; // 0 bottom -> 1 top
    // Slight classic basket flare upward & soft rounded corners
    const flare = 0.88 + 0.16 * ny;
    const cornerRound = 1 - 0.06 * Math.pow(Math.abs(x / 0.86) * Math.abs(z / 0.37), 2);
    x *= flare * cornerRound;
    z *= (0.88 + 0.12 * ny) * cornerRound;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  const body = new THREE.Mesh(geo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Recessed silk lining mouth
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.08, 0.64), silkMat);
  mouth.position.y = 0.7;
  g.add(mouth);

  // Thick wrapped rattan upper collar rim & base rim
  const mkLoop = (hw, hd, y) => [
    new THREE.Vector3(-hw, y, hd),
    new THREE.Vector3(0, y, hd * 1.03),
    new THREE.Vector3(hw, y, hd),
    new THREE.Vector3(hw * 1.02, y, 0),
    new THREE.Vector3(hw, y, -hd),
    new THREE.Vector3(0, y, -hd * 1.03),
    new THREE.Vector3(-hw, y, -hd),
    new THREE.Vector3(-hw * 1.02, y, 0)
  ];
  g.add(makeTube(mkLoop(0.88, 0.37, 0.73), 0.048, rattanMat, 96, 16, true));
  g.add(makeTube(mkLoop(0.75, 0.32, -0.73), 0.038, rattanMat, 80, 14, true));

  // Twin Symmetrical Soaring Arched Rattan Handles (front & back)
  [0.36, -0.36].forEach((zPos) => {
    const hPts = [
      new THREE.Vector3(-0.46, 0.72, zPos),
      new THREE.Vector3(-0.52, 1.12, zPos * 0.95),
      new THREE.Vector3(-0.34, 1.56, zPos * 0.84),
      new THREE.Vector3(0, 1.72, zPos * 0.78),
      new THREE.Vector3(0.34, 1.56, zPos * 0.84),
      new THREE.Vector3(0.52, 1.12, zPos * 0.95),
      new THREE.Vector3(0.46, 0.72, zPos)
    ];
    g.add(makeTube(hPts, 0.044, rattanMat, 88, 16, false));
  });

  g.position.y = -0.36;
  return g;
}

/* ============================================================================
   4. Main 3D Interactive Studio Controller
   ============================================================================ */
function init3DStudio() {
  const container = document.getElementById("od-3d-viewport");
  const shell = document.getElementById("od-canvas-shell");
  const loaderHud = document.getElementById("od-loader-hud");
  const loaderText = document.getElementById("od-loader-text");
  const hudCode = document.getElementById("od-hud-model-code");
  const hudTele = document.getElementById("od-hud-telemetry");

  if (!container) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    container.innerHTML = `<div style="display:grid;place-items:center;height:100%;padding:2rem;text-align:center;">
      <img src="assets/images/basketry/sacit-pikul-oval.jpg" alt="กระเป๋าสานลายดอกพิกุล" style="max-height:360px;border-radius:16px;" />
    </div>`;
    loaderHud?.classList.add("is-done");
    return null;
  }

  const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Studio softbox reflection environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.72;

  const camera = new THREE.PerspectiveCamera(34, container.clientWidth / container.clientHeight, 0.1, 40);
  camera.position.set(1.85, 0.72, 3.25);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.enablePan = false;
  controls.minDistance = 1.05;
  controls.maxDistance = 5.6;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.15;
  controls.target.set(0, 0.12, 0);

  // Studio Lights
  const hemi = new THREE.HemisphereLight(0xfff9f0, 0x4a3928, 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e2, 1.95);
  keyLight.position.set(3.4, 5.2, 4.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff9254, 0.95);
  rimLight.position.set(-4.0, 2.2, -3.2);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xeef3ff, 0.55);
  fillLight.position.set(-2.8, 1.2, 3.4);
  scene.add(fillLight);

  // Subtle Soft Shadow Catcher Pedestal Disk
  const shadowFloor = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 64),
    new THREE.ShadowMaterial({ opacity: 0.22 })
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -1.32;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);

  // Build All 5 Bag Models Lazily & Cache
  const builders = {
    "oval-pikul": buildOvalPikulBag,
    "trapezoid-arch": buildTrapezoidBag,
    "barrel-clutch": buildBarrelClutchBag,
    "obsidian-box": buildObsidianBoxBag,
    "royal-tote": buildRoyalToteBag
  };

  const modelCache = new Map();
  const pivot = new THREE.Group();
  scene.add(pivot);

  let activeBagIndex = 0;
  let wireframeMode = false;
  let entranceT = 1;
  let camAnim = null;

  function setWireframeOnGroup(grp, enabled) {
    grp.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.wireframe = enabled;
      }
    });
  }

  function loadBag(index) {
    activeBagIndex = index;
    const bag = BAG_CATALOG[index];
    if (!bag) return;

    while (pivot.children.length) {
      pivot.remove(pivot.children[0]);
    }

    let meshGroup = modelCache.get(bag.id);
    if (!meshGroup) {
      meshGroup = builders[bag.id](maxAniso);
      modelCache.set(bag.id, meshGroup);
    }
    setWireframeOnGroup(meshGroup, wireframeMode);
    pivot.add(meshGroup);

    // Odama spring pop-in animation
    entranceT = 0;
    pivot.scale.setScalar(0.84);
    pivot.rotation.y = -0.35;

    if (hudCode) hudCode.textContent = bag.code;
    updateSpecPanel(index);
    updateBagListActive(index);
  }

  function animateCameraTo(posArr, targetArr, duration = 720) {
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...posArr),
      startTgt: controls.target.clone(),
      endTgt: new THREE.Vector3(...targetArr),
      startTime: performance.now(),
      duration
    };
  }

  function applyCameraPreset(preset) {
    const bag = BAG_CATALOG[activeBagIndex];
    if (preset === "hero") {
      animateCameraTo([1.85, 0.68, 3.25], [0, 0.1, 0]);
    } else if (preset === "front") {
      animateCameraTo([0, 0.16, 3.45], [0, 0.1, 0]);
    } else if (preset === "macro") {
      animateCameraTo(bag.macroCam, bag.macroTarget, 820);
    } else if (preset === "top") {
      animateCameraTo([0.45, 3.05, 1.55], [0, 0.28, 0]);
    }
  }

  function applyLighting(mode) {
    shell?.classList.remove("theme-dark", "theme-gold");
    if (mode === "dark") {
      shell?.classList.add("theme-dark");
      keyLight.color.setHex(0xfff0d4);
      keyLight.intensity = 2.4;
      rimLight.color.setHex(0xe24c1b);
      rimLight.intensity = 1.6;
      hemi.intensity = 0.55;
      renderer.toneMappingExposure = 1.22;
      shadowFloor.material.opacity = 0.45;
    } else if (mode === "gold") {
      shell?.classList.add("theme-gold");
      keyLight.color.setHex(0xffe1a8);
      keyLight.intensity = 2.3;
      rimLight.color.setHex(0xffc966);
      rimLight.intensity = 1.25;
      hemi.intensity = 0.95;
      renderer.toneMappingExposure = 1.18;
      shadowFloor.material.opacity = 0.2;
    } else {
      keyLight.color.setHex(0xfff4e2);
      keyLight.intensity = 1.95;
      rimLight.color.setHex(0xff9254);
      rimLight.intensity = 0.95;
      hemi.intensity = 0.85;
      renderer.toneMappingExposure = 1.14;
      shadowFloor.material.opacity = 0.22;
    }
  }

  // Stop automated camera lerp if user starts dragging manually
  controls.addEventListener("start", () => {
    camAnim = null;
  });

  // Gentle Odama-style scroll-linked rotation boost
  let lastScrollY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (Math.abs(dy) < 120) {
        pivot.rotation.y += dy * 0.0022;
      }
    },
    { passive: true }
  );

  // Resize observer
  const ro = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
  ro.observe(container);

  // Render Loop
  let lastFrame = performance.now();
  let teleFrame = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    // Gentle floating levitation & entrance spring
    if (entranceT < 1) {
      entranceT = Math.min(1, entranceT + dt * 2.8);
      const ease = 1 - Math.pow(1 - entranceT, 3);
      pivot.scale.setScalar(0.84 + 0.16 * ease);
      pivot.rotation.y = -0.35 * (1 - ease);
    }
    pivot.position.y = Math.sin(now * 0.0014) * 0.035;

    if (camAnim) {
      const p = Math.min(1, (now - camAnim.startTime) / camAnim.duration);
      const e = 1 - Math.pow(1 - p, 4);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, e);
      controls.target.lerpVectors(camAnim.startTgt, camAnim.endTgt, e);
      if (p >= 1) camAnim = null;
    }

    controls.update();
    renderer.render(scene, camera);

    if (++teleFrame % 12 === 0 && hudTele) {
      const dist = camera.position.distanceTo(controls.target).toFixed(2);
      const az = Math.round(((controls.getAzimuthalAngle() * 180) / Math.PI + 360) % 360);
      hudTele.textContent = `360° PBR • ${az}° • ZOOM ${dist}m`;
    }
  }

  // Initial load + brief Odama ASCII loader progression
  let pct = 18;
  const loaderInt = setInterval(() => {
    pct = Math.min(100, pct + 28);
    if (loaderText) {
      loaderText.textContent = `/\\*\\/ WEAVING 3D PBR ${String(pct).padStart(2, "0")}%`;
    }
    if (pct >= 100) {
      clearInterval(loaderInt);
      setTimeout(() => loaderHud?.classList.add("is-done"), 260);
    }
  }, 90);

  loadBag(0);
  requestAnimationFrame(tick);

  // Wire toolbar buttons
  document.querySelectorAll("[data-cam-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cam-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyCameraPreset(btn.getAttribute("data-cam-preset"));
    });
  });

  document.querySelectorAll("[data-light-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-light-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyLighting(btn.getAttribute("data-light-mode"));
    });
  });

  const spinBtn = document.getElementById("od-btn-spin");
  spinBtn?.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
    spinBtn.classList.toggle("active", controls.autoRotate);
    spinBtn.setAttribute("aria-pressed", String(controls.autoRotate));
  });

  const wireBtn = document.getElementById("od-btn-wire");
  wireBtn?.addEventListener("click", () => {
    wireframeMode = !wireframeMode;
    wireBtn.classList.toggle("active", wireframeMode);
    wireBtn.setAttribute("aria-pressed", String(wireframeMode));
    if (pivot.children[0]) setWireframeOnGroup(pivot.children[0], wireframeMode);
  });

  const compareBtn = document.getElementById("od-btn-compare");
  const compareBox = document.getElementById("od-real-compare");
  compareBtn?.addEventListener("click", () => {
    const open = !compareBox?.classList.contains("is-open");
    compareBox?.classList.toggle("is-open", open);
    compareBtn.classList.toggle("active", open);
    compareBtn.setAttribute("aria-pressed", String(open));
  });

  return { loadBag, getActiveIndex: () => activeBagIndex };
}

/* ============================================================================
   5. Bag List & Live Spec Panel Renderer (Trilingual TH / EN / ZH)
   ============================================================================ */
let studioApi = null;

function renderBagList() {
  const host = document.getElementById("od-bag-list");
  if (!host) return;
  const l = getLang();
  const activeIdx = studioApi ? studioApi.getActiveIndex() : 0;

  host.innerHTML = BAG_CATALOG.map(
    (b, idx) => `
      <button
        type="button"
        class="od-bag-row ${idx === activeIdx ? "active" : ""}"
        role="tab"
        aria-selected="${idx === activeIdx}"
        data-bag-index="${idx}"
      >
        <span class="od-bag-idx">[${b.idx}]</span>
        <span>
          <span class="od-bag-name">${b.name[l] || b.name.th}</span>
          <span class="od-bag-sub">${b.sub[l] || b.sub.th}</span>
        </span>
        <span class="od-bag-dot" aria-hidden="true"></span>
      </button>
    `
  ).join("");

  host.querySelectorAll("[data-bag-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-bag-index"));
      studioApi?.loadBag(idx);
    });
  });
}

function updateBagListActive(activeIdx) {
  document.querySelectorAll("#od-bag-list .od-bag-row").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === activeIdx);
    btn.setAttribute("aria-selected", String(idx === activeIdx));
  });
}

function updateSpecPanel(index) {
  const b = BAG_CATALOG[index];
  if (!b) return;
  const l = getLang();

  const tagEl = document.getElementById("od-spec-tag");
  const titleEl = document.getElementById("od-spec-title");
  const descEl = document.getElementById("od-spec-desc");
  const metricsEl = document.getElementById("od-spec-metrics");
  const realImg = document.getElementById("od-real-compare-img");
  const realSrc = document.getElementById("od-real-compare-src");
  const realCap = document.getElementById("od-real-compare-title");

  if (tagEl) tagEl.textContent = b.tag[l] || b.tag.th;
  if (titleEl) titleEl.textContent = b.name[l] || b.name.th;
  if (descEl) descEl.textContent = b.desc[l] || b.desc.th;
  if (metricsEl) {
    metricsEl.innerHTML = b.metrics
      .map(
        (m) => `
        <div class="od-spec-metric">
          <small>${m.k[l] || m.k.th}</small>
          <strong>${m.v[l] || m.v.th}</strong>
        </div>
      `
      )
      .join("");
  }
  if (realImg) realImg.src = b.realPhoto;
  if (realSrc) realSrc.textContent = b.realSrc;
  if (realCap) realCap.textContent = b.realCaption[l] || b.realCaption.th;
}

/* ============================================================================
   6. Odama-Inspired Kinetic Effects:
      - ASCII Kicker Scramble
      - 4 Live Generative Halftone / Weave Canvas Cards
      - Blur-to-Sharp Quote Typewriter Reveal
   ============================================================================ */
function runAsciiScramble() {
  const el = document.getElementById("od-scramble-kicker");
  if (!el) return;
  const finalTxt = "/\\*\\/ PHANAT NIKHOM 3D CRAFT";
  const glyph = "/\\*#01:+=[]";
  let step = 0;
  const iv = setInterval(() => {
    step += 1;
    let out = "";
    for (let i = 0; i < finalTxt.length; i++) {
      out += i < step * 1.4 ? finalTxt[i] : glyph[(i + step * 3) % glyph.length];
    }
    el.textContent = out;
    if (step * 1.4 >= finalTxt.length) {
      el.textContent = finalTxt;
      clearInterval(iv);
    }
  }, 34);
}

function initHalftoneCards() {
  const canvases = Array.from(document.querySelectorAll("canvas[data-halftone]"));
  if (!canvases.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  canvases.forEach((cv) => {
    const mode = cv.getAttribute("data-halftone");
    const ctx = cv.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      cv.width = Math.max(200, Math.round(rect.width * dpr));
      cv.height = Math.max(120, Math.round(rect.height * dpr));
    };
    resize();
    window.addEventListener("resize", resize);

    let frame = 0;
    const draw = (t) => {
      const w = cv.width;
      const h = cv.height;
      ctx.clearRect(0, 0, w, h);
      const time = t * 0.0012;
      const gap = Math.round(14 * dpr);

      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const nx = x / w;
          const ny = y / h;
          let intensity = 0.2;
          let accent = false;

          if (mode === "bamboo") {
            const culm = Math.sin((nx * 14 + Math.sin(ny * 3 + time) * 0.45) * Math.PI);
            const node = Math.abs((ny * 3 + 0.15) % 1 - 0.5) < 0.06;
            intensity = Math.max(0.08, culm * 0.55 + 0.42);
            accent = node && culm > 0.3;
          } else if (mode === "strips") {
            const diag = Math.sin((nx * 18 + ny * 18 + time * 1.6) * Math.PI * 0.5);
            intensity = Math.abs(diag) * 0.72 + 0.15;
            accent = ((Math.floor(x / gap) + Math.floor(y / gap)) % 5) === 0;
          } else if (mode === "neem") {
            const d = Math.hypot(nx - 0.5, ny - 0.5);
            const wave = Math.sin(d * 22 - time * 2.4);
            intensity = wave * 0.45 + 0.5;
            accent = wave > 0.72;
          } else {
            // Pikul hexagonal star pulse
            const hex =
              Math.cos((nx - 0.5) * 20) * Math.cos((ny - 0.5) * 20) +
              Math.cos(((nx - 0.5) * 0.5 + (ny - 0.5) * 0.866) * 20);
            intensity = Math.max(0.1, (hex + 1.4) * 0.34 + Math.sin(time * 2) * 0.08);
            accent = hex > 0.85;
          }

          const r = Math.max(1.2, intensity * gap * 0.42);
          ctx.fillStyle = accent ? "#e24c1b" : "#1a1816";
          ctx.globalAlpha = accent ? 0.92 : 0.72;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduced && frame < 100000) {
        frame++;
        requestAnimationFrame(draw);
      }
    };
    requestAnimationFrame(draw);
  });
}

function renderBlurQuote() {
  const qEl = document.getElementById("od-blur-quote");
  if (!qEl) return;
  const l = getLang();
  const txt =
    (l === "zh" && qEl.dataset.quoteZh) ||
    (l === "en" && qEl.dataset.quoteEn) ||
    qEl.dataset.quoteTh ||
    qEl.textContent;

  const chunks = txt.split(/\s+/).filter(Boolean);
  qEl.innerHTML =
    chunks
      .map((w, i) => `<span class="od-blur-word" style="transition-delay:${Math.min(i * 42, 950)}ms">${w}</span>`)
      .join(" ") + `<span class="od-cursor-block" aria-hidden="true"></span>`;

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            qEl.classList.add("is-sharp");
            obs.unobserve(qEl);
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(qEl);
  } else {
    qEl.classList.add("is-sharp");
  }
}

/* ============================================================================
   7. Universal Left Slide-Out Brand Drawer & Language Wiring
   ============================================================================ */
function initHeader() {
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("menu-toggle");
  const brandBtn = document.getElementById("brand-menu-trigger");
  const navList = document.getElementById("primary-nav");
  const backdrop = document.getElementById("nav-backdrop");

  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenuOpen = (open) => {
    if (!navList) return;
    navList.classList.toggle("is-open", open);
    brandBtn?.classList.toggle("is-menu-open", open);
    menuBtn?.setAttribute("aria-expanded", String(open));
    brandBtn?.setAttribute("aria-expanded", String(open));
    if (backdrop) backdrop.hidden = !open;
    document.body.classList.toggle("nav-drawer-open", open);
  };

  const toggleMenu = () => setMenuOpen(!navList?.classList.contains("is-open"));

  menuBtn?.addEventListener("click", toggleMenu);
  brandBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    toggleMenu();
  });
  navList?.querySelectorAll("[data-close-nav]").forEach((btn) => {
    btn.addEventListener("click", () => setMenuOpen(false));
  });
  backdrop?.addEventListener("click", () => setMenuOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navList?.classList.contains("is-open")) setMenuOpen(false);
  });
  navList?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
}

/* Boot */
window.PHANAT_I18N?.init();
initHeader();
renderBagList();
studioApi = init3DStudio();
runAsciiScramble();
initHalftoneCards();
renderBlurQuote();

window.PHANAT_I18N?.onChange(() => {
  renderBagList();
  updateSpecPanel(studioApi ? studioApi.getActiveIndex() : 0);
  renderBlurQuote();
});

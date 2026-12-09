// SUSUNFILM Studio — 蘇珊日常專屬範本庫與品牌印章／底片元件生成器。
// 所有範本與元件皆使用標準 ALIGN Core Block schema，完全可移動、改字、吸附、匯出高解析 PNG。

import type { Block, Project, TextBlock, MediaBlock, ShapeBlock } from "./core/schema";

export interface SusunTemplateMeta {
  id: string;
  key: string;          // 對應 #sample 下拉值 "susun:<id>"
  name: string;
  tag: string;
  desc: string;
  ratioLabel: string;
  pageCount: number;
  /** 首頁卡片的迷你預覽配色（底色、字色、頁縮圖背景色列） */
  previewBg: string;
  previewInk: string;
  previewAccent: string;
  miniPages: string[];
  build: (newId: () => string) => Project;
}

export interface SusunSnippet {
  id: string;
  label: string;
  sub: string;
  icon: string;
  create: (p: Project, pageIdx: number, topZ: number, newId: () => string) => Block[];
}

function isoNow(): string {
  return new Date().toISOString().replace(/\.\d+Z$/, "Z");
}

function todayDots(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

function todayQuartz(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `'${yy} ${m} ${day}`;
}

function mkText(
  id: string, z: number, x: number, y: number, w: number, h: number,
  t: Partial<TextBlock> & { text: string },
): Block {
  return {
    id, zIndex: z, locked: false, opacity: 1, rotation: 0,
    frame: { x, y, w, h },
    content: {
      type: "text",
      text: {
        alignment: "leading",
        fontSize: 32,
        fontWeightValue: 2,
        colorHex: "1E1C1A",
        lineHeightMultiple: 1.45,
        inkX: true,
        hugWidth: true,
        ...t,
      },
    },
  };
}

function mkPhotoSlot(
  id: string, z: number, x: number, y: number, w: number, h: number,
  m: Partial<MediaBlock> = {},
): Block {
  return {
    id, zIndex: z, locked: false, opacity: 1, rotation: 0,
    frame: { x, y, w, h },
    content: {
      type: "image",
      media: {
        assetFileName: "",
        cropRect: { x: 0, y: 0, w: 1, h: 1 },
        ...m,
      },
    },
  };
}

function mkShape(
  id: string, z: number, x: number, y: number, w: number, h: number,
  s: ShapeBlock, opacity = 1,
): Block {
  return {
    id, zIndex: z, locked: false, opacity, rotation: 0,
    frame: { x, y, w, h },
    content: { type: "shape", shape: s },
  };
}

// ── 1. 《蘇珊日常》在地慢步 5 頁跨頁輪播（4:5）──────────────────────────────

function buildDailyWalk(newId: () => string): Project {
  const W = 1080, H = 1350;
  const now = isoNow();
  const blocks: Block[] = [];
  let z = 1;

  // 頁 1（index 0）：封面＋跨頁主圖起點
  blocks.push(
    mkText(newId(), z++, 72, 76, 520, 32, {
      text: "SUSUNFILM · 蘇珊日常", fontName: "FiraCode-Regular", fontSize: 22, fontWeightValue: 1,
      colorHex: "756E64", kerningEm: 0.22, manualWidth: 520,
    }),
    mkText(newId(), z++, 780, 76, 228, 32, {
      text: "NO. 01 / 05", alignment: "trailing", fontName: "FiraCode-Regular", fontSize: 22, fontWeightValue: 1,
      colorHex: "B85A3A", kerningEm: 0.16, manualWidth: 228,
    }),
    mkShape(newId(), z++, 72, 122, 936, 4, { kind: "line", colorHex: "D8D0C2", lineWidth: 2 }),
    // 跨頁主圖（橫跨第 1 頁右側到第 2 頁左側！）
    mkPhotoSlot(newId(), z++, 72, 180, 1480, 760, { maskCornerRadius: 0.015 }),
    mkText(newId(), z++, 72, 984, 920, 96, {
      text: "慢步南國的午後光影", fontName: "GenYoMin2TC-R", fontSize: 64, fontWeightValue: 3,
      colorHex: "1E1C1A", kerningEm: 0.12, manualWidth: 920,
    }),
    mkText(newId(), z++, 72, 1088, 760, 110, {
      text: "把日常走慢一點，光線會在老屋轉角與樹影間留下溫柔的記號。\n點擊上方空白相框，置入你們這趟旅程的主視覺照片。",
      fontName: "NotoSerifTC-Regular", fontSize: 26, fontWeightValue: 1,
      colorHex: "5C554C", lineHeightMultiple: 1.7, manualWidth: 760,
    }),
    mkText(newId(), z++, 72, 1252, 540, 28, {
      text: `${todayDots()} · TAIWAN WALKING NOTES`, fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "8A8277", kerningEm: 0.14, manualWidth: 540,
    }),
    mkText(newId(), z++, 740, 1252, 268, 28, {
      text: "SWIPE →", alignment: "trailing", fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "B85A3A", kerningEm: 0.18, manualWidth: 268,
    }),
  );

  // 頁 2（index 1）：深炭暗房頁＋接續跨頁圖＋直書詩意隨筆
  const p2 = W * 1;
  blocks.push(
    mkText(newId(), z++, p2 + 72, 76, 540, 32, {
      text: "FRAME 02 · LIGHT & SHADOW", fontName: "FiraCode-Regular", fontSize: 20, fontWeightValue: 1,
      colorHex: "9E978D", kerningEm: 0.2, manualWidth: 540,
    }),
    mkText(newId(), z++, p2 + 548, 200, 440, 740, {
      text: "行慢淡薄仔，\n才看會著日常裡的光。",
      fontName: "GenYoMin2TC-R", fontSize: 44, fontWeightValue: 2,
      colorHex: "F2EEE6", vertical: true, kerningEm: 0.18, lineHeightMultiple: 1.8,
      manualHeight: 720,
    }),
    mkText(newId(), z++, p2 + 72, 996, 620, 160, {
      text: "「左邊的照片刻意橫跨第 1 與第 2 頁，IG 滑動時畫面會自然延伸進深色暗房，讓情緒慢慢沉澱下來。」",
      fontName: "NotoSerifTC-Regular", fontSize: 26, fontWeightValue: 1,
      colorHex: "CFC9BE", lineHeightMultiple: 1.75, manualWidth: 620,
    }),
    mkText(newId(), z++, p2 + 72, 1248, 520, 28, {
      text: "35mm · f/1.4 · ISO 400 · @SueRaph", fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "D67A56", kerningEm: 0.12, manualWidth: 520,
    }),
  );

  // 頁 3（index 2）：雙圖節奏頁（上下錯落）
  const p3 = W * 2;
  blocks.push(
    mkText(newId(), z++, p3 + 72, 76, 520, 32, {
      text: "03 / 05 · TWO MOMENTS", fontName: "FiraCode-Regular", fontSize: 20,
      colorHex: "756E64", kerningEm: 0.2, manualWidth: 520,
    }),
    mkPhotoSlot(newId(), z++, p3 + 72, 148, 620, 520, { maskCornerRadius: 0.015 }),
    mkPhotoSlot(newId(), z++, p3 + 388, 610, 620, 560, {
      maskCornerRadius: 0.015, strokeHex: "F6F3EC", strokeWidth: 0.02,
    }),
    mkText(newId(), z++, p3 + 728, 174, 280, 360, {
      text: "午後三點半，\n風從巷口吹進來。\n\n小蘇拿著相機走在前面，\n小珊記下招牌與顏色。",
      fontName: "NotoSerifTC-Regular", fontSize: 24, fontWeightValue: 1,
      colorHex: "4B453E", lineHeightMultiple: 1.85, manualWidth: 280,
    }),
    mkText(newId(), z++, p3 + 72, 1236, 460, 28, {
      text: "SUSUNFILM DAILY ARCHIVE", fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "8A8277", kerningEm: 0.16, manualWidth: 460,
    }),
  );

  // 頁 4（index 3）：寬幅靜物與跨頁文字條
  const p4 = W * 3;
  blocks.push(
    mkPhotoSlot(newId(), z++, p4 + 72, 140, 936, 680, { filterKey: "c3" }),
    mkText(newId(), z++, p4 + 72, 864, 936, 72, {
      text: "Slow Afternoon in Taiwan", fontName: "PlayfairDisplayRoman-Regular", fontSize: 54, fontWeightValue: 2,
      colorHex: "1E1C1A", kerningEm: 0.04, manualWidth: 936,
    }),
    mkText(newId(), z++, p4 + 72, 956, 860, 200, {
      text: "這格相框已預設套上「底片顆粒」濾鏡，放進數位照片也會帶有溫潤的銀鹽質感。可隨時在右側檢視器調整曝光、色溫，或替換成撕紙邊緣。",
      fontName: "NotoSerifTC-Regular", fontSize: 27, fontWeightValue: 1,
      colorHex: "524C44", lineHeightMultiple: 1.75, manualWidth: 860,
    }),
    mkText(newId(), z++, p4 + 72, 1236, 420, 28, {
      text: "04 / 05 · FILM GRAIN PRESET", fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "B85A3A", kerningEm: 0.14, manualWidth: 420,
    }),
  );

  // 頁 5（index 4）：品牌收尾署名頁
  const p5 = W * 4;
  blocks.push(
    mkPhotoSlot(newId(), z++, p5 + 240, 220, 600, 560, { maskCornerRadius: 0.02 }),
    mkShape(newId(), z++, p5 + 460, 842, 160, 4, { kind: "line", colorHex: "B85A3A", lineWidth: 3 }),
    mkText(newId(), z++, p5 + 140, 886, 800, 68, {
      text: "SUSUNFILM", alignment: "center", fontName: "PlayfairDisplayRoman-Regular",
      fontSize: 52, fontWeightValue: 2, colorHex: "1E1C1A", kerningEm: 0.24, manualWidth: 800,
    }),
    mkText(newId(), z++, p5 + 140, 966, 800, 48, {
      text: "蘇 珊 日 常　·　台 灣 生 活 與 影 像 紀 實", alignment: "center",
      fontName: "GenYoMin2TC-R", fontSize: 26, fontWeightValue: 1,
      colorHex: "6B645A", kerningEm: 0.16, manualWidth: 800,
    }),
    mkText(newId(), z++, p5 + 140, 1054, 800, 36, {
      text: "YouTube / IG  @SueRaph   ·   小蘇 攝影 ／ 小珊 設計", alignment: "center",
      fontName: "FiraCode-Regular", fontSize: 20, fontWeightValue: 1,
      colorHex: "8A8277", kerningEm: 0.08, manualWidth: 800,
    }),
  );

  return {
    id: newId(),
    name: "蘇珊日常・在地慢步（5頁）",
    createdAt: now, updatedAt: now,
    canvasWidth: W, pageHeight: H, pageCount: 5,
    guidesX: [72, 540, 1008],
    guidesY: [76, 1252],
    paperKey: "c4",
    pageBackgroundHex: { "0": "F6F3EC", "1": "181715", "2": "F6F3EC", "3": "EDE7DA", "4": "F6F3EC" },
    blocks,
  };
}

// ── 2. 《蘇珊紀錄》婚禮與人像精選（5 頁跨頁，4:5）──────────────────────────

function buildWeddingRecord(newId: () => string): Project {
  const W = 1080, H = 1350;
  const now = isoNow();
  const blocks: Block[] = [];
  let z = 1;

  // 頁 1：極簡婚禮封面
  blocks.push(
    mkText(newId(), z++, 90, 88, 900, 32, {
      text: "SUSUNFILM ARCHIVE  ·  蘇 珊 紀 錄", alignment: "center",
      fontName: "FiraCode-Regular", fontSize: 20, colorHex: "7D756B", kerningEm: 0.24, manualWidth: 900,
    }),
    mkPhotoSlot(newId(), z++, 135, 172, 810, 820, { maskCornerRadius: 0.01 }),
    mkText(newId(), z++, 90, 1034, 900, 82, {
      text: "A Quiet Promise", alignment: "center",
      fontName: "PlayfairDisplayRoman-Regular", fontSize: 64, fontWeightValue: 1,
      colorHex: "1E1C1A", kerningEm: 0.08, manualWidth: 900,
    }),
    mkText(newId(), z++, 90, 1134, 900, 44, {
      text: "婚禮紀實與動態影像精選　·　2026", alignment: "center",
      fontName: "GenYoMin2TC-R", fontSize: 26, fontWeightValue: 1,
      colorHex: "6E665C", kerningEm: 0.16, manualWidth: 900,
    }),
  );

  // 頁 2 & 頁 3：跨頁電影感寬幅婚禮合照＋左右細節小圖
  const p2 = W * 1, p3 = W * 2;
  blocks.push(
    mkPhotoSlot(newId(), z++, p2 + 90, 210, 1740, 740),
    mkText(newId(), z++, p2 + 90, 102, 540, 36, {
      text: "CHAPTER I  ·  THE CEREMONY", fontName: "FiraCode-Regular", fontSize: 20,
      colorHex: "8A8277", kerningEm: 0.2, manualWidth: 540,
    }),
    mkText(newId(), z++, p2 + 90, 996, 760, 160, {
      text: "那些眼神交會與微小的手勢，\n往往比宏大的宣言更值得被留存。",
      fontName: "GenYoMin2TC-R", fontSize: 34, fontWeightValue: 1,
      colorHex: "2A2622", lineHeightMultiple: 1.85, kerningEm: 0.1, manualWidth: 760,
    }),
    mkText(newId(), z++, p3 + 90, 1004, 860, 120, {
      text: "橫跨第 2 與第 3 頁的寬幅影像槽，最適合放置婚禮進場、捧花交換或逆光背影的 3:2 橫式底片感作品。",
      fontName: "NotoSerifTC-Regular", fontSize: 25, fontWeightValue: 1,
      colorHex: "6B6359", lineHeightMultiple: 1.75, manualWidth: 860,
    }),
    mkText(newId(), z++, p3 + 680, 1244, 310, 28, {
      text: "SUSUNFILM WEDDING", alignment: "trailing", fontName: "FiraCode-Regular", fontSize: 18,
      colorHex: "9B9286", kerningEm: 0.16, manualWidth: 310,
    }),
  );

  // 頁 4：三格細節拼貼
  const p4 = W * 3;
  blocks.push(
    mkPhotoSlot(newId(), z++, p4 + 80, 110, 444, 540),
    mkPhotoSlot(newId(), z++, p4 + 556, 110, 444, 540),
    mkPhotoSlot(newId(), z++, p4 + 80, 682, 920, 490),
    mkText(newId(), z++, p4 + 80, 1216, 920, 36, {
      text: "DETAILS & MOMENTS  ·  04 / 05", alignment: "center",
      fontName: "FiraCode-Regular", fontSize: 19, colorHex: "7D756B", kerningEm: 0.22, manualWidth: 920,
    }),
  );

  // 頁 5：深色落款交付頁
  const p5 = W * 4;
  blocks.push(
    mkText(newId(), z++, p5 + 120, 420, 840, 74, {
      text: "SUSUNFILM", alignment: "center", fontName: "PlayfairDisplayRoman-Regular",
      fontSize: 58, fontWeightValue: 1, colorHex: "F6F3EC", kerningEm: 0.28, manualWidth: 840,
    }),
    mkShape(newId(), z++, p5 + 470, 526, 140, 4, { kind: "line", colorHex: "D67A56", lineWidth: 2 }),
    mkText(newId(), z++, p5 + 120, 574, 840, 110, {
      text: "蘇 珊 紀 錄\nWEDDING FILM & PHOTOGRAPHY", alignment: "center",
      fontName: "GenYoMin2TC-R", fontSize: 28, fontWeightValue: 1,
      colorHex: "CFC8BC", lineHeightMultiple: 1.9, kerningEm: 0.2, manualWidth: 840,
    }),
    mkText(newId(), z++, p5 + 120, 1160, 840, 40, {
      text: "CINEMATOGRAPHY BY 小蘇   ·   ART DIRECTION BY 小珊", alignment: "center",
      fontName: "FiraCode-Regular", fontSize: 18, colorHex: "8E867C", kerningEm: 0.14, manualWidth: 840,
    }),
  );

  return {
    id: newId(),
    name: "蘇珊紀錄・婚禮精選（5頁）",
    createdAt: now, updatedAt: now,
    canvasWidth: W, pageHeight: H, pageCount: 5,
    guidesX: [90, 540, 990],
    guidesY: [88, 1244],
    paperKey: "c4",
    pageBackgroundHex: { "0": "FBF9F4", "1": "EDE7DA", "2": "EDE7DA", "3": "FBF9F4", "4": "1C1B19" },
    blocks,
  };
}

// ── 3. 走讀小誌・感官明信片（4 頁，3:4 手抄紙質感）────────────────────────

function buildZinePostcard(newId: () => string): Project {
  const W = 1080, H = 1440;
  const now = isoNow();
  const blocks: Block[] = [];
  let z = 1;

  // 頁 1：小誌封面
  blocks.push(
    mkShape(newId(), z++, 76, 84, 156, 54, { kind: "rectangle", colorHex: "B85A3A", cornerRadius: 0.14 }),
    mkText(newId(), z++, 76, 97, 156, 30, {
      text: "創刊季刊", alignment: "center", fontName: "GenYoMin2TC-R", fontSize: 24, fontWeightValue: 3,
      colorHex: "FBF9F4", kerningEm: 0.16, manualWidth: 156,
    }),
    mkText(newId(), z++, 260, 96, 740, 34, {
      text: "ISSUE 01  ·  SENSORY PHOTO WALK", alignment: "trailing",
      fontName: "FiraCode-Regular", fontSize: 20, colorHex: "6E665C", kerningEm: 0.16, manualWidth: 740,
    }),
    mkPhotoSlot(newId(), z++, 76, 186, 928, 720, { tornStyle: "tear", tornAmt: 0.045, tornSeed: 7 }),
    mkText(newId(), z++, 76, 956, 928, 92, {
      text: "行慢淡薄仔，才看會著。", fontName: "GenYoMin2TC-R", fontSize: 64, fontWeightValue: 3,
      colorHex: "1E1C1A", kerningEm: 0.08, manualWidth: 928,
    }),
    mkText(newId(), z++, 76, 1072, 860, 140, {
      text: "換一雙新的眼睛看地方：光熱、聲廟埕、色老屋、味市場。\n把散步時撿回來的光影，排成一頁紙本小誌與明信片。",
      fontName: "NotoSerifTC-Regular", fontSize: 26, fontWeightValue: 1,
      colorHex: "554E45", lineHeightMultiple: 1.8, manualWidth: 860,
    }),
    mkText(newId(), z++, 76, 1344, 928, 30, {
      text: "SUSUNFILM 蘇珊日常  ·  台灣感官攝影走讀", fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "8A8277", kerningEm: 0.14, manualWidth: 928,
    }),
  );

  // 頁 2：明信片正面（經典白邊明信片）
  const p2 = W * 1;
  blocks.push(
    mkShape(newId(), z++, p2 + 64, 140, 952, 1160, { kind: "rectangle", colorHex: "FFFFFF", cornerRadius: 0.008 }),
    mkPhotoSlot(newId(), z++, p2 + 104, 180, 872, 820),
    mkText(newId(), z++, p2 + 104, 1042, 560, 56, {
      text: "01 光・熱　傍晚老街", fontName: "GenYoMin2TC-R", fontSize: 38, fontWeightValue: 2,
      colorHex: "1E1C1A", kerningEm: 0.1, manualWidth: 560,
    }),
    mkText(newId(), z++, p2 + 104, 1114, 620, 80, {
      text: "22°45'N 120°18'E  ·  16:40 GOLDEN HOUR\n橋仔頭糖廠與老屋磚牆之間",
      fontName: "FiraCode-Regular", fontSize: 19, colorHex: "766F66", lineHeightMultiple: 1.7, manualWidth: 620,
    }),
    mkShape(newId(), z++, p2 + 836, 1068, 128, 128, { kind: "ellipse", colorHex: "B85A3A" }, 0.14),
    mkText(newId(), z++, p2 + 840, 1110, 120, 48, {
      text: "蘇珊\n走讀", alignment: "center", fontName: "GenYoMin2TC-R", fontSize: 22, fontWeightValue: 3,
      colorHex: "B85A3A", lineHeightMultiple: 1.2, manualWidth: 120,
    }),
  );

  // 頁 3：直書隨筆＋側圖
  const p3 = W * 2;
  blocks.push(
    mkPhotoSlot(newId(), z++, p3 + 76, 120, 580, 1180, { filterKey: "c4" }),
    mkText(newId(), z++, p3 + 724, 140, 280, 920, {
      text: "我們總是以為熟悉的地方沒有風景，直到把腳步放慢，聽見廟埕廣播與風吹過鳳凰木的聲音。",
      fontName: "GenYoMin2TC-R", fontSize: 36, fontWeightValue: 1,
      colorHex: "2A2622", vertical: true, kerningEm: 0.16, lineHeightMultiple: 1.9,
      manualHeight: 900,
    }),
    mkText(newId(), z++, p3 + 700, 1244, 304, 56, {
      text: "FIELD NOTE · 03", alignment: "trailing", fontName: "FiraCode-Regular", fontSize: 19,
      colorHex: "526A56", kerningEm: 0.16, manualWidth: 304,
    }),
  );

  // 頁 4：場次資訊／集章頁
  const p4 = W * 3;
  blocks.push(
    mkText(newId(), z++, p4 + 84, 130, 912, 40, {
      text: "WORKSHOP & ZINE NOTES", fontName: "FiraCode-Regular", fontSize: 21,
      colorHex: "526A56", kerningEm: 0.24, manualWidth: 912,
    }),
    mkText(newId(), z++, p4 + 84, 200, 912, 84, {
      text: "這一季，一起慢走拍照。", fontName: "GenYoMin2TC-R", fontSize: 56, fontWeightValue: 3,
      colorHex: "1E1C1A", kerningEm: 0.1, manualWidth: 912,
    }),
    mkShape(newId(), z++, p4 + 84, 316, 912, 4, { kind: "line", colorHex: "C9C0B0", lineWidth: 2 }),
    mkText(newId(), z++, p4 + 84, 368, 912, 460, {
      text: "01｜光・熱　傍晚散步與逆光街拍\n02｜聲・廟埕　聽見聲音再按下快門\n03｜色・老屋　收集老街的紅磚與鐵窗花\n04｜味・市場　早市人情與光線紀實\n05｜展・放映　動態明信片與創刊小誌發表",
      fontName: "NotoSerifTC-Regular", fontSize: 30, fontWeightValue: 2,
      colorHex: "332F2A", lineHeightMultiple: 2.1, manualWidth: 912,
    }),
    mkPhotoSlot(newId(), z++, p4 + 84, 886, 912, 360, { maskCornerRadius: 0.015 }),
    mkText(newId(), z++, p4 + 84, 1320, 912, 34, {
      text: "SUSUNFILM 蘇珊日常  ·  @SueRaph", alignment: "center",
      fontName: "FiraCode-Regular", fontSize: 20, colorHex: "766F66", kerningEm: 0.18, manualWidth: 912,
    }),
  );

  return {
    id: newId(),
    name: "走讀小誌・感官明信片（4頁）",
    createdAt: now, updatedAt: now,
    canvasWidth: W, pageHeight: H, pageCount: 4,
    guidesX: [76, 540, 1004],
    guidesY: [84, 1344],
    paperKey: "h1",
    pageBackgroundHex: { "0": "EDE7DA", "1": "DCE2DA", "2": "F6F3EC", "3": "EDE7DA" },
    blocks,
  };
}

// ── 4. 35mm 底片分鏡長條（4 頁，4:5 暗房底片黑）────────────────────────────

function buildFilmContact(newId: () => string): Project {
  const W = 1080, H = 1350;
  const now = isoNow();
  const blocks: Block[] = [];
  let z = 1;

  // 為每頁加上上下 35mm 齒孔與片緣編號
  for (let p = 0; p < 4; p++) {
    const ox = p * W;
    // 上下底片齒孔（每頁 8 格）
    for (let i = 0; i < 8; i++) {
      const hx = ox + 36 + i * 134;
      blocks.push(
        mkShape(newId(), z++, hx, 32, 68, 42, { kind: "rectangle", colorHex: "2A2825", cornerRadius: 0.22 }),
        mkShape(newId(), z++, hx, H - 74, 68, 42, { kind: "rectangle", colorHex: "2A2825", cornerRadius: 0.22 }),
      );
    }
    blocks.push(
      mkText(newId(), z++, ox + 48, 92, 560, 26, {
        text: `SUSUNFILM 400   ·   35MM   ·   ${String(p + 1).padStart(2, "0")}A`,
        fontName: "FiraCode-Regular", fontSize: 18, fontWeightValue: 2,
        colorHex: "D67A56", kerningEm: 0.22, manualWidth: 560,
      }),
      mkText(newId(), z++, ox + 640, H - 118, 392, 26, {
        text: `▲ ${p + 1}A   @SUERAPH`, alignment: "trailing",
        fontName: "FiraCode-Regular", fontSize: 18, fontWeightValue: 2,
        colorHex: "C98A4B", kerningEm: 0.18, manualWidth: 392,
      }),
    );
  }

  // 頁 1：主圖＋石英橘紅日期戳
  blocks.push(
    mkPhotoSlot(newId(), z++, 64, 152, 952, 820, { filterKey: "c3" }),
    mkText(newId(), z++, 650, 906, 336, 40, {
      text: todayQuartz(), alignment: "trailing", fontName: "FiraCode-Regular",
      fontSize: 30, fontWeightValue: 3, colorHex: "F0733C", kerningEm: 0.18, manualWidth: 336,
    }),
    mkText(newId(), z++, 64, 1018, 952, 64, {
      text: "ROLL #04  —  週末底片紀實", fontName: "GenYoMin2TC-R", fontSize: 44, fontWeightValue: 2,
      colorHex: "F2EEE6", kerningEm: 0.12, manualWidth: 952,
    }),
    mkText(newId(), z++, 64, 1098, 952, 84, {
      text: "點擊每格暗房底片框即可置入照片，並預套銀鹽微顆粒質感。",
      fontName: "NotoSerifTC-Regular", fontSize: 24, fontWeightValue: 1,
      colorHex: "9E978D", lineHeightMultiple: 1.7, manualWidth: 952,
    }),
  );

  // 頁 2 & 頁 3：超寬幅電影跨頁分鏡（橫跨頁 2 與頁 3！）
  blocks.push(
    mkPhotoSlot(newId(), z++, W * 1 + 64, 214, 2032, 840, { filterKey: "c3" }),
    mkText(newId(), z++, W * 1 + 64, 1094, 900, 74, {
      text: "PANORAMA CUT  ·  跨頁寬銀幕分鏡（2.39:1 視覺節奏）",
      fontName: "NotoSerifTC-Regular", fontSize: 26, fontWeightValue: 1,
      colorHex: "CFC8BC", kerningEm: 0.1, manualWidth: 900,
    }),
    mkText(newId(), z++, W * 2 + 64, 1094, 920, 74, {
      text: "左右滑動無縫銜接一整格電影寬幅畫面，把旅途中的海景或街道一次展開。",
      fontName: "NotoSerifTC-Regular", fontSize: 26, fontWeightValue: 1,
      colorHex: "9E978D", lineHeightMultiple: 1.6, manualWidth: 920,
    }),
  );

  // 頁 4：雙格直式分鏡＋署名
  const p4 = W * 3;
  blocks.push(
    mkPhotoSlot(newId(), z++, p4 + 64, 152, 460, 720, { filterKey: "c3" }),
    mkPhotoSlot(newId(), z++, p4 + 556, 152, 460, 720, { filterKey: "c3" }),
    mkText(newId(), z++, p4 + 64, 928, 952, 72, {
      text: "END OF ROLL  ·  SUSUNFILM", alignment: "center",
      fontName: "PlayfairDisplayRoman-Regular", fontSize: 40, fontWeightValue: 2,
      colorHex: "F2EEE6", kerningEm: 0.2, manualWidth: 952,
    }),
    mkText(newId(), z++, p4 + 64, 1018, 952, 42, {
      text: "蘇珊日常  ·  @SueRaph  ·  下次見", alignment: "center",
      fontName: "GenYoMin2TC-R", fontSize: 25, fontWeightValue: 1,
      colorHex: "9E978D", kerningEm: 0.16, manualWidth: 952,
    }),
  );

  return {
    id: newId(),
    name: "35mm 底片分鏡長條（4頁）",
    createdAt: now, updatedAt: now,
    canvasWidth: W, pageHeight: H, pageCount: 4,
    guidesX: [64, 540, 1016],
    guidesY: [152, 1180],
    paperKey: "c3",
    pageBackgroundHex: { "0": "141312", "1": "141312", "2": "141312", "3": "141312" },
    blocks,
  };
}

// ── 5. YouTube Vlog 電影感封面＆章節卡（16:9 橫式 2 頁）────────────────────

function buildYoutubeCover(newId: () => string): Project {
  const W = 1920, H = 1080;
  const now = isoNow();
  const blocks: Block[] = [];
  let z = 1;

  // 頁 1：16:9 YouTube Vlog 縮圖封面
  blocks.push(
    mkPhotoSlot(newId(), z++, 0, 0, 1920, 1080),
    // 左側柔暗字底襯托，確保文字在照片上清楚可讀
    mkShape(newId(), z++, 84, 72, 290, 56, { kind: "rectangle", colorHex: "1E1C1A", cornerRadius: 0.45 }, 0.78),
    mkText(newId(), z++, 84, 85, 290, 32, {
      text: "SUSUNFILM VLOG", alignment: "center", fontName: "FiraCode-Regular",
      fontSize: 22, fontWeightValue: 2, colorHex: "F6F3EC", kerningEm: 0.16, manualWidth: 290,
    }),
    mkShape(newId(), z++, 84, 650, 1280, 340, { kind: "rectangle", colorHex: "141312", cornerRadius: 0.04 }, 0.64),
    mkText(newId(), z++, 126, 694, 1200, 96, {
      text: "慢步高雄美濃｜一日底片散步", fontName: "GenYoMin2TC-R", fontSize: 66, fontWeightValue: 4,
      colorHex: "FBF9F4", kerningEm: 0.06, manualWidth: 1200,
    }),
    mkText(newId(), z++, 126, 814, 1140, 56, {
      text: "老屋、客家小點與午後金色光線　·　蘇珊日常 EP.24",
      fontName: "NotoSerifTC-Regular", fontSize: 32, fontWeightValue: 2,
      colorHex: "E6D8C5", kerningEm: 0.08, manualWidth: 1140,
    }),
    mkText(newId(), z++, 126, 902, 760, 34, {
      text: "YOUTUBE  @SUERAPH   ·   4K CINEMATIC WALK",
      fontName: "FiraCode-Regular", fontSize: 22, colorHex: "D67A56", kerningEm: 0.16, manualWidth: 760,
    }),
  );

  // 頁 2：影片內片頭／章節過場字卡（可勾選「透明背景」或直接匯出 2× 4K PNG 進 DaVinci Resolve！）
  const p2 = W * 1;
  blocks.push(
    mkShape(newId(), z++, p2, 0, W, 118, { kind: "rectangle", colorHex: "0C0B0A" }),
    mkShape(newId(), z++, p2, H - 118, W, 118, { kind: "rectangle", colorHex: "0C0B0A" }),
    mkText(newId(), z++, p2 + 260, 356, 1400, 38, {
      text: "CHAPTER  01   ·   AFTERNOON LIGHT", alignment: "center",
      fontName: "FiraCode-Regular", fontSize: 26, colorHex: "D67A56", kerningEm: 0.28, manualWidth: 1400,
    }),
    mkText(newId(), z++, p2 + 260, 444, 1400, 120, {
      text: "把日常走慢一點，光就會停下來。", alignment: "center",
      fontName: "GenYoMin2TC-R", fontSize: 76, fontWeightValue: 2,
      colorHex: "F6F3EC", kerningEm: 0.14, manualWidth: 1400,
    }),
    mkShape(newId(), z++, p2 + 880, 616, 160, 4, { kind: "line", colorHex: "6E665C", lineWidth: 2 }),
    mkText(newId(), z++, p2 + 260, 662, 1400, 44, {
      text: "SUSUNFILM 蘇珊日常  ·  可在匯出時勾選「透明背景」直進剪輯軟體疊字", alignment: "center",
      fontName: "NotoSerifTC-Regular", fontSize: 26, fontWeightValue: 1,
      colorHex: "9E978D", kerningEm: 0.08, manualWidth: 1400,
    }),
  );

  return {
    id: newId(),
    name: "YouTube Vlog 封面字卡（16:9）",
    createdAt: now, updatedAt: now,
    canvasWidth: W, pageHeight: H, pageCount: 2,
    guidesX: [84, 960, 1836],
    guidesY: [72, 1008],
    pageBackgroundHex: { "0": "1C1A17", "1": "161513" },
    blocks,
  };
}

// ── 0. @SUSUNFILM 旅遊紀實 10 頁輪播（五色沼實拍同款・4:5）────────────────────

function buildTohokuTravel(newId: () => string): Project {
  const W = 1080, H = 1350;
  const now = isoNow();
  const blocks: Block[] = [];
  let z = 1;

  // 頁 1：滿版封面＋霧紫篇名膠囊＋超大螢光萊姆綠英文地名＋散落括號微標籤
  blocks.push(
    mkPhotoSlot(newId(), z++, 0, 0, W, H),
    mkText(newId(), z++, 112, 214, 200, 32, {
      text: "(trip)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", kerningEm: 0.04, manualWidth: 200,
    }),
    mkText(newId(), z++, 790, 520, 200, 32, {
      text: "(lake)", alignment: "trailing", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", kerningEm: 0.04, manualWidth: 200,
    }),
    mkShape(newId(), z++, 414, 754, 252, 46, { kind: "rectangle", colorHex: "5E4F6E", cornerRadius: 0.16 }),
    mkText(newId(), z++, 414, 764, 252, 28, {
      text: "福島 / 五色沼篇", alignment: "center", fontSize: 22, fontWeightValue: 3,
      colorHex: "FFFFFF", kerningEm: 0.12, manualWidth: 252,
    }),
    mkText(newId(), z++, 60, 816, 960, 140, {
      text: "Fukushima", alignment: "center", fontName: "ArchivoBlack-Regular", fontSize: 118, fontWeightValue: 4,
      colorHex: "CCFF00", kerningEm: 0.01, manualWidth: 960,
    }),
    mkText(newId(), z++, 180, 976, 720, 32, {
      text: "@SUSUNFILM", alignment: "center", fontName: "Inter-Regular", fontSize: 22, fontWeightValue: 2,
      colorHex: "FFFFFF", kerningEm: 0.26, manualWidth: 720,
    }),
    mkText(newId(), z++, 180, 1018, 720, 30, {
      text: "October 5 - 14, 2026", alignment: "center", fontName: "Inter-Regular", fontSize: 21, fontWeightValue: 1,
      colorHex: "E6ECE8", kerningEm: 0.06, manualWidth: 720,
    }),
    mkText(newId(), z++, 108, 1148, 320, 32, {
      text: "(goshiki-numa)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", kerningEm: 0.04, manualWidth: 320,
    }),
  );

  // 頁 2：零間距上下雙拼＋橫跨中縫（y=675）的螢光筆導言框
  const p2 = W * 1;
  blocks.push(
    mkPhotoSlot(newId(), z++, p2, 0, W, 675),
    mkPhotoSlot(newId(), z++, p2, 675, W, 675),
    mkShape(newId(), z++, p2 + 64, 548, 720, 254, { kind: "rectangle", colorHex: "E5FF3D", cornerRadius: 0.03 }),
    mkText(newId(), z++, p2 + 96, 580, 656, 190, {
      text: "因磐梯山爆發形成的五色沼湖沼群，由毘沙門沼、赤沼、深泥沼、弁天沼、琉璃沼、青沼、柳沼等色彩各異的大小湖泊，約共 30 座湖沼組成。",
      fontSize: 25, fontWeightValue: 2, colorHex: "141513", lineHeightMultiple: 1.7, manualWidth: 656,
    }),
  );

  // 頁 3：滿版單圖＋左下螢光綠括號地名與純白紀實短文
  const p3 = W * 2;
  blocks.push(
    mkPhotoSlot(newId(), z++, p3, 0, W, H),
    mkText(newId(), z++, p3 + 72, 1004, 380, 32, {
      text: "(Bishamon-numa)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", kerningEm: 0.04, manualWidth: 380,
    }),
    mkText(newId(), z++, p3 + 72, 1054, 660, 180, {
      text: "五色沼裡最大、也最容易抵達的湖沼——毘沙門沼，也是唯一可租借小船欣賞風景的地方，平靜水面映照著磐梯山與周圍樹木。",
      fontSize: 25, fontWeightValue: 2, colorHex: "FFFFFF", lineHeightMultiple: 1.72, manualWidth: 660,
    }),
  );

  // 頁 4：零間距上下雙拼（純視覺無字呼吸頁）
  const p4 = W * 3;
  blocks.push(
    mkPhotoSlot(newId(), z++, p4, 0, W, 675),
    mkPhotoSlot(newId(), z++, p4, 675, W, 675),
  );

  // 頁 5：滿版單圖＋對應畫面色塊的螢光綠括號微標＋白字說明
  const p5 = W * 4;
  blocks.push(
    mkPhotoSlot(newId(), z++, p5, 0, W, H),
    mkText(newId(), z++, p5 + 116, 864, 160, 32, {
      text: "(red)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 160,
    }),
    mkText(newId(), z++, p5 + 432, 914, 240, 32, {
      text: "(Aka-numa)", alignment: "center", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 240,
    }),
    mkText(newId(), z++, p5 + 804, 876, 180, 32, {
      text: "(green)", alignment: "trailing", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 180,
    }),
    mkText(newId(), z++, p5 + 72, 1020, 740, 210, {
      text: "湖水中心其實是深邃的硫酸鹽綠色，之所以被稱為「赤沼」，是因為湖水強酸性讓湖畔草木與石頭被礦物質染成鐵鏽色，形成強烈對比。",
      fontSize: 25, fontWeightValue: 2, colorHex: "FFFFFF", lineHeightMultiple: 1.72, manualWidth: 740,
    }),
  );

  // 頁 6：零間距上下雙拼＋上圖散落景物關鍵字
  const p6 = W * 5;
  blocks.push(
    mkPhotoSlot(newId(), z++, p6, 0, W, 675),
    mkPhotoSlot(newId(), z++, p6, 675, W, 675),
    mkText(newId(), z++, p6 + 112, 186, 220, 32, {
      text: "(mountain)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 220,
    }),
    mkText(newId(), z++, p6 + 470, 128, 160, 32, {
      text: "(Sun)", alignment: "center", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 160,
    }),
    mkText(newId(), z++, p6 + 772, 476, 200, 32, {
      text: "(blue)", alignment: "trailing", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 200,
    }),
  );

  // 頁 7：滿版單圖＋右下角白字小故事
  const p7 = W * 6;
  blocks.push(
    mkPhotoSlot(newId(), z++, p7, 0, W, H),
    mkText(newId(), z++, p7 + 396, 1054, 612, 180, {
      text: "毘沙門沼還有一個傳說，據說只要找到湖中腹部潔白、身上印有紅色愛心的鯉魚，就能「戀愛成就達成」。",
      fontSize: 25, fontWeightValue: 2, colorHex: "FFFFFF", lineHeightMultiple: 1.75, manualWidth: 612,
    }),
  );

  // 頁 8：零間距上下雙拼＋上圖可愛情緒括號
  const p8 = W * 7;
  blocks.push(
    mkPhotoSlot(newId(), z++, p8, 0, W, 675),
    mkPhotoSlot(newId(), z++, p8, 675, W, 675),
    mkText(newId(), z++, p8 + 168, 224, 140, 32, {
      text: "(♥)", fontName: "Inter-Regular", fontSize: 26, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 140,
    }),
    mkText(newId(), z++, p8 + 688, 186, 160, 32, {
      text: "(like)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 160,
    }),
    mkText(newId(), z++, p8 + 748, 466, 180, 32, {
      text: "(cute)", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", manualWidth: 180,
    }),
  );

  // 頁 9：滿版純視覺呼吸頁（無字）
  const p9 = W * 8;
  blocks.push(
    mkPhotoSlot(newId(), z++, p9, 0, W, H),
  );

  // 頁 10：滿版收尾頁＋正中央極小螢光綠下篇預告
  const p10 = W * 9;
  blocks.push(
    mkPhotoSlot(newId(), z++, p10, 0, W, H),
    mkText(newId(), z++, p10 + 340, 654, 400, 34, {
      text: "(next entry soon)", alignment: "center", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
      colorHex: "CCFF00", kerningEm: 0.06, manualWidth: 400,
    }),
  );

  return {
    id: newId(),
    name: "@SUSUNFILM 旅遊紀實（10頁）",
    createdAt: now, updatedAt: now,
    canvasWidth: W, pageHeight: H, pageCount: 10,
    guidesX: [72, 540, 1008],
    guidesY: [675],
    pageBackgroundHex: {
      "0": "1C2725", "1": "151A18", "2": "1D2A29", "3": "161A17", "4": "24221D",
      "5": "1B282B", "6": "141A18", "7": "1E231C", "8": "192226", "9": "131513",
    },
    blocks,
  };
}

export const SUSUN_TEMPLATES: SusunTemplateMeta[] = [
  {
    id: "tohoku-travel",
    key: "susun:tohoku-travel",
    name: "@SUSUNFILM 旅遊紀實",
    tag: "五色沼同款",
    desc: "10 頁滿版與無縫上下雙拼交替、霧紫膠囊封面、跨縫螢光筆框與括號微標。",
    ratioLabel: "4:5 · 10 頁",
    pageCount: 10,
    previewBg: "#182321",
    previewInk: "#F2F3EE",
    previewAccent: "#CCFF00",
    miniPages: ["#23494C", "#1B2620", "#2E5A58", "#182019", "#5E4F6E"],
    build: buildTohokuTravel,
  },
  {
    id: "daily-walk",
    key: "susun:daily-walk",
    name: "《蘇珊日常》在地慢步",
    tag: "IG 跨頁主力",
    desc: "暖宣紙與暗房炭交替、跨頁主圖＋直書隨筆＋品牌收尾頁。",
    ratioLabel: "4:5 · 5 頁",
    pageCount: 5,
    previewBg: "#F6F3EC",
    previewInk: "#1E1C1A",
    previewAccent: "#B85A3A",
    miniPages: ["#F6F3EC", "#181715", "#F6F3EC", "#EDE7DA", "#F6F3EC"],
    build: buildDailyWalk,
  },
  {
    id: "wedding-record",
    key: "susun:wedding-record",
    name: "《蘇珊紀錄》婚禮精選",
    tag: "婚禮 / 交付",
    desc: "優雅雜誌留白、跨頁寬幅情感照與雙署名典藏落款。",
    ratioLabel: "4:5 · 5 頁",
    pageCount: 5,
    previewBg: "#FBF9F4",
    previewInk: "#2A2622",
    previewAccent: "#6D5441",
    miniPages: ["#FBF9F4", "#EDE7DA", "#EDE7DA", "#FBF9F4", "#1C1B19"],
    build: buildWeddingRecord,
  },
  {
    id: "zine-postcard",
    key: "susun:zine-postcard",
    name: "走讀小誌・感官明信片",
    tag: "手抄紙小誌",
    desc: "撕紙邊緣、白邊明信片、直書筆記與工作坊集章清單。",
    ratioLabel: "3:4 · 4 頁",
    pageCount: 4,
    previewBg: "#EDE7DA",
    previewInk: "#1E1C1A",
    previewAccent: "#526A56",
    miniPages: ["#EDE7DA", "#DCE2DA", "#F6F3EC", "#EDE7DA"],
    build: buildZinePostcard,
  },
  {
    id: "film-contact",
    key: "susun:film-contact",
    name: "35mm 底片分鏡長條",
    tag: "暗房銀鹽",
    desc: "齒孔片緣編號、橘紅石英日期戳與 2.39:1 跨頁電影分鏡。",
    ratioLabel: "4:5 · 4 頁",
    pageCount: 4,
    previewBg: "#141312",
    previewInk: "#F2EEE6",
    previewAccent: "#D67A56",
    miniPages: ["#141312", "#141312", "#141312", "#141312"],
    build: buildFilmContact,
  },
  {
    id: "youtube-cover",
    key: "susun:youtube-cover",
    name: "YouTube Vlog 封面字卡",
    tag: "16:9 影音",
    desc: "@SueRaph 影片縮圖＋片頭章節字卡，支援透明 PNG 匯出。",
    ratioLabel: "16:9 · 2 頁",
    pageCount: 2,
    previewBg: "#1C1A17",
    previewInk: "#FBF9F4",
    previewAccent: "#C98A4B",
    miniPages: ["#2A2622", "#161513"],
    build: buildYoutubeCover,
  },
];

export function findSusunTemplate(keyOrId: string): SusunTemplateMeta | undefined {
  const id = keyOrId.startsWith("susun:") ? keyOrId.slice(6) : keyOrId;
  return SUSUN_TEMPLATES.find((t) => t.id === id);
}

// ── 蘇珊日常一鍵印章與底片元件庫（工具列「蘇珊元件」鈕）──────────────────────

function isPageDark(p: Project, pageIdx: number): boolean {
  const hex = (p.pageBackgroundHex?.[String(pageIdx)] ?? "FFFFFF").replace("#", "");
  const n = parseInt(hex.slice(0, 6), 16);
  if (!Number.isFinite(n)) return false;
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) < 120;
}

export const SUSUN_SNIPPETS: SusunSnippet[] = [
  {
    id: "diptych-stack",
    label: "零間距上下雙拼相框",
    sub: "滿版上＋下兩格對貼（五色沼同款）",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="14" height="7" rx="1"/><rect x="3" y="10" width="14" height="7" rx="1"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const halfH = Math.round(p.pageHeight / 2);
      return [
        mkPhotoSlot(newId(), topZ + 1, ox, 0, p.canvasWidth, halfH),
        mkPhotoSlot(newId(), topZ + 2, ox, halfH, p.canvasWidth, p.pageHeight - halfH),
      ];
    },
  },
  {
    id: "neon-cover-group",
    label: "封面霧紫膠囊＋螢光綠大標",
    sub: "篇名膠囊＋英文大標＋@SUSUNFILM",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="6" y="4" width="8" height="3" rx="1.2"/><path d="M4 11h12M6 15h8"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const W = p.canvasWidth;
      const cy = Math.round(p.pageHeight * 0.58);
      return [
        mkShape(newId(), topZ + 1, ox + Math.round((W - 252) / 2), cy, 252, 46, { kind: "rectangle", colorHex: "5E4F6E", cornerRadius: 0.16 }),
        mkText(newId(), topZ + 2, ox + Math.round((W - 252) / 2), cy + 10, 252, 28, {
          text: "地點 / 篇名", alignment: "center", fontSize: 22, fontWeightValue: 3,
          colorHex: "FFFFFF", kerningEm: 0.12, manualWidth: 252,
        }),
        mkText(newId(), topZ + 3, ox + 60, cy + 62, W - 120, 140, {
          text: "Fukushima", alignment: "center", fontName: "ArchivoBlack-Regular", fontSize: 112, fontWeightValue: 4,
          colorHex: "CCFF00", kerningEm: 0.01, manualWidth: W - 120,
        }),
        mkText(newId(), topZ + 4, ox + 160, cy + 216, W - 320, 32, {
          text: `@SUSUNFILM  ·  ${todayDots()}`, alignment: "center", fontName: "Inter-Regular", fontSize: 21, fontWeightValue: 2,
          colorHex: "FFFFFF", kerningEm: 0.18, manualWidth: W - 320,
        }),
      ];
    },
  },
  {
    id: "seam-highlighter",
    label: "跨縫螢光筆說明框",
    sub: "壓在上下雙拼中縫的螢光黃綠底框",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="6" width="14" height="8" rx="1.8"/><path d="M6 10h8"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const boxW = Math.round(p.canvasWidth * 0.68);
      const boxH = 220;
      const y = Math.round(p.pageHeight / 2 - boxH / 2);
      return [
        mkShape(newId(), topZ + 1, ox + 64, y, boxW, boxH, { kind: "rectangle", colorHex: "E5FF3D", cornerRadius: 0.03 }),
        mkText(newId(), topZ + 2, ox + 96, y + 30, boxW - 64, boxH - 60, {
          text: "在這裡寫下這組上下雙拼的簡短紀實說明，亮黃綠底色會自然把兩張照片扣在一起。",
          fontSize: 25, fontWeightValue: 2, colorHex: "141513", lineHeightMultiple: 1.7, manualWidth: boxW - 64,
        }),
      ];
    },
  },
  {
    id: "neon-micro-tag",
    label: "螢光綠括號微標籤",
    sub: "(trip) / (next entry soon) 雙擊改字",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 4.5C5 7 5 13 7 15.5M13 4.5c2 2.5 2 8.5 0 11"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      return [
        mkText(newId(), topZ + 1, ox + Math.round(p.canvasWidth * 0.32), Math.round(p.pageHeight * 0.48), 380, 34, {
          text: "(next entry soon)", alignment: "center", fontName: "Inter-Regular", fontSize: 24, fontWeightValue: 2,
          colorHex: "CCFF00", kerningEm: 0.06, manualWidth: 380,
        }),
      ];
    },
  },
  {
    id: "brand-footer",
    label: "品牌雙署名頁尾條",
    sub: "SUSUNFILM · 蘇珊日常 / @SueRaph",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13h14M3 16h8M13 16h4"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const pad = Math.round(p.canvasWidth * 0.066);
      const y = p.pageHeight - Math.round(p.pageHeight * 0.075);
      const dark = isPageDark(p, pageIdx);
      const ink = dark ? "CFC8BC" : "6E665C";
      const line = dark ? "3A3631" : "D6CEC0";
      return [
        mkShape(newId(), topZ + 1, ox + pad, y - 18, p.canvasWidth - pad * 2, 4, { kind: "line", colorHex: line, lineWidth: 2 }),
        mkText(newId(), topZ + 2, ox + pad, y, 520, 28, {
          text: "SUSUNFILM · 蘇珊日常", fontName: "FiraCode-Regular", fontSize: 20, fontWeightValue: 1,
          colorHex: ink, kerningEm: 0.18, manualWidth: 520,
        }),
        mkText(newId(), topZ + 3, ox + p.canvasWidth - pad - 340, y, 340, 28, {
          text: "@SueRaph", alignment: "trailing", fontName: "FiraCode-Regular", fontSize: 20, fontWeightValue: 1,
          colorHex: dark ? "D67A56" : "B85A3A", kerningEm: 0.16, manualWidth: 340,
        }),
      ];
    },
  },
  {
    id: "record-header",
    label: "《蘇珊紀錄》典藏頁首",
    sub: "婚禮與影像紀錄雙語標頭",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 5h14M5 9h10"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const pad = Math.round(p.canvasWidth * 0.075);
      const dark = isPageDark(p, pageIdx);
      return [
        mkText(newId(), topZ + 1, ox + pad, 76, p.canvasWidth - pad * 2, 30, {
          text: `SUSUNFILM ARCHIVE  ·  蘇 珊 紀 錄  ·  ${String(pageIdx + 1).padStart(2, "0")}`,
          alignment: "center", fontName: "FiraCode-Regular", fontSize: 19, fontWeightValue: 1,
          colorHex: dark ? "B8B0A4" : "766F66", kerningEm: 0.22, manualWidth: p.canvasWidth - pad * 2,
        }),
      ];
    },
  },
  {
    id: "film-frame",
    label: "35mm 底片上下齒孔框",
    sub: "自動貼齊本頁上下緣＋片號",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2.5" y="4" width="15" height="12" rx="1.8"/><path d="M6 4v12M14 4v12"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const W = p.canvasWidth, H = p.pageHeight;
      const barH = Math.round(H * 0.088);
      const out: Block[] = [];
      let z = topZ + 1;
      out.push(
        mkShape(newId(), z++, ox, 0, W, barH, { kind: "rectangle", colorHex: "141312" }),
        mkShape(newId(), z++, ox, H - barH, W, barH, { kind: "rectangle", colorHex: "141312" }),
      );
      const count = Math.max(6, Math.round(W / 135));
      const step = W / count;
      const hw = Math.round(step * 0.5);
      const hh = Math.round(barH * 0.36);
      for (let i = 0; i < count; i++) {
        const hx = ox + Math.round(i * step + (step - hw) / 2);
        out.push(
          mkShape(newId(), z++, hx, Math.round(barH * 0.2), hw, hh, { kind: "rectangle", colorHex: "2D2A27", cornerRadius: 0.2 }),
          mkShape(newId(), z++, hx, H - barH + Math.round(barH * 0.44), hw, hh, { kind: "rectangle", colorHex: "2D2A27", cornerRadius: 0.2 }),
        );
      }
      out.push(
        mkText(newId(), z++, ox + 48, Math.round(barH * 0.68), 640, 26, {
          text: `SUSUNFILM 400  ·  35MM  ·  ${String(pageIdx + 1).padStart(2, "0")}A`,
          fontName: "FiraCode-Regular", fontSize: 17, fontWeightValue: 2,
          colorHex: "D67A56", kerningEm: 0.2, manualWidth: 640,
        }),
      );
      return out;
    },
  },
  {
    id: "exif-strip",
    label: "日期・地點・EXIF 資訊條",
    sub: "等寬字體，雙擊可改鏡頭與地點",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="3.5"/><rect x="3" y="5" width="14" height="10" rx="2"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const pad = Math.round(p.canvasWidth * 0.066);
      const w = p.canvasWidth - pad * 2;
      const dark = isPageDark(p, pageIdx);
      return [
        mkText(newId(), topZ + 1, ox + pad, Math.round(p.pageHeight * 0.82), w, 28, {
          text: `${todayDots()} · KAOHSIUNG, TW · 35mm f/1.4 · ISO 400`,
          fontName: "FiraCode-Regular", fontSize: 18, fontWeightValue: 1,
          colorHex: dark ? "CFC8BC" : "5C554C", kerningEm: 0.08, manualWidth: w,
        }),
      ];
    },
  },
  {
    id: "quartz-date",
    label: "復古底片石英日期戳記",
    sub: "經典橘紅 'YY MM DD",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4.5" width="14" height="11" rx="2"/><path d="M6.5 10h7"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      return [
        mkText(newId(), topZ + 1, ox + p.canvasWidth - 360, p.pageHeight - 180, 300, 44, {
          text: todayQuartz(), alignment: "trailing", fontName: "FiraCode-Regular",
          fontSize: 34, fontWeightValue: 3, colorHex: "F0733C", kerningEm: 0.18, manualWidth: 300,
        }),
      ];
    },
  },
  {
    id: "vertical-poem",
    label: "中文直書詩意隨筆框",
    sub: "源樣明體 2・直排右至左",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M13 4v12M8 4v9"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const dark = isPageDark(p, pageIdx);
      return [
        mkText(newId(), topZ + 1, ox + Math.round(p.canvasWidth * 0.62), Math.round(p.pageHeight * 0.18), 260, 680, {
          text: "行慢淡薄仔，\n才看會著。",
          fontName: "GenYoMin2TC-R", fontSize: 46, fontWeightValue: 2,
          colorHex: dark ? "F2EEE6" : "1E1C1A", vertical: true,
          kerningEm: 0.2, lineHeightMultiple: 1.85, manualHeight: 680,
        }),
      ];
    },
  },
  {
    id: "red-seal",
    label: "「蘇珊日常」赤陶小印章",
    sub: "落款印章，適合放在明信片角落",
    icon: '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4.5" y="4.5" width="11" height="11" rx="2.5"/><path d="M8 8h4v4H8z"/></svg>',
    create(p, pageIdx, topZ, newId) {
      const ox = pageIdx * p.canvasWidth;
      const x = ox + p.canvasWidth - 196;
      const y = p.pageHeight - 220;
      return [
        mkShape(newId(), topZ + 1, x, y, 120, 120, { kind: "rectangle", colorHex: "B85A3A", cornerRadius: 0.14 }),
        mkText(newId(), topZ + 2, x + 10, y + 18, 100, 88, {
          text: "蘇珊\n日常", alignment: "center", fontName: "GenYoMin2TC-R",
          fontSize: 34, fontWeightValue: 3, colorHex: "FBF9F4",
          kerningEm: 0.12, lineHeightMultiple: 1.22, manualWidth: 100,
        }),
      ];
    },
  },
];

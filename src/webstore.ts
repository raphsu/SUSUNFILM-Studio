/**
 * SUSUNFILM Studio 瀏覽器／行動端本機持久化引擎（IndexedDB）與零相依 ZIP 打包器。
 *
 * 1. 專案記憶與最近專案（含全部照片 Blob 與封面縮圖）：重整或關閉分頁後依然保留。
 * 2. 自訂字體（.ttf / .otf / .woff / .woff2）：永久存於本機 IndexedDB，重開自動載入。
 * 3. 純 TypeScript 標準 ZIP（STORE + CRC32）：支援跨裝置含素材專案打包與解包。
 */

const DB_NAME = "susunfilm-studio-db";
const DB_VER = 1;
const STORE_PROJECTS = "projects";
const STORE_FONTS = "fonts";

export interface StoredWebProject {
  id: string;
  name: string;
  updatedAt: number;
  coverPage?: number;
  thumb?: string;
  project: unknown;
  /** 專案用到的圖片素材（檔名 → Blob），重開時完整還原不留空白。 */
  assets: Record<string, Blob>;
}

export interface WebProjectMeta {
  id: string;
  name: string;
  updatedAt: number;
  coverPage?: number;
  thumb?: string;
}

export interface StoredWebFont {
  ps: string;
  label: string;
  data: ArrayBuffer;
  addedAt: number;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PROJECTS)) {
        db.createObjectStore(STORE_PROJECTS, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(STORE_FONTS)) {
        db.createObjectStore(STORE_FONTS, { keyPath: "ps" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { dbPromise = null; reject(req.error); };
  });
  return dbPromise;
}

function txPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((ok, err) => {
    req.onsuccess = () => ok(req.result);
    req.onerror = () => err(req.error);
  });
}

// ── 專案儲存與最近專案 ──────────────────────────────────────────────

export async function saveWebProject(entry: StoredWebProject): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(STORE_PROJECTS, "readwrite");
  await txPromise(tx.objectStore(STORE_PROJECTS).put(entry));
}

export async function loadWebProject(id: string): Promise<StoredWebProject | null> {
  const db = await openDB();
  const tx = db.transaction(STORE_PROJECTS, "readonly");
  const got = await txPromise(tx.objectStore(STORE_PROJECTS).get(id));
  return (got as StoredWebProject | undefined) ?? null;
}

export async function listWebProjects(): Promise<WebProjectMeta[]> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_PROJECTS, "readonly");
    const all = (await txPromise(tx.objectStore(STORE_PROJECTS).getAll())) as StoredWebProject[];
    return all
      .map(({ id, name, updatedAt, coverPage, thumb }) => ({ id, name, updatedAt, coverPage, thumb }))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

export async function deleteWebProject(id: string): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(STORE_PROJECTS, "readwrite");
  await txPromise(tx.objectStore(STORE_PROJECTS).delete(id));
}

// ── 自訂字體儲存 ────────────────────────────────────────────────────

export async function saveWebFont(font: StoredWebFont): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(STORE_FONTS, "readwrite");
  await txPromise(tx.objectStore(STORE_FONTS).put(font));
}

export async function listWebFonts(): Promise<StoredWebFont[]> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_FONTS, "readonly");
    const all = (await txPromise(tx.objectStore(STORE_FONTS).getAll())) as StoredWebFont[];
    return all.sort((a, b) => a.addedAt - b.addedAt);
  } catch {
    return [];
  }
}

export async function deleteWebFont(ps: string): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(STORE_FONTS, "readwrite");
  await txPromise(tx.objectStore(STORE_FONTS).delete(ps));
}

// ── 影像轉 Blob / DataURL（讓專案檔 100% 自包含素材）─────────────────

export async function imageToBlob(img: HTMLImageElement, fileName: string): Promise<Blob> {
  const w = img.naturalWidth || img.width || 1;
  const h = img.naturalHeight || img.height || 1;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d");
  if (!g) throw new Error("無法建立畫布編碼圖片");
  g.drawImage(img, 0, 0, w, h);
  const keepPng = /\.png$/i.test(fileName) || /\.webp$/i.test(fileName);
  const mime = keepPng ? "image/png" : "image/jpeg";
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, mime, 0.9));
  if (!blob) throw new Error("圖片編碼失敗");
  return blob;
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((ok, err) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result ?? ""));
    r.onerror = () => err(r.error ?? new Error("讀取圖片失敗"));
    r.readAsDataURL(blob);
  });
}

// ── 零相依標準 ZIP（STORE 模式，支援跨平台打包與解包）───────────────

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

export function packZip(entries: { name: string; data: Uint8Array }[]): Blob {
  const enc = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const e of entries) {
    const nameBytes = enc.encode(e.name);
    const crc = crc32(e.data);
    const size = e.data.length;

    // Local file header (30 bytes + name)
    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);            // version needed
    lv.setUint16(6, 0x0800, true);        // UTF-8 filename flag
    lv.setUint16(8, 0, true);             // method = 0 (STORE)
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    localParts.push(lh, e.data);

    // Central directory header (46 bytes + name)
    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centralParts.push(ch);

    offset += lh.length + size;
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  return new Blob(
    [...localParts, ...centralParts, eocd].map((u) => new Uint8Array(u)),
    { type: "application/zip" },
  );
}

/** 解開標準 STORE / DEFLATE ZIP 檔（使用瀏覽器原生 DecompressionStream 支援 DEFLATE）。 */
export async function unpackZip(buf: ArrayBuffer): Promise<Map<string, Uint8Array>> {
  const bytes = new Uint8Array(buf);
  const v = new DataView(buf);
  const dec = new TextDecoder();
  const out = new Map<string, Uint8Array>();

  // 找 EOCD（從尾端往回掃）
  let eocdOff = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (v.getUint32(i, true) === 0x06054b50) { eocdOff = i; break; }
  }
  if (eocdOff < 0) throw new Error("這不是有效的 ZIP 專案包");

  const total = v.getUint16(eocdOff + 10, true);
  let ptr = v.getUint32(eocdOff + 16, true);
  for (let i = 0; i < total; i++) {
    if (v.getUint32(ptr, true) !== 0x02014b50) break;
    const method = v.getUint16(ptr + 10, true);
    const compSize = v.getUint32(ptr + 20, true);
    const nameLen = v.getUint16(ptr + 28, true);
    const extraLen = v.getUint16(ptr + 30, true);
    const commentLen = v.getUint16(ptr + 32, true);
    const localOff = v.getUint32(ptr + 42, true);
    const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
    ptr += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith("/")) continue;
    const lNameLen = v.getUint16(localOff + 26, true);
    const lExtraLen = v.getUint16(localOff + 28, true);
    const dataStart = localOff + 30 + lNameLen + lExtraLen;
    const raw = bytes.subarray(dataStart, dataStart + compSize);

    if (method === 0) {
      out.set(name, raw.slice());
    } else if (method === 8 && typeof DecompressionStream === "function") {
      const ds = new DecompressionStream("deflate-raw");
      const ab = await new Response(new Blob([new Uint8Array(raw)]).stream().pipeThrough(ds)).arrayBuffer();
      out.set(name, new Uint8Array(ab));
    }
  }
  return out;
}

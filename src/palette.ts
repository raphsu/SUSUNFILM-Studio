// @SUSUNFILM 蘇珊日常專屬色票：對齊五色沼實拍視覺——螢光萊姆綠、螢光筆黃、霧梅紫與自然礦物湖水色系。
// 既有專案存的是 hex，一個 px 不動；改這裡只影響色票列。

/** 螢光萊姆・螢光筆黃・純白・暗房墨黑・霧梅紫・五色沼青・森林苔綠・赤沼鐵鏽・晴空藍・暖秋楓 */
export const PALETTE = ["CCFF00", "E5FF3D", "FFFFFF", "141513", "5E4F6E", "2E6F73", "4A6B4E", "B85A3A", "5A86AD", "C98A4B"] as const;
/** 畫布側顏色列：九顆＋自訂湊十格。 */
export const QUICK: readonly string[] = PALETTE.slice(0, 9);
/** 頁面背景紙色十顆：暗房黑・深炭綠・純白・暖宣・膠片米・霧苔・霧青・霧紫・亞麻・深林 */
export const PAPERS = ["141513", "1D201C", "FFFFFF", "F6F3EC", "EDE7DA", "DCE2DA", "D9E5E4", "E5DFEA", "E3D9C6", "1B2620"] as const;
/** 畫布側頁面背景列：九顆＋自訂湊十格（少深炭綠）。 */
export const QUICK_PAPERS: readonly string[] = PAPERS.filter((h) => h !== "1D201C");

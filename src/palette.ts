// SUSUNFILM 蘇珊日常專屬色票：呼應台灣在地走讀、底片暗房、老屋日光與紙本雜誌感。
// 既有專案存的是 hex，一個 px 不動；改這裡只影響色票列。

/** 墨黑・暖白・赤陶橘・日落琥珀・糖廠苔綠・海霧青藍・老屋紅磚・柚花米黃・烏龍茶棕・暮色灰紫 */
export const PALETTE = ["1E1C1A", "FBF9F4", "B85A3A", "C98A4B", "526A56", "4C6B7C", "8E3D35", "D6BE7B", "6D5441", "736578"] as const;
/** 畫布側顏色列：九顆＋自訂湊十格。 */
export const QUICK: readonly string[] = PALETTE.slice(0, 9);
/** 頁面背景紙色十顆：純白・暖宣・膠片米・亞麻・霧藍・晚霞粉・牛皮・霧苔・暗房炭・底片黑 */
export const PAPERS = ["FFFFFF", "F6F3EC", "EDE7DA", "E3D9C6", "DCE2E6", "EFE1DA", "D6C2A3", "DCE2DA", "282623", "141312"] as const;
/** 畫布側頁面背景列：九顆＋自訂湊十格（少暗房炭）。 */
export const QUICK_PAPERS: readonly string[] = PAPERS.filter((h) => h !== "282623");

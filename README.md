# SUSUNFILM Studio｜蘇珊日常排版工作檯

專為 **@susunfilm 蘇珊日常（@raphsu・@styla77）** 打造的跨頁對齊排版 App，對齊實拍品牌視覺（**暗房炭黑＋螢光萊姆綠 `#CCFF00`＋霧梅紫 `#5E4F6E`**），支援 **macOS 原生桌面版**、**iOS / iPhone 原生 App（Xcode / Capacitor）** 與 **瀏覽器／iPhone 主畫面 App**。

## 專屬特色

- **`@susunfilm` 暗房炭黑＋螢光萊姆綠視覺系統**：預設深色暗房介面（`#141513`）與招牌螢光萊姆綠（`#CCFF00`）、霧梅紫膠囊（`#5E4F6E`）點綴，搭配全新暗房螢光綠 35mm 跨縫觀景窗 App Icon 與 10 色專屬實拍色票。
- **6 套 Susunfilm 精選跨頁範本**（首頁一鍵開啟，點擊空白相框或拖曳照片即可置入）：
  1. **`@SUSUNFILM` 旅遊紀實（五色沼同款・4:5・10 頁）**：滿版單圖與零間距上下雙拼交替、霧紫篇名膠囊＋螢光綠大標封面、壓在上下雙拼中縫的螢光筆導言框、括號微標籤與 `(next entry soon)` 收尾。
  2. 《蘇珊日常》在地慢步（4:5・5 頁）
  3. 《蘇珊紀錄》婚禮精選（4:5・5 頁）
  4. 走讀小誌・感官明信片（3:4・4 頁，手抄紙＋撕紙邊緣）
  5. 35mm 底片分鏡長條（4:5・4 頁，齒孔片緣＋石英日期戳＋2.39:1 跨頁寬幅）
  6. YouTube Vlog 封面字卡（16:9・2 頁，支援透明 4K PNG 匯出）
- **「蘇珊元件」11 款一鍵工具箱**：零間距上下雙拼相框、封面霧紫膠囊＋螢光綠大標、跨縫螢光筆說明框、螢光綠括號微標籤、品牌雙署名頁尾條、《蘇珊紀錄》典藏頁首、35mm 底片上下齒孔框、日期・地點・EXIF 資訊條、復古石英日期戳、中文直書隨筆框與小印章。
- **iPhone 觸控與相簿最佳化**：Dynamic Island / Home Indicator 安全區域避讓、可收合底部屬性抽屜（`屬性` 按鈕）、iOS 原生分享面板一鍵將高解析作品存回 iPhone 相簿。

## macOS 原生版使用方式

- 應用程式：`src-tauri/target/release/bundle/macos/SUSUNFILM Studio.app`（直接拖進「應用程式」資料夾即可使用）
- 安裝映象檔：`SUSUNFILM-Studio-macOS-arm64.dmg`
- 重新編譯：`npm run mac:build`

## iOS / iPhone 原生版使用方式

原生 Xcode 專案位於 `ios/App/App.xcodeproj`（Bundle ID：`film.susun.studio`，顯示名稱：`蘇珊日常`，含專屬 1024px Icon 與相簿權限）：

1. 打開 **Xcode → Settings → Components** 下載 **iOS 26.5** 平台元件（首次執行一次即可）。
2. 執行 `npm run ios:open` 開啟 `ios/App/App.xcodeproj`。
3. 在 `Signing & Capabilities` 選擇你的 Apple ID / Team，接上 iPhone 按 **▶ Run** 即可安裝。
4. 若日後修改網頁功能，執行 `npm run ios:sync` 同步至 iOS 專案。

## 授權與致謝

本專案核心跨頁對齊排版引擎改編自開源專案 **ALIGNED**（原作者：Armin Kao／小高），遵循 **GPL-3.0** 授權條款（見 [LICENSE](LICENSE)），並依原專案商標規範獨立更名與重新設計品牌識別與 App Icon。內嵌字型授權見 [public/fonts/LICENSES.md](public/fonts/LICENSES.md)。

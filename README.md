# SUSUNFILM Studio｜蘇珊日常排版工作檯

專為 **Susunfilm 蘇珊日常（@SueRaph・小蘇 & 小珊）** 打造的跨頁對齊排版 App，支援 **macOS 原生桌面版**、**iOS / iPhone 原生 App（Xcode / Capacitor）** 與 **瀏覽器／iPhone 主畫面 App**。

## 專屬特色

- **暖紙底片暗房視覺系統**：淺色採用暖宣紙感（`#F6F3EC`）、深色採用暗房暖炭（`#1A1917`），搭配赤陶橘（`#B85A3A`）點綴、全新 35mm 跨頁觀景窗 App Icon 與專屬台灣日常 10 色色票／10 款紙色背景。
- **5 套 Susunfilm 精選跨頁範本**（首頁一鍵開啟，點擊空白相框或拖曳照片即可置入）：
  1. 《蘇珊日常》在地慢步（4:5・5 頁）
  2. 《蘇珊紀錄》婚禮精選（4:5・5 頁）
  3. 走讀小誌・感官明信片（3:4・4 頁，手抄紙＋撕紙邊緣）
  4. 35mm 底片分鏡長條（4:5・4 頁，齒孔片緣＋石英日期戳＋2.39:1 跨頁寬幅）
  5. YouTube Vlog 封面字卡（16:9・2 頁，支援透明 4K PNG 匯出）
- **「蘇珊元件」一鍵工具箱**：品牌雙署名頁尾條、《蘇珊紀錄》典藏頁首、35mm 底片上下齒孔框、日期・地點・EXIF 資訊條、復古石英日期戳、中文直書隨筆框與「蘇珊日常」赤陶小印章。
- **iPhone 觸控與相簿最佳化**：Dynamic Island / Home Indicator 安全區域避讓、可收合底部屬性抽屜（`屬性` 按鈕）、iOS 原生分享面板一鍵將高解析作品存回 iPhone 相簿。

## macOS 原生版使用方式

已完成 Apple Silicon 正式版編譯：
- 應用程式：`src-tauri/target/release/bundle/macos/SUSUNFILM Studio.app`（直接拖進「應用程式」資料夾即可使用）
- 安裝映象檔：`SUSUNFILM-Studio-macOS-arm64.dmg`（可直接 AirDrop 分享到另一台 Mac）
- 重新編譯：`npm run mac:build`

## iOS / iPhone 原生版使用方式

已建立並設定完成原生 Xcode 專案（`ios/App/App.xcodeproj`，Bundle ID：`film.susun.studio`，顯示名稱：`蘇珊日常`，含專屬 1024px Icon 與相簿權限）：

1. **安裝到 iPhone（原生 App）**：
   - 打開 Xcode → `Settings → Components` 下載 **iOS 26.5** 平台元件（首次執行一次即可）。
   - 執行 `npm run ios:open` 開啟 `ios/App/App.xcodeproj`。
   - 在 `Signing & Capabilities` 選擇你的 Apple ID / Team，接上 iPhone 按 **▶ Run** 即可直接安裝到手機。
   - 若之後改過網頁程式碼，執行 `npm run ios:sync` 即可同步進 iOS 專案。
2. **免接線立刻在 iPhone 試用（同 Wi-Fi 主畫面 App）**：
   - 執行 `npm run dev -- --host`，用 iPhone Safari 打開顯示的區網網址，點「分享 → 加入主畫面」即可以全螢幕 App 模式開啟使用。

## 授權與致謝

本專案核心跨頁對齊排版引擎改編自開源專案 **ALIGNED**（原作者：Armin Kao／小高），遵循 **GPL-3.0** 授權條款（見 [LICENSE](LICENSE)），並依原專案商標規範獨立更名與重新設計品牌識別與 App Icon。內嵌字型授權見 [public/fonts/LICENSES.md](public/fonts/LICENSES.md)。

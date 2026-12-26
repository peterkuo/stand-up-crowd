# stand-up-crowd 專案交接

## 目標與使用情境
- **專案定位**：全場站起來｜Stand Up Crowd（`v002 · Beta`）— 迎新、社團、百人尾牙與跨世代聚餐的零網路 5 分鐘破冰工具，接投影機或平板控場、賓客免掏手機。
- **目標裝置**：全裝置支援（桌機投影幕 `1280x800` 與平板為主控台，手機 `390x844` / 橫向 `844x390` 直握同樣完整可用）。

## 已完成狀態（v002 · Beta 現場控場修繕完成）
- **v002 依 `docs/REVIEW.md` 完成關鍵 Bug 與 Top 3 修繕**：
  - **雙模式題幹去動詞化**：`prompts.js` 112 題繁中／英文條件句全面抽離寫死動詞，`app.js` `resolveCardPresentation()` 依「淘汰制／賓果制」動態顯示無歧義徽章與副標；「綜合全選」不再默默混入自訂題目。
  - **簡報筆熱鍵與控場防呆**：`← / PageUp` 改為安全「回看上一張牌（`prevCard()`）」，無痕跳過專屬 `S` 鍵；設定頁支援 `Enter` 直接開局；修正封面頁誤按跳過、終極加碼跳過跳回普通牌、清空歷史影響結算數等邊界 Bug；結算頁移除 `#sumSkippedVal` 守住無痕跳過承諾；`#btnFinish` / `#btnClearHistory` / `#btnClearCustom` 加入二段防誤觸確認（R099）；`#btnAliveEdit` 改為原地 inline 數字輸入（移除 `window.prompt()`）；`#finaleBanner` 改為可點擊按鈕直接出加碼牌。
  - **視覺降噪、手機 44px 熱區與分享修 Bug**：設定頁選中態改為淺底深框、只留 `#btnStart` 為實心焦點；結算頁 `#btnShareSummary` 升格為主按鈕；賓果模式隱藏重複 `#counterBox` 讓大翻牌鍵置中滿版；頂列 `#btnShareTop` 移入 `?` 彈窗並讓 `< 600px` 頂列按鈕維持 `44×44px`（R100）；修復 `sharePayload()` `AbortError` 誤複製；`#toast` 升級 `popover="manual"`（R098）；自訂範例載入補齊四種前綴與提醒儲存狀態。
  - **測試驗收**：`node --test tools/verify.mjs`（19/19 通過，含去動詞化與 mix 隔離回歸驗證）、`stability-lint`（0 error / 0 warn）、`stability-smoke`（5/5 gates），並已重建 `offline.html`（`v002`）。
- **v001 · Beta 基準**：建立完整獨立專案結構（含 `prompts.js` 112+12 雙語零尷尬題庫、`locales.js` 18 語系系統殼、`index.html`、`style.css` 明暗雙舞台主題、`app.js` 狀態機與純 WebAudio 合成音效、`site.js`、`sw.js`、`download.js`、`versions.js`、`offline.html`）。

## 檔案分工、資料保存與離線機制
- `localStorage` 鍵：`stand-up-crowd.language`、`stand-up-crowd.prefs`、`stand-up-crowd.custom`（皆包在 `try/catch` 並只使用 `getItem`/`setItem`/`removeItem`）。
- `sw.js` 採 `manual` / `browser` 雙快取隔離，含 `./prompts.js`。
- `offline.html` 由 `node tools/offline.mjs` 產生，除精確 `feedback` 連結外零外部 `href`/`src`、零統計與追蹤標籤。

## 本機預覽、測試與發布指令
```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## GitHub 儲存庫、Pages 與清單狀態
- 儲存庫：`https://github.com/peterkuo/stand-up-crowd`（公開、`main` 根目錄 GitHub Pages，`https_enforced: true`）
- 正式網址：`https://peterkuo.github.io/stand-up-crowd/`
- 發布提交（App `v001 · Beta`）：`313fd03fe5d380932755c7cde0a39eebe28d4f2e`（`HEAD === origin/main`）
- GitHub Pages 建置狀態：`built`（`error: null`）；經 GitHub 官方 IP `185.199.108.153` 驗證首頁、`version.js`（`const RELEASE = 'v001';`）、`offline.html`（152,862 bytes）、`history/index.json`（`[]`）全數 HTTP 200 OK，且首頁含 `Beta`、`prompts.js`、`feedback` 連結與 `TaiOne` 署名。
- Local 測試清單：已執行 `node tools/catalog.mjs --add stand-up-crowd "全場站起來"` 登記（4417 服務未啟動時 `--refresh` 無法連線）。
- 公開目錄投遞箱：已原子投遞 `directory-queue`（`id: 28`，`status: pending`，待 `webApps` 專屬窗口批次 `flush` 合併上線）。

## 已知限制與下一步
- `v001 · Beta` 期完整題庫提供 `zh-TW` 與 `en`；其他 16 語系提供完整系統殼並以英文顯示條件牌。
- `.github/workflows/verify.yml`：因目前 GitHub CLI OAuth token 缺少 `workflow` scope，首推遭拒收故暫時自 `main` 移除；待取得具 `workflow` scope 憑證後可補回雲端 CI。
- 網路環境備註：2026-12-25 驗證當下本機 DNS 將 `peterkuo.github.io` 解析至 `202.39.62.156` 導致直連逾時，已改用 GitHub Pages 官方 IP `185.199.108.153`（`--resolve`）實測確認全數端點正常回應。
- 後續實機待測項目：iOS Safari / Android Chrome 主畫面安裝名稱、投影機實際遠距字級與尾牙音響下 WebAudio 滾鼓音量表現。

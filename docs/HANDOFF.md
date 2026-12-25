# stand-up-crowd 專案交接

## 目標與使用情境
- **專案定位**：全場站起來｜Stand Up Crowd（`v001 · Beta`）— 迎新、社團、百人尾牙與跨世代聚餐的零網路 5 分鐘破冰工具，接投影機或平板控場、賓客免掏手機。
- **目標裝置**：全裝置支援（桌機投影幕 `1280x800` 與平板為主控台，手機 `390x844` / 橫向 `844x390` 直握同樣完整可用）。

## 已完成狀態（施工中，待測試與發布）
- 建立完整獨立專案結構（含 `prompts.js` 112+12 雙語零尷尬題庫、`locales.js` 18 語系系統殼、`index.html`、`style.css` 明暗雙舞台主題、`app.js` 狀態機與純 WebAudio 合成音效、`site.js`、`sw.js`、`download.js`、`versions.js`、`offline.html`）。
- 完成 `tools/directory-names.json` 18 語系當地名稱、`tools/icons.mjs` 專屬幾何圖示、`tools/verify.mjs` 單元驗證與 `tools/history.mjs` 精確 feedback 白名單。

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
- 預計儲存庫：`https://github.com/peterkuo/stand-up-crowd`（公開、`main` 根目錄 GitHub Pages）
- 預計正式網址：`https://peterkuo.github.io/stand-up-crowd/`
- 發布、Pages 驗證、Local 清單與公開目錄投遞箱狀態：將於完成後回填。

## 已知限制與下一步
- `v001 · Beta` 期完整題庫提供 `zh-TW` 與 `en`；其他 16 語系提供完整系統殼並以英文顯示條件牌。
- 後續實機待測項目：iOS Safari / Android Chrome 主畫面安裝名稱、投影機實際遠距字級與尾牙音響下 WebAudio 滾鼓音量表現。

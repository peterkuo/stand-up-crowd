# stand-up-crowd 專案規則

此為獨立的 GitHub Pages Web App（`v001 · Beta`）。先讀相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節；無法存取時讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案具體定位與例外如下。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新，依序讀 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（必先讀完第一、二層且不擅改真人原話與憲法）、`docs/RIGHTS.md` 與 Git 狀態。
- 本專案為投影幕／平板控場的零網路 5 分鐘破冰工具（全員站起來／Stand Up Crowd），嚴守 `TASTE.md` 極簡高對比實體翻牌質感、等寬不抖動數字、線條感 SVG 圖示、禁用廉價 emoji 當主介面圖示與浮誇霓虹。
- **Beta 期範圍**：完整條件題庫（112 條＋12 條終極加碼）支援繁體中文 `zh-TW` 與英文 `en`；其餘 16 語系完整具備系統殼、控制標籤與 `tools/directory-names.json` 當地名稱（符合 `verify.mjs` 18 語系完整性驗證）。待日後轉正時視需要擴充更多語言題庫。
- **隱私底線**：自訂條件題庫僅存本機 `localStorage`（嚴格使用 `getItem`/`setItem`/`removeItem` 以配合 `history.mjs` 版本隔離），絕不上傳、絕不夾帶於分享連結或 GoatCounter 統計中。
- **音效**：純 WebAudio 合成（零外部音檔），於 `visibilitychange` 頁面隱藏時自動 `suspend()` 回收資源。
- **回饋連結白名單**：`offline.html` 僅放行精確前綴 `https://peterkuo.github.io/webApps/feedback/`，`tools/verify.mjs` 與 `tools/history.mjs` 同步維持該白名單。

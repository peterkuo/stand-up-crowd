# stand-up-crowd 素材與授權

起始範本結構、通用更新／離線機制與驗證架構來自本機 `webapp-kit`（MIT License）。圖示由本專案專屬 `tools/icons.mjs` 幾何演算法繪製（深松石綠舞台底＋暖白翻牌卡＋向上站立箭頭），使用系統字型，音效由純 WebAudio API 即時合成，無任何外部字型、音檔、圖片或 CDN 依賴。

| 內容與來源 | 權利人與授權 | 修改與散布條件 | 聲明位置及查核日期 |
| --- | --- | --- | --- |
| 條件題庫（`prompts.js`，繁中 124 條＋英文 124 條） | TaiOne（原創編寫，MIT） | 依 MIT License | `LICENSE` · 2026-12-25 |
| 專屬幾何圖示（`tools/icons.mjs` → `icons/*.png`） | TaiOne（原創產生，MIT） | 依 MIT License | `LICENSE` · 2026-12-25 |
| WebAudio 合成音效（滾鼓、叮咚、加碼和弦、歡呼掌聲） | TaiOne（原創程式碼，MIT） | 依 MIT License | `LICENSE` · 2026-12-25 |

## 歷史版本

每次封存核對原版 LICENSE、第三方素材與再散布條件，保留原始署名及完整授權。`tools/history.mjs` 僅放行精確 `https://peterkuo.github.io/webApps/feedback/` 前綴白名單，封存時隔離 `localStorage` 並加上 CSP `default-src 'none'`。

## 瀏覽統計（2026-12-25）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線瀏覽。未散布第三方統計程式。固定路徑 `/stand-up-crowd/` 與標題 `stand-up-crowd`，排除網址參數、操作、自訂題庫與輸入。下載離線檔、本機預覽與其他網域均不計數。

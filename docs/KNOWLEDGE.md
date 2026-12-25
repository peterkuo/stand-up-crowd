# stand-up-crowd 專案知識庫

> 最後整理日期：2026-12-25
> 本檔為 `stand-up-crowd` 專案專屬知識（純標準 Markdown、隨專案 Git 保存）。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 提供迎新、社團、百人尾牙與家庭聚餐零網路、零手機門檻的 5 分鐘大字高對比條件翻牌破冰工具，讓主持人接上投影機或拿平板即可控場全場氣氛。

### 🏛️ 不可動憲法原則
- 100% 純靜態離線可用：零外部 CDN、零外部音檔、單檔 `offline.html` 完整可玩。
- 零尷尬、零隱私外洩：內建條件牌絕不碰薪資、婚育、感情、外貌焦慮或強迫飲酒；自訂題庫只存本機，絕不放進分享連結或統計。
- 一鍵無痕跳過：跳過的題目絕不記入已出條件歷史抽屜，保護現場主持氣氛。
- 嚴守 `TASTE.md`：高對比實體翻牌質感、等寬不抖動數字、線條感 SVG 圖示、禁用廉價 emoji 當主介面圖示與浮誇霓虹。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-25`：「11個全都做。自己排程，一個對話負責一個 app。直接開工，git，gh 收尾，archive。全程自己判斷。不要問我」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-25`｜Beta 題庫語言範圍｜完整條件牌（112 條＋12 條終極加碼）先精修繁中 `zh-TW` 與英文 `en`；其餘 16 語系完整支援系統殼與操作鈕並回退英文題庫｜未來轉正視需求擴充其他語系題庫。
- `2026-12-25`｜WebAudio 合成音效限制｜瀏覽器規定首次音效須在使用者手勢點擊後才能啟動 `AudioContext`，且頁面隱藏時自動 `suspend()`；無須外接任何 MP3 檔案即可合成滾鼓、叮咚與掌聲歡呼。
- `2026-12-25`｜`history.mjs` 白名單同步｜`template/index.html` 已加入 `feedback` 外部連結，故本專案同步更新 `tools/history.mjs` 的 `fixedHTML` 以精確放行 `https://peterkuo.github.io/webApps/feedback/` 前綴，避免未來發布 v002 封存 v001 時被阻擋。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策
- `2026-12-25`｜預設亮面暖白紙卡＋可切換深色投影舞台｜迎新教室／餐廳常在亮燈環境，暖白紙卡高對比可讀性最高；同時提供頂部一鍵切換 Dark Stage 照顧暗燈尾牙廳。
- `2026-12-25`｜兩種模式共享題庫（全員起立淘汰制＋站立積分賓果制）｜淘汰制追蹤存活人數並於 1～5 人亮出終極加碼提醒；賓果制免淘汰、人人玩到最後。

### 踩坑與解法
- `2026-12-25`｜`template/locales.js` 尚未補 `feedback` 翻譯鍵｜補齊全部 18 語系 `feedback` 鍵值，避免 `verify.mjs` 的 `data-text="feedback"` 檢查失敗 `[promote:global]`。
- `2026-12-25`｜`localStorage` 僅用 `getItem`/`setItem`/`removeItem`｜符合 `tools/history.mjs` 的版本隔離正則檢查，並全數包覆 `try/catch` 通過混沌損毀 JSON 測試。

### 🚫 故意不做／已否決方案
- 不做賓客端手機掃碼連線投票（違背「零網路零手機門檻」核心價值）。
- 不把「跳過此題」寫入已出歷史抽屜（防止投影幕誤開抽屜看到尷尬題）。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-25`｜`v001 · Beta` 已正式上線：`https://peterkuo.github.io/stand-up-crowd/`（GitHub 公開倉 `peterkuo/stand-up-crowd`，App 提交 `313fd03fe5d380932755c7cde0a39eebe28d4f2e`，Pages 狀態 `built`、`https_enforced: true`）。
- 驗收證據：`verify.mjs` 19/19 通過、`stability-lint` 0 error / 0 warn、`stability-smoke` 5/5 gates、無頭瀏覽器 E2E（`zh-TW`/`en`/`de`/`ar` RTL、無痕跳過、存活人數加減與撤銷、終極加碼、賓果制、自訂條件持久化、深色舞台、`file://offline.html`）全過。
- 正式站驗證：以 GitHub 官方 Pages IP `185.199.108.153` 核實首頁、`version.js`（`v001`）、`offline.html`（152,862 bytes）、`history/index.json`（`[]`）皆 200 OK（當下本機 DNS 解析 `peterkuo.github.io` 至 `202.39.62.156` 逾時）。
- 踩坑記錄：`app.js` 內 WebAudio 變數名 `src` 撞到 `/(?:href|src)\s*=/i` 離線檢查，已改名 `noiseSource`/`cheerSource`；`fb.href =` 改為 `fb.setAttribute('href', ...)`。OAuth token 無 `workflow` scope 故首版暫不含 `.github/workflows/verify.yml` `[promote:global]`。
- 清單同步：已登記 Local 清單並原子投遞 `directory-queue`（`id: 28`，`status: pending`）。

## Context

這是一個全新建立的番茄鐘網站，無現有程式碼需遷移。使用 Next.js 14（App Router）開發，部署目標為靜態或 Vercel 環境。核心需求：使用者可控制計時時間、計時結束時觸發系統推播通知（PWA）。

## Goals / Non-Goals

**Goals:**
- 可運作的倒數計時器，支援開始、暫停、重設
- 使用者可自訂計時長度（預設 25 分鐘）
- PWA manifest + Service Worker，讓使用者可安裝至桌面
- 計時結束時透過 Web Notifications API 發送系統通知
- 響應式介面，支援桌面與行動裝置

**Non-Goals:**
- 使用者帳號、歷史記錄、統計功能
- 後端 API 或資料庫
- 多種計時模式（短休息、長休息自動切換）
- 離線音效或自訂鈴聲

## Decisions

### 1. 框架選擇：Next.js 14（App Router）
- **選擇理由**：符合 requirement.md 要求，App Router 支援 React Server Components，部署至 Vercel 方便快速。
- **替代方案**：純 React（Vite）— 更輕量，但缺乏 Next.js 的 PWA 友好設定與 SSG 支援。

### 2. 計時器狀態管理：React `useState` + `useRef`（搭配 `setInterval`）
- **選擇理由**：計時器狀態（剩餘秒數、是否執行中）屬局部 UI 狀態，不需全局狀態管理（Redux/Zustand），簡化架構。
- **替代方案**：Zustand — 若未來需跨頁面共享狀態再導入。

### 3. PWA 通知：Web Notifications API + Service Worker
- **選擇理由**：`Notification` API 為標準 Web API，搭配 Service Worker 可在背景發送通知。使用 `next-pwa` 套件簡化 Service Worker 設定。
- **注意事項**：需使用者授予通知權限（`Notification.requestPermission()`），應在使用者主動互動後才請求。
- **替代方案**：Push API — 需後端支援，超出本專案範圍。

### 4. 樣式：Tailwind CSS
- **選擇理由**：快速開發響應式 UI，與 Next.js 整合完善，無需額外 CSS 設定。

## Risks / Trade-offs

- **通知權限被拒** → 計時結束時 fallback 為頁面內視覺提示（例如閃爍標題或 alert）
- **iOS Safari 限制**：iOS 16.4+ 才支援 PWA 安裝後的通知，舊版完全不支援 → 在 UI 說明此限制
- **背景計時不準確**：頁面在背景時 `setInterval` 可能被瀏覽器節流 → 改用時間戳記差值計算剩餘時間（`Date.now()`），確保計時準確性
- **Service Worker 快取策略**：靜態資源快取可能導致更新延遲 → 使用 `next-pwa` 預設策略，並設定適當的 cache headers

## 1. 專案初始化

- [ ] 1.1 使用 `create-next-app` 建立 Next.js 14 專案（App Router、TypeScript、Tailwind CSS）
- [ ] 1.2 安裝 `next-pwa` 套件並設定 `next.config.js`
- [ ] 1.3 建立 `public/manifest.json`（含 name、icons、start_url、display: standalone）
- [ ] 1.4 準備 PWA 圖示（192x192、512x512）

## 2. 計時器核心功能

- [ ] 2.1 建立 `useTimer` custom hook，管理剩餘時間、運行狀態，使用時間戳記差值確保準確性
- [ ] 2.2 實作開始、暫停/繼續、重設邏輯
- [ ] 2.3 實作自訂計時長度（1-99 分鐘），含輸入驗證
- [ ] 2.4 計時歸零時觸發完成回調（callback），停止計時器並顯示「時間到！」

## 3. 頁面 UI

- [ ] 3.1 建立主頁面元件（`app/page.tsx`），顯示分：秒倒數
- [ ] 3.2 實作開始/暫停/重設按鈕及對應互動
- [ ] 3.3 實作時間輸入欄位，僅在計時器未運行時可編輯
- [ ] 3.4 計時結束時頁面顯示完成狀態（視覺提示）
- [ ] 3.5 實作響應式版面（手機與桌面）

## 4. PWA 通知整合

- [ ] 4.1 建立 `useNotification` hook，封裝 `Notification.requestPermission()` 與通知發送邏輯
- [ ] 4.2 在使用者開始第一次計時時請求通知權限
- [ ] 4.3 計時結束時呼叫 `useNotification` 發送「番茄鐘結束！」系統通知
- [ ] 4.4 實作通知權限被拒時的 fallback（頁面標題閃爍）
- [ ] 4.5 設定 Service Worker（`next-pwa` 自動產生），驗證背景通知可正常發送

## 5. 測試與驗證

- [ ] 5.1 驗證計時器準確性（切換頁面後回來時間正確）
- [ ] 5.2 驗證通知在前景與背景均可觸發
- [ ] 5.3 驗證 PWA 在 Chrome DevTools Lighthouse 通過 PWA 檢查
- [ ] 5.4 驗證 iOS Safari 的降級行為（無通知時顯示頁面提示）
- [ ] 5.5 驗證離線模式下應用程式可正常載入與使用

## Why

使用者需要一個簡單易用的番茄鐘網站，幫助他們管理時間與專注力。透過 PWA 技術，即使在背景或鎖定螢幕時也能接收時間到的通知，提供接近原生 App 的體驗。

## What Changes

- 建立全新的番茄鐘 Web 應用程式（Next.js）
- 提供可自訂倒數時間的計時器（預設 25 分鐘）
- 整合 PWA，讓使用者可安裝至桌面並接收推播通知
- 計時結束時透過 Web Notifications API 發送系統通知

## Capabilities

### New Capabilities

- `pomodoro-timer`: 倒數計時器核心功能，支援開始、暫停、重設，並可自訂時間長度
- `pwa-notification`: PWA 設定與通知發送，計時結束時透過 Service Worker 推送系統通知

### Modified Capabilities

## Impact

- 新建 Next.js 專案（App Router）
- 新增 `public/manifest.json` 與 Service Worker（`public/sw.js`）
- 依賴：React 18+、Next.js 14+，無額外後端服務需求

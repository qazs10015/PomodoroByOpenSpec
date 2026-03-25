## ADDED Requirements

### Requirement: PWA 安裝支援
應用程式 SHALL 提供 Web App Manifest，使其可被安裝至使用者的桌面或主畫面。

#### Scenario: 瀏覽器顯示安裝提示
- **WHEN** 使用者以支援 PWA 的瀏覽器訪問網站
- **THEN** 瀏覽器顯示「安裝應用程式」提示或在網址列顯示安裝圖示

#### Scenario: Manifest 正確載入
- **WHEN** 瀏覽器請求 `/manifest.json`
- **THEN** 伺服器回傳包含 `name`、`icons`、`start_url`、`display: standalone` 的有效 manifest

### Requirement: 通知權限請求
應用程式 SHALL 在適當時機請求使用者授予通知權限，且 MUST 只在使用者主動互動後才請求。

#### Scenario: 首次請求通知權限
- **WHEN** 使用者點擊「啟用通知」按鈕或開始第一次計時
- **THEN** 瀏覽器顯示通知權限請求對話框

#### Scenario: 使用者拒絕通知權限
- **WHEN** 使用者拒絕通知權限
- **THEN** 應用程式繼續正常運作，計時結束時以頁面內視覺提示（標題閃爍）替代系統通知

#### Scenario: 使用者已授予通知權限
- **WHEN** 頁面載入時通知權限已為 `granted`
- **THEN** 應用程式不再重複請求權限

### Requirement: 計時結束系統通知
當計時器歸零時，系統 SHALL 透過 Web Notifications API 發送系統通知。

#### Scenario: 計時結束發送通知（頁面在前景）
- **WHEN** 計時器歸零且使用者已授予通知權限
- **THEN** 系統發送標題為「番茄鐘結束！」的系統通知

#### Scenario: 計時結束發送通知（頁面在背景）
- **WHEN** 計時器歸零，頁面在背景且使用者已授予通知權限
- **THEN** Service Worker SHALL 發送系統通知，即使頁面不在前景也能收到

#### Scenario: 通知權限未授予時的 fallback
- **WHEN** 計時器歸零且通知權限為 `denied` 或 `default`
- **THEN** 頁面標題閃爍並顯示「時間到！」提示，不顯示系統通知

### Requirement: Service Worker 離線快取
應用程式 SHALL 透過 Service Worker 快取靜態資源，使其在離線或弱網路環境下仍可正常使用計時器功能。

#### Scenario: 離線訪問
- **WHEN** 使用者在無網路連線時開啟已安裝的 PWA
- **THEN** 應用程式正常載入並可使用計時器功能

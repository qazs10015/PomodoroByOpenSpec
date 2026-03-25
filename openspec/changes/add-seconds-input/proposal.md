## Why

現有計時器只支援以整數分鐘設定時間，無法設定秒數（例如 1 分 30 秒），對需要精確控制時間的使用者造成不便。

## What Changes

- 將時間輸入介面從「單一分鐘欄位」改為「分鐘 + 秒數」兩個欄位
- `useTimer` hook 的 `setDuration` 介面從接受分鐘數改為接受總秒數（或分鐘+秒數）
- 分鐘範圍：0–99，秒數範圍：0–59，總時間須至少 1 秒

## Capabilities

### New Capabilities

### Modified Capabilities

- `pomodoro-timer`: 自訂計時時間的需求改變，從「以分鐘設定」擴展為「以分鐘與秒數設定」

## Impact

- `app/hooks/useTimer.ts`：`setDurationMinutes` 改為 `setDuration(minutes, seconds)`
- `app/components/PomodoroTimer.tsx`：時間輸入 UI 改為雙欄位（分 / 秒）
- 無新增依賴、無 API 變更

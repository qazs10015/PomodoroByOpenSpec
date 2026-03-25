## Context

現有 `useTimer` hook 以 `durationMinutes: number` 管理計時長度，`setDurationMinutes(minutes)` 接受整數分鐘。`PomodoroTimer` 元件有單一 `<input type="number">` 供使用者輸入分鐘。本次改動範圍小，僅涉及 hook 介面與 UI 輸入元件。

## Goals / Non-Goals

**Goals:**
- 使用者能分別設定分鐘（0–99）與秒數（0–59）
- 總時間最少 1 秒
- 現有開始、暫停、繼續、重設邏輯不受影響

**Non-Goals:**
- 小時設定
- 鍵盤快捷鍵或滾輪調整時間

## Decisions

### 1. hook 介面：改為 `setDuration(minutes, seconds)`
- **選擇理由**：明確分離分鐘與秒數，呼叫端不需自行換算，也不會混淆「傳入的是秒還是分」。
- **替代方案**：`setDurationSeconds(totalSeconds)` — 換算交給呼叫端，彈性高但語意不夠直覺。
- **內部儲存**維持 `remainingSeconds`（總秒數），不需改變計時邏輯。

### 2. UI：分鐘與秒數各自獨立的 `<input type="number">`
- **選擇理由**：與現有輸入風格一致，驗證邏輯清晰（分：0–99，秒：0–59）。
- **替代方案**：單一文字欄位解析「mm:ss」格式 — 驗證複雜，使用者輸入錯誤率較高。

## Risks / Trade-offs

- [分=0、秒=0 的邊界] → 送出前檢查總秒數 ≥ 1，顯示錯誤訊息
- [秒數欄位輸入 60 以上] → blur 時自動 clamp 至 59 並顯示提示

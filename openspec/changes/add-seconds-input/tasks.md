## 1. 更新 useTimer hook 介面

- [x] 1.1 將 `setDurationMinutes(minutes)` 改為 `setDuration(minutes, seconds)`，內部換算為總秒數
- [x] 1.2 更新驗證邏輯：分鐘 0–99、秒數 0–59、總秒數 ≥ 1
- [x] 1.3 更新 `durationMinutes` 相關 state，改為同時追蹤 `durationMinutes` 與 `durationSeconds`

## 2. 更新 PomodoroTimer UI

- [x] 2.1 將單一分鐘輸入欄位拆為「分鐘」與「秒數」兩個獨立 `<input type="number">`
- [x] 2.2 分鐘欄位：範圍 0–99；秒數欄位：範圍 0–59
- [x] 2.3 實作雙欄位的 blur/Enter 驗證，呼叫 `setDuration(minutes, seconds)`
- [x] 2.4 實作總時間為零（分=0、秒=0）的錯誤提示「總時間至少需 1 秒」
- [x] 2.5 計時器 idle 時，將兩個欄位的值與當前 duration 保持同步

## 3. 驗證

- [ ] 3.1 確認設定 1 分 30 秒後計時器從 01:30 開始倒數
- [ ] 3.2 確認設定 0 分 30 秒後計時器從 00:30 開始倒數
- [ ] 3.3 確認分=0、秒=0 時顯示錯誤，無法開始計時

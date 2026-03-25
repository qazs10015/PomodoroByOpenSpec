# 番茄鐘 Pomodoro Timer

使用 Next.js 16 + PWA 製作的番茄鐘，計時結束時發送系統通知。

## 啟動開發環境

```bash
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)

## 建置與啟動

```bash
npm run build
npm start
```

## 注意事項

### 通知無法顯示

如果計時結束後沒有收到通知，請依序確認：

1. **瀏覽器通知權限**：前往 `chrome://settings/content/notifications`，確認「預設行為」不是「不允許網站傳送通知」，且 localhost 沒有被封鎖。

2. **macOS 系統通知權限**：前往「系統設定 > 通知 > Google Chrome」，確認已開啟通知，且通知樣式設為「橫幅」或「提示」（若設為「無」，通知只會進通知中心而不會彈出）。

3. **勿擾 / 專注模式**：確認 macOS 右上角沒有啟用「專注模式」，啟用中時所有通知都會被靜音。

4. **iOS Safari**：iOS 16.4 以下不支援 PWA 安裝後的通知，計時結束時將以頁面標題閃爍替代。

### Service Worker 在開發模式下不啟用

`next-pwa` 在 `NODE_ENV=development` 時會自動停用 Service Worker，這是預設行為。直接使用 `new Notification()` 的前景通知仍然正常運作；若需要測試背景通知，請改用 `npm run build && npm start`。

### 需使用 webpack 模式

Next.js 16 預設使用 Turbopack，但 `next-pwa` 依賴 webpack 插件。本專案的 `dev` 和 `build` 指令已加上 `--webpack` 旗標，請勿移除。

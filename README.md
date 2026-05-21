# SP_ETH_Railway 專題報告簡報

極簡專業深色模式簡報網頁，依 **ui-ux-pro-max** 設計規範製作。

## 檔案結構

```
report/
├── index.html              # 主頁面
├── css/styles.css          # 樣式（Dark OLED、Poppins + Open Sans）
├── js/
│   ├── main.js             # 導航、資料載入
│   └── charts.js           # Chart.js 趨勢圖
├── data/
│   ├── project-data.json   # 專案內容（可編輯）
│   └── metrics-sample.json # 圖表示範數據
├── assets/logo.svg
└── README.md
```

## 開啟方式

因需透過 `fetch` 載入 JSON，請使用本機 HTTP 伺服器，**不要**直接雙擊 `index.html`（`file://` 會阻擋載入）。

### 方法一：Python

```powershell
cd C:\Users\chuwe\Downloads\report
python -m http.server 8080
```

瀏覽器開啟：http://localhost:8080

### 方法二：Node.js

```powershell
npx --yes serve C:\Users\chuwe\Downloads\report -p 8080
```

## 設計規範（ui-ux-pro-max）

| 項目 | 採用 |
|------|------|
| 風格 | Dark Mode (OLED) — #0A0E27 / #121212 |
| 字體 | Poppins（標題）+ Open Sans（內文） |
| 圖表 | Chart.js Line / Bar，主色 #0080FF |
| 互動 | 側邊欄導航、scroll spy、響應式漢堡選單 |
| 無障礙 | SVG 圖示、aria 標籤、prefers-reduced-motion |

## 自訂內容

編輯 `data/project-data.json` 可更新專題文字、里程碑、MQTT 表格；編輯 `data/metrics-sample.json` 可更新圖表數據。

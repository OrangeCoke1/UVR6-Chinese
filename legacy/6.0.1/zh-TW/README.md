# UVR 6 繁體中文語言包

適用於 Windows 版 Ultimate Vocal Remover **6.0.1**。這是獨立維護的非官方翻譯，使用 UVR 自帶的語言切換功能。安裝無需聯網，也無需安裝 Python。

[简体中文说明](https://github.com/OrangeCoke1/UVR6-Chinese/blob/main/README.md) · [繁體中文說明](https://github.com/OrangeCoke1/UVR6-Chinese/blob/main/zh-TW/README.md)

[下载简体中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-CN-6.0.1.zip) · [下載繁體中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-TW-6.0.1.zip)

兩版共用「中文」選項與相同的目標檔案，只能安裝一種。切換簡繁體時，請先依下方說明用舊版的 `Uninstall.cmd` 解除安裝，再安裝新版。

繁體版以 OpenCC 轉換簡體譯文，採用臺灣用語。安裝前請確認 UVR 內含 `PySide6\translations\qtbase_zh_TW.qm`。

## 原專案與致謝

- **原專案** [Ultimate Vocal Remover](https://github.com/Anjok07/ultimatevocalremovergui)
- **核心開發者** Anjok07、Aufr33
- **漢化維護** [OrangeCoke1](https://github.com/OrangeCoke1)

感謝兩位核心開發者和所有貢獻者。本專案提供中文本地化支援。原軟體版權歸原作者所有，詳見 [版權與許可宣告](NOTICE.txt)。

## 安裝

1. 退出 UVR 並停止 UVR_CLI 任務。將整個 ZIP 解壓到任意資料夾，保留所有檔案。無需複製到 UVR 安裝目錄。
2. **預設安裝**請按兩下解壓後的 `Install.cmd`。**自訂安裝**請把包含 `UVR.exe` 的資料夾拖到 `Install.cmd` 上。
3. 重新開啟 UVR。若介面仍是英文，按 **Ctrl + 逗號** 開啟 **Settings Guide**，在 **General → Language** 中選擇 **中文**。

預設安裝位置為 `%LOCALAPPDATA%\Programs\Ultimate Vocal Remover 6`。安裝程式會檢查語言模板與語言包的 SHA-256 校驗值。遇到其他版本或不同的同名檔案會停止。請勿覆蓋已有的第三方翻譯。

## 手動安裝

如果電腦不允許執行命令腳本，可先確認版本與下方模板校驗值相符，再手動複製下表中的檔案。所有目標路徑都相對於 UVR 安裝目錄。遇到同名檔案時請先停止並核對來源。

| 來源 | 複製到 |
| --- | --- |
| 本包的 `uvr6_zh.qm` | `uvr6\ui\translations\uvr6_zh.qm` |
| UVR 自帶的 `PySide6\translations\qtbase_zh_TW.qm` | `uvr6\ui\translations\qtbase_zh.qm` |

第二個檔案負責「確定」「取消」等通用按鈕。請複製一份並在目標位置改名，保留原件。安裝腳本不修改程式、模型、個人設定或系統環境變數。

## 切換與解除安裝

僅切換語言時，在「設定指南 → 一般 → 語言」中選擇 English 即可。

徹底解除安裝時，先切回 English 或系統預設，退出 UVR，再按兩下本版本的 `Uninstall.cmd`。自訂安裝可將 UVR 資料夾拖到該腳本上。解除安裝會核對檔案內容，只移除與此包匹配的語言檔案。若更新後校驗不通過，請核對上表中的兩個目標檔案，避免誤刪新版自帶翻譯。

## 翻譯範圍

本版語言模板共 3,059 條。語言包提供 2,986 條譯文，保留 73 條原樣顯示的專名、連結、單位、格式和檔名字尾。覆蓋主視窗、設定、下載中心、分離、整合、音訊工具、常見提示與錯誤訊息。

部分較長的幫助條目採用簡明譯法。英文許可證正文保留。模型名稱、程式內部標識、診斷日誌、上游沒有開放翻譯的字串及線上內容可能仍為英文。未更改音訊處理演算法。

## 維護譯文

普通安裝直接使用編譯好的 `.qm` 檔案。修改翻譯時使用 Python 3.9 或更高版本，只需標準庫。

- `zh-TW.json` 每行一條，鍵為完整英文原文 SHA-256 的前 20 個十六進位制字元。`en` 是便於搜尋的原文開頭，`zh` 是譯文。
- 只編輯 `zh`。保留形如 `{name}`、`{0:.1f}` 的變數、檔名佔位符和換行標記。`%ORIGINAL%` 會插入完整的原版許可頁。
- `build.py` 讀取本機應用的 `uvr6/ui/translations/uvr6_template.ts`，檢查變數並生成 Qt 語言包和校驗檔案。相同的輸入會生成相同的輸出。

在 zh-TW 目錄開啟終端執行以下命令。自訂安裝時可在腳本名後加上帶引號的 UVR 安裝路徑。

```powershell
python build.py
python build.py --check
```

提交譯文時同時更新 `uvr6_zh.qm` 和 `uvr6_zh.sha256`。更新已安裝的語言包時，先用舊版腳本解除安裝，再執行新版安裝腳本。

本版模板 SHA-256 為 `3f87b3ec28407aec0eb9feb5c9370fcdcf1856d723d5e95d187e2a56020926e1`。移植到其他版本時，需對照新模板補譯、複核變數和介面，再同步更新構建工具和安裝腳本中的模板校驗值。

## 來源

英文條目來自 Ultimate Vocal Remover 6.0.1 的翻譯模板，編譯產物包含 Qt 查詢譯文所需的英文鍵。上游版權和 MIT 許可宣告見 [NOTICE.txt](NOTICE.txt)。本倉庫不包含 UVR 可執行程式、Qt 元件、模型、日誌、音訊或使用者配置。

# UVR 6 中文语言包 · 繁體中文語言包

适用于 [Ultimate Vocal Remover 6.0.3](https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3) · [简体中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-CN-6.0.3.zip) · [繁體中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-TW-6.0.3.zip)

## 简体中文

UVR 6.0.3 已内置简体中文。如果只需要内置版，在 **Settings Guide → General → Language** 选择 **简体中文** 即可。若想使用本项目的译文，请按以下步骤导入。

1. 下载对应的 6.0.3 ZIP，解压到任意文件夹。
2. 打开 **设置指南 → 常规 → 语言**，找到 **更多语言（More Languages）**，点击 **安装语言（Install Language...）**。
3. 选择解压后的 `UVR6-zh-CN-6.0.3.ts`，确认安装并切换。繁体版选择文件名中带 `zh-TW` 的文件。

简繁两版可以同时安装。切换时选择带“已安装”标记的版本。在“更多语言”中可移除导入的语言包。无需运行脚本或覆盖程序文件。部分 Qt 通用按钮可能仍显示英文。

## 繁體中文

1. 下載上方的繁體中文 ZIP，解壓縮至任意資料夾。
2. 開啟 **Settings Guide → General → Language**，在 **More Languages** 中點選 **Install Language...**。
3. 選擇 `UVR6-zh-TW-6.0.3.ts`，確認安裝並切換至繁體中文。

兩版可同時安裝。日後可在「設定指南 → 一般 → 語言」切換，或在「更多語言」移除已安裝的語言包。無須執行腳本或覆寫程式檔案。部分 Qt 按鈕可能仍顯示英文。

## UVR 6.0.1 旧版 / 舊版

[简体中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-CN-6.0.1.zip) · [繁體中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-TW-6.0.1.zip)

仅供 6.0.1 使用。退出 UVR 和 UVR_CLI，完整解压后双击 `Install.cmd`。自定义安装请将包含 `UVR.exe` 的文件夹拖到脚本上。两版共用文件，切换前先用原包的 `Uninstall.cmd` 卸载。请勿在 6.0.3 运行旧脚本。

僅供 6.0.1 使用。關閉 UVR 和 UVR_CLI，完整解壓縮後按兩下 `Install.cmd`。自訂安裝請將包含 `UVR.exe` 的資料夾拖到腳本上。切換前先用原包的 `Uninstall.cmd` 解除安裝。請勿在 6.0.3 執行舊腳本。

## 翻译来源与维护

本项目由 [OrangeCoke1](https://github.com/OrangeCoke1) 独立维护，感谢 [UVR](https://github.com/Anjok07/ultimatevocalremovergui) 核心开发者 Anjok07、Aufr33 和所有贡献者。上游版权及 MIT 许可见 [NOTICE.txt](NOTICE.txt)。

6.0.3 以[上游模板和简体译文](https://github.com/Anjok07/ultimatevocalremovergui/tree/v6.0.3/uvr6/ui/translations)为基础，沿用本项目已有译文，繁体版通过 OpenCC 转换为台湾用语。每版包含 3,257 条，专名、链接和英文许可等保留原文。可用 Qt Linguist 编辑对应的 `.ts` 文件，请保留原文、变量、标签与链接。旧版构建工具位于 `legacy/6.0.1`。

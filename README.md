# UVR 6 中文语言包 · 简体中文 / 繁體中文

适用于 Windows 版 Ultimate Vocal Remover **6.0.1**。这是独立维护的非官方翻译，使用 UVR 自带的语言切换功能。安装无需联网，也无需安装 Python。

[简体中文说明](https://github.com/OrangeCoke1/UVR6-Chinese/blob/main/README.md) · [繁體中文說明](https://github.com/OrangeCoke1/UVR6-Chinese/blob/main/zh-TW/README.md)

[下载简体中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-CN-6.0.1.zip) · [下載繁體中文 ZIP](https://github.com/OrangeCoke1/UVR6-Chinese/raw/refs/heads/main/UVR6-zh-TW-6.0.1.zip)

两版共用“中文”选项和相同的目标文件，只能安装一种。切换简繁体时，请先按下文说明用旧包的 `Uninstall.cmd` 卸载，再安装新包。

## 原项目与致谢

- **原项目** [Ultimate Vocal Remover](https://github.com/Anjok07/ultimatevocalremovergui)
- **核心开发者** Anjok07、Aufr33
- **汉化维护** [OrangeCoke1](https://github.com/OrangeCoke1)

感谢两位核心开发者和所有贡献者。本项目提供中文本地化支持。原软件版权归原作者所有，详见 [版权与许可声明](NOTICE.txt)。

## 简体中文安装

1. 退出 UVR 并停止 UVR_CLI 任务。将整个 ZIP 解压到任意文件夹，保留所有文件。无需复制到 UVR 安装目录。
2. **默认安装**请双击解压后的 `Install.cmd`。**自定义安装**请把包含 `UVR.exe` 的文件夹拖到 `Install.cmd` 上。
3. 重新打开 UVR。若界面仍是英文，按 **Ctrl + 逗号** 打开 **Settings Guide**，在 **General → Language** 中选择 **中文**。

默认安装位置为 `%LOCALAPPDATA%\Programs\Ultimate Vocal Remover 6`。安装程序会检查语言模板与语言包的 SHA-256 校验值。遇到其他版本或不同的同名文件会停止。请勿覆盖已有的第三方翻译。

## 手动安装

如果电脑不允许运行命令脚本，可先确认版本与下方模板校验值相符，再手动复制下表中的文件。所有目标路径都相对于 UVR 安装目录。遇到同名文件时请先停止并核对来源。

| 来源 | 复制到 |
| --- | --- |
| 本包的 `uvr6_zh.qm` | `uvr6\ui\translations\uvr6_zh.qm` |
| UVR 自带的 `PySide6\translations\qtbase_zh_CN.qm` | `uvr6\ui\translations\qtbase_zh.qm` |

第二个文件负责“确定”“取消”等通用按钮。请复制一份并在目标位置改名，保留原件。安装脚本不修改程序、模型、个人设置或系统环境变量。

## 切换与卸载

仅切换语言时，在“设置指南 → 常规 → 语言”中选择 English 即可。

彻底卸载时，先切回 English 或系统默认，退出 UVR，再双击本版本的 `Uninstall.cmd`。自定义安装可将 UVR 文件夹拖到该脚本上。卸载会核对文件内容，只移除与此包匹配的语言文件。若更新后校验不通过，请核对上表中的两个目标文件，避免误删新版自带翻译。

## 翻译范围

本版语言模板共 3,059 条。语言包提供 2,986 条译文，保留 73 条原样显示的专名、链接、单位、格式和文件名后缀。覆盖主窗口、设置、下载中心、分离、集成、音频工具、常见提示与错误消息。

部分较长的帮助条目采用简明译法。英文许可证正文保留。模型名称、程序内部标识、诊断日志、上游没有开放翻译的字符串及在线内容可能仍为英文。未更改音频处理算法。

## 维护译文

普通安装直接使用编译好的 `.qm` 文件。修改翻译时使用 Python 3.9 或更高版本，只需标准库。

- `zh-CN.json` 每行一条，键为完整英文原文 SHA-256 的前 20 个十六进制字符。`en` 是便于搜索的原文开头，`zh` 是译文。
- 只编辑 `zh`。保留形如 `{name}`、`{0:.1f}` 的变量、文件名占位符和换行标记。`%ORIGINAL%` 会插入完整的原版许可页。
- `build.py` 读取本机应用的 `uvr6/ui/translations/uvr6_template.ts`，检查变量并生成 Qt 语言包和校验文件。相同的输入会生成相同的输出。

在仓库目录打开终端运行以下命令。自定义安装时可在脚本名后加上带引号的 UVR 安装路径。

```powershell
python build.py
python build.py --check
```

提交译文时同时更新 `uvr6_zh.qm` 和 `uvr6_zh.sha256`。更新已安装的语言包时，先用旧版脚本卸载，再运行新版安装脚本。

本版模板 SHA-256 为 `3f87b3ec28407aec0eb9feb5c9370fcdcf1856d723d5e95d187e2a56020926e1`。移植到其他版本时，需对照新模板补译、复核变量和界面，再同步更新构建工具和安装脚本中的模板校验值。

## 来源

英文条目来自 Ultimate Vocal Remover 6.0.1 的翻译模板，编译产物包含 Qt 查找译文所需的英文键。上游版权和 MIT 许可声明见 [NOTICE.txt](NOTICE.txt)。本仓库不包含 UVR 可执行程序、Qt 组件、模型、日志、音频或用户配置。

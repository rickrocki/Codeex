# Codeex Windows v1.5

[下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v1.5/Codeex-Windows-v1.5-x64.exe) · [下载安卓版](https://github.com/rickrocki/Codeex-Updates/releases/latest) · [查看源码](https://github.com/rickrocki/Codeex/tree/v1.5)

Codeex 让你在安卓手机上继续电脑里的 Codex 或 DeepSeek Harness 对话。手机和电脑都能给同一轮 Codex 任务追加指令。两项服务分别扫码，可按需安装。

## 更新已配对的设备

1. 等当前任务结束，完全退出 Codex 和系统托盘中的 Codeex。
2. 在电脑上运行 `Codeex-Windows-v1.5-x64.exe`，点「更新 Codex 配套」。支持从 v1.0、v1.3 或 v1.4 安装版更新，保留配对、中继和转发器设置。源码安装用户请使用[原维护入口](https://github.com/rickrocki/Codeex/blob/v1.5/AIHUB-LOCAL.md)。
3. 重开 Codeex 和 Codex。在手机上进入「设置 → 应用更新」，将安卓版更新到 v1.4。无需重新扫码。

## 第一次使用

1. 在电脑上打开并登录 [Codex](https://openai.com/codex/)。运行 Windows 安装包，勾选「允许手机和电脑向同一轮 Codex 任务追加指令」，点「安装 Codex 配套」。
2. 完全退出再重开 Codex。从开始菜单打开 Codeex，进入「扫码配对」，点「显示二维码」。
3. 安装安卓端，用手机扫描电脑显示的二维码。已有设备时，点「设置 → 设备管理 → ＋ → 扫码添加」。
4. 手机侧栏选择「Codex」，打开「最近会话」或展开工作区，点开一条对话。

只用 DeepSeek Harness 时，在电脑上退出 DeepSeek Harness，运行安装包，选择「安装 DeepSeek 配套」。此功能适配手机插件 0.5.209。重开 DeepSeek Harness，进入手机面板，用 Codeex 单独扫码。

## 查看任务和回答问题

- 侧栏可切换「关注会话」和「最近会话」。最近会话默认显示 5 条，超过 5 条时可展开全部或收起。
- 手机回到前台后可以继续回答当前任务中待处理的问题。跳过一道题需要再次确认。
- Windows 配套优先使用当前安装的 Codex 桌面版。支持 Persistent 的模型可在手机输入框下方点模型名开启，下一轮任务生效。

本项目供个人学习交流，请勿商用。Windows 安装包未签署发布者证书，请从项目发布页下载。

# Pilot v2.2 · Windows

[下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.2/Pilot-Windows-v2.2-x64.exe) · [下载安卓 v2.1](https://github.com/rickrocki/Codeex-Updates/releases/download/v2.1/Codeex-Pilot-v2.1.apk) · [查看源码](https://github.com/rickrocki/Codeex/tree/v2.2)

这次只更新 Windows 端。升级 Pilot 时可以让 Codex 继续运行，手机保留原有配对。已在使用安卓 v2.1 的用户无需重新安装手机应用。

## 本版改动

- **长对话同步** 电脑增量读取聊天文字、进度和最终回复，跳过超大的工具输出，修复手机能看到会话、却收不到新消息或无法追加指令的问题。图片可按需查看，文件仍通过「文件互传」收发。
- **后台更新** 安装 v2.2 后，Pilot 会在后台检查、下载并校验新版本。将 Pilot 窗口收起到系统托盘，等手机任务、待答问题和文件传输结束，就能自动切换。手机会短暂重连，兼容的 Codex 桌面任务可继续运行。
- **启动失败自动回退** 后续更新时，若新服务启动或连接检查失败，Pilot 会恢复原版并暂停自动重试该版本。可在「更新」页手动重试。

## 从旧版升级

1. 下载 **Pilot-Windows-v2.2-x64.exe**。旧版自动更新可能会等待 Codex 退出。要让 Codex 继续运行，请手动安装本版。
2. 等手机任务、待答问题和文件传输结束，从 Windows 系统托盘退出旧版 Pilot 或 Codeex。**Codex 可以保持打开。**
3. 运行安装包，点击「更新 Codex 配套」。更新完成后服务自动启动。正在运行的 Codex 继续使用原有连接，下次正常启动时会自动使用新版桥接。
4. 打开 Pilot 的「更新 → 检查更新」，确认显示 v2.2。要接收后续静默更新，请勾选「自动下载并安装正式版」。

手动安装只需下载 Pilot 开头的 EXE。Codeex 开头的 EXE 供旧版自动更新使用，两者安装的组件相同。Windows 安装程序未使用发布者证书签名。

## 首次连接手机

1. 在安卓 ARM64 手机上安装上方的 Pilot APK。在 Windows x64 电脑上运行 Pilot 安装程序，按需选择下面的服务。
2. **Codex** 在电脑上安装并登录 [Codex](https://chatgpt.com/codex)，勾选「允许手机和电脑向同一轮 Codex 任务追加指令」，点击「安装 Codex 配套」。首次启用后重新打开 Codex，在 Pilot 的「扫码配对」中点击「显示二维码」。
3. **DeepSeek Harness** 如果电脑已安装 0.5.209 版手机插件，先退出 DeepSeek Harness，点击「安装 DeepSeek 配套」。重新打开 DeepSeek Harness，在左下角的「手机面板」里获取二维码。
4. 打开手机「设置 → 设备管理 → ＋」，分别扫描需要连接的服务。打开同一条对话，确认手机能看到电脑的新回复。请勿公开配对二维码或中继信息。

供个人学习交流，请勿商用。各组件遵循相应许可。

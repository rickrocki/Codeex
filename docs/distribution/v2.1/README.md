# Pilot v2.1

[下载安卓 APK](https://github.com/rickrocki/Codeex-Updates/releases/download/v2.1/Codeex-Pilot-v2.1.apk) · [下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.1/Pilot-Windows-v2.1-x64.exe) · [查看源码](https://github.com/rickrocki/Codeex/tree/v2.1)

Codeex 现已更名为 Pilot。用安卓手机连接电脑上的 Codex 和 DeepSeek Harness，继续历史对话、查看任务进度、追加指令，或在两端互传文件。

## 本版改动

- 浅色对话页采用淡蓝底色，侧栏滑动时逐渐过渡到模糊背景，减少中间的色块分界和文字重影。
- Windows 端检查会话连接时，如果临时查询失败，先重新确认一次。检测到任务确实已切换时仍会停止转发，避免把追加指令送到另一轮任务。
- 遇到连接状态无法确认时，会告诉你消息尚未转发。若已经发送但尚未收到回执，请先检查对话再决定是否补发。

## 现有用户升级

1. 等待任务和文件传输结束，完全退出 Codex 和托盘中的旧版服务，再运行 **Pilot-Windows-v2.1-x64.exe**。选择更新，按提示启用双端追加，随后重新打开 Codex。Windows 安装程序未使用发布者证书签名。
2. 在安卓手机的「设置 → 应用更新」里检查更新，或直接下载安装 APK。请保留原应用并覆盖安装，原配对和设置会保留。建议手机与电脑一起升级，连接修复位于 Windows 端。
3. Windows 页面中以 Codeex 开头的 EXE 专供旧版自动更新。两个 EXE 安装的 Pilot 组件完全一致，只需运行一个。安卓文件名前缀用于兼容旧版更新器，安装后显示为 Pilot。

## 首次使用

- **Codex** 在 Windows 上安装并登录 Codex，安装 Pilot 时勾选双端追加，重新启动 Codex。进入 Pilot 的「扫码配对 → 显示二维码」，用手机扫码。
- **Deepseek** 使用 DeepSeek Harness 的手机面板单独配对。Windows 安装器可适配已安装的 0.5.209 手机插件。
- **多设备** 打开手机「设置 → 设备管理 → ＋」，分别扫码。两边可使用不同线路，请勿公开二维码、中继地址或配对信息。
- **文件互传** 在电脑「互传」页选择手机并拖入文件，或在手机聊天页点右上角「⋯ → 文件互传」，选择电脑和文件。

安卓版本支持 ARM64，构建号为 624。Windows 版适用于 x64。供个人学习交流，请勿商用。各组件遵循相应许可。

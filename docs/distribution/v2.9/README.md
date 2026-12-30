# Pilot v2.9 · Windows

[下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.9/Pilot-Windows-v2.9-x64.exe) · [下载安卓最新版](https://github.com/rickrocki/Codeex-Updates/releases/latest) · [查看源码](https://github.com/rickrocki/Codeex/tree/v2.9)

搭配安卓 v2.14，打开侧栏时只同步会话目录的变化，点开对话再读取正文。切换会话先显示最近的文字，断线后可以补齐消息。原有配对和中继设置会保留，中继服务器无需更新。

## 同步消息和图片

- Windows 用 SQLite 为每个会话缓存最近 2,000 条消息，记录文字、工具名称和使用次数、附件路径或引用。更早的消息可在手机上向上翻看。
- 聊天页自动显示高清压缩预览。JPEG 质量设为 80 至 90，预览图最长边为 4,096 像素，最大 1 MiB。点开查看原图，长按保存原图。
- DeepSeek 使用安装包内的独立模块。首次安装或从旧插件切换时，请按下方 DeepSeek 步骤操作。

## 在手机上查找消息和文件

1. 打开对话，点顶部标题进入「对话目录」。输入关键词搜索已经加载的消息和文件名。要查更早的内容，点「加载更早消息」。
2. 点提问或回复跳到原文。点文件可查看详情或保存，放大图片后可以左右拖动，缩回原大小后再滑动切图。
3. 要从电脑发送文件，打开 Pilot 的「文件互传」，选好手机后拖入文件。手机在聊天页点「⋯ → 文件互传」接收。

## 升级电脑端

- **已安装 v2.2 至 v2.8** 打开 Pilot 的「更新 → 检查更新」，或勾选「自动下载并安装正式版」，将 Pilot 收起到系统托盘。手机任务、待答问题和文件传输结束后会自动切换。Codex 可以继续运行，手机会短暂重连。
- **手动安装** 下载上方的 Windows 安装包。等手机任务、待答问题和文件传输结束，从托盘退出 Pilot 或 Codeex。运行 **Pilot-Windows-v2.9-x64.exe**，点击「更新 Codex 配套」。无需退出 Codex。
- **确认版本** 打开 Pilot 的「更新」页，确认显示 Windows v2.9。已打开的 Codex 沿用原有连接，下次正常启动时会自动加载新版桥接。

手动安装只需下载 Pilot 开头的 EXE。Codeex 开头的 EXE 供旧版自动更新使用，两者安装的组件相同。Windows 安装程序未使用发布者证书签名。

## 首次连接手机

1. 在安卓 ARM64 手机上安装上方的 Pilot APK。在 Windows x64 电脑上运行 Pilot 安装程序，按需选择下面的服务。
2. **Codex** 在电脑上安装并登录 [Codex](https://chatgpt.com/codex)，勾选「允许手机和电脑向同一轮 Codex 任务追加指令」，点击「安装 Codex 配套」。首次启用后重新打开 Codex，在 Pilot 的「扫码配对」中点击「显示二维码」。
3. **DeepSeek Harness** 先退出 DeepSeek Harness，运行上方 Windows 安装包并点击「安装 DeepSeek 配套」。安装程序会备份桌面配置并启用 Pilot 模块。重新打开 Harness 后，原有配对可继续使用。首次配对在左下角「手机面板」获取二维码。
4. 打开手机「设置 → 设备管理 → ＋」，分别扫描需要连接的服务。打开同一条对话，确认手机能看到电脑的新回复。请勿公开配对二维码或中继信息。

供个人学习交流，请勿商用。各组件遵循相应许可。

# Pilot v2.5 · Windows

[下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.5/Pilot-Windows-v2.5-x64.exe) · [下载安卓最新版](https://github.com/rickrocki/Codeex-Updates/releases/latest) · [查看源码](https://github.com/rickrocki/Codeex/tree/v2.5)

两端更新到 v2.5 后，手机切到后台也能跟进电脑发起的 Codex 任务。任务结束后，实时活动会更新，未读会话在侧栏显示绿点。原有配对和中继设置会保留。

## 在手机跟进任务

1. 允许 Pilot 发送通知。手机支持实时活动时，开启这项权限即可查看任务进度和完成提示。
2. 打开有输入权限的 Codex 对话。任务进行中点发送，补充要求会直接插入本轮。开启「回车发送」后，按回车也能直接插入。任务已切换时，请先核对对话再发送。
3. 多条任务同时运行时，打开侧栏查看哪些已经完成。点开对应对话后，该条绿点消失。
4. 需要中断当前任务时，点停止并确认。

## 升级电脑端

- **已安装 v2.2 至 v2.4** 打开 Pilot 的「更新 → 检查更新」，或勾选「自动下载并安装正式版」，将 Pilot 收起到系统托盘。手机任务、待答问题和文件传输结束后会自动切换。Codex 可以继续运行，手机会短暂重连。
- **手动安装** 下载上方的 Windows 安装包。等手机任务、待答问题和文件传输结束，从托盘退出 Pilot 或 Codeex。运行 **Pilot-Windows-v2.5-x64.exe**，点击「更新 Codex 配套」。无需退出 Codex。
- **确认版本** 打开 Pilot 的「更新」页，确认显示 Windows v2.5。已打开的 Codex 沿用原有连接，下次正常启动时会自动加载新版桥接。

手动安装只需下载 Pilot 开头的 EXE。Codeex 开头的 EXE 供旧版自动更新使用，两者安装的组件相同。Windows 安装程序未使用发布者证书签名。

## 首次连接手机

1. 在安卓 ARM64 手机上安装上方的 Pilot APK。在 Windows x64 电脑上运行 Pilot 安装程序，按需选择下面的服务。
2. **Codex** 在电脑上安装并登录 [Codex](https://chatgpt.com/codex)，勾选「允许手机和电脑向同一轮 Codex 任务追加指令」，点击「安装 Codex 配套」。首次启用后重新打开 Codex，在 Pilot 的「扫码配对」中点击「显示二维码」。
3. **DeepSeek Harness** 如果电脑已安装 0.5.209 版手机插件，先退出 DeepSeek Harness，点击「安装 DeepSeek 配套」。重新打开 DeepSeek Harness，在左下角的「手机面板」里获取二维码。
4. 打开手机「设置 → 设备管理 → ＋」，分别扫描需要连接的服务。打开同一条对话，确认手机能看到电脑的新回复。请勿公开配对二维码或中继信息。

供个人学习交流，请勿商用。各组件遵循相应许可。

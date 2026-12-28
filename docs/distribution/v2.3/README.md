# Pilot v2.3 · Windows

[下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.3/Pilot-Windows-v2.3-x64.exe) · [下载安卓 v2.1](https://github.com/rickrocki/Codeex-Updates/releases/download/v2.1/Codeex-Pilot-v2.1.apk) · [查看源码](https://github.com/rickrocki/Codeex/tree/v2.3)

这次只更新 Windows 端。用手机或电脑发起 Codex 任务，回复完成后，手机空输入框都可以显示下一句建议。安卓 v2.1 可继续使用，原有配对保留。

## 在手机上使用预测

1. 在手机打开刚完成的对话。Pilot 优先显示 Codex 桌面端同一轮的预测。没有可用建议时，有输入权限的手机可让电脑再生成一次，可能消耗模型额度。只读设备不会触发额外请求。
2. 点「点击或按空格填入」或按空格，把建议放进草稿。可以编辑后再发送。补出的建议只在手机显示，不会自动发送或改写电脑草稿。
3. 切到后台超过 8 秒再回来，仍可获取这一轮的建议。多部手机同时打开同一轮时共用结果。电脑服务重启或缓存被淘汰后，可能重新生成。模型没有给出有效建议时，输入框保留普通提示。

## 升级电脑端

- **已安装 v2.2** 打开 Pilot 的「更新 → 检查更新」，或勾选「自动下载并安装正式版」，将 Pilot 收起到系统托盘。手机任务、待答问题和文件传输结束后会自动切换。Codex 可以继续运行，手机会短暂重连。
- **手动安装** 下载上方的 Windows 安装包。等手机任务、待答问题和文件传输结束，从托盘退出 Pilot 或 Codeex。运行 **Pilot-Windows-v2.3-x64.exe**，点击「更新 Codex 配套」。无需退出 Codex。
- **确认版本** 打开 Pilot 的「更新」页，确认显示 Windows v2.3。已打开的 Codex 沿用原有连接，下次正常启动时会自动加载新版桥接。

手动安装只需下载 Pilot 开头的 EXE。Codeex 开头的 EXE 供旧版自动更新使用，两者安装的组件相同。Windows 安装程序未使用发布者证书签名。

## 首次连接手机

1. 在安卓 ARM64 手机上安装上方的 Pilot APK。在 Windows x64 电脑上运行 Pilot 安装程序，按需选择下面的服务。
2. **Codex** 在电脑上安装并登录 [Codex](https://chatgpt.com/codex)，勾选「允许手机和电脑向同一轮 Codex 任务追加指令」，点击「安装 Codex 配套」。首次启用后重新打开 Codex，在 Pilot 的「扫码配对」中点击「显示二维码」。
3. **DeepSeek Harness** 如果电脑已安装 0.5.209 版手机插件，先退出 DeepSeek Harness，点击「安装 DeepSeek 配套」。重新打开 DeepSeek Harness，在左下角的「手机面板」里获取二维码。
4. 打开手机「设置 → 设备管理 → ＋」，分别扫描需要连接的服务。打开同一条对话，确认手机能看到电脑的新回复。请勿公开配对二维码或中继信息。

供个人学习交流，请勿商用。各组件遵循相应许可。

# Codeex Windows v1.8

[下载 Windows x64 安装包](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v1.8/Codeex-Windows-v1.8-x64.exe) · [下载安卓正式版](https://github.com/rickrocki/Codeex-Updates/releases/latest) · [查看源码](https://github.com/rickrocki/Codeex/tree/v1.8)

Codeex 可在手机上查看电脑里的 Codex 和 DeepSeek Harness 对话、回答问题和追加指令。两项服务分别扫码，按需安装。v1.8 适配新版 Codex 桌面端的启动参数，让手机和电脑继续共享同一项任务。

## 用手机创建 Codex 工作区

安卓 v1.5 配合 Windows v1.8 或更高版本使用。打开侧栏，选择 **Codex**，点电脑名称右侧的添加工作区图标。输入名称，点 **创建**，电脑会在 `文档\Codeex Workspaces` 下建好同名文件夹并登记为 Codex 项目。点工作区右侧的 **新对话**，发送第一条消息后，电脑端就能收到会话标题。

空输入框出现下一句预测时，按空格或点 **点击或按空格填入**，编辑后再发送。手机优先使用电脑端同一回合的建议。手机发起的任务结束后，如果电脑没有建议，当前聊天页可单独向 Codex 请求一次预测。

切回 App 时保留原对话和草稿。连接正常时不按离开时长强制重连，发现漏消息、待答问题或断线时会重新同步。

## 文件互传

两端需要 Windows v1.6 和安卓 v1.5 或更高版本，使用已配对且有完整权限的 Codex 连接。

- 电脑发送时，在 Codeex 点「互传」或右键托盘图标选「文件互传」。确认接收手机，将一个或多个文件拖入互传页，松开即发送。也可以点「选择文件发送」。
- 手机发送时，点右侧「互传」或按住向左滑，选电脑，点「选择文件发到电脑」。
- 接收方在互传页点保存并选择位置。支持 APK、PDF、Word 等。单个文件最多 128 MB，电脑暂存 24 小时，共计最多 512 MB 和 64 项。移除暂存不影响原件和已另存的文件。

## 升级与自动更新

从 v1.0、v1.3、v1.4、v1.5、v1.6 或 v1.7 安装版升级时，请先等任务完成，完全退出 Codex 和托盘中的 Codeex，再运行本页安装包，点「更新 Codex 配套」。保留配对和中继设置。完成后重开 Codex。旧源码版请使用[原维护入口](https://github.com/rickrocki/Codeex/blob/v1.8/AIHUB-LOCAL.md)。

从 v1.6 起，Windows 默认在启动时和每 6 小时检查 GitHub 正式版。下载并校验后，等 Codex 退出、Codeex 收到托盘且任务和传输空闲再安装。可在「更新」页关闭或手动检查。安卓在「设置 → 应用更新」里单独更新。

## 首次配对

1. 打开并登录电脑上的 Codex，运行安装程序，按需勾选允许双向追加指令，点「安装 Codex 配套」。
2. 完全退出并重新打开 Codex。从开始菜单打开 Codeex，点「扫码配对 → 显示二维码」，用安卓端扫码。
3. 如需连接 DeepSeek Harness，请先退出它，运行安装程序选择「安装 DeepSeek 配套」。适配手机插件 0.5.209。重开 DeepSeek Harness，在手机面板单独扫码。

本项目供个人学习交流，请勿商用。Windows 安装包没有独立发布者签名，更新信任该仓库的发布者。请从本项目正式发布页下载。

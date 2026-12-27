# Codeex Windows v1.10

在手机上继续电脑里的 Codex 对话、回答问题和追加指令。电脑和手机还可以互传文件。Codex 和 DeepSeek Harness 各自扫码，按需连接。

[下载 Windows x64 安装程序](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v1.10/Codeex-Windows-v1.10-x64.exe) · [下载安卓正式版](https://github.com/rickrocki/Codeex-Updates/releases/latest) · [查看源码](https://github.com/rickrocki/Codeex/tree/v1.10)

## 安装或更新

1. 新电脑先安装并登录 [Codex](https://openai.com/codex/)。等当前任务结束，完全退出 Codex 和托盘里的 Codeex。
2. 运行安装程序，点「安装 Codex 配套」或「更新 Codex 配套」。首次安装需要双向追加指令时勾选相应选项，升级会保留配对和中继设置。旧源码安装继续用[原维护入口](https://github.com/rickrocki/Codeex/blob/main/AIHUB-LOCAL.md)。
3. 重新打开 Codeex 和 Codex。首次配对从开始菜单打开 Codeex，点「扫码配对 → 显示二维码」，用手机 Codeex 扫码。已配对的手机直接进入对话。
4. 如需连接 DeepSeek Harness，退出它后在安装程序点「安装 DeepSeek 配套」。适配手机插件 0.5.209。重开 DeepSeek Harness，在手机面板单独扫码。

Windows 的「更新」页显示文件大小和下载进度。自动更新默认每 6 小时检查一次。等 Codex 退出、Codeex 收到托盘且任务、互传和侧栏写入完成后，才会自动安装。手机在「设置 → 应用更新」里单独更新。

## 检查会话同步

打开手机侧栏的「Codex」，添加工作区，点「新对话」并发送第一条消息。电脑会在「文档」的 `Codeex Workspaces` 下建立同名文件夹，在桌面侧栏登记项目和会话。若桌面仍显示旧列表，完全退出后重开 Codex。

v1.10 修复消息重试和连续发送时的模型选择问题。长对话会合并同时到达的历史读取，刷新当前任务时会核对回合并复用已完成的历史。

## 文件互传

- 电脑发给手机时，在「互传」页选择接收手机，拖入文件或点「选择文件发送」。
- 手机发给电脑时，打开右侧「互传」。安卓 v1.7 会在多台电脑间显示目标备注。核对发送按钮上的电脑名称，再选择文件。
- 收件方在「互传」里点保存。使用完整权限的 Codex 配对，单个文件上限 128 MB，暂存 24 小时，共计最多 512 MB 和 64 项。

请从项目发布页下载。Windows 安装程序没有独立的发布者签名。本项目供个人学习交流，请勿商用。

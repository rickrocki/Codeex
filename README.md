<p align="center"><img src="icon.png" width="84" alt="Pilot"></p>

# Pilot

Pilot（原 Codeex）让你在安卓手机上继续电脑里的 Codex 和 DeepSeek Harness 对话。你可以查看项目和历史消息、跟进任务进度、追加指令和下载文件。左侧栏的 **DeepSeek** 与 **Codex** 各自扫码，可以只连一边，也可以同时使用。

[Windows v2.11](https://github.com/rickrocki/Codeex-Updates/releases/tag/windows-v2.11) · [安卓最新版](https://github.com/rickrocki/Codeex-Updates/releases/latest) · [使用说明](docs/distribution/v2.11/README.md) · [参与贡献](CONTRIBUTING.md) · [Pull Requests](https://github.com/rickrocki/Codeex/pulls)

**[安卓 v3.0](android-native/README.md)** 使用 Kotlin 和 Jetpack Compose 构建。 在手机看板查看每个任务已用的时间。直接从看板发任务，新卡片会出现在运行列表末尾。左滑聊天页进入看板，右滑或按系统返回键回到原会话。

**文件互传** 需要 Windows v1.6 和安卓 v1.5 或更高版本。电脑点「文件互传」，选接收手机，直接拖入文件即可发送。手机在聊天页点右上角「⋯ → 文件互传」，安卓 v1.5 至 v1.8 点右侧「互传」。选好电脑后核对发送按钮上的目标名称。传输时可查看速度，短暂断网会自动重试当前分块。

本项目为非官方学习实践，供个人学习交流，请勿商用。各组件适用各自的许可，详见下方的来源和许可说明。

<p align="center">
  <img width="30%" src="docs/codeex/deepseek-608.png" alt="DeepSeek 工作区">
  <img width="30%" src="docs/codeex/codex-608.png" alt="Codex 工作区">
  <img width="30%" src="docs/codeex/dark-608.png" alt="Codex 深色主题">
</p>

## 连接手机

新电脑可从 [Windows v2.11 发布页](https://github.com/rickrocki/Codeex-Updates/releases/tag/windows-v2.11)下载 [Windows x64 配套](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.11/Pilot-Windows-v2.11-x64.exe)。安装程序内置运行环境，可按需安装 Codex 服务和本地插件，或为 DeepSeek Harness 安装独立接入模块。见[安装与配对说明](docs/distribution/v2.11/README.md)。已有开发版安装的电脑继续使用原有维护入口。

安装 [Pilot 安卓最新版](https://github.com/rickrocki/Codeex-Updates/releases/latest)。默认简体中文，支持 ARM64，包名为 `app.codeex.mobile`。使用同一签名的旧版可直接覆盖安装，保留配对。请勿卸载旧版或清空数据。首次使用请扫描相应服务的二维码。

| 想连接的服务 | 从哪里获取二维码 | 运行条件 |
| --- | --- | --- |
| Codex | Windows 开始菜单 → Pilot → 扫码配对 → 显示二维码 | Pilot 托盘服务运行，本机 Codex 可用。可以退出 DSH |
| DeepSeek | DeepSeek Harness 左下角 → 手机面板 | 保持 DeepSeek Harness 运行。可以退出 Pilot 托盘服务 |

如果使用 DeepSeek，请先退出 DeepSeek Harness，在 Windows v2.11 安装程序中点击「安装 DeepSeek 配套」，再打开 Harness。升级时会备份原有配置，保留配对。

Windows 和安卓都更新后，打开侧栏只同步目录变化，打开对话再取正文。当前会话继续实时显示。Windows 每个会话最多缓存 2,000 条消息，更早的记录可上翻获取。电脑离线时可以看手机已缓存的内容。中继无需升级。

点选会话后侧栏默认自动收起，已保存的个人设置继续生效。聊天中的本地图片和附件会自动显示高清压缩图。JPEG 质量从 90 开始，最低 80，合适的小图保留无损 PNG。预览图长边上限 4,096 像素、体积上限 1 MiB。点击图片查看原图，长按保存原图。

添加第二个服务时，点手机侧栏底部的 **设置 → 设备管理 → 右上角 ＋ → 扫码添加**。同一台电脑出现两条配对记录是正常的。已配对的服务无需重复扫码。旧版 Codeex 中共用的配对记录继续用于 DSH，请单独添加 Codex。

两个服务各有自己的配对码、设备权限、连接设置和历史密钥。两边可填相同或不同的中继地址。局域网可用时，手机可以直接连接电脑。设备名称下方会显示当前线路和可用的中继来源。地址只显示协议、主机和端口。发生异常时，原有警告优先显示。

## 用一部手机连接多台 Codex 电脑

安卓 v1.6 起，每台电脑各扫一次码。已有配对可以保留，多台电脑可以使用同一个中继地址。

1. 在要添加的电脑上打开 **Pilot → 扫码配对 → 显示二维码**。在手机侧栏点 **设置 → 设备管理 → ＋ → 扫码添加**。
2. 在 **设备管理** 点电脑名旁的铅笔，输入「办公室」或「家里」等名称并保存。名称只在这部手机上生效，清空后恢复原名。
3. 配对两台及以上 Codex 电脑后，点侧栏的 **Codex ▾**，选择电脑。当前电脑旁有勾选标记，离线电脑也会列出。
4. 从所选电脑的工作区打开已有对话，或点 **新对话**。切换侧栏时，原对话、草稿和运行中的任务留在原电脑。

## 用手机创建 Codex 工作区

安卓 v1.5 配合 Windows v1.8 或更高版本使用。打开侧栏，选择 **Codex**，点电脑名称右侧的添加工作区图标。输入名称，点 **创建**，电脑会在 `文档\Pilot Workspaces`（已有旧目录的设备沿用 `Codeex Workspaces`）下建好同名文件夹并登记为 Codex 项目。点工作区右侧的 **新对话**，发送第一条消息后，电脑端就能收到会话标题。

Windows v1.10 起会在桌面数据库短暂繁忙时按顺序补写工作区和首条会话。重试发送旧消息会保留后来选择的模型和推理等级。长对话刷新时，电脑会先核对回合，再复用已结束的历史。

安卓 v2.2 的空输入框出现灰色预测文字时，发送键会亮起。点发送键直接发送整条预测，按空格则先填入草稿，方便编辑。自己输入文字后，发送键只发送你的草稿。

使用 Windows v2.11 时，无论哪一端发起任务，手机都优先显示 Codex 桌面端对这一轮的预测。如果桌面端没有建议，打开手机对话时，Pilot 可在电脑上额外请求一次预测，可能消耗模型额度。补出的建议只在手机显示。切到后台再回来，同一轮会复用电脑端缓存。

切回 App 时保留原对话和草稿。连接正常时不按离开时长强制重连，发现漏消息、待答问题或断线时会重新同步。

## 查看最近会话和回答问题

手机首页的**会话看板**优先显示待回答、待审批和正在运行的任务。有新结果时，下方会出现「未读」。打开会话或点「全部已读」后，已读会话回到「最近会话」。最近会话默认显示 8 条，点「展开全部」查看更多。点顶部搜索图标按标题或工作区查找，下拉刷新成功后会显示「已同步」。

允许 Pilot 发送系统通知后，任务完成、需要回答或执行失败时，点安卓通知就能打开对应会话。在「任务提醒」里可以按状态、工作区或会话调整通知。

「电脑已接收」表示要求已经送达，当前模型请求可能还在执行。电脑重连模型服务时，对话内会显示等待网络恢复。

侧栏顶部的「最近会话」默认显示 5 条。运行中的任务始终排在最前面，超过 5 条时全部显示。点「展开全部」可查看过去 48 小时内更新的所有会话。运行超过 48 小时的任务也会保留。更早的对话可以在工作区或搜索中找到。

手机切回前台后，可以继续回答当前任务中尚未处理的问题。选择选项或填写答案后点「提交」。要跳过当前题，按住「长按跳过」至少 0.8 秒再松开。切换应用或换题会取消本次长按。

## 切换 Codex 权限

使用安卓 v1.3 及以上和 Windows v1.3 及以上配套时，在新对话或已有会话里点输入框左下角的盾牌，选择「仅可查看」「工作区内修改」或「完全权限」。更改从下一条新任务开始生效。新对话可在发送第一条消息前选择权限，已有会话分别记住各自的选择。

「完全权限」允许 Codex 在当前电脑账户的权限范围内读写工作区外的文件、联网和执行命令，无需逐次审批。请只给可信手机完整的配对权限。电脑端的设备授权和工作目录检查仍然生效。旧配套看不到盾牌时，先[更新电脑端](docs/windows-distribution.md#更新电脑端)。

## 选择 Codex 模型

Windows v1.5 优先读取当前安装的 Codex 桌面版模型列表。如果电脑支持 Persistent，手机仍显示不可用，请先更新 Windows 配套并重启 Codex 和 Pilot。

1. 进入 Codex 会话，点输入框底部的模型名，再点「模型」。列表来自当前配对电脑的 Codex。
2. 选择模型和推理等级。模型支持持续执行时，打开 **Persistent**，下一条任务会使用 Codex 原生持续推理。关闭后恢复之前的推理等级。切换模型后，按新模型支持的等级选择。
3. 看到「Persistent · 不可用」时，点旁边的信息按钮查看原因。当前模型需要在电脑端的模型目录中提供 `persistent` 档位。

任务完成后会收起中间进度，点击「已完成」可展开。右上角「⋯」保留返回首页等会话操作。

## 查看和下载会话文件

图片和图片链接点一次就能在聊天里看大图。长按大图选 **保存** 可将原图存入相册。重复点开同一张图会复用缓存，文件更新或缓存被清理后会重新获取。

其他文件可点回复里的文件名或下方的文件卡。详情页显示文件名、格式、大小和可用的缩略图。选 **查看文件** 时按需缓存并打开，选 **下载到手机** 时通过系统保存窗口选位置。关闭详情页不会下载原文件。APK、压缩包、3D 模型等不支持直接打开的格式也能保存。同名文件更新后，按新的大小和修改时间识别缓存。单个文件上限为 512 MiB。

电脑端同步更新后，历史 Codex 回复里明确分享的 Markdown 文件链接和桌面交付引用也适用。文件留在原电脑上，手机不批量下载。电脑须在线，原文件须仍在原路径。如果 608 版点链接提示打不开，可以先从回复下方的文件卡点下载图标，保存新版安装包后覆盖安装。

<p align="center">
  <img width="29%" src="docs/codeex/files-610.png" alt="插图和文件卡">
  <img width="29%" src="docs/codeex/book-609.png" alt="查看或保存表格">
  <img width="29%" src="docs/codeex/model-609.png" alt="模型缩略图和下载">
</p>

## 使用 Codex

**Windows v1.4 起支持双向追加指令。** 用手机发起任务后，在电脑 Codex 里打开同一个对话就能补充要求。电脑发起任务后，手机也可以接着发。无需新开对话或重新扫码。

从旧版升级时，等手机任务、待答问题和文件传输结束，从托盘退出 Pilot 或 Codeex，运行 v2.11 安装程序并点「更新 Codex 配套」。Codex 可以保持打开，原配对和转发器设置会保留。首次安装请勾选「允许手机和电脑向同一轮 Codex 任务追加指令」，完成后重新打开 Codex。

任务执行时，手机会实时显示进度说明和灰色操作记录。任务完成后，最初的提问和同一轮追加的要求按顺序排在「已完成」上方，用时下方显示最终回复。点「已完成」右侧的箭头可展开或收起过程。失败或中途停止时，过程保持可见。

同类操作合并计数。回到历史会话时，电脑会根据仍然保留的记录恢复操作摘要。操作行不含思考正文、命令参数、工具输出或本机路径。

<p align="center">
  <img width="30%" src="docs/codeex/activity-611.png" alt="深色模式中的实时进度">
  <img width="30%" src="docs/codeex/activity-history-611.png" alt="历史消息之间的操作摘要">
</p>

在 Pilot 的「更新」页勾选「自动下载并安装正式版」后，后续版本会在 Pilot 窗口收起到托盘且手机空闲时自动切换。切换时手机会短暂重连，已打开的 Codex 沿用原连接，下次正常启动时会加载新版转发器。

- 点击左上角，选择 **Codex**，再点项目名展开。没有项目归属的会话在「默认工作区」。同一目录可以分别属于两个服务。
- 可以继续已有的主会话，或在项目里点「＋ 对话」。任务运行时，点发送或使用已开启的回车发送，补充要求会直接插入本轮。
- 桌面已经答完但仍开着这条对话时，可以从手机直接发下一条。
- 电脑发送的截图在手机里显示为缩略图。配合 Windows v1.11 和安卓 v1.9，还可查看 Codex 生成的图片。折叠任务进度后仍能看到图片，点按可看大图或保存到相册。
- 已授权的手机可以停止电脑或手机发起的当前任务。若任务编号已变化，先刷新核对，避免误停下一轮。当前回合里带选项的问题可在手机答题卡上选择或填写，历史回答显示为正常文字。桌面审批仍在电脑处理。
- 安装 `codeex@codeex-local` 后，可直接对 Codex 说「查看 Pilot 手机连接状态」或「打开 Pilot 扫码配对窗口」。二维码仍由本人在电脑上点按显示。
- Codex 回复中的本机插图会在原来的位置显示，点按可放大。电脑端也要更新到本版服务。新版 Windows 配套支持最大 24 MiB 的本地插图，超限或原图和缓存均不可用时，会显示中文提示。
- 右侧栏、侧轨悬浮按钮和双向滑动提示已移除。左侧栏底部的齿轮可以打开设置，聊天右上角的三点菜单仍可用。原来的归档记录保留在各自服务中。
- 关闭 Windows 配对窗口后，服务留在托盘。双击托盘图标重新打开，进入「我的设备」修改权限或解绑，进入「中继设置」修改 Codex 的连接。DSH 的中继仍在 DSH 手机面板管理。

<p align="center"><img src="docs/codeex/windows.png" width="700" alt="Windows 配对窗口示意，所有数据均为测试数据"></p>

<p align="center">
  <img width="29%" src="docs/codeex/reply-608.png" alt="回复正文里的图片">
  <img width="29%" src="docs/codeex/preview-608.png" alt="点开查看大图">
  <img width="29%" src="docs/codeex/devices-608.png" alt="独立配对的两个测试服务">
</p>

## 维护

| 内容 | 入口 |
| --- | --- |
| 电脑安装、自启、备份、升级与回滚 | [帮助与维护入口](SUPPORT.md) |
| Windows 配套构建与隔离验收 | [安装包维护](docs/windows-distribution.md) |
| 独立的 Codex 服务与 Windows 配对窗口 | [desktop](desktop) |
| 会话目录、项目、历史和追加指令 | [lib/mobile/codex](lib/mobile/codex) |
| 安卓界面、构建与签名 | [android/README.md](android/README.md) |
| 版本记录和实测范围 | [docs/verification.md](docs/verification.md) |
| 隐私与资料范围 | [PRIVACY.md](PRIVACY.md) |

## 更新手机

v2.0 起，新保存的图片会放入「Pilot」相册，之前保存的图片仍在原位置。

上游更新保持关闭。v1.0 起，**设置 → 应用更新** 默认使用 [rickrocki/Codeex-Updates](https://github.com/rickrocki/Codeex-Updates)，无需登录 GitHub。点击「检查更新」可立即查询。清空地址并保存可恢复默认更新源。关闭「新版本提醒」并保存后只手动检查。安装需要本人确认。发布文件和构建命令见 [GitHub 发布说明](docs/releases.md)。

<p align="center">
  <img width="29%" src="docs/codeex/settings-607.png" alt="设置页底部">
  <img width="29%" src="docs/codeex/update-607.png" alt="更新源设置">
  <img width="29%" src="docs/codeex/update-607-dark.png" alt="更新源深色界面">
</p>

不要把电脑的配置目录、签名私钥、二维码、会话、真实中继地址或备份上传到仓库。

## 参与贡献

欢迎提交修复、功能改进、测试和文档。请先 [Fork 本仓库](https://github.com/rickrocki/Codeex/fork)，在自己的分支完成修改，再向 `rickrocki/Codeex` 的 `main` 分支提交 Pull Request。详见[贡献指南](CONTRIBUTING.md)。安装包和手机更新由独立的发布仓库维护。

## 来源和许可

电脑端基于 [WNLUO/dsh-mobile-plugin](https://github.com/WNLUO/dsh-mobile-plugin) 0.5.209，基线 `3f0c32bc3142c7306f3a865ce2fe1009c15dc879`，保留 [MIT 许可和版权声明](LICENSE)。部分目录名和内部标识用于兼容 DSH。原始说明在 [上游文档存档](docs/upstream/README.md)。

安卓目录提供可编辑的 JavaScript 和 Hermes 组件源码、构建工具及 Codeex 图标。完整上游安卓工程、原始 APK 和签名材料均不在仓库中。构建要求见[安卓手册](android/README.md)。客户端、商标、图标及第三方组件适用各自的许可。安装包请从[正式更新通道](https://github.com/rickrocki/Codeex-Updates/releases/latest)下载。

# Codeex 电脑端维护手册

## 已部署的电脑

在 Windows 开始菜单中搜索 **Codeex**，或双击托盘图标。关闭窗口后仍能接收手机请求。从托盘菜单选择「退出 Codeex 服务」可以停止 Codex 端，进行中的手机任务会阻止退出。DSH 不需要随 Codeex 启动或退出。

- **扫码配对** 显示本机 Codex 状态、项目和会话数量、桌面接入与线路。二维码按需显示，2 分钟后隐藏，换码让旧码失效。配对成功后原码轮换。
- **我的设备** 可把已配对的手机改为只读、只读和审批或完整权限，也可解除配对。这些操作只影响 Codex。扫码默认授予完整权限。
- **中继设置** 每行填一个完整的 HTTP 或 HTTPS 地址。原地址下不填新密钥会保留旧值。更改地址列表将清空旧的注册密钥和激活码，新线路需要凭据时请重新填写。可清空地址并保留局域网。切换后确认在线，若原手机无法重新发现电脑，可重新扫码。
- **DSH** 在 DeepSeek Harness 的手机面板中另行管理。即使两边地址相同，两份配置都独立保存。更新任何一边不会改写另一边。首次从旧版共用连接迁移时，手机之前配对的 DSH 设备保留，另加 Codex 即可。

<img src="docs/codeex/relay-settings.png" width="680" alt="示例中继设置，使用保留的测试域名">

## Codex 内的入口

本机已安装 Codeex 本地插件。在新对话中选择插件或说「查看 Codeex 手机连接状态」「打开 Codeex 扫码配对窗口」。它按需调用本地脚本，仅返回状态与计数。`--pair` 会切换到扫码页，仍需本人在电脑点「显示二维码」。

要在另一台电脑安装，在仓库根目录用支持本地插件的 Codex CLI 运行下列命令。保留这个目录，后续用它维护本地插件市场。

```powershell
codex plugin marketplace add (Resolve-Path .\codex-plugin).Path
codex plugin add codeex@codeex-local
codex plugin list --marketplace codeex-local --json
```

若当前窗口还未刷新插件列表，在任务结束后重新打开 Codex。此入口依托 Codex 的[本地插件](https://github.com/openai/plugins)和技能机制。电脑端面板由 Codeex 托盘服务提供。桌面回合的追加仍需同账户转发器，正常打开 Codex 会自动调用它。撤销插件入口可执行 `codex plugin remove codeex@codeex-local`，不影响配对数据。

## 结构与权限

| 路径 | 作用 |
| --- | --- |
| `desktop/Codeex.cs` 和 `Window.xaml` | Windows 用户态单实例程序，提供配对、设置、托盘和子进程管理 |
| `desktop/Installation.cs` | 解析可执行文件实际路径，确保开始菜单、登录启动和重复打开指向同一进程 |
| `lib/mobile/codex/async-questions.js` | 根据 Codex 的结构化问题显示手机卡片，提交前核对原回合和答题权限，收到确认后收起 |
| `codex-plugin/` | Codex 本地插件市场、图标和按需调用的状态及配对脚本 |
| `desktop/host.mjs` 和 `panel.mjs` | 独立 Node.js 进程。管理接口只接受带随机进程凭据的回环请求。手机通过原有设备认证与加密协议接入 |
| `lib/impl.js` | DSH 入口 `apply` 只加载 DSH，独立入口 `applyCodeex` 加载 Codex。两者复用传输协议 |
| `lib/mobile/codex` | 从本机 Codex app-server 读取项目、主会话和对话历史，支持继续、发起和追加指令 |
| `lib/mobile/codex/images.js` | 仅处理对应会话中的用户图片，校验图片类型、尺寸及字节数，按页投影。拒绝任意路径和外部 URL |
| `scripts/desktop/AIHubCodex.cs`、`SharedAppServer.cs` | 启动原版 Codex，用两个本机客户端共享同一个会话。保留旧版命名管道用于状态、进度和兼容转发 |
| `%LOCALAPPDATA%\Codeex\data` | 独立配置、设备库、临时控制信息。仅在本机保存 |
| `%LOCALAPPDATA%\Codeex\private` | 当前用户 DPAPI 加密的中继备份 |
| `%LOCALAPPDATA%\Codeex\service-*` | 已安装程序与独立依赖。安装记录 `installed.json` 标识当前和前一个版本 |

Codex 端使用自己的局域网端口，默认从 51888 开始，冲突时由端口策略处理。它不依赖运行中的 DSH。上游部分库仍保留原名，内置终端、模型、扩展等 DSH 专属能力请切换到 DSH。电脑上原来的启动器、DSH 插件和安卓包分别维护。

## 只读检查和备份

从项目根目录在 Windows PowerShell 运行以下命令。检测脚本仅输出状态和计数。DSH 可选，端口变化时可用 `-DshPort` 指定电脑手机面板当前的本机端口。

```powershell
.\scripts\desktop\Test-Codeex.ps1
.\scripts\desktop\Install-AIHubCodex.ps1 -Action Status
```

更换中继或注册凭据后，使用以下命令另存当前两份设置。也可指定 `-Engine Codex` 或 `-Engine DSH`。备份不包含设备凭据、签名、二维码和聊天内容。旧文件保留。核验时脚本用当前 Windows 用户解密，比较地址及注册凭据，只返回是否匹配。需要恢复时请在原账户的受信任环境中使用 DPAPI 恢复，再在相应面板设置。换系统或账户前请另外安排安全迁移。

```powershell
.\scripts\desktop\Backup-CodeexRelay.ps1
```

## 在另一台电脑安装 Codex 端

需要能正常使用的 Windows Codex、Node.js 22 以上、pnpm 及 .NET Framework 4.8 编译器。验证环境使用 Node.js 24 和 pnpm 11。先安装锁定依赖，再运行测试。请在项目根目录执行。

```powershell
pnpm install --frozen-lockfile --ignore-scripts
pnpm run test:codeex
.\scripts\desktop\Install-AIHubCodex.ps1 -Action Install
.\scripts\desktop\Install-Codeex.ps1 -Action Install
```

独立安装默认从局域网开始，之后可在窗口内填写中继。不要求安装 DSH。仅在首次安装且打算沿用已有自建中继时，才用下面的命令替代最后一步。它从指定文件读取线路配置，并重新生成实例身份、配对和加密材料。已有配置将保留。

```powershell
.\scripts\desktop\Install-Codeex.ps1 -Action Install -InitialRelayFile (Join-Path $HOME '.dsh\relay.json')
```

安装后添加当前用户的开始菜单和启动项。自定义启动器与现有 `CODEX_CLI_PATH` 冲突时安装会停止。首次安装或升级启动器后，请在任务结束时完全退出并重新打开 Codex。

### 同一轮任务双向追加

在同一 Windows 账户、登录会话和 Codex 主目录下，电脑与 Codeex 托盘通过私有本机套接字连接同一个原版 Codex 服务。手机先发时，电脑打开原对话就可以补充指令。电脑先发时，手机也可以直接补充。追加沿用本轮权限，手机停止按钮只控制仍由手机跟踪的手机任务。无需重新配对。

源码版升级时先执行 `Install-AIHubCodex.ps1 -Action Update`，手机任务结束后再用 `Install-Codeex.ps1` 的 `Stop`、`Install` 更新托盘。重启 Codex 后运行 `Test-Codeex.ps1`，检查 `DesktopShared` 是否为 `True`。旧进程已经持有的任务需自然结束。遇到旧占用提示，重新打开原对话即可，不要重复发送已经收到回执的消息。

共享模式需要原版 CLI 支持 Windows 本机套接字和多客户端会话。安装时用临时主目录、模拟模型及原版 CLI 验证两个发起方向。全程不新增 TCP 监听。自定义配置档、启动授权流程和外部监听地址仍使用独立启动方式。

## 安装和维护 DSH 端

适配桌面 DSH profile 的 `dsh-mobile-plugin@0.5.209`。只在隔离的准备目录安装第二次依赖。以下步骤只用于尚未安装本地版的 DSH。

```powershell
$stage = Join-Path $env:TEMP ('codeex-stage-' + [guid]::NewGuid().ToString('N'))
node scripts/aihub-local.cjs prepare $stage
pnpm --dir $stage install --frozen-lockfile --ignore-scripts
node scripts/aihub-local.cjs install $stage
```

保留首次安装输出的备份编号。安装后在空闲时重启 DSH。同步后续改动请先确认手机任务、审批和更新已结束。

```powershell
$backupId = Read-Host '输入首次安装时的备份编号'
node scripts/aihub-local.cjs sync $backupId
```

电脑插件同步会核对本机副本摘要，保存上一个版本。同步完成后使用本机实现重载，或空闲时重开 DSH。需要恢复原插件时执行 `node scripts/aihub-local.cjs restore $backupId`，这会还原之前的更新偏好。

## 独立服务升级和回滚

从只支持追加指令的旧版本升级时，先在仓库根目录执行 `.\scripts\desktop\Install-AIHubCodex.ps1 -Action Update`。它只更新已校验的本地安装，会先编译并在隔离会话中测试，保留前一份程序。任务结束后重开 Codex。用 `.\scripts\desktop\Test-Codeex.ps1` 检查 `DesktopResumeIdle` 为 `True`。只升级转发器无需重新配对。

### 608 的回复图片

手机覆盖安装 608 后，电脑也要运行同版的 Codeex 独立服务。`lib/mobile/codex/reply-images.js` 只处理助手正文中的本地图片。历史、实时会话、设备缓存和补发都使用图片编号和尺寸，按需通过已配对连接读取登记过的副本。用户提示词里的图片路径和代码示例不会触发本地读图。单张回复插图沿用 2.5 MiB 限制，支持 PNG、JPEG、WebP 和 GIF。缺图时可先恢复原图，再退出对话重新进入。

先验证新源码。退出空闲的 Codeex 托盘服务，再运行 `Install-Codeex.ps1 -Action Install`。安装程序在新的版本目录构建，使用原来的数据和配对。若依赖已缓存，可加 `-Offline`。有待处理的任务时先让它们完成。

| 动作 | 命令 |
| --- | --- |
| 启动服务 | `.\scripts\desktop\Install-Codeex.ps1 -Action Start` |
| 请求退出空闲服务 | `.\scripts\desktop\Install-Codeex.ps1 -Action Stop` |
| 停用登录自启 | `.\scripts\desktop\Install-Codeex.ps1 -Action DisableAutoStart` |
| 回到上一个程序版本 | 退出后执行 `.\scripts\desktop\Install-Codeex.ps1 -Action Restore` |
| 回到上一版转发器 | `.\scripts\desktop\Install-AIHubCodex.ps1 -Action Rollback`，空闲时重启 Codex |
| 还原桌面启动配置 | `.\scripts\desktop\Install-AIHubCodex.ps1 -Action Restore`，空闲时重启 Codex |

回滚仅替换程序和快捷方式，保留本机配对及中继数据。不要把本机程序目录、安装收据、备份、签名、环境变量导出或诊断原文添加到 Git。

## 排查

| 现象 | 检查 |
| --- | --- |
| 只有一边的项目 | 在手机「设备管理」核对是否有两条绑定，再切换侧栏标签 |
| 单边离线 | 检查对应服务、局域网和中继。校准手机与电脑时间，凭据失效时仅重配该服务 |
| 工作区或会话数量不符 | 检查电脑当前账户、Codex 主目录和项目分组，展开默认工作区并下拉刷新 |
| 桌面任务无法追加 | 检查 `DesktopConnected`。没有接入启动器的旧回合无法被接管。回执超时时先核对对话，避免重复执行 |
| 桌面已答完，手机提示会话正在处理另一条消息 | 检查 `DesktopResumeIdle`。旧转发器能追加指令，但不能受理下一轮。更新后完全退出并重开 Codex，先检查消息是否已送达 |
| 历史只显示图片占位 | 退出这条对话并重进。仅支持会话中仍有数据的 PNG、JPEG、GIF 和 WebP，单张最多 12 MiB。音频和完整工具记录以电脑端为准 |

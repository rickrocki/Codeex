# Windows 配套发布与维护

安装与配对请看 [Windows 使用说明](distribution/v2.11/README.md)。Windows 安装程序包含独立 Codex 服务、本地插件、可选的同账户转发器，以及独立的 DeepSeek Harness 接入模块。手机端不包含在 Windows EXE 内。

## 更新 Windows 电脑端

1. 下载 [Windows v3.13 x64 安装程序](https://gitee.com/sinsimito/codeex-updates/releases/download/windows-v3.13/Pilot-Windows-v3.13-x64.exe)。等手机任务、待答问题和文件传输结束，退出系统托盘里的 Codeex 或 Pilot。Codex 可以保持运行。
2. 运行安装程序，点击「更新 Codex 配套」。原有配对和转发器设置会保留，已打开的 Codex 沿用原桥接，下一次正常启动 Codex 时会自动选用新版。源码安装继续使用原有维护入口。
3. 使用 DeepSeek 时先退出 Harness，在本次安装器点击「接入 DeepSeek Harness」，再打开 Harness。手机只需配对 Pilot Windows 一次。已配对 Pilot 的用户可以在同一台电脑下切换服务，原先单独配对的 Harness 条目停止接收消息。
4. 在手机发起任务，电脑进入同一对话并追加指令。再换电脑发起，手机追加。启用转发器后，两边都应保留原对话和当前任务。

已安装 v2.2 至 v2.10 的用户可以直接在「更新」页检查更新，或勾选「自动下载并安装正式版」，将窗口收起到托盘后等待自动切换。v2.1 及更早版本建议使用上面的手动更新步骤。

## 桌面源码与发布顺序

Windows 桌面源码在本仓库。界面和 Rust 搜索模块位于 `desktop-ui/`，WebView2 宿主、托盘和更新服务位于 `desktop/`。v3.11 的桌面源码在安装包发布后补录，合入主分支时保留了 #70 的 Gitee 更新源。历史安装包与合入后的源码有差异。

以后先向 `main` 提交 PR，列明验证结果，检查通过后统一合并。获准发版后，从合并后的提交全新检出并构建，记录源码提交、版本、安装包摘要和更新清单。发布前确认该版本号未使用，保留已发布的标签和附件。

## 构建

从源码仓库根目录在 64 位 Windows 上构建。使用 Windows PowerShell 5.1、.NET Framework 4.8 编译器、Git、Python 3.12 以上、官方签名的 Node.js 24.18.0 x64、npm、pnpm 和 Windows 自带 tar。首次在源码库执行 `pnpm install --frozen-lockfile --ignore-scripts`，再执行 `npm ci --prefix desktop-ui --ignore-scripts`。界面使用已提交的 `desktop-ui/src/search-core.wasm`。修改 Rust 搜索源码后，请先安装 `wasm32-unknown-unknown` 目标并执行 `node desktop-ui/rust/build.mjs`。在本机安装 WebView2 Evergreen 运行时后再执行桌面验收。锁文件中 npm 依赖的许可与版本也需要复核。

```powershell
$ErrorActionPreference = 'Stop'
$kit = Join-Path $env:TEMP ('codeex-package-' + [guid]::NewGuid().ToString('N'))
$tools = Join-Path $kit 'tools'
[void][IO.Directory]::CreateDirectory($tools)
$sdk = Join-Path $kit 'webview.zip'
Invoke-WebRequest -UseBasicParsing -Uri 'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.3537.50/microsoft.web.webview2.1.0.3537.50.nupkg' -OutFile $sdk
Expand-Archive -LiteralPath $sdk -DestinationPath (Join-Path $kit 'webview')
npm install --prefix $tools --ignore-scripts --no-audit --no-fund --no-save esbuild@0.25.10
if ($LASTEXITCODE) { throw 'Cannot prepare esbuild' }
Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/nodejs/node/v24.18.0/LICENSE' -OutFile "$kit\Node-LICENSE.txt"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/desktop/setup/Build-Windows.ps1 -Inputs $kit -Work "$kit\build"
if ($LASTEXITCODE) { throw 'Build failed' }
powershell.exe -NoProfile -ExecutionPolicy Bypass -STA -File scripts/desktop/setup/Test-Windows.ps1 -Build "$kit\build" -Sandbox "$kit\sandbox"
if ($LASTEXITCODE) { throw 'Installation tests failed' }
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/desktop/setup/Test-BackgroundUpdate.ps1 -Build "$kit\build" -Automatic
if ($LASTEXITCODE) { throw 'Silent update test failed' }
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/desktop/setup/Test-BackgroundUpdate.ps1 -Build "$kit\build" -Rollback
if ($LASTEXITCODE) { throw 'Recovery test failed' }
```

若要核验旧版升级，可在 Windows PowerShell 调用 `Test-Windows.ps1` 时用 `-PreviousSetup` 传入原版 v1.0、v1.3 和 v1.4 安装包路径数组。脚本会先校验旧版本各自的公开摘要，再验证升级、配对保留和卸载。

交付文件为 `$kit\build\Pilot-Windows-v3.13-x64.exe`。构建中的 `payload`、包索引、临时测试资料均留在本地。打包器核验 Node 签名、运行时与许可摘要，以及预览图工具和 DeepSeek 模块的文件清单。升级运行时需同步更新验证值、重新编译 V8 代码并重跑测试。不同构建可能生成不同的二进制摘要，公布校验值前必须对最终 EXE 重新计算 SHA-256。

## 查看任务用时

在电脑或手机上开始一轮 Codex 任务，用安卓 v2.18 打开会话看板。运行卡片显示当前这一轮已用的时间，每秒更新。手机还没收到开始时间时，「≥」表示从手机首次看到任务运行算起的时长。再发一轮任务，计时会重新开始。

## 检查新会话标题

在手机上新建 Codex 对话，发送首条消息。Windows 在后台请求短标题，最多等待 90 秒。对话可以继续使用，手动改名后不会被返回的标题覆盖。

## 查看 Codex 生成的图片

使用 Windows v2.11 和安卓 v2.18，打开一条已有生成图片的 Codex 对话。收起「已完成」后，压缩预览图仍应可见。点开查看原图，点「保存」后在手机的 Codeex 相册核对。退出对话再打开，图片应能重新加载。

## 核对手机创建的工作区

Windows v1.10 起会把手机创建的项目登记到本机 Codex 的项目列表。第一次发送消息后，对话才会加入对应的侧栏分组。保留电脑端原有的项目名称、排序和手动移动的对话。已经打开的 Codex 如仍显示旧列表，完全退出后重新打开即可加载。

验收时，除 `project/list` 外还要核对 `.codex-global-state.sqlite` 中的本地项目、当前账号的侧栏顺序和会话归属。测试使用临时 Codex 主目录。

## 运行边界

- Codex 运行时使用随附 Node 和已编译的程序模块。调用当前用户已安装的 Codex CLI 注册本地市场并复核插件状态，保留实际市场目录。转发器只在用户勾选且未检测到已有覆盖设置时设置当前账户的 `CODEX_CLI_PATH`。旧版源代码安装不会被本安装程序就地覆盖。
- 新安装只开启局域网，程序在目标电脑生成本机身份。卸载只移除本安装程序登记的插件、快捷方式、启动设置和匹配的程序文件，保留本地数据目录。卸载前请从托盘退出服务并正常退出 Codex。保留对应版本的安装程序供移除时核对。
- 接入 DeepSeek 前，请在 Pilot 中确认已配对设备及其权限。已授权设备将按原权限使用两种服务。Harness 中的 `pilot-harness` 只提供本机控制通道，原手机服务停止运行。首次安装时备份配置到 `~/.dsh/backups/pilot-harness`，后续更新保留其他模块的改动。
- Windows 在各服务的数据目录内维护 `pilot-*.sqlite`，记录目录、变更和近期消息。每个会话最多缓存最近 2,000 条文字或附件消息。SQLite 保存文字、工具名称与次数、文件路径或附件编号，历史指纹用于识别编辑和回退。原始图片、文件内容和工具参数、输出不写入该消息表。Windows 直接读取 Codex 的 rollout 和 DSH 的 v0、v3、v4 会话日志，目录、指令、审批和临时输出由对应的本机服务提供。手机端沿用现有 SQLite 缓存。
- Windows 应用没有发布者签名，不应要求下载者关闭安全功能。第三方模块、运行时和上游电脑插件的许可随程序保留。二进制和编译后的插件可被分析，必须从输入中排除签名材料、账号、中继、身份和会话。不要依赖代码编译来保护秘密。

## 发布核验

1. 使用空白 Codex 主目录和独立桌面插件副本执行安装测试。测试过程会短暂启动测试服务和扫码面板，不使用真实设备配对。检查界面、状态、二维码、即时追加、文件预览、权限及还原。
2. 只在获准发布时，从已验证的合并提交建立源码标签。Windows 更新使用独立的 `windows-v主版本.次版本` 标签和 `pilot-windows.json`，同步核对 Gitee 上的正式版及其附件。GitHub 兼容发布保持 `make_latest` 为 `false`，避免影响安卓更新。详见[发布流程](releases.md)。
3. 核对 EXE 内嵌清单及每个文件摘要，确认无用户目录、个人中继、凭据、测试资料、项目源码包或源映射。核对 README 的链接和最终二进制摘要。只把审核过的 EXE 和公开 README 上传至 Release。
4. 核对 GitHub 附件名、文件大小和摘要，使用无登录凭据的下载链接回读。原安卓附件应保持原编号和摘要。确认更新仓库 Latest 仍指向安卓正式版，并校验手机清单下载地址。

## Windows 自动更新

1. Pilot 启动约 20 秒后，独立进程 `Pilot.Updater.exe` 检查更新，此后每 6 小时检查一次。自动更新可在「更新」页关闭。手动检查会显示下载进度。优先使用系统代理，限流、超时或连接失败时再直连一次。
2. 自动下载并校验安装包。将面板收起到托盘后，等手机任务、待答问题和文件传输结束再自动切换。桌面任务使用兼容的共享连接时可以继续运行。切换时手机会短暂重连，自动安装成功不弹窗。
3. 新服务在自己的目录启动，通过本机状态、手机服务和原有共享连接检查后，安装程序原子替换 `installed.json`。检查失败会恢复旧服务，自动跳过该失败版本，可手动重试。首次使用新架构时，旧版安装器无法获得新版本的回退能力。

安装根目录沿用 `%LOCALAPPDATA%\Codeex`。打包版 Codex 重定向了本地目录时，以安装记录所在位置为准。

| 位置 | 用途 |
|---|---|
| `core-v1` | 固定启动入口和桌面桥接入口，每次启动按安装记录加载已校验的版本 |
| `service-日期-时间-毫秒` | 每版独立的托盘、后台服务、更新进程和桥接实现 |
| `installed.json`、`previous.json` | 当前版本和最近一次切换前的版本 |
| `data` | 共用的配对和设置，更新缓存放在 `windows-updates` 下 |

正在使用的旧桥接保持原样。清理时只删除有安装清单、摘要匹配且已释放的过期文件。缺少清单的旧版目录和外部改动的文件予以保留。通信协议不兼容时暂停切换，禁止强制退出 Codex。

Windows 托盘和后台更新服务从 Gitee 读取 `windows-v主版本.次版本` 正式版，用同标签的 `pilot-windows.json` 校验 Pilot 安装包的文件名、大小和 SHA-256，再核对程序名称与版本。旧版按 Codeex 文件名和产品元数据验证配套安装包，发布时同时提供构建脚本生成的兼容入口。更新时需同步提高安装包、托盘和更新进程的程序集版本。发布前核对 GitHub 提供的 SHA-256 与本地文件一致。不要给 Windows 发布设置 Latest，避免干扰安卓更新。程序没有独立的发布者签名，发布账户和仓库权限需要严格保护。

# Windows 配套发布与维护

面向朋友的操作说明在 [Windows 使用说明](distribution/v2.1/README.md)。Windows 安装程序包含独立 Codex 服务、本地插件、可选的同账户转发器，以及对已安装的 DeepSeek Harness 手机插件 0.5.209 的适配。手机端不包含在 Windows EXE 内。

## 更新电脑端

1. 下载 [Windows v2.1 x64 安装程序](https://github.com/rickrocki/Codeex-Updates/releases/download/windows-v2.1/Pilot-Windows-v2.1-x64.exe)，退出 Codex 和系统托盘里的 Pilot。
2. 已通过旧版安装程序安装 Codex 配套的用户，运行新安装程序并点「更新 Codex 配套」。程序备份旧服务目录并保留配对数据。开发版继续用原来的维护入口。
3. 重新打开 Pilot 托盘服务和 Codex。在手机发起任务，电脑进入同一对话并追加指令。再换电脑发起，手机追加。两边都应保留原对话和当前任务。转发器需要在安装时启用，升级会保留原设置。

## 构建

从源码仓库根目录在 64 位 Windows 上构建。使用 Windows PowerShell 5.1、.NET Framework 4.8 编译器、Git、Python 3.12 以上、官方签名的 Node.js 24.18.0 x64、npm、pnpm 和 Windows 自带 tar。首次在源码库执行 `pnpm install --frozen-lockfile --ignore-scripts`。锁文件中 npm 依赖的许可与版本也需要复核。

```powershell
$ErrorActionPreference = 'Stop'
$kit = Join-Path $env:TEMP ('codeex-package-' + [guid]::NewGuid().ToString('N'))
$tools = Join-Path $kit 'tools'
[void][IO.Directory]::CreateDirectory($tools)
npm install --prefix $tools --ignore-scripts --no-audit --no-fund --no-save esbuild@0.25.10
if ($LASTEXITCODE) { throw 'Cannot prepare esbuild' }
Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/nodejs/node/v24.18.0/LICENSE' -OutFile "$kit\Node-LICENSE.txt"
Invoke-WebRequest -UseBasicParsing -Uri 'https://registry.npmjs.org/dsh-mobile-plugin/-/dsh-mobile-plugin-0.5.209.tgz' -OutFile "$kit\dsh-baseline.tgz"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/desktop/setup/Build-Windows.ps1 -Inputs $kit -Work "$kit\build"
if ($LASTEXITCODE) { throw 'Build failed' }
powershell.exe -NoProfile -ExecutionPolicy Bypass -STA -File scripts/desktop/setup/Test-Windows.ps1 -Build "$kit\build" -Sandbox "$kit\sandbox"
if ($LASTEXITCODE) { throw 'Installation tests failed' }
```

若要核验旧版升级，可在 Windows PowerShell 调用 `Test-Windows.ps1` 时用 `-PreviousSetup` 传入原版 v1.0、v1.3 和 v1.4 安装包路径数组。脚本会先校验旧版本各自的公开摘要，再验证升级、配对保留和卸载。

交付文件为 `$kit\build\Pilot-Windows-v2.1-x64.exe`。构建中的 `payload`、包索引、原插件、临时测试资料均留在本地。打包器核验 Node 签名、运行时与许可摘要，以及 npm 基线的 SHA-512。升级运行时需同步更新验证值、重新编译 V8 代码并重跑测试。不同构建可能生成不同的二进制摘要，公布校验值前必须对最终 EXE 重新计算 SHA-256。

## 查看 Codex 生成的图片

使用 Windows v2.1 和安卓 v1.9，打开一条已有生成图片的 Codex 对话。收起「已完成」后，缩略图仍应可见。点开查看原图，点「保存」后在手机的 Codeex 相册核对。退出对话再打开，图片应能重新加载。

## 核对手机创建的工作区

Windows v1.10 起会把手机创建的项目登记到本机 Codex 的项目列表。第一次发送消息后，对话才会加入对应的侧栏分组。保留电脑端原有的项目名称、排序和手动移动的对话。已经打开的 Codex 如仍显示旧列表，完全退出后重新打开即可加载。

验收时，除 `project/list` 外还要核对 `.codex-global-state.sqlite` 中的本地项目、当前账号的侧栏顺序和会话归属。测试使用临时 Codex 主目录。

## 运行边界

- Codex 运行时使用随附 Node 和已编译的程序模块。调用当前用户已安装的 Codex CLI 注册本地市场并复核插件状态，保留实际市场目录。转发器只在用户勾选且未检测到已有覆盖设置时设置当前账户的 `CODEX_CLI_PATH`。旧版源代码安装不会被本安装程序就地覆盖。
- 新安装只开启局域网，程序在目标电脑生成本机身份。卸载只移除本安装程序登记的插件、快捷方式、启动设置和匹配的程序文件，保留本地数据目录。卸载前请从托盘退出服务并正常退出 Codex。保留对应版本的安装程序供移除时核对。
- DeepSeek 适配在现有 0.5.209 桌面 profile 上核验模块摘要，重用既有依赖，安装编译后的适配模块和本地依赖引用。原文件及更新偏好备份在该用户 DSH 主目录的 `backups/codeex-mobile`。恢复前再核对本地文件和备份摘要。非匹配的版本、已有本地适配或外部改动需要另行核实。
- Windows 应用没有发布者签名，不应要求下载者关闭安全功能。第三方模块、运行时和上游电脑插件的许可随程序保留。二进制和编译后的插件可被分析，必须从输入中排除签名材料、账号、中继、身份和会话。不要依赖代码编译来保护秘密。

## 发布核验

1. 使用空白 Codex 主目录和独立桌面插件副本执行安装测试。测试过程会短暂启动测试服务和扫码面板，不使用真实设备配对。检查界面、状态、二维码、即时追加、文件预览、权限及还原。
2. v2.1 在 Codeex 源码仓库标记 `v2.1`。更新仓库发布 `windows-v2.1` 并明确设置 `make_latest` 为 `false`，保证安卓客户端仍从 Latest 获取 APK 和更新清单。安卓发布要求见[发布流程](releases.md)。
3. 核对 EXE 内嵌清单及每个文件摘要，确认无用户目录、个人中继、凭据、测试资料、项目源码包或源映射。核对 README 的链接和最终二进制摘要。只把审核过的 EXE 和公开 README 上传至 Release。
4. 核对 GitHub 附件名、文件大小和摘要，使用无登录凭据的下载链接回读。原安卓附件应保持原编号和摘要。确认更新仓库 Latest 仍指向安卓正式版，并校验手机清单下载地址。

## Windows 自动更新

Windows v1.10 起，「更新」页显示安装包大小和下载进度。同一安装包在本次托盘服务运行期间只提醒一次。检查更新优先使用系统代理设置。代理限流、超时或连接失败时，同一请求会再直连一次。两条线路都失败时，更新页会显示具体错误，限流时会显示 GitHub 返回的重试时间。

Windows 读取正式发布的 windows-v主版本.次版本 标签，优先选择 Pilot-Windows-v主版本.次版本-x64.exe。旧版按 Codeex 文件名和产品元数据验证配套安装包，发布时同时提供构建脚本生成的兼容入口。更新时需同步提高安装包和电脑程序的程序集版本。发布前核对 GitHub 提供的 SHA-256 与本地文件一致。不要给 Windows 发布设置 Latest，避免干扰安卓更新。安装会在 Codex 退出、Codeex 收到托盘且任务与文件传输空闲时进行。程序没有独立的发布者签名，发布账户和仓库权限需要严格保护。

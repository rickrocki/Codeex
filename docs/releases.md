# Codeex 安卓更新

## 手机使用

从旧版升级时，可直接下载 [Codeex 最新正式版](https://github.com/rickrocki/Codeex-Updates/releases/latest)的 APK，覆盖安装并保留配对。v1.0 起默认使用 `rickrocki/Codeex-Updates`，无需登录 GitHub。打开「设置 → 应用更新」即可检查。清空自定义地址后点「恢复默认并检查」即可切回默认仓库。若只需要手动检查，关闭「新版本提醒」后保存。

[源码仓库](https://github.com/rickrocki/Codeex) 公开接受 Pull Request。[更新仓库](https://github.com/rickrocki/Codeex-Updates) 独立维护发布流程。v1.0 的 Windows 安装程序和[公开使用说明](distribution/v1.0/README.md)与原有手机附件在同一 Release。客户端代码和 PR 放在源码仓库。更新仓库的自动源码包仅对应发布工具所在的提交。

- 仅支持 GitHub Releases 标记为 Latest 的正式版。仅推送代码或新建标签不会触发更新。
- 开启「新版本提醒」并允许通知。前台恢复时检查，成功检查后 10 分钟内不重复请求。后台每 30 分钟安排一次联网检查，具体执行时间由 Android 决定。没有外部推送服务，离线、系统省电和强制停止会延迟通知。可点「检查更新」立即查询。
- 点击通知查看版本、大小与说明。下载后核对 SHA-256、包名、版本号和当前应用的签名，再交给系统安装。第一次安装时，系统可能要求允许 Codeex 发起安装，返回后再点下载。已有配对和设置随同签名覆盖安装保留。
- 关闭提醒可只用手动检查。清空仓库并保存可取消后台任务。更新源为空时不会请求 GitHub。这一功能仅更新安卓应用，电脑插件和服务继续本机维护。

## Windows 配套和安卓发布边界

[Windows v1.4 安装包](https://github.com/rickrocki/Codeex-Updates/releases/tag/windows-v1.4)支持双向追加。单独发布 Windows 版本时在更新仓库使用 `windows-v版本号` 标签，并保留最新安卓正式版的 Latest 标记。`v1.x` 在更新仓库由安卓工作流分配。

Windows 配套构建及隔离验收见 [Windows 安装包维护](windows-distribution.md)。发布说明和附件应提供 Codex 与 DeepSeek 各自的安装及扫码路径。Windows 版单独维护，更新 Windows 或说明文件时无需改动手机更新清单。

截至 2026 年 12 月 22 日，安卓客户端改版再分发许可尚待核实。[移动客户端服务条款](https://ai-hub.wnluo.com/terms)对客户端和开源电脑插件分别规定。保留既有 v1.0 安卓附件，不追加副本。电脑插件的 MIT 许可及学习用途声明均不替代移动客户端的分发许可。以下是安卓构建及取得相应授权后的发布流程。

## 维护者从 GitHub 发布

1. 合并并复核源码仓库 `main` 的改动，复制完整提交 SHA。打开更新仓库的 [Android 工作流](https://github.com/rickrocki/Codeex-Updates/actions/workflows/android.yml)，选 `main` 和默认的 `check`，先检查下一版。检查不调用签名密钥、不上传安装包，也不发布。
2. 确认分发授权和变更内容后，重新选择 `Run workflow`，改为 `release`，填入已核对的源码 SHA 和公开更新说明，勾选分发确认。系统根据当前 Latest 自动递增构建号，612 对应 v1.0，613 对应 v1.1。无需手工改版本常量。
3. 在本次运行的摘要中核对源码提交、版本、构建号和待签包摘要。进入 `Review deployments`，勾选 `codeex-signing` 并批准。两名授权维护者中的任一人可独立操作。不要批准非预期的运行。
4. 检查发布结果和手机「设置 → 应用更新」。发布流程拒绝覆盖旧标签。若留下草稿，先核实原因及附件，避免重复上传。详情见[发布手册](https://github.com/rickrocki/Codeex-Updates#readme)。

## 本地构建安卓版本

在有正式签名的电脑运行。构建依赖见 [安卓手册](../android/README.md)。下例使用下一个构建号。保持同一签名和包名，每次发布递增构建号。每个版本单独建一个输出目录。

```powershell
$next = 613
$base = Join-Path $env:LOCALAPPDATA 'Codeex\base\AI-HUB-0.5.183-603.apk'
$folder = Join-Path $HOME "Documents\Codeex-Release\$next"
$apk = Join-Path $folder "Codeex-v1.1.apk"
python -B android/build_codeex.py --base $base --build $next --output $apk --fetch-tools
if ($LASTEXITCODE) { throw 'Build failed' }
python -B android/release_feed.py $apk --notes '本次更新说明'
if ($LASTEXITCODE) { throw 'Manifest failed' }
```

本地仅检查构建时，在构建命令中加 `--unsigned`，跳过清单生成。该模式不会初始化、读取或写入签名目录中的密钥，输出不可直接安装或发布。正式更新优先使用受保护的 GitHub 工作流。授权分发时核对 Windows 配套、说明和以下两项手机更新文件。保留清单指定的附件名。

| 附件 | 作用 |
| --- | --- |
| `Codeex-v1.1.apk` 或对应版本的正式包 | 安卓安装包 |
| `codeex-update.json` | 由脚本生成，包含版本、对应 APK 文件名、文件大小、SHA-256 和发布说明 |

构建器另存的同名 `.json` 是本地验收报告。它不会替代更新清单。原包、签名文件、个人配置、二维码、备份和中继信息均不上传。公开分发前确认客户端及第三方组件的许可。

手机取 `https://github.com/<owner>/<repo>/releases/latest/download/codeex-update.json`。安装包只从该仓库同一发布路径获取。解析清单时限制大小与文件名，不接受自定义下载网址。提醒只显示版本信息。发布时若需要修复旧版，使用更大的构建号重新签名发布，应用不会自动降级。

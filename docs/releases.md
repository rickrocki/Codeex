# Codeex 安卓更新

## 手机使用

从旧版升级时，可直接下载 [Codeex 最新正式版](https://github.com/rickrocki/Codeex-Updates/releases/latest)的 APK，覆盖安装并保留配对。v1.0 起默认使用 `rickrocki/Codeex-Updates`，无需登录 GitHub。打开「设置 → 应用更新」即可检查。清空自定义地址后点「恢复默认并检查」即可切回默认仓库。若只需要手动检查，关闭「新版本提醒」后保存。

源码位于私有仓库 `rickrocki/Codeex`。公开仓库 `rickrocki/Codeex-Updates` 使用单独的空提交历史，发布时只附加签名 APK 和 `codeex-update.json`。不得将源码分支、私有仓库的标签或源代码压缩包推到公开仓库。GitHub 自动生成的源码包对应公开空提交。

- 仅支持 GitHub Releases 标记为 Latest 的正式版。仅推送代码或新建标签不会触发更新。
- 开启「新版本提醒」并允许通知。前台恢复时检查，成功检查后 10 分钟内不重复请求。后台每 30 分钟安排一次联网检查，具体执行时间由 Android 决定。没有外部推送服务，离线、系统省电和强制停止会延迟通知。可点「检查更新」立即查询。
- 点击通知查看版本、大小与说明。下载后核对 SHA-256、包名、版本号和当前应用的签名，再交给系统安装。第一次安装时，系统可能要求允许 Codeex 发起安装，返回后再点下载。已有配对和设置随同签名覆盖安装保留。
- 关闭提醒可只用手动检查。清空仓库并保存可取消后台任务。更新源为空时不会请求 GitHub。这一功能仅更新安卓应用，电脑插件和服务继续本机维护。

## 发布一个版本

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

在 `rickrocki/Codeex-Updates` 新建 GitHub Release 草稿，标签和名称使用实际版本号，例如 `v1.1`。从公开仓库自己的空白 main 分支打标签。上传以下两项，核对后一起发布为最新正式版。保留附件文件名。

| 附件 | 作用 |
| --- | --- |
| `Codeex-v1.1.apk` 或对应版本的正式包 | 安卓安装包 |
| `codeex-update.json` | 由脚本生成，包含版本、对应 APK 文件名、文件大小、SHA-256 和发布说明 |

构建器另存的同名 `.json` 是本地验收报告。它不会替代更新清单。原包、签名文件、个人配置、二维码、备份和中继信息均不上传。公开分发前确认客户端及第三方组件的许可。

手机取 `https://github.com/<owner>/<repo>/releases/latest/download/codeex-update.json`。安装包只从该仓库同一发布路径获取。解析清单时限制大小与文件名，不接受自定义下载网址。提醒只显示版本信息。发布时若需要修复旧版，使用更大的构建号重新签名发布，应用不会自动降级。

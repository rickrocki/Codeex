# Pilot 安卓更新

## 手机使用

从旧版升级时，可直接下载 [Pilot 最新正式版](https://gitee.com/sinsimito/codeex-updates/releases)的 APK，覆盖安装并保留配对。默认使用 Gitee 仓库 `sinsimito/codeex-updates`，无需登录。原 GitHub 自定义地址不再使用，通知开关保持原设置。打开「设置 → 应用更新」即可检查。清空自定义地址后点「恢复默认并检查」即可切回默认仓库。若只需要手动检查，关闭「新版本提醒」后保存。

[源码仓库](https://github.com/rickrocki/Codeex) 公开接受 Pull Request。[更新仓库](https://github.com/rickrocki/Codeex-Updates) 独立维护发布流程。v1.0 的 Windows 安装程序和[公开使用说明](distribution/v1.0/README.md)与原有手机附件在同一 Release。客户端代码和 PR 放在源码仓库。更新仓库的自动源码包仅对应发布工具所在的提交。

- 手机在 Gitee 中按版本号选择带有 `codeex-update.json` 的安卓正式版，跳过预览版和 Windows 标签。
- 开启「新版本提醒」并允许通知。前台恢复时检查，成功检查后 10 分钟内不重复请求。后台每 30 分钟安排一次联网检查，具体执行时间由 Android 决定。没有外部推送服务，离线、系统省电和强制停止会延迟通知。可点「检查更新」立即查询。
- 点击通知查看版本、大小与说明。下载后核对 SHA-256、包名、版本号和当前应用的签名，再交给系统安装。第一次安装时，系统可能要求允许 Codeex 发起安装，返回后再点下载。已有配对和设置随同签名覆盖安装保留。
- 关闭提醒可只用手动检查。这一功能仅更新安卓应用。Windows v1.6 起可在电脑端单独设置自动更新。

## Windows 配套和安卓发布边界

[Windows 安装包和配对说明](windows-distribution.md)由电脑端维护。安卓 v1.7 支持互传目标备注和短暂断网重试。单独发布 Windows 版本时在更新仓库使用 `windows-v版本号` 标签，并保留最新安卓正式版的 Latest 标记。`v1.x`、`v2.x` 和 `v3.x` 在更新仓库由安卓工作流分配。

Windows 配套构建及隔离验收见 [Windows 安装包维护](windows-distribution.md)。Windows v3.12 起，Codex 和已接入的 DeepSeek 共用 Pilot Windows 配对。Windows 版单独维护，更新 Windows 或说明文件时无需改动手机更新清单。

发布安卓改版前需核对该次分发授权。[移动客户端服务条款](https://ai-hub.wnluo.com/terms)对客户端和开源电脑插件分别规定。电脑插件的 MIT 许可及学习用途声明均不替代移动客户端的分发许可。以下是安卓构建及取得相应授权后的发布流程。

## 维护者从 GitHub 发布

1. 合并并复核源码仓库 `main` 的改动，复制完整提交 SHA。打开更新仓库的 [Android 工作流](https://github.com/rickrocki/Codeex-Updates/actions/workflows/android.yml)，选 `main` 和默认的 `check`，填入源码 SHA。演练使用 Gradle 缓存，将未签名 APK 和复核记录在公开仓库的 Actions 中保留一天，不签名、不发布。
2. 确认分发授权和变更内容后，重新选择 `Run workflow`，改为 `release`，填入已核对的源码 SHA 和公开更新说明，勾选分发确认。工作流自动复用一天内通过演练、安卓目录与发布工具相同且构建号匹配的 APK，未命中时重新构建。系统根据当前 Latest 自动递增构建号，612 对应 v1.0，622 对应 v1.10，623 对应 v2.0，644 对应 v2.21，645 对应 v3.0。无需手工改版本常量。
3. 在本次运行的摘要中核对源码提交、版本、构建号和待签包摘要。仅合入桌面端或文档改动时，已审核提交仍在 `main` 历史中且 `android-native/` 内容相同即可继续。进入 `Review deployments`，勾选 `codeex-signing` 并批准。两名授权维护者中的任一人可独立操作。不要批准非预期的运行。
4. 检查发布结果和手机「设置 → 应用更新」。发布流程拒绝覆盖旧标签。若留下草稿，先核实原因及附件，避免重复上传。详情见[发布手册](https://github.com/rickrocki/Codeex-Updates#readme)。

## 本地构建安卓版本

v3.0 起使用独立的 [Android Studio 工程](../android-native/README.md)。在源码仓库根目录打开 PowerShell，准备 JDK 17、Android SDK 35 和 Build Tools 35.0.0。

```powershell
Set-Location android-native
.\gradlew.bat :app:testDebugUnitTest :app:lintDebug :app:assembleRelease -PpilotBuild=645
python verify.py --variant release --reports
```

本地输出 `app/build/outputs/apk/release/app-release-unsigned.apk`，用于包名、版本和运行库检查。受保护工作流使用原证书签名，发布 `Codeex-Pilot-v3.0.apk` 和 `codeex-update.json`。后续版本递增构建号并使用对应的文件名。独立预览版有单独的包名和存储空间。

GitHub 发布后由更新仓库自动同步至 Gitee。手机取 `https://gitee.com/<owner>/<repo>/releases/download/<tag>/codeex-update.json`。安装包只从该仓库同一发布路径获取。解析清单时限制大小与文件名，不接受自定义下载网址。提醒只显示版本信息。发布时若需要修复旧版，使用更大的构建号重新签名发布，应用不会自动降级。

# Pilot 安卓原生版

Pilot 在手机上连接电脑里的 Codex 和 DeepSeek Harness。可以在看板发起任务，切换电脑和工作区，查看对话、处理审批、预览或传输文件。

本目录是独立的 Android Studio 工程。应用界面用 Kotlin 和 Jetpack Compose 实现。更新、实时活动和部分通知绘制沿用 Java 代码。内置浏览器使用 Android System WebView 打开用户选择的网页。构建应用只需 Android 工具链，无需准备旧 APK、Node.js、Hermes 或 React Native。

## 试用

1. 安装预览包，启动「Pilot 原生预览」。它与正式版的包名和存储分开，可以同时安装。
2. 在电脑端打开 Pilot 的配对二维码。使用 DeepSeek Harness 时点击左下角的手机图标。
3. 在手机端扫码或从相册选码，确认配对成功后点「完成」。另一台电脑从「设置 → 设备管理」添加。
4. 在看板底部选电脑和工作区，发送任务。任务会出现在运行列表。点击任务打开对话，左滑回看板，右滑或按返回键回到原会话。
5. 在「设置 → 通知与权限」中按需打开系统通知。需要顶部横幅时，分别检查「任务完成」和「需要你处理」的系统通知类别。

## 本地构建

使用 JDK 17、Android SDK Platform 35 和 Build Tools 35.0.0。安装 Android Studio 后在 SDK Manager 里勾选这两个组件。将 JAVA_HOME 和 ANDROID_HOME 指向对应目录。首次运行时 Gradle Wrapper 会下载 Gradle 8.11.1 和依赖。

在本目录打开 PowerShell。

```powershell
.\gradlew.bat :app:assemblePreview
```

| 任务 | 输出文件，位于 app/build/outputs/apk 下 | 包名 |
| --- | --- | --- |
| `:app:assemblePreview` | `preview/app-preview.apk` | `app.codeex.mobile.nativepreview` |
| `:app:assembleDebug` | `debug/app-debug.apk` | `app.codeex.mobile.nativeqa` |
| `:app:assembleRelease` | `release/app-release-unsigned.apk` | `app.codeex.mobile` |

预览包使用 R8 优化，关闭调试，使用本机构建环境的 Android 测试证书签名。正式包需要原签名证书和更高的版本号才能覆盖安装。v3.0 对应构建号 645，构建时可用 `-PpilotBuild=645` 指定。预览包不会触发正式版后台更新。

## 测试与核对

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebugAndroidTest :app:lintDebug :app:assemblePreview :app:assembleRelease
python verify.py --variant both --reports
```

校验脚本使用 Python 3.10 或以上版本和 Android SDK 自带的 aapt、apksigner。它检查应用入口、包名、调试标记、DEX 类、运行库、脚本文件、预览签名和测试结果。单独解压的安卓工程会跳过依赖完整电脑端源码的联调测试。

需要验证桌面协议时，在完整 Codeex 仓库根目录安装锁定依赖，再进入本目录执行上面的测试，用 `python verify.py --variant both --interop` 确认桌面测试没有跳过。联调用的电脑端测试程序在仓库的 `test/android-native/`，每次使用隔离的临时数据。

在专用 Android 模拟器上执行交互测试时，先用 adb 确认设备，再运行以下命令。测试使用独立的调试包。

```powershell
adb devices
$env:ANDROID_SERIAL = "替换为专用模拟器序列号"
.\gradlew.bat :app:connectedDebugAndroidTest
```

## 数据和源码

配对凭据由 Android Keystore 保护。历史、收藏索引、草稿和待发箱在应用私有目录的 SQLite 数据库中。读到旧版存储时，程序复制可迁移的数据并保留旧记录。预览版无法读取正式版的私有目录，需要单独配对。

| 目录 | 内容 |
| --- | --- |
| `app/src/main/java/com/dsh/mobile` | 启动入口和桌面小组件入口 |
| `app/src/main/java/app/codeex/mobile/core` | 协议、路由、会话、回执和任务状态 |
| `app/src/main/java/app/codeex/mobile/state` | 应用状态、同步、草稿和工作区 |
| `app/src/main/java/app/codeex/mobile/ui` | 看板、对话、设置、文件和浏览器控件 |
| `app/src/main/java/app/codeex/mobile/storage` | 本地存储和旧版迁移 |
| `app/src/main/assets/licenses` | 项目及第三方许可和来源 |

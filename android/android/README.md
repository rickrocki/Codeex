# Pilot 安卓宿主

这个目录编译安卓入口、React Native 桥接、任务通知、文件互传和应用更新，接收上层工程生成的 JS 包。应用包名为 `app.codeex.mobile`，启动组件为 `com.dsh.mobile.MainActivity`。支持 Android 7.0 以上的 ARM64 设备。

## 在本机打包

按[上层工程说明](../README.md)安装依赖。以下命令在当前宿主目录运行。构建器先编译 JS，再汇编安卓源码、链接资源并核对原生接口。两端版本都由 `--build` 指定。

```powershell
python -B build.py --build 631
python -B check.py --bundle app/src/main/assets/index.android.bundle
```

调试包在 `app/build/outputs/apk/debug/app-debug.apk`。首次构建在 `.local/` 生成调试证书，可用 `PILOT_DEBUG_HOME` 指定存放目录。

| 任务 | 命令或参数 |
| --- | --- |
| 构建未签名包 | `python -B build.py --unsigned --build 632 --output app/build/pilot-632.apk` |
| 指定 Android SDK | `--build-tools <37.0.0 目录> --android-jar <android.jar 路径>` |
| 强制重编 Java、smali 和资源 | `--rebuild-native` |
| 通过 Gradle 构建并验证 | `.\gradlew.bat -PpilotBuild=631 :app:checkNative` |

构建会核对包名、版本、应用名、权限、更新入口、文件互传、任务通知、图片保存目录及 16 KiB 对齐。调试包还校验 APK v2 和 v3 签名。`check.py` 复查 DEX 内的桥接方法、原生库、启动图标和 JS 摘要。

## 修改原生功能

- [MainActivity.java](app/src/main/java/com/dsh/mobile/MainActivity.java) 处理 `DshApp` 入口、分享、键盘和系统栏。[MainApplication.java](app/src/main/java/com/dsh/mobile/MainApplication.java) 注册原生模块。
- [AndroidManifest.xml](app/src/main/AndroidManifest.xml) 定义活动、服务、权限、深链和文件提供程序。品牌、日夜启动图、普通及圆形图标、Android 13 单色图标均在 [res](app/src/main/res)。
- [TaskKeepAliveService.smali](app/src/main/smali_classes3/com/dsh/mobile/TaskKeepAliveService.smali) 在构造通知时调用 [QuestionIsland.java](../src/live/QuestionIsland.java)。待回答时缩短核对间隔，完成后按任务结果确定保留时间。锁屏时继续遵守实时活动的隐私设置。
- 构建器直接编译 [更新和磨砂效果](../src/updates)、[互传](../src/transfer) 和 [任务通知](../src/live)。D8 将 Java 实现和从源码汇编的任务服务链接到 `classes3.dex`。类型声明仅在编译期使用。
- [native-api.json](native-api.json) 按模块名索引桥接类及方法描述符。[native-modules.d.ts](native-modules.d.ts) 中的 `PilotNativeModules` 提供对应的参数类型，异步返回值按 `unknown` 处理。
- 两个路径中含 `build` 的源码目录需要保留，即 `smali/com/facebook/react/common/build/` 与 `resources/META-INF/com/android/build/`。真正的编译缓存位于 `app/build/`。

Java 源码、smali 和资源可独立重编。ARM64 动态库仍是已有二进制依赖。构建工具及许可见 [licenses/NOTICE.md](licenses/NOTICE.md)。

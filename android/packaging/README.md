# Codeex 安卓打包

这个目录维护可复用的 Android 变体构建脚本和用户提供的 Codeex 图标。输入为自行保管的原版 APK 和本项目生成的 Hermes 界面文件。仓库只需保存维护脚本、图标和说明，原版 APK、完整字节码、成品 APK、签名文件都保存在仓库外。

## 固定基线

| 项目 | 值 |
| --- | --- |
| 原包 | AI-HUB 0.5.183，构建号 603，`com.dsh.mobile` |
| 原包 SHA-256 | `cf8d4ee06335ea65262e3f28d79d339c4b4a9c5ce4bed6d4c4bab13700a0e1d1` |
| 变体 | Codeex，`app.codeex.mobile`，从构建号 604 开始 |
| 最低系统 | Android 7.0，API 24，arm64-v8a |
| 目标系统 | API 37 |
| 界面格式 | Hermes v99，`assets/index.android.bundle` |

包名、内容提供程序标识、权限、任务归属、应用名和版本随变体更新。原生组件类名沿用 `com.dsh.mobile.MainActivity` 等原始名称，原生库保留原始内容。构建号 613 起，用 Build Tools 的 D8 重新索引主 DEX 中的相册名称和保存提示，其他原始 DEX 保持不变。两款应用可并存，配对及本机数据各自独立，首次使用 Codeex 需要重新配对。两款应用都注册了 `dshmobile://` 链接，系统可能提示选择应用。

原生启动流程仍可读取本应用私有目录内的 OTA 文件。新包不会继承原版已下载的更新。禁用官方更新检查和下载由客户端更新策略负责，打包脚本只校验字节码格式和完整性。发布时应验证更新策略和双标签交互。

完整客户端使用 `LinkQuestionIsland.java` 把任务通知服务移入 `classes3.dex`，在构建原有通知前调用 `QuestionIsland`。基线主 DEX 的 65,536 个方法引用已用满，因此只移动服务主类。`stubs/` 里的声明只供编译使用。

## 准备工具

- 建议使用 Python 3.11 或更高版本。执行 `python -m pip install -r android/packaging/requirements.txt` 安装图标处理依赖。
- 安装 JDK 17，加入 PATH 或设置 `JAVA_HOME`。在 Android Studio 的 SDK Manager 中安装 Android SDK Command-line Tools（latest），或执行 `sdkmanager "cmdline-tools;latest"`。完整客户端构建时使用其中的 smali-dexlib2 和 Guava，这两个库不会打入 APK。
- 安装 Android SDK Build Tools 37.0.0 及 Android 33 至 37 的 SDK Platform，设置 `ANDROID_SDK_ROOT` 或 `ANDROID_HOME`。也可分别传入 `--build-tools` 目录和 `--android-jar` 文件。
- Windows 下可用 `--fetch-tools` 从 Google 下载指定版 Build Tools，脚本核对归档 SHA-256 后存入当前用户的 Codeex 缓存。平台资源定义仍需另行提供，也可设置 `APKTOOL_JAR` 指向带有 `prebuilt/android-framework.jar` 的 Apktool 3.0.3。

## 构建正式版

下列 PowerShell 示例从仓库根目录执行。将两个输入变量改为现有的原包和本项目生成的界面文件路径。

```powershell
$base = "$HOME/Codeex-private/base.apk"
$bundle = "$HOME/Codeex-private/client.hbc"
$out = "$HOME/Codeex-private/release"
python -B android/packaging/build.py --base $base --bundle $bundle --build 604 --output "$out/Codeex-604.apk" --report "$out/Codeex-604.json" --init-key
```

首次使用 Windows 本地签名时传入 `--init-key`。后续构建去掉此参数，递增 `--build` 并改用新的输出文件名。构建号 604 对应 `0.5.183-codeex.1`，605 对应 `0.5.183-codeex.2`。脚本会拒绝覆盖已有成品和报告。

本地签名保存在 `%LOCALAPPDATA%\Codeex\signing`。其中 `codeex.p12` 是密钥库，`password.dpapi` 由当前 Windows 账户保护，`certificate.sha256` 是首次签名证书的公开指纹。请安全备份密钥及可恢复的密码，迁移前验证恢复方式。直接复制 DPAPI 文件到另一台电脑一般无法解密。丢失签名后无法直接覆盖安装。不要在日志或仓库中保存密码和私钥。

已有独立签名时使用 `--keystore` 和 `--alias`，通过安全的环境变量管理工具提供 `CODEEX_SIGNING_PASSWORD`。密钥库和密钥口令需要相同。外部签名模式需自行核对报告中的证书指纹。

## 验证与后续维护

```powershell
$env:CODEEX_TEST_APK = $base
python -B android/packaging/test_packaging.py -v
```

设置 `CODEEX_TEST_APK` 后会执行完整的隔离打包测试，使用原始界面和一次性测试签名，结束自动删除。可用 `CODEEX_BUILD_TOOLS` 指向 Build Tools 目录。不设置原包变量时跳过整包测试。Windows 密钥复用测试使用独立临时目录，不接触正式签名。

- `variant.py` 校验原始 APK 和内置 Hermes 摘要，更新 Manifest、资源表和构建元数据。逐个 ZIP 条目处理，避免 Windows 解压合并 14 对仅大小写不同的资源。
- `icons.py` 通过 aapt2 编译自适应及 Android 13 主题图标，沿用五档密度的普通、圆形图标。日夜启动图、通知小图标与两张应用内 Logo 来自 `icons/` 下的原图。实时通知的大图继续使用运行时提供的文件。
- `build.py` 对原包验签，完成 16 KiB 原生库对齐、APK v2 和 v3 签名，检查应用身份、资源映射、签名和全部条目摘要后输出成品。报告含 APK、界面和证书公开指纹。包级测试无法验证真实设备的启动、配对、消息交互和更新行为。
- 更换基线需要重新核对二进制格式、资源 ID、大小写冲突、包名相关字段、Hermes 组件接口和更新策略，再调整固定值并执行测试。不要只替换摘要。

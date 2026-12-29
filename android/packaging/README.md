# Pilot 本地签名

[构建入口](../build_codeex.py) 调用[安卓宿主](../android/build.py)生成安装包。构建号同时写入 JS、应用清单、BuildConfig 和内置元数据。每次正式构建使用新的输出文件名，示例见[发布手册](../../docs/releases.md)。

- 传入 `--unsigned` 时只生成对齐并校验过的未签名包。
- 传入 `--test-key` 时使用独立调试证书。正式清单生成器拒绝测试包。
- Windows 本地正式构建沿用 `%LOCALAPPDATA%\Codeex\signing` 中的密钥、DPAPI 口令和证书指纹。已有发布版本必须使用原签名。
- 自备密钥时传入 `--keystore` 和 `--alias`，口令通过环境变量 `CODEEX_SIGNING_PASSWORD` 读取。

`stubs/` 只提供编译期声明，任务服务实现位于安卓宿主的 `smali_classes3/`。`icons/` 保存图标原稿，应用实际使用的图标在 [res](../android/app/src/main/res/)。

# 安卓构建工具

[Apktool](https://github.com/iBotPeaches/Apktool/releases/tag/v3.0.3) 3.0.3 的官方 JAR 位于 tools 目录，按 Apache License 2.0 提供。Copyright 2010 Ryszard Wiśniewski 和 Copyright 2010 Connor Tumbleson。Smali、baksmali 以及相关组件保留原有许可。许可文本还保存在 JAR 内部的 `LICENSE`、`META-INF/LICENSE`、`META-INF/LICENSE.txt`。

[Gradle Wrapper](https://github.com/gradle/gradle/tree/v8.11.1) 8.11.1 使用 [Apache License 2.0](APACHE-2.0.txt)。构建脚本校验 Apktool 的固定摘要，Wrapper 校验 Gradle 的分发摘要。Android SDK 与 JDK 从开发机读取。

`tools/stubs/` 是针对本版字节码接口准备的编译期声明。它们只用于解析类型，构建时实际打入的对应实现来自重新汇编的 smali。

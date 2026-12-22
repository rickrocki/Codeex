# 维护 Codeex 安卓版

本目录维护 Codeex 的界面逻辑与补丁工具。原客户端使用 React Native 和 Hermes v99。构建在本机读取固定原包，校验摘要后补入本项目编译出的函数，重写变体身份和图标，再以独立证书签名。原生组件和协议沿用固定基线。需要修改 Android 原生逻辑或升级基线时，应重新评估兼容性。

## 构建

维护者请先阅读[受保护的发布流程](../docs/releases.md)。GitHub 在独立的构建任务中传入 `--build` 与 `--unsigned`。本地只需检查编译时也可使用 `--unsigned`，它与所有签名选项互斥，未签名产物不能用于手机更新。

1. 安装 Node.js、Python 3.11 以上版本、JDK、Android SDK Platform 33 至 37 之一和 Build Tools 37.0.0。更新页面调用 Android API，需要完整 `android.jar` 和 `lib/d8.jar`。依赖与签名细节见 [打包手册](packaging/README.md)。
2. 将自己持有的 AI-HUB 0.5.183（603）原包留在仓库外。默认维护示例使用 Windows 当前用户的本地应用数据目录。输入文件的 SHA-256 应为 `cf8d4ee06335ea65262e3f28d79d339c4b4a9c5ce4bed6d4c4bab13700a0e1d1`。
3. 在仓库根目录执行以下命令。输出路径不得与已有文件重名。首次在全新环境创建独立签名时才为正式构建增加 `--init-key`。已有用户必须使用同一签名才能覆盖更新。

```powershell
python -m pip install -r android/packaging/requirements.txt
$base = Join-Path $env:LOCALAPPDATA 'Codeex\base\AI-HUB-0.5.183-603.apk'
$out = Join-Path $HOME 'Documents\Codeex-Release'
$next = 613
$apk = Join-Path $out "Codeex-v1.1.apk"
python -B android/build_codeex.py --base $base --build $next --output $apk --fetch-tools
```

`--fetch-tools` 负责安装锁定版 Hermes 编译器及 Windows Build Tools。平台资源需另行提供。已有 SDK 可传入 `--build-tools` 与 `--android-jar`。正式构建默认读取当前用户的签名材料。`--test-key` 只适合干净的隔离设备。构建号 612 对应 `v1.0`。复建本版时使用 612 和一个新输出路径。自动发布会显式传入下一构建号，不依赖 `patch_ui.py` 中的本地默认值。`packaging/variant.py` 保留旧版映射，从 612 开始使用独立版本号。

## 会话文件

`src/files.js` 提供一份共享的文件详情页。`patch_ui.py` 在聊天链接和交付卡的入口注入回调，继续使用客户端已有的传输、取消、缓存、查看器和系统文件选择器。`codeex_hbc.py` 在编译时重定位这些回调及嵌套函数。基线改变时，要重新核对模块编号、环境槽、跳转位置和原生安全区。

`src/activity.js` 将 Codex 的操作行画在对应消息下。`ChatMessageRegion` 每个可见会话共享一个观察组件，使用已配对 API 的 `session/head?activity=1`，按会话、消息序号和标识关联。`MessageBubbleMemo` 保留原气泡与原操作。`RunningStatusStrip` 仅在收到同一设备和会话的操作心跳时更新停滞计时。新页面、切到后台或离开会话会取消旧请求。电脑端的 `lib/mobile/codex/activity.js` 统一生成固定词表，原始参数与输出不参与显示。

电脑端在 `lib/mobile/codex/reply-files.js` 识别同一会话内助手显式交付的文件。只读详情复用 `/session/artifacts` 的文件权限校验，仅在用户点开单个文件并且请求携带 `preview: true` 时附加可用的小图。原件仍经 `/session/file` 分段传输。模型缩略图限小型 OBJ 和 STL，另支持部分文件的内嵌 PNG 缩略图。无法生成时回退到文件类型图标。

## 修改和回归

- `src/updates/` 维护 GitHub 仓库输入、通知、下载校验和安装页。`packaging/updates.py` 编译独立 DEX 并注册组件。`release_feed.py` 核对正式包并生成 [GitHub Releases 清单](../docs/releases.md)。

- `src/drawer.js` 维护双设备筛选、首次选中服务、工作区归属、标签样式、顶部安全区域、线路文案和发送策略。手机分别扫描 Codex 与 DSH 的二维码。项目优先按工作区标识分组，同一路径允许属于不同服务。不要把电脑地址或用户凭据写入界面函数。
- `patch_ui.py` 定义插入位置、会话归属、归档入口移除、简体中文默认值及上游更新开关。适配仅限指定客户端。标识不匹配时停止构建。
- `left_drawer_only` 移除手机右面板、平板右列和拖动手柄、悬浮侧轨及其设置行。手势同时受 React 回调与 Reanimated 工作线程控制。回归时要检查左侧开合、右向左快滑和慢滑、聊天菜单、窄屏、深色主题与旋转。不要移除左右面板共用的 `SideDrawer`。
- `codeex_hbc.py` 负责双向核对表结构、重定位函数和保留原始字节码。`build_codeex.py` 用固定编译器独立反汇编，逐个检查新增或变更函数的跳转目标。
- `packaging/` 维护 Android 变体资源、用户提供的图标和签名校验。签名私钥、DPAPI 文件、原包、完整客户端字节码与正式安装包禁止进入版本库。

```powershell
node --test test/codex-android.test.cjs
$env:CODEEX_TEST_APK = $base
python -B android/packaging/test_packaging.py -v
```

发布前在隔离设备测试首启、单独配对、第二次扫码、服务分别离线、同路径工作区、长历史、后台恢复、任务中补充指令、深浅主题和覆盖安装。请同时验证单设备列表和两个已绑定设备间来回切换，尤其要检查当前输入框属于另一服务时的列表、目标项目和新建会话。检查生成报告中的包名、版本、签名指纹、APK 与 UI 摘要。

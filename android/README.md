# 维护 Codeex 安卓版

本目录维护 Codeex 的 React Native 界面和安卓打包工具。业务逻辑写在 `src/*.js`，受维护的界面函数以完整的 Hermes v99 指令源码保存在 `src/components/`。构建时统一编译并链接这些组件。固定版本的依赖、资源和原生库仍从基线 APK 读取。

## 构建

维护者请先阅读[受保护的发布流程](../docs/releases.md)。GitHub 在独立的构建任务中传入 `--build` 与 `--unsigned`。本地只需检查编译时也可使用 `--unsigned`，它与所有签名选项互斥，未签名产物不能用于手机更新。

1. 安装 Node.js、Python 3.11 以上版本、JDK 17、Android SDK Platform 33 至 37 之一、Build Tools 37.0.0 和 Android SDK Command-line Tools（latest）。依赖与签名细节见 [打包手册](packaging/README.md)。
2. 将自己持有的 AI-HUB 0.5.183（603）原包留在仓库外。默认维护示例使用 Windows 当前用户的本地应用数据目录。输入文件的 SHA-256 应为 `cf8d4ee06335ea65262e3f28d79d339c4b4a9c5ce4bed6d4c4bab13700a0e1d1`。
3. 在仓库根目录执行以下命令。输出路径不得与已有文件重名。首次在全新环境创建独立签名时才为正式构建增加 `--init-key`。已有用户必须使用同一签名才能覆盖更新。

```powershell
python -m pip install -r android/packaging/requirements.txt
$base = Join-Path $env:LOCALAPPDATA 'Codeex\base\AI-HUB-0.5.183-603.apk'
$out = Join-Path $HOME 'Documents\Codeex-Release'
$next = 625
$apk = Join-Path $out "Codeex-Pilot-v2.2.apk"
python -B android/build_codeex.py --base $base --build $next --output $apk --fetch-tools
```

`--fetch-tools` 负责安装锁定版 Hermes 编译器及 Windows Build Tools。平台资源需另行提供。已有 SDK 可传入 `--build-tools` 与 `--android-jar`。正式构建默认读取当前用户的签名材料。`--test-key` 只适合干净的隔离设备。构建号 612 对应 `v1.0`。构建号 622 对应 `v1.10`，623 对应 `v2.0`，624 对应 `v2.1`。复建 `v2.2` 时使用 625 和一个新输出路径。自动发布会显式传入下一构建号，不依赖 `client_ui.py` 中的本地默认值。`packaging/variant.py` 保留旧版映射，从 612 开始使用独立版本号。

## 连接多台 Codex 电脑

安卓 v1.6 可在「设置 → 设备管理 → ＋」逐台扫码。点电脑名旁的铅笔可以设置本机显示名称。配对多台 Codex 后，点选中的「Codex ▾」切换侧栏里的电脑。

`src/computers.js` 按配对设备 ID 筛选列表，保留所有设备连接。原始主机名用于识别离线设备，手机备注只用于显示。未手动选择时优先跟随当前设备。

## 把文件发给指定电脑

1. 在聊天页点右上角「⋯ → 文件互传」。配对多台电脑时，选中目标，核对「发送到」后面的名称。重名设备可在「设置 → 设备管理」添加备注。
2. 点发送按钮，选一个不超过 128 MB 的文件。传输超过一秒后可查看平均速度。短暂断网时，当前分块最多自动重试两次，点「取消传输」可停止。
3. 在电脑「互传」里保存文件。手机如提示送达状态待确认，先刷新「已发到电脑」列表以免重复发送。

## 在手机上创建 Codex 工作区

1. 用安卓 v1.5 和 Windows v1.8 或更高版本完成配对。打开侧栏，选择 **Codex**，点电脑名称右侧的添加工作区图标。
2. 输入名称，点 **创建**。电脑会在 `文档\Codeex Workspaces` 下创建同名文件夹，并把它登记为 Codex 项目。重复提交同一名称会返回已建好的项目。
3. 点工作区右边的 **新对话**。发送第一条消息后，电脑端会收到对话标题和项目归属。空白草稿留在手机上。

DeepSeek 保留原有的目录选择器。

## 使用输入预测和切回对话

Codex 回复后，空输入框出现灰色预测文字时，发送键会亮起。点发送键可直接发送整条预测。想先编辑就按一次空格，键盘保持展开。自己输入文字后只发送草稿，删空草稿后可以再次使用这条预测。普通输入提示不会点亮发送键。

同一轮任务正常完成后，提问和追加要求会连续显示在「已完成」用时上方。用时和最终回复之间只保留一条分隔线。点用时可展开或收起过程。进行中、失败或中途停止的任务保留原顺序。

手机优先显示 Codex 桌面端同一回合的预测。使用 Windows v2.3 时，手机或电脑发起的任务正常结束后，若桌面端没有建议，有输入权限的手机打开该对话可由电脑通过 `thread/sample` 补算一次。补算可能消耗模型额度，结果只在手机显示。只读设备不会触发补算。

预测按会话和最后一轮回复匹配。电脑服务在内存中最多保留 128 个会话的最新预测。切后台、重开对话或多台手机同时查看都会复用同一轮结果。新一轮开始后旧建议失效。重启服务或缓存被淘汰后，再次打开对话可能重新请求。模型未返回有效建议时，手机显示普通输入提示。

切到后台后，Codeex 会保留可用的会话连接。返回时核对消息序号、任务状态和待处理问题。连接断开或发现缺失内容时会重新同步。系统回收进程后需要重新连接。

等回复时，进度查询会在后台自动重试。同一电脑的当前会话最近 6 秒内仍有进度上报时，运行状态栏会保留任务进度。断线和任务停滞提醒仍按原流程处理。

## 在小米手机上识别待回答的问题

在支持实时通知的小米、Redmi 或 POCO 手机上，打开 Codeex 的实时活动和系统通知权限。任务需要回答时，状态栏静态显示「💬待回答」。通知使用淡紫色，气泡样式和实际配色由系统绘制。回答完成后恢复原来的任务状态。审批和计划确认沿用原来的提示。

## 侧栏与提问

侧栏顶部只显示「最近会话」。同一设备上的同一会话只列一次。运行中的任务排在前面，每组按最近更新时间排序。收起时默认显示 5 条，若有 7 个任务在运行，就显示这 7 条。点「展开全部」可查看最近 48 小时内更新的所有会话，运行中的任务不受时间限制。工作区和搜索保留完整历史。

`src/questions.js` 在 Codex 提问卡修改跳过状态之前要求确认。确认与当前会话、提问和题目绑定。切换后台会使尚未确认的操作失效。Windows 桥接在接收回答时验证每道题的内容与跳过标记。

## 会话文件

点聊天里的图片或图片文件链接可直接看大图。缩略图还在加载时也能点开。长按大图，点 **保存**，原图会出现在系统相册的 **Codeex** 相簿里。加载失败后可点 **重试**。

手机复用正在进行的图片请求和本地文件缓存。`src/images.js` 按电脑、会话、路径和文件版本区分图片链接。15 秒内再次打开同一链接直接读缓存，之后先核对大小和修改时间。生成图按附件编号复用，折叠任务进度后仍可查看。

`src/files.js` 提供共享的文件详情页。`ChatMessageRegion`、`TurnTailCards` 和文件处理组件在源码中引用其回调，复用已有的传输、取消、缓存、查看器和系统文件选择器。

`src/activity.js` 将 Codex 的操作行画在对应消息下。`ChatMessageRegion` 每个可见会话共享一个观察组件，使用已配对 API 的 `session/head?activity=1`，按会话、消息序号和标识关联。`MessageBubbleMemo` 保留原气泡与原操作。`RunningStatusStrip` 仅在收到同一设备和会话的操作心跳时更新停滞计时。新页面、切到后台或离开会话会取消旧请求。电脑端的 `lib/mobile/codex/activity.js` 统一生成固定词表，原始参数与输出不参与显示。

电脑端在 `lib/mobile/codex/reply-files.js` 识别同一会话内助手显式交付的文件。只读详情复用 `/session/artifacts` 的文件权限校验，仅在用户点开单个文件并且请求携带 `preview: true` 时附加可用的小图。原件仍经 `/session/file` 分段传输。模型缩略图限小型 OBJ 和 STL，另支持部分文件的内嵌 PNG 缩略图。无法生成时回退到文件类型图标。

## 修改和回归

后续安卓更新沿用 Jiaayu 在 `424c1f2` 引入的构建方式。基于 GitHub 最新源码修改 `src/*.js` 和 `src/components/*.hasm`，通过 `build_codeex.py` 调用 `client_ui.py` 和 `codeex_hbc.py` 统一编译、链接与校验。界面预览使用现有构建号和 `--verify-ui-only`，不触发签名或发布。

- `src/appearance.js` 维护深浅色语义配色和常用界面样式。透明弹窗使用 `testID="codeex.frosted"` 标记背景视图，`FrostedDialogs.java` 在 Android 12 及以上只为带标记的弹窗模糊下方的主界面，弹窗关闭时恢复清晰。低版本使用半透明底色。左侧栏与对话在同一窗口。`DrawerFrost.java` 按 `codeex.drawer.page` 的水平位移控制模糊，在独立的 `codeex.drawer.content` 层设置效果，避免动画结束时消失。侧栏下方的背景层用 RenderNode 在内存中复用对话绘制指令，按四分之一宽高渲染并对齐窗口。收起后释放绘制层并恢复对话。验收时应在安卓模拟器覆盖安装 APK，实际拖动、停住、反向、完全展开再收起，检查深浅色、双机选择和右上角菜单。

- `src/updates/` 维护 GitHub 仓库输入、通知、下载校验和安装页。`packaging/updates.py` 编译独立 DEX 并注册组件。`release_feed.py` 核对正式包并生成 [GitHub Releases 清单](../docs/releases.md)。

- `src/drawer.js` 维护双设备筛选、首次选中服务、工作区归属、标签样式、顶部安全区域、线路文案和发送策略。手机分别扫描 Codex 与 DSH 的二维码。项目优先按工作区标识分组，同一路径允许属于不同服务。不要把电脑地址或用户凭据写入界面函数。
- `client_ui.py` 编译完整组件和资源。修改设置、菜单或模型面板时，在 `src/components/` 打开同名的 `.hasm` 文件。通过 `@函数名` 引用 JavaScript 回调，用 `:标签名` 指定跳转目标，构建时自动解析地址。
- `src/models.js` 读取当前设备的模型和推理等级，兼容没有返回 `routableProviders` 的旧版 Codex 服务。模型提供 `persistent` 时，开关经 `session/select-model` 选择该档位，由电脑端随下一次 `turn/start` 发送。DeepSeek 沿用自己的团队开关。
- `codeex_hbc.py` 链接组件、字符串和依赖。`build_codeex.py` 用固定版本的编译器逐一检查组件和回调的跳转目标。
- `packaging/` 维护 Android 变体资源、用户提供的图标和签名校验。签名私钥、DPAPI 文件、原包、完整客户端字节码与正式安装包禁止进入版本库。

```powershell
node --test test/codex-android.test.cjs test/codex-computers.test.cjs test/codex-files.test.cjs test/codex-images.test.cjs
$env:CODEEX_TEST_APK = $base
python -B android/packaging/test_packaging.py -v
```

发布前在隔离设备测试首启、单独配对、第二次扫码、服务分别离线、同路径工作区、长历史、后台恢复、任务中补充指令、深浅主题和覆盖安装。请同时验证单设备列表和两个已绑定设备间来回切换，尤其要检查当前输入框属于另一服务时的列表、目标项目和新建会话。检查生成报告中的包名、版本、签名指纹、APK 与 UI 摘要。

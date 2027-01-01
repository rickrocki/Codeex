# Pilot 安卓版

在这里维护 Pilot 手机端。聊天、侧栏、设备连接和文件互传在同一套 React Native 工程中。仓库提供 JS、JSX、Java、smali、资源和 ARM64 原生库，可以直接生成 APK。

## 在 Windows 构建

1. 安装 [Node.js 22.14 或以上](https://nodejs.org/)、[Python 3.11 或以上](https://www.python.org/downloads/windows/) 和 [JDK 17 或 21](https://adoptium.net/temurin/releases/)。
2. 在 [Android Studio](https://developer.android.com/studio) 的 SDK Manager 安装 Android SDK Build Tools 37.0.0 和 Android 33 至 37 之间的一个 SDK Platform。将 `JAVA_HOME` 和 `ANDROID_HOME` 指向安装目录。
3. 在源码仓库的 `android` 目录打开 PowerShell，执行以下命令。

```powershell
npm ci --ignore-scripts
npm test
npm run android
```

成功后会看到原生库和桥接方法的检查结果。测试包在 `android/app/build/outputs/apk/debug/app-debug.apk`，使用独立调试证书。正式发布见[发布手册](../docs/releases.md)。

| 任务 | 命令 |
| --- | --- |
| 只编译 JS 和 JSX | `npm run bundle` |
| 测试构建号 632 对应的 v2.9 | `npm run android -- --build 632` |
| 在仓库根目录构建未签名包 | `python -B android/build_codeex.py --unsigned --build 632 --output Pilot-632.apk --fetch-tools` |

支持 ARM64 转译的模拟器和手机使用同一套构建入口。调试包只在未安装正式版的独立设备上测试。

## 源码位置

| 功能 | 入口 |
| --- | --- |
| 启动和全局布局 | [index.js](index.js)、[App.jsx](App.jsx)、[注册入口](src/app/index.0000.js) |
| 聊天和输入框 | [ChatScreen](src/chat/ChatScreen.2509.js)、[composer](src/composer/) |
| 连接和消息同步 | [设备探测](src/devices/useDeviceProbe.2452.js)、[消息流](src/chat/stream/useChatStream.2513.js)、[轮询](src/chat/stream/chatStreamPoller.2566.js) |
| Pilot 界面回调 | [pilot.js](src/pilot.js) 及其引用的模块 |
| 安卓组件、图标和动态库 | [安卓宿主](android/README.md)、[桥接接口](android/native-modules.d.ts) |

现有模块来自还原后的代码，部分函数保留寄存器名和数字作用域。文件名末尾的四位数字对应 [模块依赖表](src/graph.json) 的 id。删除模块后保留原编号以及其他模块的依赖槽位，查询时按 id 匹配。新增页面可直接用 JSX 编写。Metro 将 React 和 React Native 指向工程内的运行库，避免同时加载多个 React 实例。

## 会话打开与渲染

点击会话后，Pilot 并行读取手机缓存和当前会话的最新一页。切换到其他会话时，旧请求不能覆盖新页面。侧栏默认在选中会话后收起，设置中已保存的选择继续生效。

构建时使用 Hermes 优化编译，Metro 从 `runtime/production` 加载与原生宿主匹配的 React、Fabric 和 Scheduler。构建脚本会核对文件摘要和模块入口。第三方源码保留各自的 MIT 许可。

更新运行库时，在独立目录装好 `runtime/production/versions.json` 指定版本的 npm 包和 `flow-remove-types@2.354.0`，运行 `node scripts/import-production.cjs <node_modules目录>`。复核文件摘要、模块入口与原生宿主版本，再运行测试和构建。

## 选择连接方式

点「设置 → 设备管理 → 网络」，可选择自动、只走局域网或只走公网中继。自动模式优先连接局域网，离开 Wi-Fi 后使用配对电脑配置的中继。旧的其他线路偏好会恢复为自动。只配置了旧隧道的电脑需要先开启局域网或设置中继。

手机端使用系统输入法提供语音输入。内置浏览器工具、图表、3D 场景、Office 和 PDF 预览继续随应用提供。应用更新由安卓的「设置 → 应用更新」统一管理，电脑插件仍在「插件管理」中更新。

## 连接多台 Codex 电脑

安卓 v1.6 可在「设置 → 设备管理 → ＋」逐台扫码。点电脑名旁的铅笔可以设置本机显示名称。配对多台 Codex 后，点选中的「Codex ▾」切换侧栏里的电脑。

`src/computers.js` 按配对设备 ID 筛选列表，保留所有设备连接。原始主机名用于识别离线设备，手机备注只用于显示。未手动选择时优先跟随当前设备。

## 把文件发给指定电脑

1. 在聊天页点右上角「⋯ → 文件互传」。配对多台电脑时，选中目标，核对「发送到」后面的名称。重名设备可在「设置 → 设备管理」添加备注。
2. 点发送按钮，选一个不超过 128 MB 的文件。传输超过一秒后可查看平均速度。短暂断网时，当前分块最多自动重试两次，点「取消传输」可停止。
3. 在电脑「文件互传」里保存文件。手机如提示送达状态待确认，先刷新「已发到电脑」列表以免重复发送。

## 在手机上创建 Codex 工作区

1. 用安卓 v1.5 和 Windows v1.8 或更高版本完成配对。打开侧栏，选择 **Codex**，点「工作区」右侧的文件夹加号。
2. 输入名称，点 **创建**。电脑会在 `文档\Codeex Workspaces` 下创建同名文件夹，并把它登记为 Codex 项目。重复提交同一名称会返回已建好的项目。
3. 点工作区右边的 **新对话**。发送第一条消息后，电脑端会收到对话标题和项目归属。空白草稿留在手机上。

DeepSeek 保留原有的目录选择器。

## 在对话中查找消息和文件

点聊天页顶部的标题打开「对话目录」。点提问或搜索结果可以跳到原消息，点文件可以查看或保存。目录默认显示最近 3 条提问和 3 个文件，点「查看全部」或「全部文件」展开对应列表。

搜索覆盖当前对话已加载的提问、回复和文件名。查找更早的内容时，点底部「加载更早消息」，原来的搜索词会保留。

## 使用输入预测和切回对话

Codex 回复后，空输入框出现灰色预测文字时，发送键会亮起。点发送键可直接发送整条预测。想先编辑就按一次空格，键盘保持展开。自己输入文字后只发送草稿，删空草稿后可以再次使用这条预测。普通输入提示不会点亮发送键。

同一轮任务正常完成后，提问和追加要求会连续显示在「已完成」用时上方。用时和最终回复之间只保留一条分隔线。点用时可展开或收起过程。收到最终答复标记后即可收起进度。失败或中途停止的任务保留原顺序。

手机优先显示 Codex 桌面端同一回合的预测。使用 Windows v2.3 时，手机或电脑发起的任务正常结束后，若桌面端没有建议，有输入权限的手机打开该对话可由电脑通过 `thread/sample` 补算一次。补算可能消耗模型额度，结果只在手机显示。只读设备不会触发补算。

预测按会话和最后一轮回复匹配。电脑服务在内存中最多保留 128 个会话的最新预测。切后台、重开对话或多台手机同时查看都会复用同一轮结果。新一轮开始后旧建议失效。重启服务或缓存被淘汰后，再次打开对话可能重新请求。模型未返回有效建议时，手机显示普通输入提示。

切到后台后，已连接的 Codex 和 DSH 对话可以保留消息流，返回时核对消息序号、任务状态和待处理问题。连接断开或发现缺失内容时会重新同步。看板在运行任务和最近会话之间展示「未读」，读完后自动隐藏。侧栏的绿点也会随之清除。

等回复时，进度查询会在后台自动重试。同一电脑的当前会话最近 6 秒内仍有进度上报时，运行状态栏会保留任务进度。断线和任务停滞提醒仍按原流程处理。

## 接收任务通知

允许 Pilot 发送系统通知后，任务完成、需要回答问题或执行失败时，安卓都会发出通知。正在使用应用或查看该对话时也会收到。点通知打开对应电脑上的会话。

在「任务提醒」中可以按任务状态、工作区或会话开关通知。横幅、声音和振动由安卓系统的通知设置控制。

### 在小米手机上识别待回答的问题

系统通知和实时活动隐藏会话标题，点通知可进入对应会话。实时活动显示任务数量，优先提示待回答的问题。问题用紫色气泡提醒，任务完成以绿色对勾提示 8 秒。图标、配色和动效由系统决定，关闭系统动画时显示静态图标。手机前台存在待处理问题时，每 2 秒重新核对一次电脑状态。

## 远程控制、侧栏与提问

Codex 任务运行中，点发送或使用已开启的回车发送，会直接插入当前任务。电脑核对任务编号后才执行插入或停止。任务已切换时，先核对当前对话再发送。DeepSeek 沿用原来的发送设置。

侧栏顶部只显示「最近会话」。同一设备上的同一会话只列一次。运行中的任务排在前面，每组按最近更新时间排序。收起时默认显示 5 条，若有 7 个任务在运行，就显示这 7 条。点「展开全部」可查看最近 48 小时内更新的所有会话，运行中的任务不受时间限制。工作区和搜索保留完整历史。

`src/questions.js` 用原生触摸事件的时间戳核对长按时长。按住「长按跳过」至少 0.8 秒后松开才会跳过当前问题。切换会话、换题、失去焦点或转入后台都会取消未完成的长按。Windows 桥接在接收回答时验证每道题的内容与跳过标记。

## 会话文件

点聊天里的图片或图片文件链接可直接看大图。缩略图还在加载时也能点开。长按大图，点 **保存**，原图会出现在系统相册的 **Pilot** 相簿里。加载失败后可点 **重试**。

手机复用正在进行的图片请求和本地文件缓存。`src/images.js` 按电脑、会话、路径和文件版本区分图片链接。15 秒内再次打开同一链接直接读缓存，之后先核对大小和修改时间。生成图按附件编号复用，折叠任务进度后仍可查看。

`src/files.js` 提供共享的文件详情页。`ChatMessageRegion`、`TurnTailCards` 和文件处理组件在源码中引用其回调，复用已有的传输、取消、缓存、查看器和系统文件选择器。

`src/activity.js` 将 Codex 的操作行画在对应消息下。`ChatMessageRegion` 每个可见会话共享一个观察组件，使用已配对 API 的 `session/head?activity=1`，按会话、消息序号和标识关联。`MessageBubbleMemo` 保留原气泡与原操作。`RunningStatusStrip` 仅在收到同一设备和会话的操作心跳时更新停滞计时。新页面、切到后台或离开会话会取消旧请求。电脑端的 `lib/mobile/codex/activity.js` 统一生成固定词表，原始参数与输出不参与显示。

电脑端在 `lib/mobile/codex/reply-files.js` 识别同一会话内助手显式交付的文件。只读详情复用 `/session/artifacts` 的文件权限校验，仅在用户点开单个文件并且请求携带 `preview: true` 时附加可用的小图。原件仍经 `/session/file` 分段传输。模型缩略图限小型 OBJ 和 STL，另支持部分文件的内嵌 PNG 缩略图。无法生成时回退到文件类型图标。

## 修改和回归

在仓库根目录执行以下命令，检查模块注册、任务控制、侧栏、会话文件和签名保护。

```powershell
node --test android/tests/*.test.cjs test/codex-android*.test.cjs test/codex-computers.test.cjs test/codex-files.test.cjs test/codex-images.test.cjs
python -B android/packaging/test_packaging.py -v
```

- `src/appearance.js` 维护深浅色语义配色和常用界面样式。透明弹窗使用 `testID="codeex.frosted"` 标记背景视图，`FrostedDialogs.java` 在 Android 12 及以上只为带标记的弹窗模糊下方的主界面，弹窗关闭时恢复清晰。低版本使用半透明底色。左侧栏与对话在同一窗口。`DrawerFrost.java` 按 `codeex.drawer.page` 的水平位移控制模糊，在独立的 `codeex.drawer.content` 层设置效果，避免动画结束时消失。侧栏下方的背景层用 RenderNode 在内存中复用对话绘制指令，按四分之一宽高渲染并对齐窗口。收起后释放绘制层并恢复对话。验收时应在安卓空白模拟器安装测试包，实际拖动、停住、反向、完全展开再收起，检查深浅色、双机选择和右上角菜单。

- `src/updates/` 维护 GitHub 仓库输入、通知、下载校验和安装页。`android/build.py` 编译组件，清单在 `android/app/src/main/AndroidManifest.xml`。`release_feed.py` 核对正式包并生成 [GitHub Releases 清单](../docs/releases.md)。

- `src/drawer.js` 维护双设备筛选、首次选中服务、工作区归属、标签样式、顶部安全区域、线路文案和发送策略。手机分别扫描 Codex 与 DSH 的二维码。项目优先按工作区标识分组，同一路径允许属于不同服务。不要把电脑地址或用户凭据写入界面函数。
- `src/models.js` 读取当前设备的模型和推理等级，兼容没有返回 `routableProviders` 的旧版 Codex 服务。模型提供 `persistent` 时，开关经 `session/select-model` 选择该档位，由电脑端随下一次 `turn/start` 发送。DeepSeek 沿用自己的团队开关。

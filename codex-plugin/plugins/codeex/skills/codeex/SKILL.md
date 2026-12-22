---
name: codeex
description: 在 Windows 上查询 Codeex 的手机连接、配对数、Codex 桌面追加指令和中继在线状态，或按要求打开 Codeex 扫码配对窗口。适用于“查看 Codeex 状态”“Codeex 连手机”“打开 Codeex 扫码”等请求。
---

# Codeex 手机连接

用 Windows PowerShell 调用本技能目录下的 `scripts/Codeex.ps1`，使用以本文件所在目录为起点解析出的绝对路径。只接受下面两个操作。

- 用户要检查连接或排查问题时，运行 `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "<技能目录>\scripts\Codeex.ps1" -Action Status`。根据结果简洁说明连接、设备数、局域网、中继及桌面追加是否可用。只报告返回的状态，不推断已配对设备此刻在线。
- 用户要求扫码或打开配对窗口时，将参数改成 `-Action Pair`。只有返回 `PairingWindow=true` 时才说明窗口已打开，提示用户在电脑点「显示二维码」，再用手机 Codeex 扫码。配对状态以重新查到的设备数为准。

如果服务离线，说明状态并提示可以打开 Codeex 配对窗口。DSH 的手机配对入口在 DeepSeek Harness 内。
不要读取配置文件、会话或设备明细，不截图，不在聊天中显示二维码、密钥或线路地址。不要替用户换码、授权、解绑或更改设置。

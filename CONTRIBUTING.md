# 参与 Codeex

欢迎修复问题、改进功能、补充测试或完善中文说明。源码和 Pull Request 都在 [rickrocki/Codeex](https://github.com/rickrocki/Codeex)，目标分支为 `main`。

## 提交修改

1. 登录 GitHub，点击 [Fork](https://github.com/rickrocki/Codeex/fork)，在自己的副本里新建分支。改文档时也可以直接在 GitHub 打开文件，点铅笔编辑并选择创建分支。
2. 在自己的分支完成修改并推送。建议一次 PR 聚焦一个问题，方便维护者复现和验证。
3. 点击 **Compare & pull request**。也可以从[新建 PR](https://github.com/rickrocki/Codeex/compare)选择 **compare across forks**，将目标设为 `rickrocki/Codeex:main`，来源选自己的分支。
4. 写清遇到的问题、修改后的表现、已执行的测试和未验证的环境。如果修改了界面，可以附带使用测试数据的截图。

## 从哪里开始

| 方向 | 目录与说明 |
| --- | --- |
| Codex 会话、工作区和文件 | [lib/mobile/codex](lib/mobile/codex) |
| Codex 本地插件 | [codex-plugin](codex-plugin) |
| Windows 服务和安装程序 | [desktop](desktop)、[安装包维护](docs/windows-distribution.md) |
| DeepSeek 手机接口 | [lib/mobile](lib/mobile)、[lib/routes](lib/routes) |
| 安卓界面及构建工具 | [android](android/README.md) |

## 如何验证

涉及 Codex 或手机交互的改动，可使用 Node.js 24 和 pnpm 11 在项目根目录运行以下命令。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run test:codeex
```

也可以单独运行相关测试，例如 `node --test test/codex-files.test.cjs`。纯文档修改只需检查渲染和链接。安卓与 Windows 的构建步骤和运行条件见对应目录的手册。缺少某个测试环境时，请在 PR 中注明。

提交到 `main` 的 PR 会在 Windows 上检查会话同步、手机发送、文件互传和中继心跳。需要本机 Codex 和转发器的用例在发布前单独运行。

## 保护隐私

GitHub 上的提交、PR 描述、截图、评论和附件都可能公开。请使用测试账户和示例地址，提交前检查整个差异和提交邮箱。不要上传真实会话、用户名路径、设备标识、配对码、中继信息、访问令牌、签名材料或任何原始 APK。涉及安全问题时请按[安全说明](SECURITY.md)私下联系维护者。

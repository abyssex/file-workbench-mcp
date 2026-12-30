<div align="center">
  <img src="assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP（文件工作台）</h1>
  <p><strong>别再让人类替 AI 干「满盘找文件」的考古工作了。</strong></p>
  <p>把 AI 对话里冷冰冰的「死路径」，变成能原地编辑、试听、预览、重命名、一键高亮定位的交互式文件卡片。</p>

  <p>
    <a href="README.md">🇺🇸 English</a> ·
    <a href="README.zh-CN.md"><strong>🇨🇳 简体中文</strong></a> ·
    <a href="docs/i18n/README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="docs/i18n/README.ja.md">🇯🇵 日本語</a> ·
    <a href="docs/i18n/README.ko.md">🇰🇷 한국어</a> ·
    <a href="docs/i18n/README.es.md">🇪🇸 Español</a> ·
    <a href="docs/i18n/README.fr.md">🇫🇷 Français</a> ·
    <a href="docs/i18n/README.de.md">🇩🇪 Deutsch</a> ·
    <a href="docs/i18n/README.pt-BR.md">🇧🇷 Português</a> ·
    <a href="docs/i18n/README.ru.md">🇷🇺 Русский</a> ·
    <a href="docs/i18n/README.it.md">🇮🇹 Italiano</a> ·
    <a href="docs/i18n/README.ar.md">🇸🇦 العربية</a>
  </p>

  <p><a href="https://github.com/abyssex/file-workbench-mcp/actions/workflows/ci.yml"><img src="https://github.com/abyssex/file-workbench-mcp/actions/workflows/ci.yml/badge.svg" alt="CI" /></a> <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a> <img src="https://img.shields.io/badge/MCP_Apps-SEP--1865-7c3aed?style=flat-square" alt="MCP Apps SEP-1865" /> <img src="https://img.shields.io/badge/Languages-12-10b981?style=flat-square" alt="12 Languages" /> <img src="https://img.shields.io/badge/Clients-17%2B-f59e0b?style=flat-square" alt="17+ Clients" /> <img src="https://img.shields.io/badge/Node.js-%3E%3D18.18-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js >= 18.18" /> <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-475569?style=flat-square" alt="Cross-platform" /></p>

  <p><a href="https://vscode.dev/redirect?url=vscode:mcp/install?%7B%22name%22%3A%22file-workbench%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Aabyssex%2Ffile-workbench-mcp%22%5D%7D"><img src="https://img.shields.io/badge/VS_Code-一键安装-0098FF?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code" /></a> <a href="https://insiders.vscode.dev/redirect?url=vscode-insiders:mcp/install?%7B%22name%22%3A%22file-workbench%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Aabyssex%2Ffile-workbench-mcp%22%5D%7D"><img src="https://img.shields.io/badge/VS_Code_Insiders-一键安装-24bfa5?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code Insiders" /></a> <a href="https://www.cursor.com/en/install-mcp?name=file-workbench&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImdpdGh1YjphYnlzc2V4L2ZpbGUtd29ya2JlbmNoLW1jcCJdfQ%3D%3D"><img src="https://img.shields.io/badge/Cursor-一键安装-000000?style=for-the-badge&logo=cursor&logoColor=white" alt="Install in Cursor" /></a></p>

  <br />
  <img src="assets/demo-walkthrough.gif" alt="文件工作台实机交互演示" width="100%" />
</div>

### 🎬 在线播放 1080p 高清带配乐实机演示视频

https://github.com/user-attachments/assets/079a2897-76b8-414c-917a-097e55942f5d

---

## 🤖 懒得手动配置？直接让你的 AI 帮你装

把下面这段话原封不动丢给 **Claude Code、Cursor、Antigravity、VS Code Copilot、Codex、OpenCode、Grok、Zed、Trae、Kiro 或 Windsurf**，然后去倒杯水：

```text
请帮我安装并配置 File Workbench MCP（https://github.com/abyssex/file-workbench-mcp）。
先读取 https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt 了解参数与客户端适配方式，
然后运行对应的 `npx -y github:abyssex/file-workbench-mcp setup <client>` 命令（修改全局配置前先征得我确认，
并提醒我按需加上 `--roots=<我的工作区>` 和 `--no-exec` 安全护栏）。
同时告诉我配套的 Skill/规则文件该放在哪，避免平时聊天刷屏。
```

> 装任何会碰本地文件的 MCP 前都该先看安保条款——欢迎直接查阅 [`SECURITY.md`](SECURITY.md)。

---

## 「AI 路径朝圣之旅」到此为止

你肯定经历过这种令人窒息的瞬间：

> **AI：**「搞定啦！发布说明已润色，宣传图已渲染，旁白音频也生成好了，拿走不谢！」
> `C:\Users\你\...\drafts\final\真·最终版_v3\voiceover.mp3`
>
> **你：**（盯着一串灰扑扑的死文字，选中复制还没反应 → 打开资源管理器 → 连点九层文件夹仿佛在考古 → 启动播放器听了一秒 → 发现文案错了一个字 → 再切回编辑器 → 长叹一口气。）

AI 明明是**生成文件**的天才，却总是用最复古的方式**交货**。

**File Workbench MCP** 专治 AI 协作的最后一公里。只要模型交出真正值得打开的成品，对话流里就会出现一张干净、自适应深浅主题的**交互式文件卡片**：原地**编辑**（`Ctrl/Cmd+S` 保存）、原地**播放**音视频、**预览**图片、安全**重命名**、双通道**复制路径**（隔离 iframe 里也稳如老狗）、一键**放桌面**，或者直接**高亮定位**并把文件管理器窗口提到最前台。

---

## 认真讲讲工程实力

底层严格遵循官方 **MCP Apps** 扩展标准（`@modelcontextprotocol/ext-apps`，SEP-1865 / `io.modelcontextprotocol/ui`），零远程依赖、零遥测上报、单文件本地预构建包（`dist/app.html`）开箱即用。

| 以前（死文本路径） | 现在（File Workbench v1.2.0） |
| :--- | :--- |
| 一串点不动的字，靠人肉翻文件夹 | 一键**定位文件夹 / Finder**，精准高亮并置顶窗口 |
| 只能只读查看，改字还得切软件 | **聚焦编辑器**：`Ctrl/Cmd+S` 保存、Tab 缩进、Markdown 预览与外部冲突检测 |
| 听歌看视频必须切外部播放器 | 对话内**直接播放/预览** `.mp3` / `.wav` / `.mp4` / `.webm` / `.png` / `.svg` |
| 沙箱 iframe 里复制路径经常抽风 | **双通道系统剪贴板**：浏览器失败自动走原生剪贴板 |
| 脚本/输出目录放桌面要手动建快捷方式 | 一键**放桌面**（Windows `.lnk` / macOS 与 Linux 符号链接） |
| 只支持单个系统或一种语言 | **12 种带国旗界面语言**（含阿拉伯语 RTL）+ **Win / macOS / Linux 全平台** |
| 担心 AI 乱改文件、乱跑脚本 | **人工点击边界**（写/运行工具对 AI 隐藏）+ `--roots` / `--read-only` / `--no-exec` |

### 更多界面预览

<table>
  <tr>
    <td width="50%">
      <img src="assets/demo-light.png" alt="浅色模式中文卡片" />
      <p align="center"><sub><strong>浅色中文模式</strong> — 自动匹配宿主主题与语言</sub></p>
    </td>
    <td width="50%">
      <img src="assets/demo-dark.png" alt="深色模式英文卡片" />
      <p align="center"><sub><strong>深色模式</strong> — 按文件类型智能切换主按钮</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="assets/demo-editor.png" alt="聚焦编辑模式" />
      <p align="center"><sub><strong>聚焦编辑器</strong> — 独占高度不截断，Ctrl/Cmd+S 保存</sub></p>
    </td>
    <td width="50%">
      <img src="assets/demo-media.png" alt="内联媒体预览" />
      <p align="center"><sub><strong>原地媒体预览</strong> — 图片、音频、视频无需跳出对话</sub></p>
    </td>
  </tr>
</table>

---

## 网络安全与威胁模型

把本地文件交给 MCP，绝不能像把家门钥匙递给干脆面（完整审计见 [`SECURITY.md`](SECURITY.md)）：

- **零联网本地运行**：仅走本地 `stdio` 管道，不监听端口、不发外部请求、无遥测、无云端上传、不加载任何 CDN。
- **人工确认隔离边界（`visibility: ["app"]`）**：写入（`app_save_file`）、重命名（`app_rename_file`）、外部打开/运行（`app_open_external`）、建桌面快捷方式、写剪贴板全部**从 AI 的工具列表里隐藏**——即使文档里藏着提示词注入攻击，AI 也无法私自改你文件或跑脚本，只有**你在卡片上亲手点按钮**才会执行。
- **严苛沙箱 CSP**：iframe 默认 `default-src 'none'`；内联媒体强校验 `data:image/`、`data:audio/`、`data:video/` 前缀。
- **服务端硬护栏**：`--roots`（真实路径 + 软链接防越界）、`--read-only`（只读）、`--no-exec`（拦截 40+ 高危扩展名）、`--log-off`、空字节/换行符及 Windows 保留设备名拦截、单卡 ≤ 50 项、保存 ≤ 2 MiB、剪贴板 ≤ 64 KiB。

---

## 全生态软件适配矩阵（17+ 具名适配 + 任意 `stdio` MCP 客户端）

只要软件支持标准 MCP `stdio` 协议，**天生就能直接接入**。区别只在于客户端自己有没有实现 MCP Apps 内联 UI 画布：

| 适配等级 | AI 软件 / 客户端 | 一键 `setup` ID | 说明 |
| :--- | :--- | :--- | :--- |
| **完整交互卡片** | **Claude Desktop / Claude.ai**、**Cursor**、**VS Code Copilot**、**Antigravity 2.0**、**Goose**、**LibreChat**、**ChatGPT**（本地桥接） | `claude-desktop`, `cursor`, `vscode`, `antigravity`, `goose`, `librechat` | 原生渲染 `ui://` 内联卡片（VS Code 需开启 `"chat.mcp.apps.enabled": true`） |
| **部分 / 演进中 UI** | **Cherry Studio**、**Kiro (AWS)** | `cherry-studio`, `kiro` | 随着客户端版本持续增强，不支持处自动平滑降级 |
| **Markdown 卡片 + 定位工具** | **OpenAI Codex (CLI / 桌面)**、**Claude Code**、**OpenCode**、**xAI Grok CLI**、**Zed**、**Trae**、**Windsurf**、**Roo Code / Cline / Kilo Code**、**Gemini CLI**、**Zcode**、Continue、LM Studio、AnythingLLM 等 | `codex`, `claude-code`, `opencode`, `grok`, `zed`, `trae`, `windsurf`, `roo`, `gemini-cli` | 输出整洁 Markdown 清单并提供 `reveal_in_file_manager` 原生高亮定位 |

> *顺便一提：微软的 **Muse** 目前是游戏世界模型，不是支持 MCP 的编程宿主；未来只要任何新工具开放 MCP `stdio` 接口，零改代码即可直接接入！*

### 快速生成任意软件配置

> **为什么是 `npx` / `bunx` 而不是 `uv` / `uvx`？** `uvx` 是 Python 生态的零安装启动器；本项目基于官方 Node.js `@modelcontextprotocol/ext-apps` SDK，对应的零安装启动器是 **`npx`** 和 **`bunx`**，且仓库已预构建 `dist/app.html`，免编译免装 Python。

```bash
# 自动写入配置（原文件自动备份为 .bak）
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write

# 单独生成任意主流客户端配置 / 命令
npx -y github:abyssex/file-workbench-mcp setup codex
npx -y github:abyssex/file-workbench-mcp setup opencode
npx -y github:abyssex/file-workbench-mcp setup grok
npx -y github:abyssex/file-workbench-mcp setup zed
npx -y github:abyssex/file-workbench-mcp setup trae
npx -y github:abyssex/file-workbench-mcp setup kiro
npx -y github:abyssex/file-workbench-mcp setup cherry-studio
npx -y github:abyssex/file-workbench-mcp setup roo
npx -y github:abyssex/file-workbench-mcp setup gemini-cli

# 一次性打印全部 17+ 客户端配置片段
npx -y github:abyssex/file-workbench-mcp setup all
```

- 机器可读清单：[`llms.txt`](llms.txt) · 注册表清单：[`server.json`](server.json) · 安全策略：[`SECURITY.md`](SECURITY.md) · 贡献指南：[`CONTRIBUTING.md`](CONTRIBUTING.md) · 协议：[MIT](LICENSE)

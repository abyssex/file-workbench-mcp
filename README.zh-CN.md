<div align="center">
  <img src="assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP（文件工作台）</h1>
  <p><strong>把 AI 对话里的「死路径」，变成可直接编辑、播放、定位的交互式文件卡片。</strong></p>
  <p>原地编辑保存 · Markdown 预览 · 音视频/图片内联播放 · Win/macOS/Linux 精准高亮定位 · 一键放桌面 · MCP Apps (SEP-1865)</p>

  <p>
    <a href="README.md">English</a> ·
    <a href="README.zh-CN.md"><strong>简体中文</strong></a>
  </p>

  <p>
    <a href="https://github.com/abyssex/file-workbench-mcp/actions/workflows/ci.yml"><img src="https://github.com/abyssex/file-workbench-mcp/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a>
    <img src="https://img.shields.io/badge/MCP_Apps-SEP--1865-7c3aed?style=flat-square" alt="MCP Apps SEP-1865" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D18.18-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js >= 18.18" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-475569?style=flat-square" alt="Cross-platform" />
  </p>

  <p>
    <a href="https://vscode.dev/redirect?url=vscode:mcp/install?%7B%22name%22%3A%22file-workbench%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Aabyssex%2Ffile-workbench-mcp%22%5D%7D">
      <img src="https://img.shields.io/badge/VS_Code-一键安装-0098FF?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code" />
    </a>
    <a href="https://insiders.vscode.dev/redirect?url=vscode-insiders:mcp/install?%7B%22name%22%3A%22file-workbench%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Aabyssex%2Ffile-workbench-mcp%22%5D%7D">
      <img src="https://img.shields.io/badge/VS_Code_Insiders-一键安装-24bfa5?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code Insiders" />
    </a>
    <a href="https://www.cursor.com/en/install-mcp?name=file-workbench&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImdpdGh1YjphYnlzc2V4L2ZpbGUtd29ya2JlbmNoLW1jcCJdfQ%3D%3D">
      <img src="https://img.shields.io/badge/Cursor-一键安装-000000?style=for-the-badge&logo=cursor&logoColor=white" alt="Install in Cursor" />
    </a>
  </p>

  <br />
  <img src="assets/demo-walkthrough.gif" alt="文件工作台实机交互演示" width="100%" />
  <p>
    <sub>
      🎬 <a href="https://github.com/abyssex/file-workbench-mcp/releases/download/v1.0.0/file-workbench-mcp-promo-1080p.mp4"><strong>观看 1080p 高清带配乐实机演示视频</strong></a> ·
      🖼️ <a href="assets/social-preview.png">GitHub 封面横幅</a>
    </sub>
  </p>
</div>

---

## 为什么需要它？

用 Claude、Cursor、VS Code Copilot 或 Antigravity 时，模型经常只回一串冷冰冰的本地路径：不能点、不能改、不能听、不能高亮定位，沙箱里连「复制路径」都会偶尔失效。

**File Workbench MCP** 基于官方 **MCP Apps** 扩展协议（SEP-1865），在对话流里直接渲染紧凑、自适应深浅主题的交互式文件卡片；在不支持 UI 的命令行客户端（如 Claude Code、Codex）上，则平滑降级为清晰的 Markdown 清单并提供原生定位工具。

| 以前（纯文本路径） | 现在（File Workbench 交互卡片） |
| :--- | :--- |
| 路径是一串死字，手动去文件夹里翻 | 一键**定位文件夹 / Finder**，精准高亮目标文件并置顶窗口 |
| 只能只读查看，改个配置要切编辑器 | **聚焦编辑模式**：原地修改、`Ctrl/Cmd+S` 保存、Markdown 渲染预览、磁盘冲突检测 |
| 生成音频/视频/图片还要切外部播放器 | 对话内**直接播放/预览** `.mp3` / `.wav` / `.mp4` / `.webm` / `.png` / `.svg` |
| 隔离 iframe 里复制路径经常没反应 | **双通道剪贴板**：浏览器失败自动回退系统原生剪贴板 |
| 脚本或输出目录想放桌面要手动建快捷方式 | 一键**放桌面**（Windows `.lnk` / macOS 与 Linux 符号链接） |
| 只支持单一系统或单一语言 | **Windows / macOS / Linux 全平台** + **EN / 中文自动切换** |

### 更多界面预览

<table>
  <tr>
    <td width="50%">
      <img src="assets/demo-light.png" alt="浅色模式中文卡片" />
      <p align="center"><sub><strong>浅色中文模式</strong> — 自动匹配宿主浅色主题与中文界面</sub></p>
    </td>
    <td width="50%">
      <img src="assets/demo-dark.png" alt="深色模式英文卡片" />
      <p align="center"><sub><strong>深色模式</strong> — 智能按文件类型切换主按钮（编辑 / 播放 / 预览 / 运行 / 浏览）</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="assets/demo-editor.png" alt="聚焦编辑模式" />
      <p align="center"><sub><strong>聚焦编辑器</strong> — 独占高度不截断，支持 Ctrl/Cmd+S 保存与 Markdown 预览</sub></p>
    </td>
    <td width="50%">
      <img src="assets/demo-media.png" alt="内联媒体预览" />
      <p align="center"><sub><strong>原地媒体预览</strong> — 图片、音频、视频无需跳出对话</sub></p>
    </td>
  </tr>
</table>

---

## 支持的软件矩阵

| AI 软件 / 客户端 | 显示模式 | 说明 |
| :--- | :---: | :--- |
| **Claude Desktop** | 完整交互卡片 | 原生渲染 MCP Apps `ui://` 内联卡片 |
| **Cursor** | 完整交互卡片 | 支持上方一键安装徽章 + `.cursor/rules/` 规则模板 |
| **VS Code (GitHub Copilot)** | 完整交互卡片 | 在设置中开启 `"chat.mcp.apps.enabled": true` |
| **Antigravity 2.0** | 完整交互卡片 | 原生插件目录（含 `plugin.json` / `mcp_config.json` / `rules/AGENTS.md`） |
| **Goose** | 完整交互卡片 | 标准 `stdio` 扩展配置 |
| **Claude Code (CLI)** | Markdown 降级 + 定位工具 | 输出整洁 Markdown 清单，支持 `reveal_in_file_manager` |
| **OpenAI Codex CLI** | Markdown 降级 + 定位工具 | 输出整洁 Markdown 清单，支持 `reveal_in_file_manager` |
| **Windsurf / Cline** | Markdown 降级 + 定位工具 | 兼容标准 MCP 协议，平滑降级 |

---

## 快速安装（全方式）

> **关于 `uv` / `uvx` 的说明**：`uvx` 是 **Python 生态**的零安装启动器；本项目基于官方 Node.js `@modelcontextprotocol/ext-apps` SDK 构建，对应的零安装启动器是 **`npx`**（Node.js 自带）和 **`bunx`**。仓库内已预构建好 `dist/app.html`，无需安装 Python、也无需手动编译。

### 方式一：命令行一键配置（推荐）

```bash
# Claude Desktop（自动备份原配置为 .bak）
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write

# Cursor（自动写入 ~/.cursor/mcp.json 并备份 .bak）
npx -y github:abyssex/file-workbench-mcp setup cursor --write

# VS Code（自动写入当前工作区 .vscode/mcp.json）
npx -y github:abyssex/file-workbench-mcp setup vscode --write

# 一次打印全部客户端配置片段（Goose / Windsurf / Claude Code / Codex / Antigravity）
npx -y github:abyssex/file-workbench-mcp setup all
```

### 方式二：使用 `bunx`

```bash
bunx github:abyssex/file-workbench-mcp
```

### 方式三：手动粘贴 JSON 配置

```json
{
  "mcpServers": {
    "file-workbench": {
      "command": "npx",
      "args": ["-y", "github:abyssex/file-workbench-mcp"]
    }
  }
}
```

### 方式四：Claude Code / Codex CLI

```bash
claude mcp add file-workbench -- npx -y github:abyssex/file-workbench-mcp
```

```toml
# ~/.codex/config.toml
[mcp_servers.file-workbench]
command = "npx"
args = ["-y", "github:abyssex/file-workbench-mcp"]
```

### 方式五：Antigravity 原生插件

从 [Releases](https://github.com/abyssex/file-workbench-mcp/releases/latest) 下载压缩包解压至 `~/.gemini/config/plugins/file-workbench/`，进入目录执行 `npm install --omit=dev`，重启/重载插件即可生效。

### 配套 Skill 与触发规则

- **MCP** 提供「交互界面与操作能力」；**Skill / 规则** 告诉 AI「什么时候主动弹卡片、什么时候克制不刷屏」：
  - Agent Skill：[`skills/file-workbench/SKILL.md`](skills/file-workbench/SKILL.md)
  - Antigravity / AGENTS.md：[`rules/AGENTS.md`](rules/AGENTS.md)
  - Cursor：[`rules/cursor-file-workbench.mdc`](rules/cursor-file-workbench.mdc)
  - Claude Code：[`rules/claude-code-snippet.md`](rules/claude-code-snippet.md)
  - VS Code Copilot：[`rules/copilot-instructions.md`](rules/copilot-instructions.md)

---

## 跨平台原生引擎

| 能力 | Windows | macOS | Linux |
| :--- | :--- | :--- | :--- |
| **精准定位高亮** | Win32 `SHOpenFolderAndSelectItems` + 窗口置顶激活（`explorer.exe` 兜底） | `open -R`（Finder 高亮） | D-Bus `org.freedesktop.FileManager1`（`xdg-open` 兜底） |
| **外部打开** | `Start-Process` + 无关联程序（错误 1155）自动回退记事本/打开方式 | `open` / `-t` | `xdg-open` |
| **系统剪贴板** | 浏览器 API → PowerShell `Set-Clipboard` | 浏览器 API → `pbcopy` | 浏览器 API → `wl-copy` / `xclip` / `xsel` |
| **桌面快捷方式** | `.lnk` 快捷方式（`WScript.Shell`） | `~/Desktop` 符号链接 | `$XDG_DESKTOP_DIR` / `~/Desktop` 符号链接 |

---

## 安全护栏

如需限制 AI 可访问的目录或禁止写入/执行，可在启动参数中添加：

| 参数 | 环境变量 | 作用 |
| :--- | :--- | :--- |
| `--roots=<dir1,dir2>` | `FILE_WORKBENCH_ROOTS` | 严格白名单限制（防 `../` 与软链接越界） |
| `--read-only` | `FILE_WORKBENCH_READ_ONLY=1` | 只读模式（禁止保存、重命名、放桌面、运行） |
| `--no-exec` | `FILE_WORKBENCH_NO_EXEC=1` | 禁止启动可执行文件与脚本 |
| `--lang=<auto\|en\|zh>` | `FILE_WORKBENCH_LANG` | 强制界面语言 |
| `--log-off` | `FILE_WORKBENCH_LOG_OFF=1` | 关闭诊断日志 `workbench.log` |

AI 检索清单见 [`llms.txt`](llms.txt)。欢迎提 Issue / PR，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。开源协议：[MIT](LICENSE)。

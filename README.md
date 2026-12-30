<div align="center">
  <img src="assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Turn dead file paths in AI chat into live interactive file cards.</strong></p>
  <p>Inline editing & save · Markdown preview · Audio / video / image playback · Cross-platform Explorer / Finder reveal · Desktop shortcuts · MCP Apps (SEP-1865)</p>

  <p>
    <a href="README.md"><strong>English</strong></a> ·
    <a href="README.zh-CN.md">简体中文</a>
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
      <img src="https://img.shields.io/badge/VS_Code-Install_MCP-0098FF?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code" />
    </a>
    <a href="https://insiders.vscode.dev/redirect?url=vscode-insiders:mcp/install?%7B%22name%22%3A%22file-workbench%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22github%3Aabyssex%2Ffile-workbench-mcp%22%5D%7D">
      <img src="https://img.shields.io/badge/VS_Code_Insiders-Install_MCP-24bfa5?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code Insiders" />
    </a>
    <a href="https://www.cursor.com/en/install-mcp?name=file-workbench&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImdpdGh1YjphYnlzc2V4L2ZpbGUtd29ya2JlbmNoLW1jcCJdfQ%3D%3D">
      <img src="https://img.shields.io/badge/Cursor-Install_MCP-000000?style=for-the-badge&logo=cursor&logoColor=white" alt="Install in Cursor" />
    </a>
  </p>

  <br />
  <img src="assets/demo-walkthrough.gif" alt="File Workbench live interactive walkthrough" width="100%" />
  <p>
    <sub>
      🎬 <a href="https://github.com/abyssex/file-workbench-mcp/releases/download/v1.0.0/file-workbench-mcp-promo-1080p.mp4"><strong>Watch the full 1080p HD demo video (with audio)</strong></a> ·
      🖼️ <a href="assets/social-preview.png">Social preview banner</a>
    </sub>
  </p>
</div>

---

## Why File Workbench?

Every AI coding assistant replies with plain text paths like `/workspace/app/RELEASE_NOTES.md` or `D:\Projects\demo.wav`. You end up copying paths, opening terminals, hunting through nested folders, or launching separate players just to inspect what the AI just produced.

**File Workbench MCP** renders a compact, theme-adaptive **MCP App card** directly inside your chat thread — and falls back cleanly to Markdown cards + OS reveal on CLI clients.

| Before (Plain Text Paths) | After (File Workbench MCP App) |
| :--- | :--- |
| Dead text paths you can't click or highlight | One-click **Reveal** with exact item highlighting & foreground window focus |
| Read-only previews or copy-paste to an editor | **Inline Focus Editor** with `Ctrl/Cmd+S` save, Tab indent, Markdown preview & external-change conflict detection |
| Switching apps to audition generated audio/video/images | **Inline playback & preview** for `.mp3`, `.wav`, `.ogg`, `.m4a`, `.mp4`, `.webm`, `.png`, `.svg`, `.webp` |
| Broken clipboard copy inside sandboxed iframes | **Dual-path OS clipboard** (`navigator.clipboard` → native Windows/macOS/Linux fallback) |
| Manually creating desktop launchers for scripts/folders | One-click **Desktop** shortcut (`.lnk` on Windows, symlink on macOS/Linux) |
| English-only or hardcoded to one OS | **Bilingual EN / 中文 UI** (auto-detected) + **Windows, macOS & Linux** native engines |

### More Views

<table>
  <tr>
    <td width="50%">
      <img src="assets/demo-dark.png" alt="Dark mode compact card" />
      <p align="center"><sub><strong>Compact Card (Dark)</strong> — smart primary action per file type</sub></p>
    </td>
    <td width="50%">
      <img src="assets/demo-editor.png" alt="Inline Focus Editor" />
      <p align="center"><sub><strong>Focus Editor</strong> — edit & save (Ctrl/Cmd+S), Markdown preview, conflict guard</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="assets/demo-media.png" alt="Inline Media Preview" />
      <p align="center"><sub><strong>Inline Media Preview</strong> — images, audio, and video without leaving chat</sub></p>
    </td>
    <td width="50%">
      <img src="assets/demo-light.png" alt="Light theme and Chinese UI" />
      <p align="center"><sub><strong>Adaptive Theme & Bilingual UI</strong> — matches light/dark host themes & EN/中文</sub></p>
    </td>
  </tr>
</table>

---

## Client Compatibility Matrix

Built on the official **MCP Apps** standard (`@modelcontextprotocol/ext-apps` / `io.modelcontextprotocol/ui`, SEP-1865).

| Client | Mode | Notes |
| :--- | :---: | :--- |
| **Claude Desktop** | Full Interactive UI | Inline MCP App card via `ui://` resource |
| **Cursor** | Full Interactive UI | One-click badge above + optional `.cursor/rules/cursor-file-workbench.mdc` |
| **VS Code (GitHub Copilot)** | Full Interactive UI | Enable `"chat.mcp.apps.enabled": true` in VS Code settings |
| **Antigravity 2.0** | Full Interactive UI | Native plugin (`plugin.json` + `mcp_config.json` + `rules/AGENTS.md`) |
| **Goose** | Full Interactive UI | Standard `stdio` extension config |
| **Claude Code (CLI)** | Markdown Fallback + Tool | Clean Markdown deliverable list + `reveal_in_file_manager` |
| **OpenAI Codex CLI** | Markdown Fallback + Tool | Clean Markdown deliverable list + `reveal_in_file_manager` |
| **Windsurf / Cline** | Markdown Fallback + Tool | Standard MCP compatibility with graceful fallback |

---

## Quick Start (All Installation Methods)

> **Why `npx` / `bunx` instead of `uv` / `uvx`?**
> `uv` / `uvx` is the zero-install runner for **Python** packages. Because this project uses the official TypeScript/Node.js `@modelcontextprotocol/ext-apps` SDK, the equivalent zero-install runners are **`npx`** (ships with Node.js) and **`bunx`**. No Python or manual build step is required — the prebuilt `dist/app.html` bundle ships right in the repo!

### 1. Run Directly via CLI / Interactive Setup Wizard (Recommended)

```bash
# Claude Desktop (auto-writes config with .bak backup)
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write

# Cursor (auto-writes ~/.cursor/mcp.json with .bak backup)
npx -y github:abyssex/file-workbench-mcp setup cursor --write

# VS Code (auto-writes .vscode/mcp.json in current workspace)
npx -y github:abyssex/file-workbench-mcp setup vscode --write

# Print ready-to-paste snippets for every client (Goose, Windsurf, Claude Code, Codex, Antigravity)
npx -y github:abyssex/file-workbench-mcp setup all
```

### 2. Using `bunx`

```bash
bunx github:abyssex/file-workbench-mcp
```

### 3. Manual JSON Config (Claude Desktop / Cursor / Windsurf / Antigravity)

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

### 4. Claude Code & Codex CLI

```bash
# Claude Code
claude mcp add file-workbench -- npx -y github:abyssex/file-workbench-mcp
```

```toml
# OpenAI Codex CLI (~/.codex/config.toml)
[mcp_servers.file-workbench]
command = "npx"
args = ["-y", "github:abyssex/file-workbench-mcp"]
```

### 5. Antigravity Native Plugin

Clone or extract the [latest Release zip](https://github.com/abyssex/file-workbench-mcp/releases/latest) into:

```text
~/.gemini/config/plugins/file-workbench/
```

Run `npm install --omit=dev` inside that folder and reload plugins. Antigravity discovers `plugin.json`, `mcp_config.json`, and `rules/AGENTS.md` automatically.

### 6. Companion Agent Skill & Trigger Rules

MCP provides the **tools & UI**; a tiny rule/skill tells the model **when to show the card** (and when to stay quiet):

- **Agent Skill**: [`skills/file-workbench/SKILL.md`](skills/file-workbench/SKILL.md)
- **Antigravity / AGENTS.md**: [`rules/AGENTS.md`](rules/AGENTS.md)
- **Cursor**: [`rules/cursor-file-workbench.mdc`](rules/cursor-file-workbench.mdc) → copy to `.cursor/rules/`
- **Claude Code**: [`rules/claude-code-snippet.md`](rules/claude-code-snippet.md) → paste into `CLAUDE.md`
- **VS Code Copilot**: [`rules/copilot-instructions.md`](rules/copilot-instructions.md) → paste into `.github/copilot-instructions.md`

---

## Cross-Platform Native Engine

| Capability | Windows | macOS | Linux |
| :--- | :--- | :--- | :--- |
| **Reveal & Highlight** | Win32 `SHOpenFolderAndSelectItems` + foreground window focus (`explorer.exe` fallback) | `open -R` (Finder highlight) | D-Bus `org.freedesktop.FileManager1` (`xdg-open` fallback) |
| **Open Externally** | `Start-Process` + Error `1155` auto-fallback (Notepad for text, Open With dialog for binary) | `open` / `-t` | `xdg-open` |
| **Editor Detection** | VS Code / Cursor | VS Code / Cursor | VS Code / Cursor |
| **Reliable Clipboard** | Browser API → PowerShell `Set-Clipboard` | Browser API → `pbcopy` | Browser API → `wl-copy` → `xclip` → `xsel` |
| **Desktop Shortcut** | `.lnk` via `WScript.Shell` | Symlink in `~/Desktop` | Symlink in `$XDG_DESKTOP_DIR` / `~/Desktop` |

---

## Security & Guardrails

By default, local mode trusts the paths you ask it to display. For tighter boundaries, pass CLI flags (or matching env vars) inside your MCP config `args`:

```json
{
  "mcpServers": {
    "file-workbench": {
      "command": "npx",
      "args": [
        "-y",
        "github:abyssex/file-workbench-mcp",
        "--roots=/path/to/workspace",
        "--read-only",
        "--no-exec"
      ]
    }
  }
}
```

| Flag | Env Var | Effect |
| :--- | :--- | :--- |
| `--roots=<dir1,dir2>` | `FILE_WORKBENCH_ROOTS` | Restricts every tool call strictly inside allowed directories (resolves realpath / symlink escapes) |
| `--read-only` | `FILE_WORKBENCH_READ_ONLY=1` | Disables saving, renaming, desktop shortcuts, and executable launches |
| `--no-exec` | `FILE_WORKBENCH_NO_EXEC=1` | Blocks launching executables & scripts (`.exe`, `.vbs`, `.bat`, `.ps1`, `.sh`, `.app`, etc.) |
| `--lang=<auto\|en\|zh>` | `FILE_WORKBENCH_LANG` | Force UI language instead of following host locale |
| `--data-dir=<dir>` | `FILE_WORKBENCH_DATA_DIR` | Custom location for `workbench.log` & cached Windows shell helper DLL |
| `--log-off` | `FILE_WORKBENCH_LOG_OFF=1` | Disable JSON-line diagnostic logging |

> See [`llms.txt`](llms.txt) for a concise machine-readable overview optimized for AI agents and MCP directories.

---

## Roadmap

- [ ] Syntax-highlighted inline code view & diff preview
- [ ] CSV / JSON structured table preview inside cards
- [ ] Official npm publish + MCP Registry listing (`server.json` already included!)
- [ ] Optional drag-to-copy & multi-file zip bundling

---

## Contributing & License

Pull requests, bug reports, and platform test feedback are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md).

Released under the [MIT License](LICENSE).

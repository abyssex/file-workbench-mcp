<div align="center">
  <img src="assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Stop sending your human on a file-path scavenger hunt.</strong></p>
  <p>Turn dead local paths in AI chat into live interactive file cards — edit, play, preview, rename, and reveal right where the AI spoke.</p>

  <p>
    <a href="README.md"><strong>English</strong></a> ·
    <a href="README.zh-CN.md">简体中文</a> ·
    <a href="docs/i18n/README.zh-TW.md">繁體中文</a> ·
    <a href="docs/i18n/README.ja.md">日本語</a> ·
    <a href="docs/i18n/README.ko.md">한국어</a> ·
    <a href="docs/i18n/README.es.md">Español</a> ·
    <a href="docs/i18n/README.fr.md">Français</a> ·
    <a href="docs/i18n/README.de.md">Deutsch</a> ·
    <a href="docs/i18n/README.pt-BR.md">Português</a> ·
    <a href="docs/i18n/README.ru.md">Русский</a> ·
    <a href="docs/i18n/README.it.md">Italiano</a> ·
    <a href="docs/i18n/README.ar.md">العربية</a>
  </p>

  <p>
    <a href="https://github.com/abyssex/file-workbench-mcp/actions/workflows/ci.yml"><img src="https://github.com/abyssex/file-workbench-mcp/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a>
    <img src="https://img.shields.io/badge/MCP_Apps-SEP--1865-7c3aed?style=flat-square" alt="MCP Apps SEP-1865" />
    <img src="https://img.shields.io/badge/Languages-12-10b981?style=flat-square" alt="12 Languages" />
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

## 🤖 Too Lazy to Configure? Let Your AI Install It For You

Copy-paste this single message into **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex, or Windsurf** and go grab a coffee:

```text
Please install and configure File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) for this AI client.
Read https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt first, then run the matching
`npx -y github:abyssex/file-workbench-mcp setup <client>` command (ask me before modifying global config files
and suggest adding `--roots=<my workspace>` and `--no-exec` if I want stricter guardrails).
Also show me where to paste the companion rule/skill so you only pop up cards for real deliverables.
```

> Prefer checking under the hood first? Good call — read [`SECURITY.md`](SECURITY.md) before letting *any* MCP near your files.

---

## The "File-Path Pilgrimage" Ends Today

We've all lived this tragedy:

> **AI:** *"All done! I polished your release notes, rendered the launch banner, and generated the voiceover. Enjoy!"*
> `C:\Users\you\...\drafts\final\actually_final_v3\voiceover.mp3`
>
> **You:** *(Squints at a dead gray string of text. Highlights it. Fails to copy. Opens Explorer. Clicks through 9 nested folders like an archaeologist. Launches VLC. Finally hears it. Notices one typo in the Markdown. Opens VS Code. Sighs.)*

AI models are geniuses at *making* files and mysteriously terrible at *handing them over*.

**File Workbench MCP** fixes the last mile of AI collaboration. Whenever your assistant hands you something worth opening, it drops a sleek, theme-adaptive **interactive card right inside the chat** — click **Edit** (save with `Ctrl/Cmd+S`), **Play** audio/video, **Preview** images, **Rename** safely, **Copy Path** reliably (even inside stubborn sandboxed iframes), **Pin to Desktop**, or **Reveal** and highlight the exact file in Explorer/Finder/FileManager.

---

## The Serious Engineering Part

Under the hood, File Workbench MCP is built on the official **MCP Apps** extension (`@modelcontextprotocol/ext-apps`, SEP-1865 / `io.modelcontextprotocol/ui`) with zero remote dependencies, zero telemetry, and a single prebuilt local HTML bundle (`dist/app.html`).

| Before (Dead Text Paths) | After (File Workbench v1.1.0) |
| :--- | :--- |
| Plain-text paths you have to hunt down manually | One-click **Reveal** with exact item selection & foreground window focus |
| Read-only previews or copy-paste into another editor | **Inline Focus Editor** with `Ctrl/Cmd+S`, Tab indent, Markdown preview & external-change conflict guard |
| Switching apps to audition AI-generated media | **Inline playback & preview** for `.mp3`, `.wav`, `.ogg`, `.m4a`, `.mp4`, `.webm`, `.png`, `.svg`, `.webp` |
| Broken clipboard API inside sandboxed iframes | **Dual-path OS clipboard** (`navigator.clipboard` → native OS fallback) |
| Manually building desktop launchers for scripts/folders | One-click **Desktop** shortcut (`.lnk` on Windows, symlink on macOS/Linux) |
| English-only & single-OS hacks | **12 UI languages** (incl. Arabic RTL) + **Windows, macOS & Linux** native engines |
| Unbounded AI write/exec permissions | **Human-in-the-loop UI boundary** + `--roots`, `--read-only`, `--no-exec`, `--log-off` |

### Gallery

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
      <p align="center"><sub><strong>Adaptive Theme & 12 Languages</strong> — auto-matches light/dark host themes & locale</sub></p>
    </td>
  </tr>
</table>

---

## Security & Trust Model

Giving an MCP server access to your local filesystem shouldn't feel like handing your house keys to a raccoon. Here's how we keep it tight (full details in [`SECURITY.md`](SECURITY.md)):

- **Zero-Network Local**: Pure `stdio` transport. No listening ports, no outbound HTTP, no telemetry, no CDN scripts.
- **Human-in-the-Loop Isolation (`visibility: ["app"]`)**: Sensitive actions (`app_save_file`, `app_rename_file`, `app_open_external`, `app_create_desktop_shortcut`, `app_copy_to_clipboard`) are **hidden from the LLM's tool schema**. A prompt injection cannot silently overwrite files or run scripts — only your explicit click inside the card triggers them.
- **Strict Sandboxed CSP**: Isolated iframe defaults to `default-src 'none'`; inline media enforces strict `data:image/`, `data:audio/`, and `data:video/` MIME checks.
- **Hardened CLI Guardrails**:

```json
{
  "mcpServers": {
    "file-workbench": {
      "command": "npx",
      "args": [
        "-y",
        "github:abyssex/file-workbench-mcp",
        "--roots=/path/to/your/workspace",
        "--read-only",
        "--no-exec",
        "--log-off"
      ]
    }
  }
}
```

| Flag | Env Var | Protection |
| :--- | :--- | :--- |
| `--roots=<dir1,dir2>` | `FILE_WORKBENCH_ROOTS` | Realpath + symlink escape jail (blocks `../` & sibling prefix tricks) |
| `--read-only` | `FILE_WORKBENCH_READ_ONLY=1` | Blocks saving, renaming, desktop shortcuts, and executable launches |
| `--no-exec` | `FILE_WORKBENCH_NO_EXEC=1` | Blocks 40+ executable/script extensions (`.exe`, `.vbs`, `.ps1`, `.hta`, `.js`, `.url`, `.reg`, `.sh`, `.app`, etc.) |
| `--lang=<code\|auto>` | `FILE_WORKBENCH_LANG` | `auto\|en\|zh\|zh-tw\|ja\|ko\|es\|fr\|de\|pt\|ru\|it\|ar` |
| `--data-dir=<dir>` | `FILE_WORKBENCH_DATA_DIR` | Custom folder for logs & cached Windows shell helper DLL |
| `--log-off` | `FILE_WORKBENCH_LOG_OFF=1` | Disables local JSON-line diagnostic logging (`workbench.log`) |

Also enforced automatically: null-byte/newline rejection, Windows reserved device name blocking (`CON`, `PRN`, `AUX`, `NUL`, `COM1-9`, `LPT1-9`), max 50 items/card, 2 MiB save limit, 64 KiB clipboard limit.

---

## Client Compatibility Matrix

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

## Manual Quick Start (All Installation Methods)

> **Why `npx` / `bunx` instead of `uv` / `uvx`?**
> `uvx` is the zero-install runner for **Python**. Because this server uses the official Node.js `@modelcontextprotocol/ext-apps` SDK, the equivalent zero-install runners are **`npx`** and **`bunx`**. Zero Python and zero build step required — `dist/app.html` ships prebuilt.

```bash
# Auto-write configs (creates .bak backup if file already exists)
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write

# Print snippets for every client (Goose, Windsurf, Claude Code, Codex, Antigravity)
npx -y github:abyssex/file-workbench-mcp setup all

# Alternative runtime
bunx github:abyssex/file-workbench-mcp
```

**Claude Code / Codex CLI:**
```bash
claude mcp add file-workbench -- npx -y github:abyssex/file-workbench-mcp
```
```toml
# ~/.codex/config.toml
[mcp_servers.file-workbench]
command = "npx"
args = ["-y", "github:abyssex/file-workbench-mcp"]
```

**Antigravity Native Plugin:** Extract the [latest Release zip](https://github.com/abyssex/file-workbench-mcp/releases/latest) to `~/.gemini/config/plugins/file-workbench/`, run `npm install --omit=dev`, and reload plugins.

**Companion Skill & Rules** (tells the AI *when* to pop up a card and when to stay quiet):
- Agent Skill: [`skills/file-workbench/SKILL.md`](skills/file-workbench/SKILL.md)
- Antigravity / AGENTS.md: [`rules/AGENTS.md`](rules/AGENTS.md)
- Cursor: [`rules/cursor-file-workbench.mdc`](rules/cursor-file-workbench.mdc)
- Claude Code: [`rules/claude-code-snippet.md`](rules/claude-code-snippet.md)
- VS Code Copilot: [`rules/copilot-instructions.md`](rules/copilot-instructions.md)

---

## Cross-Platform Native Engine

| Capability | Windows | macOS | Linux |
| :--- | :--- | :--- | :--- |
| **Reveal & Highlight** | Win32 `SHOpenFolderAndSelectItems` + foreground focus (`explorer.exe` fallback) | `open -R` (Finder highlight) | D-Bus `org.freedesktop.FileManager1` (`xdg-open` fallback) |
| **Open Externally** | `Start-Process` + Error `1155` auto-fallback (Notepad / Open With) | `open` / `-t` | `xdg-open` |
| **Editor Detection** | VS Code / Cursor | VS Code / Cursor | VS Code / Cursor |
| **Reliable Clipboard** | Browser API → PowerShell `Set-Clipboard` | Browser API → `pbcopy` | Browser API → `wl-copy` → `xclip` → `xsel` |
| **Desktop Shortcut** | `.lnk` via `WScript.Shell` | Symlink in `~/Desktop` | Symlink in `$XDG_DESKTOP_DIR` / `~/Desktop` |

---

## AI-Friendly Docs, Contributing & License

- Machine-readable overview for AI agents: [`llms.txt`](llms.txt)
- Official MCP Registry manifest: [`server.json`](server.json)
- Security policy & threat model: [`SECURITY.md`](SECURITY.md)
- Contributions welcome: [`CONTRIBUTING.md`](CONTRIBUTING.md)
- License: [MIT](LICENSE)

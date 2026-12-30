# Security Policy & Threat Model

`file-workbench-mcp` interacts directly with local files on your computer, so security is treated as a first-class feature rather than an afterthought.

## Security Architecture

### 1. Zero-Network Local Execution
- **Transport**: Local `stdio` only. No listening HTTP/WebSocket ports, no remote servers.
- **Zero Telemetry**: No analytics, no crash uploads, no outbound HTTP requests, no cloud syncing.
- **Zero-Install Bundle**: `dist/app.html` is pre-bundled locally with zero remote CDN scripts, fonts, or stylesheets.

### 2. Human-in-the-Loop Capability Boundary (Prompt-Injection Defense)
Sensitive mutation/execution tools are declared with `_meta.ui.visibility: ["app"]`:
- `app_save_file` (write text to disk)
- `app_rename_file` (rename files/folders)
- `app_open_external` (launch OS apps/scripts)
- `app_create_desktop_shortcut` (create desktop `.lnk`/symlink)
- `app_copy_to_clipboard` (write OS clipboard)

Because they are **hidden from the LLM's tool schema**, an adversarial prompt or injected document cannot directly invoke them — only an **explicit human click** inside the sandboxed UI card triggers them.

### 3. Sandboxed Iframe Content Security Policy (CSP)
MCP App hosts render `ui://file-workbench/app.html` in an isolated iframe with default CSP `default-src 'none'`. External scripts, `fetch`, WebSockets, forms, and nested frames are blocked. Inline media rendering also validates strict `data:image/`, `data:audio/`, and `data:video/` MIME prefixes before binding to DOM elements.

### 4. Defense-in-Depth Input & Guardrail Enforcement
| Control | Protection |
| :--- | :--- |
| `--roots=<dir1,dir2>` | Resolves `fs.realpathSync` (including walking up missing paths) to block `../` traversal, sibling-prefix tricks (`/root2` vs `/root`), and symlink escapes. |
| `--read-only` | Hard-blocks saving, renaming, shortcut creation, and executable launching at the server layer. |
| `--no-exec` | Blocks launching 40+ risky executable/script extensions (`.exe`, `.vbs`, `.bat`, `.cmd`, `.ps1`, `.hta`, `.js`, `.url`, `.reg`, `.sh`, `.command`, `.app`, `.dmg`, `.appimage`, etc.). |
| `--log-off` | Disables writing local JSON-line diagnostic logs (`workbench.log`). |
| Path sanitization | Rejects null bytes (`\0`), CR/LF newlines, unexpected Windows quotes, trailing dots/spaces, and Windows reserved device names (`CON`, `PRN`, `AUX`, `NUL`, `COM1-9`, `LPT1-9`). |
| Payload caps | Max 50 items per card, 2 MiB inline save limit, 64 KiB OS clipboard limit, 5 MiB image / 8 MiB audio-video inline caps. |

### 5. Windows Shell Helper Safety
On Windows, PowerShell calls always use UTF-16LE Base64 `-EncodedCommand` with single-quote escaping to eliminate command-injection risks from spaces, quotes, Unicode, or `$()` expressions in file paths. Base64 payloads are redacted from error messages.

## Recommended Hardening Configuration

For maximum safety when working with untrusted repositories:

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

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not** disclose it in a public issue before a fix is available. Report it privately via **GitHub Security Advisories** on this repository:
https://github.com/abyssex/file-workbench-mcp/security/advisories/new

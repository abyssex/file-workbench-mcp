# Contributing to File Workbench MCP

Thank you for helping improve `file-workbench-mcp`!

## Development Setup

```bash
git clone https://github.com/abyssex/file-workbench-mcp.git
cd file-workbench-mcp
npm install
npm run build
npm run check
npm test
```

## Architecture

- `bin/cli.mjs` — CLI entry (`server`, `setup <client>`, `--help`, `--version`)
- `server.mjs` — MCP App server registering `ui://file-workbench/app.html` and tools
- `lib/config.mjs` — Argument/env parsing, path normalization, `--roots` boundary enforcement, logging
- `lib/inspect.mjs` — Entry inspection, MIME detection, binary checks, rename validation
- `lib/platform.mjs` — Native OS engines (Windows Win32 helper + Explorer fallback, macOS Finder/`open`/`pbcopy`, Linux D-Bus `FileManager1`/`xdg-open`/`wl-copy`/`xclip`/`xsel`)
- `src/template.html` & `src/ui-src.js` — Bilingual (EN/ZH) dark/light adaptive frontend bundled into `dist/app.html` via `build.mjs`
- `tests/` — Unit and stdio MCP JSON-RPC end-to-end tests

## Pull Request Checklist

1. Run `npm run build` whenever editing `src/`, and commit the updated `dist/app.html` so zero-install `npx -y github:...` stays ready to run.
2. Run `npm run check && npm test` and verify all tests pass.
3. Never commit personal paths, local logs, compiled `.dll` files, or secrets.
4. Keep both `README.md` and `README.zh-CN.md` accurate when adding flags, tools, or client integrations.

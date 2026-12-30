#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { startServer } from "../server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const VERSION = "1.2.0";
const PKG_GITHUB = "github:abyssex/file-workbench-mcp";
const PKG_NPM = "file-workbench-mcp";

const SUPPORTED_CLIENTS = [
  "claude-desktop",
  "cursor",
  "vscode",
  "antigravity",
  "goose",
  "librechat",
  "codex",
  "claude-code",
  "opencode",
  "grok",
  "zed",
  "trae",
  "kiro",
  "cherry-studio",
  "roo",
  "gemini-cli",
  "windsurf",
  "all",
];

function printHelp() {
  console.log(`file-workbench-mcp v${VERSION}
Turn dead file paths in AI chat into live interactive file cards (MCP App).

USAGE:
  file-workbench-mcp [server flags]            Start the stdio MCP server
  file-workbench-mcp setup <client> [options]  Print or write client MCP config

SERVER FLAGS:
  --roots=<dir1,dir2>    Restrict file access to allowed root directories
  --read-only            Disable saving, renaming, shortcuts, and execution
  --no-exec              Block launching executable files/scripts
  --lang=<code|auto>     Force UI language: auto|en|zh|zh-tw|ja|ko|es|fr|de|pt|ru|it|ar
  --data-dir=<dir>       Custom directory for logs & cached Windows helper DLL
  --log-off              Disable writing workbench.log

SETUP CLIENTS (${SUPPORTED_CLIENTS.length - 1} named + all):
  ${SUPPORTED_CLIENTS.join(", ")}

SETUP OPTIONS:
  --write                Write config file directly (claude-desktop, cursor, vscode)
  --use-npm              Emit "npx -y file-workbench-mcp" (once published to npm)
  --local                Emit local "node <path>/server.mjs" command
  --roots=<dirs>         Pass --roots guardrails into generated config
  --read-only            Pass --read-only into generated config
  --no-exec              Pass --no-exec into generated config

EXAMPLES:
  npx -y ${PKG_GITHUB}
  npx -y ${PKG_GITHUB} setup claude-desktop --write
  npx -y ${PKG_GITHUB} setup opencode
  npx -y ${PKG_GITHUB} setup grok
  npx -y ${PKG_GITHUB} setup codex
  npx -y ${PKG_GITHUB} setup all
`);
}

function getClaudeDesktopConfigPath() {
  if (process.platform === "win32") {
    return path.join(process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"), "Claude", "claude_desktop_config.json");
  }
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "Claude", "claude_desktop_config.json");
  }
  return path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "Claude", "claude_desktop_config.json");
}

function buildServerEntry(opts) {
  let command = "npx";
  let args = ["-y", opts.useNpm ? PKG_NPM : PKG_GITHUB];
  if (opts.local) {
    command = "node";
    args = [path.join(REPO_ROOT, "server.mjs")];
  }
  if (opts.roots) args.push(`--roots=${opts.roots}`);
  if (opts.readOnly) args.push("--read-only");
  if (opts.noExec) args.push("--no-exec");
  return { command, args };
}

function mergeJsonConfigFile(filePath, rootKey, serverName, entry) {
  let current = {};
  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, "utf8").trim();
    if (raw) current = JSON.parse(raw);
    fs.copyFileSync(filePath, `${filePath}.bak`);
  }
  if (!current[rootKey] || typeof current[rootKey] !== "object") {
    current[rootKey] = {};
  }
  current[rootKey][serverName] = entry;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(current, null, 2) + "\n", "utf8");
}

function runSetup(rest) {
  const client = String(rest[0] || "all").toLowerCase();
  if (!SUPPORTED_CLIENTS.includes(client)) {
    console.error(`Unknown client "${client}". Supported: ${SUPPORTED_CLIENTS.join(", ")}`);
    process.exit(1);
  }

  const opts = {
    write: rest.includes("--write"),
    useNpm: rest.includes("--use-npm"),
    local: rest.includes("--local"),
    readOnly: rest.includes("--read-only"),
    noExec: rest.includes("--no-exec"),
    roots: null,
  };
  for (let i = 0; i < rest.length; i++) {
    if (rest[i].startsWith("--roots=")) opts.roots = rest[i].slice("--roots=".length);
    else if (rest[i] === "--roots" && rest[i + 1]) opts.roots = rest[++i];
  }

  const entry = buildServerEntry(opts);
  const cmdLine = `${entry.command} ${entry.args.join(" ")}`;
  const mcpServersJson = JSON.stringify({ mcpServers: { "file-workbench": entry } }, null, 2);
  const vscodeJson = JSON.stringify({ servers: { "file-workbench": { type: "stdio", ...entry } } }, null, 2);
  const opencodeJson = JSON.stringify(
    {
      $schema: "https://opencode.ai/config.json",
      mcp: {
        servers: {
          "file-workbench": {
            type: "local",
            command: [entry.command, ...entry.args],
          },
        },
      },
    },
    null,
    2,
  );
  const zedJson = JSON.stringify(
    {
      context_servers: {
        "file-workbench": {
          command: {
            path: entry.command,
            args: entry.args,
          },
        },
      },
    },
    null,
    2,
  );
  const cherryJson = JSON.stringify(
    { mcpServers: { "file-workbench": { transport: "stdio", ...entry } } },
    null,
    2,
  );

  const show = (id) => client === "all" || client === id;

  if (show("claude-desktop")) {
    const cfgPath = getClaudeDesktopConfigPath();
    if (opts.write && client === "claude-desktop") {
      mergeJsonConfigFile(cfgPath, "mcpServers", "file-workbench", entry);
      console.log(`Updated Claude Desktop config: ${cfgPath} (backup saved as .bak if existed)`);
      return;
    }
    console.log(`\n=== Claude Desktop (${cfgPath}) ===\n${mcpServersJson}`);
  }

  if (show("cursor")) {
    const cfgPath = path.join(os.homedir(), ".cursor", "mcp.json");
    if (opts.write && client === "cursor") {
      mergeJsonConfigFile(cfgPath, "mcpServers", "file-workbench", entry);
      console.log(`Updated Cursor config: ${cfgPath} (backup saved as .bak if existed)`);
      return;
    }
    console.log(`\n=== Cursor (${cfgPath}) ===\n${mcpServersJson}\nTip: copy rules/cursor-file-workbench.mdc into .cursor/rules/`);
  }

  if (show("vscode")) {
    const cfgPath = path.join(process.cwd(), ".vscode", "mcp.json");
    if (opts.write && client === "vscode") {
      mergeJsonConfigFile(cfgPath, "servers", "file-workbench", { type: "stdio", ...entry });
      console.log(`Updated VS Code workspace config: ${cfgPath}`);
      return;
    }
    console.log(`\n=== VS Code / Copilot (${cfgPath}) ===\n${vscodeJson}\nNote: enable setting "chat.mcp.apps.enabled": true for inline cards.`);
  }

  if (show("antigravity")) {
    console.log(`\n=== Antigravity 2.0 Plugin ===\nPlace this repo folder under ~/.gemini/config/plugins/file-workbench (includes plugin.json, mcp_config.json, rules/AGENTS.md).\nOr merge mcpServers snippet:\n${mcpServersJson}`);
  }

  if (show("goose")) {
    console.log(`\n=== Goose (~/.config/goose/config.yaml) ===\nextensions:\n  file-workbench:\n    name: file-workbench\n    type: stdio\n    enabled: true\n    cmd: ${entry.command}\n    args:\n${entry.args.map((a) => `      - ${JSON.stringify(a)}`).join("\n")}`);
  }

  if (show("librechat")) {
    console.log(`\n=== LibreChat (librechat.yaml) ===\nmcpServers:\n  file-workbench:\n    type: stdio\n    command: ${entry.command}\n    args:\n${entry.args.map((a) => `      - ${JSON.stringify(a)}`).join("\n")}`);
  }

  if (show("codex")) {
    console.log(`\n=== OpenAI Codex (~/.codex/config.toml) ===\n# CLI shortcut:\ncodex mcp add file-workbench -- ${cmdLine}\n\n# Or add to ~/.codex/config.toml:\n[mcp_servers.file-workbench]\ncommand = ${JSON.stringify(entry.command)}\nargs = ${JSON.stringify(entry.args)}`);
  }

  if (show("claude-code")) {
    console.log(`\n=== Claude Code (CLI) ===\nclaude mcp add file-workbench -- ${cmdLine}\nTip: add rules/claude-code-snippet.md to CLAUDE.md.`);
  }

  if (show("opencode")) {
    console.log(`\n=== OpenCode (~/.config/opencode/opencode.json or ./opencode.json) ===\n# CLI shortcut:\nopencode mcp add file-workbench --local -- ${cmdLine}\n\n# Or opencode.json:\n${opencodeJson}`);
  }

  if (show("grok")) {
    console.log(`\n=== xAI Grok CLI (~/.grok/config.toml) ===\n# CLI shortcut:\ngrok mcp add file-workbench -- ${cmdLine}\n\n# Or add to ~/.grok/config.toml:\n[mcp_servers.file-workbench]\ncommand = ${JSON.stringify(entry.command)}\nargs = ${JSON.stringify(entry.args)}`);
  }

  if (show("zed")) {
    console.log(`\n=== Zed (~/.config/zed/settings.json) ===\n${zedJson}`);
  }

  if (show("trae")) {
    console.log(`\n=== Trae (.trae/mcp.json) ===\n${mcpServersJson}`);
  }

  if (show("kiro")) {
    console.log(`\n=== Kiro (~/.kiro/settings/mcp.json or .kiro/settings/mcp.json) ===\n${mcpServersJson}`);
  }

  if (show("cherry-studio")) {
    console.log(`\n=== Cherry Studio (Settings -> MCP Servers -> Import JSON) ===\n${cherryJson}`);
  }

  if (show("roo")) {
    console.log(`\n=== Roo Code / Cline / Kilo Code (.roo/mcp.json or mcp_settings.json) ===\n${mcpServersJson}`);
  }

  if (show("gemini-cli")) {
    console.log(`\n=== Gemini CLI (~/.gemini/settings.json) ===\n${mcpServersJson}`);
  }

  if (show("windsurf")) {
    console.log(`\n=== Windsurf (~/.codeium/windsurf/mcp_config.json) ===\n${mcpServersJson}\nNote: also works verbatim for Zcode, Continue, LM Studio, and any standard stdio MCP host.`);
  }

  if (opts.write && !["claude-desktop", "cursor", "vscode"].includes(client)) {
    console.log("\nNote: --write currently supports claude-desktop, cursor, or vscode individually.");
  }
}

const args = process.argv.slice(2);
if (args[0] === "--help" || args[0] === "-h" || args[0] === "help") {
  printHelp();
  process.exit(0);
}
if (args[0] === "--version" || args[0] === "-v") {
  console.log(`file-workbench-mcp v${VERSION}`);
  process.exit(0);
}
if (args[0] === "setup") {
  runSetup(args.slice(1));
  process.exit(0);
}

startServer(args).catch((err) => {
  console.error(`[file-workbench-mcp] fatal: ${err?.message || err}`);
  process.exit(1);
});

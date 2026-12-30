import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod/v4";
import { parseConfig, assertPathAllowed, createLogger } from "./lib/config.mjs";
import { inspectEntry, validateRenameName, MAX_READ_TEXT_BYTES } from "./lib/inspect.mjs";
import {
  getPlatformInfo,
  revealTarget,
  openExternal,
  copyToClipboard,
  createDesktopShortcut,
} from "./lib/platform.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URI = "ui://file-workbench/app.html";
const SERVER_VERSION = "1.1.0";
const MAX_CLIPBOARD_BYTES = 64 * 1024;

function formatResult(text, structuredContent) {
  return {
    content: [{ type: "text", text }],
    structuredContent,
  };
}

function formatFallbackMarkdown(items, title = "") {
  const lines = [];
  lines.push(title ? `### ${title}` : "### File Workbench");
  for (const i of items) {
    const tag =
      i.kind === "missing"
        ? "[missing]"
        : i.kind === "directory"
          ? "[folder]"
          : i.fileType === "audio"
            ? "[audio]"
            : i.fileType === "video"
              ? "[video]"
              : i.fileType === "image"
                ? "[image]"
                : i.isExecutable
                  ? "[launcher]"
                  : i.action === "created"
                    ? "[created]"
                    : i.action === "modified"
                      ? "[modified]"
                      : "[file]";
    const desc = i.summary ? ` — ${i.summary}` : "";
    lines.push(`- ${tag} **${i.name}**${desc}\n  \`${i.path}\``);
  }
  return lines.join("\n");
}

export async function startServer(argv = process.argv.slice(2)) {
  const config = parseConfig(argv);
  const log = createLogger(config);
  const platformInfo = getPlatformInfo();

  const server = new McpServer({
    name: "file-workbench-mcp",
    version: SERVER_VERSION,
  });

  registerAppResource(
    server,
    "File Workbench Interactive Card",
    APP_URI,
    {
      description:
        "Inline interactive file card UI: focus editing with Ctrl/Cmd+S, audio/video/image playback, cross-platform reveal, reliable clipboard copy, rename, and desktop shortcuts.",
      _meta: {
        ui: {
          prefersBorder: false,
        },
      },
    },
    async () => {
      const htmlPath = process.env.FILE_WORKBENCH_HTML
        ? path.resolve(process.env.FILE_WORKBENCH_HTML)
        : path.join(__dirname, "dist", "app.html");
      const html = await fsp.readFile(htmlPath, "utf8");
      return {
        contents: [
          {
            uri: APP_URI,
            mimeType: RESOURCE_MIME_TYPE,
            text: html,
          },
        ],
      };
    },
  );

  const FileItemSchema = z.union([
    z.string(),
    z.object({
      path: z.string().describe("Full absolute path to a local file or directory"),
      summary: z.string().optional().describe("One short sentence explaining what this file is for"),
      action: z.enum(["created", "modified", "mentioned", "folder"]).optional().describe("Role of the file in this turn"),
    }),
  ]);

  registerAppTool(
    server,
    "open_file_workbench",
    {
      title: "Show Interactive File Cards",
      description:
        "Render compact interactive file cards inline in chat (MCP App) for key local files/directories delivered to the user. Supports inline editing & save (Ctrl/Cmd+S), Markdown preview, MP3/WAV/MP4/WebM/image playback, cross-platform Explorer/Finder/FileManager reveal, reliable clipboard copy, rename, and desktop shortcuts. Gracefully falls back to Markdown in text-only clients.",
      inputSchema: z.object({
        files: z
          .array(FileItemSchema)
          .min(1)
          .max(50)
          .describe("Key local files or directories to deliver (max 50 items per card; prefer concise objects with path, summary, action)"),
        title: z.string().optional().describe("Optional short card title"),
        expandFirst: z.boolean().optional().describe("Auto-open the first item in focus mode (default false)"),
      }),
      _meta: {
        ui: { resourceUri: APP_URI },
      },
    },
    async (args) => {
      const rawItems = Array.isArray(args.files) ? args.files : [];
      const items = [];
      for (const raw of rawItems) {
        const p = typeof raw === "string" ? raw : raw.path;
        const summary = typeof raw === "string" ? "" : (raw.summary || "").trim();
        const action = typeof raw === "string" ? undefined : raw.action;
        if (!p) continue;
        const meta = await inspectEntry(p, { includeContent: false, config });
        items.push({
          ...meta,
          summary,
          action: action || (meta.kind === "directory" ? "folder" : "mentioned"),
        });
      }

      const fallbackText = formatFallbackMarkdown(items, args.title || "");
      return formatResult(fallbackText, {
        title: args.title || "",
        platform: platformInfo.platform,
        fileManager: platformInfo.fileManager,
        hasVsCode: platformInfo.hasVsCode,
        editorName: platformInfo.editorName,
        readOnly: config.readOnly,
        noExec: config.noExec,
        defaultLang: config.lang,
        expandFirst: Boolean(args.expandFirst),
        items,
      });
    },
  );

  // Model-callable helper for CLI / non-MCP-Apps clients (Claude Code, Codex, etc.)
  server.tool(
    "reveal_in_file_manager",
    "Open and highlight a local file or folder in the native OS file manager (Windows Explorer, macOS Finder, or Linux FileManager).",
    {
      path: z.string().min(1).describe("Absolute path to reveal"),
      openInsideIfDir: z.boolean().optional().describe("If target is a directory, open inside it instead of selecting it"),
    },
    async ({ path: rawPath, openInsideIfDir = false }) => {
      const resolved = assertPathAllowed(rawPath, config);
      if (fs.existsSync(resolved)) {
        const isDir = fs.statSync(resolved).isDirectory();
        const res = await revealTarget(resolved, Boolean(isDir && openInsideIfDir), { config, log });
        return formatResult(`Revealed ${resolved}`, res);
      }
      const parent = path.dirname(resolved);
      assertPathAllowed(parent, config);
      if (fs.existsSync(parent)) {
        const res = await revealTarget(parent, true, { config, log });
        return formatResult(`Target missing; opened parent folder ${parent}`, { ...res, note: `Target missing; opened parent folder: ${parent}` });
      }
      throw new Error(`Path and parent directory do not exist: ${resolved}`);
    },
  );

  registerAppTool(
    server,
    "app_open_path",
    {
      description: "Load full contents (text, image, audio, video) or directory entries on demand",
      inputSchema: z.object({ path: z.string().min(1) }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ path: rawPath }) => {
      const entry = await inspectEntry(rawPath, { includeContent: true, config });
      return formatResult(`loaded ${entry.path}`, {
        entry,
        hasVsCode: platformInfo.hasVsCode,
        editorName: platformInfo.editorName,
        readOnly: config.readOnly,
        noExec: config.noExec,
      });
    },
  );

  registerAppTool(
    server,
    "app_save_file",
    {
      description: "Save edited text content back to disk with mtime conflict detection",
      inputSchema: z.object({
        path: z.string().min(1),
        content: z.string(),
        expectedMtimeMs: z.number().optional(),
        force: z.boolean().optional(),
      }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ path: rawPath, content, expectedMtimeMs, force }) => {
      if (config.readOnly) {
        throw new Error("Saving is disabled in --read-only mode.");
      }
      if (Buffer.byteLength(content, "utf8") > MAX_READ_TEXT_BYTES) {
        throw new Error(`Content exceeds the ${MAX_READ_TEXT_BYTES / (1024 * 1024)} MiB save limit.`);
      }
      const resolved = assertPathAllowed(rawPath, config);
      const st = await fsp.stat(resolved);
      if (st.isDirectory()) throw new Error("Target is a directory and cannot be saved as a file.");
      if (!force && typeof expectedMtimeMs === "number" && Math.abs(st.mtimeMs - expectedMtimeMs) > 2) {
        return formatResult("conflict", { conflict: true, currentMtimeMs: st.mtimeMs });
      }
      await fsp.writeFile(resolved, content, "utf8");
      const nextStat = await fsp.stat(resolved);
      return formatResult(`saved ${resolved}`, {
        conflict: false,
        mtimeMs: nextStat.mtimeMs,
        size: nextStat.size,
      });
    },
  );

  registerAppTool(
    server,
    "app_rename_file",
    {
      description: "Safely rename a file or folder within its parent directory",
      inputSchema: z.object({
        path: z.string().min(1),
        newName: z.string().min(1),
      }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ path: rawPath, newName }) => {
      if (config.readOnly) {
        throw new Error("Renaming is disabled in --read-only mode.");
      }
      const trimmed = validateRenameName(newName);
      const oldPath = assertPathAllowed(rawPath, config);
      const newPath = assertPathAllowed(path.join(path.dirname(oldPath), trimmed), config);
      if (oldPath === newPath) throw new Error("New name matches the current name.");
      if (fs.existsSync(newPath) && oldPath.toLowerCase() !== newPath.toLowerCase()) {
        throw new Error(`Target name already exists: ${trimmed}`);
      }
      await fsp.rename(oldPath, newPath);
      const entry = await inspectEntry(newPath, { includeContent: false, config });
      return formatResult(`renamed to ${newPath}`, { oldPath, entry });
    },
  );

  // Kept as app_reveal_in_explorer for backwards compatibility with existing UI clients.
  registerAppTool(
    server,
    "app_reveal_in_explorer",
    {
      description: "Reveal and highlight a file or open a folder in the OS file manager",
      inputSchema: z.object({
        path: z.string().min(1),
        openInsideIfDir: z.boolean().optional(),
      }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ path: rawPath, openInsideIfDir = false }) => {
      const resolved = assertPathAllowed(rawPath, config);
      if (fs.existsSync(resolved)) {
        const isDir = fs.statSync(resolved).isDirectory();
        const res = await revealTarget(resolved, Boolean(isDir && openInsideIfDir), { config, log });
        return formatResult(`revealed ${resolved}`, res);
      }
      const parent = path.dirname(resolved);
      assertPathAllowed(parent, config);
      if (fs.existsSync(parent)) {
        const res = await revealTarget(parent, true, { config, log });
        return formatResult(`opened parent ${parent}`, {
          ...res,
          note: res.note || `Target no longer exists; opened parent folder: ${parent}`,
        });
      }
      throw new Error(`Path and parent directory do not exist: ${resolved}`);
    },
  );

  registerAppTool(
    server,
    "app_open_external",
    {
      description: "Open a file or folder with the default OS app, VS Code/Cursor, or system text editor",
      inputSchema: z.object({
        path: z.string().min(1),
        mode: z.enum(["default", "vscode", "notepad"]).default("default"),
      }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ path: rawPath, mode }) => {
      const resolved = assertPathAllowed(rawPath, config);
      if (!fs.existsSync(resolved)) throw new Error(`Path does not exist: ${resolved}`);
      const res = await openExternal(resolved, mode, { config, log });
      return formatResult(`opened externally (${res.mode || mode})`, res);
    },
  );

  registerAppTool(
    server,
    "app_copy_to_clipboard",
    {
      description: "Write text to the native OS clipboard (bypasses sandboxed iframe clipboard restrictions)",
      inputSchema: z.object({ text: z.string() }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ text }) => {
      if (Buffer.byteLength(text, "utf8") > MAX_CLIPBOARD_BYTES) {
        throw new Error(`Clipboard payload exceeds ${MAX_CLIPBOARD_BYTES / 1024} KiB limit.`);
      }
      const res = await copyToClipboard(text);
      return formatResult("copied", res);
    },
  );

  registerAppTool(
    server,
    "app_create_desktop_shortcut",
    {
      description: "Create a desktop shortcut (.lnk on Windows, symlink on macOS/Linux)",
      inputSchema: z.object({
        path: z.string().min(1),
        shortcutName: z.string().optional(),
      }),
      _meta: { ui: { visibility: ["app"] } },
    },
    async ({ path: rawPath, shortcutName }) => {
      const resolved = assertPathAllowed(rawPath, config);
      if (!fs.existsSync(resolved)) throw new Error(`Target does not exist: ${resolved}`);
      const res = await createDesktopShortcut(resolved, shortcutName, { config });
      return formatResult(`shortcut created: ${res.shortcutPath}`, res);
    },
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
  log({
    action: "server_start",
    version: SERVER_VERSION,
    pid: process.pid,
    platform: platformInfo.platform,
    dataDir: config.dataDir,
    readOnly: config.readOnly,
    noExec: config.noExec,
    rootsCount: config.roots.length,
  });
  console.error(`[file-workbench-mcp] v${SERVER_VERSION} running on ${platformInfo.platform}`);
}

function isExecutedDirectly() {
  if (!process.argv[1]) return false;
  const selfPath = path.resolve(fileURLToPath(import.meta.url));
  const argPath = path.resolve(process.argv[1]);
  if (process.platform === "win32") {
    return selfPath.toLowerCase() === argPath.toLowerCase();
  }
  return selfPath === argPath;
}

if (isExecutedDirectly()) {
  startServer().catch((err) => {
    console.error(`[file-workbench-mcp] fatal: ${err?.message || err}`);
    process.exit(1);
  });
}

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const TARGET_DIR = path.join(os.homedir(), ".gemini", "config", "plugins", "file-workbench");
const BACKUP_ROOT = path.join(os.homedir(), ".gemini", "antigravity", "plugin_data", "file-workbench");

const ITEMS_TO_SYNC = [
  "bin",
  "lib",
  "dist",
  "assets",
  "rules",
  "skills",
  "plugin.json",
  "mcp_config.json",
  "server.mjs",
  "server.json",
  "llms.txt",
  "package.json",
  "package-lock.json",
  "README.md",
  "README.zh-CN.md",
  "LICENSE",
];

function copyRecursive(src, dst) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

const ts = new Date().toISOString().replace(/[:.]/g, "-");
const backupDir = path.join(BACKUP_ROOT, `backup-${ts}`);

if (fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(backupDir, { recursive: true });
  for (const entry of fs.readdirSync(TARGET_DIR)) {
    if (entry === "node_modules") continue;
    copyRecursive(path.join(TARGET_DIR, entry), path.join(backupDir, entry));
  }
  console.log(`Backed up existing plugin (excluding node_modules) to: ${backupDir}`);
} else {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
}

for (const item of ITEMS_TO_SYNC) {
  const src = path.join(REPO_ROOT, item);
  if (!fs.existsSync(src)) continue;
  copyRecursive(src, path.join(TARGET_DIR, item));
}

console.log(`Synced v1.0.0 files to: ${TARGET_DIR}`);
console.log("Next: restart the file-workbench plugin (or run RefreshMcpServers) and run 'npm install --omit=dev' inside the target directory if needed.");

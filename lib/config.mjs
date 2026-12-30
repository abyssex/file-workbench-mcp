import fs from "node:fs";
import path from "node:path";
import os from "node:os";

function parseBooleanFlag(val) {
  if (val === undefined || val === null || val === "") return false;
  return /^(1|true|yes|on)$/i.test(String(val).trim());
}

function splitRoots(raw) {
  if (!raw) return [];
  return String(raw)
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Normalize raw user/model paths: strip surrounding quotes, parse file:// URIs,
 * strip #L12-L34 line suffixes, expand leading ~, and resolve absolute path.
 */
export function normalizeInputPath(raw) {
  let s = String(raw ?? "").trim();
  while ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1).trim();
  }
  if (/^file:\/\//i.test(s)) {
    try {
      const u = new URL(s);
      let p = decodeURIComponent(u.pathname);
      if (/^\/[a-zA-Z]:/.test(p)) p = p.slice(1);
      s = p;
    } catch {
      s = s.replace(/^file:\/+/i, "");
    }
  }
  s = s.replace(/#L\d+(?:-L\d+)?$/i, "");
  if (s === "~" || s.startsWith("~/") || s.startsWith("~\\")) {
    s = path.join(os.homedir(), s.slice(1));
  }
  return path.resolve(s);
}

function canonicalizeRoot(rawRoot) {
  const resolved = normalizeInputPath(rawRoot);
  try {
    return fs.realpathSync(resolved);
  } catch {
    return resolved;
  }
}

function resolveForBoundaryCheck(targetPath) {
  const resolved = normalizeInputPath(targetPath);
  if (fs.existsSync(resolved)) {
    try {
      return fs.realpathSync(resolved);
    } catch {
      return resolved;
    }
  }
  // Walk up to nearest existing parent to prevent symlink traversal on non-existent targets
  const missingParts = [];
  let cursor = resolved;
  while (true) {
    const parent = path.dirname(cursor);
    if (fs.existsSync(cursor)) {
      try {
        const realBase = fs.realpathSync(cursor);
        return missingParts.length ? path.join(realBase, ...missingParts.reverse()) : realBase;
      } catch {
        return resolved;
      }
    }
    if (parent === cursor) return resolved;
    missingParts.push(path.basename(cursor));
    cursor = parent;
  }
}

export function isPathInsideRoot(candidatePath, rootPath, platform = process.platform) {
  const caseInsensitive = platform === "win32" || platform === "darwin";
  const a = caseInsensitive ? rootPath.toLowerCase() : rootPath;
  const b = caseInsensitive ? candidatePath.toLowerCase() : candidatePath;
  const rel = path.relative(a, b);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

export function assertPathAllowed(targetPath, config) {
  const resolved = normalizeInputPath(targetPath);
  if (!config?.roots || config.roots.length === 0) {
    return resolved;
  }
  const canonicalTarget = resolveForBoundaryCheck(resolved);
  const allowed = config.roots.some((root) => isPathInsideRoot(canonicalTarget, root));
  if (!allowed) {
    throw new Error(`Access denied: path is outside allowed --roots boundaries (${resolved})`);
  }
  return resolved;
}

export function parseConfig(argv = [], env = process.env) {
  const rawRoots = [...splitRoots(env.FILE_WORKBENCH_ROOTS)];
  let dataDir = env.FILE_WORKBENCH_DATA_DIR
    ? normalizeInputPath(env.FILE_WORKBENCH_DATA_DIR)
    : path.join(os.tmpdir(), "file-workbench-mcp");
  let readOnly = parseBooleanFlag(env.FILE_WORKBENCH_READ_ONLY);
  let noExec = parseBooleanFlag(env.FILE_WORKBENCH_NO_EXEC);
  let logOff = parseBooleanFlag(env.FILE_WORKBENCH_LOG_OFF);
  let lang = normalizeLang(env.FILE_WORKBENCH_LANG);

  for (let i = 0; i < argv.length; i++) {
    const arg = String(argv[i] ?? "");
    if (arg.startsWith("--data-dir=")) {
      const val = arg.slice("--data-dir=".length).trim();
      if (val) dataDir = normalizeInputPath(val);
    } else if (arg === "--data-dir" && argv[i + 1]) {
      dataDir = normalizeInputPath(argv[++i]);
    } else if (arg.startsWith("--roots=")) {
      rawRoots.push(...splitRoots(arg.slice("--roots=".length)));
    } else if (arg === "--roots" && argv[i + 1]) {
      rawRoots.push(...splitRoots(argv[++i]));
    } else if (arg === "--read-only") {
      readOnly = true;
    } else if (arg === "--no-exec") {
      noExec = true;
    } else if (arg === "--log-off") {
      logOff = true;
    } else if (arg.startsWith("--lang=")) {
      lang = normalizeLang(arg.slice("--lang=".length));
    } else if (arg === "--lang" && argv[i + 1]) {
      lang = normalizeLang(argv[++i]);
    }
  }

  const roots = Array.from(new Set(rawRoots.map(canonicalizeRoot)));
  const logFile = path.join(dataDir, "workbench.log");

  return {
    dataDir,
    logFile,
    roots,
    readOnly,
    noExec,
    logOff,
    lang,
  };
}

function normalizeLang(raw) {
  const val = String(raw || "").trim().toLowerCase();
  if (val === "en" || val === "en-us" || val === "en-gb") return "en";
  if (val === "zh" || val === "zh-cn" || val === "zh-hans") return "zh";
  return "auto";
}

export function createLogger(config) {
  return function appendLog(record) {
    if (config?.logOff) return;
    try {
      fs.mkdirSync(config.dataDir, { recursive: true });
      const line = JSON.stringify({ ts: new Date().toISOString(), ...record }) + "\n";
      fs.appendFileSync(config.logFile, line, "utf8");
      const st = fs.statSync(config.logFile);
      if (st.size > 256 * 1024) {
        const lines = fs
          .readFileSync(config.logFile, "utf8")
          .split(/\r?\n/)
          .filter(Boolean)
          .slice(-200);
        fs.writeFileSync(config.logFile, lines.join("\n") + "\n", "utf8");
      }
    } catch {
      // Never crash the MCP server due to diagnostics logging failures.
    }
  };
}

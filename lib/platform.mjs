import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFile, spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import { isExecutableExt, isBufferProbablyBinary, IMAGE_MIME, AUDIO_MIME, VIDEO_MIME, KNOWN_BINARY_EXT } from "./inspect.mjs";

const POWERSHELL_BIN =
  process.platform === "win32" && fs.existsSync("C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe")
    ? "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"
    : "powershell.exe";

const EXPLORER_BIN =
  process.platform === "win32" && fs.existsSync("C:\\Windows\\explorer.exe")
    ? "C:\\Windows\\explorer.exe"
    : "explorer.exe";

function psSingleQuote(str) {
  return `'${String(str).replace(/'/g, "''")}'`;
}

function encodePsScript(script) {
  return Buffer.from(script, "utf16le").toString("base64");
}

function cleanPsStderr(stderr) {
  const raw = String(stderr || "").trim();
  if (!raw) return "";
  if (raw.startsWith("#< CLIXML")) {
    const msgs = [];
    for (const m of raw.matchAll(/<S S="Error">([\s\S]*?)<\/S>/g)) {
      msgs.push(
        m[1]
          .replace(/_x000D__x000A_/g, "\n")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&"),
      );
    }
    return msgs.join("").trim();
  }
  return raw;
}

function execFileAsync(bin, args, opts = {}) {
  return new Promise((resolve, reject) => {
    execFile(bin, args, { windowsHide: true, timeout: opts.timeoutMs ?? 10000, maxBuffer: 2 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        const msg = String(stderr || stdout || err.message || "").trim();
        return reject(new Error(msg || `${bin} exited with code ${err.code}`));
      }
      resolve({ stdout: String(stdout || ""), stderr: String(stderr || "") });
    });
  });
}

function runPowerShell(script, { sta = false, timeoutMs = 12000 } = {}) {
  const wrapped = `$ProgressPreference = 'SilentlyContinue'; [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false); ${script}`;
  const encoded = encodePsScript(wrapped);
  const args = ["-NoProfile", "-NonInteractive"];
  if (sta) args.push("-STA");
  args.push("-EncodedCommand", encoded);

  return new Promise((resolve, reject) => {
    execFile(
      POWERSHELL_BIN,
      args,
      { windowsHide: true, timeout: timeoutMs, maxBuffer: 2 * 1024 * 1024 },
      (err, stdout, stderr) => {
        if (err) {
          const cleanedErr = cleanPsStderr(stderr);
          const safeMsg = String(err.message || "").replace(/-EncodedCommand\s+[A-Za-z0-9+/=]+/g, "-EncodedCommand <omitted>");
          const detail = (cleanedErr || String(stdout || "").trim() || (err.killed ? "PowerShell timed out" : safeMsg)).trim();
          return reject(new Error(detail || `PowerShell exited with code ${err.code}`));
        }
        resolve({ stdout: String(stdout || ""), stderr: cleanPsStderr(stderr) });
      },
    );
  });
}

function findInPath(names) {
  const rawPath = process.env.PATH || process.env.Path || "";
  const sep = process.platform === "win32" ? ";" : ":";
  const dirs = rawPath.split(sep).filter(Boolean);
  for (const name of names) {
    for (const dir of dirs) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

export function detectEditorExecutable() {
  if (process.platform === "win32") {
    const candidates = [
      path.join(process.env.LOCALAPPDATA || "", "Programs", "Microsoft VS Code", "bin", "code.cmd"),
      path.join(process.env.ProgramFiles || "", "Microsoft VS Code", "bin", "code.cmd"),
      path.join(process.env["ProgramFiles(x86)"] || "", "Microsoft VS Code", "bin", "code.cmd"),
    ];
    for (const c of candidates) {
      if (c && fs.existsSync(c)) return { bin: c, name: "VS Code" };
    }
    const pathCode = findInPath(["code.cmd", "code.exe"]);
    if (pathCode) return { bin: pathCode, name: "VS Code" };
    const pathCursor = findInPath(["cursor.cmd", "cursor.exe"]);
    if (pathCursor) return { bin: pathCursor, name: "Cursor" };
    return null;
  }

  if (process.platform === "darwin") {
    const candidates = [
      { bin: "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code", name: "VS Code" },
      { bin: "/usr/local/bin/code", name: "VS Code" },
      { bin: "/opt/homebrew/bin/code", name: "VS Code" },
      { bin: "/Applications/Cursor.app/Contents/Resources/app/bin/cursor", name: "Cursor" },
    ];
    for (const c of candidates) {
      if (fs.existsSync(c.bin)) return c;
    }
    if (fs.existsSync("/Applications/Visual Studio Code.app")) {
      return { bin: "open-app:Visual Studio Code", name: "VS Code" };
    }
    const pathCode = findInPath(["code"]);
    if (pathCode) return { bin: pathCode, name: "VS Code" };
    const pathCursor = findInPath(["cursor"]);
    if (pathCursor) return { bin: pathCursor, name: "Cursor" };
    return null;
  }

  const pathCode = findInPath(["code"]);
  if (pathCode) return { bin: pathCode, name: "VS Code" };
  const pathCursor = findInPath(["cursor"]);
  if (pathCursor) return { bin: pathCursor, name: "Cursor" };
  return null;
}

const EDITOR_INFO = detectEditorExecutable();

export function getPlatformInfo() {
  const fileManager =
    process.platform === "win32" ? "explorer" : process.platform === "darwin" ? "finder" : "fileManager";
  return {
    platform: process.platform,
    fileManager,
    hasVsCode: Boolean(EDITOR_INFO),
    editorName: EDITOR_INFO ? EDITOR_INFO.name : null,
    supportsShortcut: true,
  };
}

// Battle-tested Windows Win32 helper: SHOpenFolderAndSelectItems + BringWindowToFront
const SHELL_HELPER_CS = `
using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;

public static class WorkbenchShellHelper {
    private const int SW_SHOW = 5;
    private const int SW_RESTORE = 9;
    private const int ASFW_ANY = -1;
    private const uint GA_ROOT = 2;
    private const uint SWP_NOSIZE = 0x0001;
    private const uint SWP_NOMOVE = 0x0002;
    private const uint SWP_SHOWWINDOW = 0x0040;
    private static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
    private static readonly IntPtr HWND_NOTOPMOST = new IntPtr(-2);

    [DllImport("shell32.dll", CharSet = CharSet.Unicode)]
    private static extern int SHParseDisplayName(string pszName, IntPtr pbc, out IntPtr ppidl, uint sfgaoIn, out uint psfgaoOut);

    [DllImport("shell32.dll")]
    private static extern void ILFree(IntPtr pidl);

    [DllImport("shell32.dll")]
    private static extern IntPtr ILFindLastID(IntPtr pidl);

    [DllImport("shell32.dll")]
    private static extern int SHOpenFolderAndSelectItems(IntPtr pidlFolder, uint cidl, IntPtr[] apidl, uint dwFlags);

    [DllImport("user32.dll")]
    private static extern IntPtr GetProcessWindowStation();

    [DllImport("user32.dll")]
    private static extern IntPtr GetThreadDesktop(uint dwThreadId);

    [DllImport("kernel32.dll")]
    private static extern uint GetCurrentThreadId();

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern bool GetUserObjectInformationW(IntPtr hObj, int nIndex, StringBuilder pvInfo, uint nLength, out uint lpnLengthNeeded);

    [DllImport("user32.dll")]
    private static extern bool IsWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern IntPtr GetAncestor(IntPtr hWnd, uint gaFlags);

    [DllImport("user32.dll")]
    private static extern bool IsIconic(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

    [DllImport("user32.dll")]
    private static extern bool AllowSetForegroundWindow(int dwProcessId);

    [DllImport("user32.dll")]
    private static extern IntPtr GetForegroundWindow();

    [DllImport("user32.dll")]
    private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

    [DllImport("user32.dll")]
    private static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);

    [DllImport("user32.dll")]
    private static extern bool BringWindowToTop(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern bool SetForegroundWindow(IntPtr hWnd);

    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern IntPtr FindWindowW(string lpClassName, string lpWindowName);

    public static string GetDesktopName() {
        uint need;
        var sb1 = new StringBuilder(256);
        var sb2 = new StringBuilder(256);
        GetUserObjectInformationW(GetProcessWindowStation(), 2, sb1, 256, out need);
        GetUserObjectInformationW(GetThreadDesktop(GetCurrentThreadId()), 2, sb2, 256, out need);
        return sb1.ToString() + "\\\\" + sb2.ToString();
    }

    public static IntPtr FindTopExplorerWindow() {
        return FindWindowW("CabinetWClass", null);
    }

    public static bool BringWindowToFront(IntPtr hwnd) {
        if (hwnd == IntPtr.Zero || !IsWindow(hwnd)) return false;

        IntPtr root = GetAncestor(hwnd, GA_ROOT);
        if (root != IntPtr.Zero && IsWindow(root)) {
            hwnd = root;
        }

        AllowSetForegroundWindow(ASFW_ANY);

        if (IsIconic(hwnd)) {
            ShowWindow(hwnd, SW_RESTORE);
        } else {
            ShowWindow(hwnd, SW_SHOW);
        }

        uint curThread = GetCurrentThreadId();
        uint fgPid;
        IntPtr fgHwnd = GetForegroundWindow();
        uint fgThread = (fgHwnd != IntPtr.Zero) ? GetWindowThreadProcessId(fgHwnd, out fgPid) : 0;
        uint targetPid;
        uint targetThread = GetWindowThreadProcessId(hwnd, out targetPid);

        bool attachedCurToFg = false;
        bool attachedCurToTarget = false;
        try {
            if (fgThread != 0 && fgThread != curThread) {
                attachedCurToFg = AttachThreadInput(curThread, fgThread, true);
            }
            if (targetThread != 0 && targetThread != curThread && targetThread != fgThread) {
                attachedCurToTarget = AttachThreadInput(curThread, targetThread, true);
            }

            SetWindowPos(hwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_SHOWWINDOW);
            SetWindowPos(hwnd, HWND_NOTOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_SHOWWINDOW);
            BringWindowToTop(hwnd);
            bool activated = SetForegroundWindow(hwnd);
            return activated || GetForegroundWindow() == hwnd;
        } finally {
            if (attachedCurToTarget) {
                AttachThreadInput(curThread, targetThread, false);
            }
            if (attachedCurToFg) {
                AttachThreadInput(curThread, fgThread, false);
            }
        }
    }

    public static int RevealItem(string fullPath, bool openInsideIfDir) {
        if (openInsideIfDir) {
            IntPtr dirPidl = IntPtr.Zero;
            uint attrs;
            int hrDir = SHParseDisplayName(fullPath, IntPtr.Zero, out dirPidl, 0, out attrs);
            if (hrDir != 0 || dirPidl == IntPtr.Zero) return hrDir != 0 ? hrDir : -1;
            try {
                return SHOpenFolderAndSelectItems(dirPidl, 0, null, 0);
            } finally {
                ILFree(dirPidl);
            }
        }

        string parent = Path.GetDirectoryName(fullPath);
        if (string.IsNullOrEmpty(parent)) {
            IntPtr rootPidl = IntPtr.Zero;
            uint attrs;
            int hrRoot = SHParseDisplayName(fullPath, IntPtr.Zero, out rootPidl, 0, out attrs);
            if (hrRoot != 0 || rootPidl == IntPtr.Zero) return hrRoot != 0 ? hrRoot : -1;
            try {
                return SHOpenFolderAndSelectItems(rootPidl, 0, null, 0);
            } finally {
                ILFree(rootPidl);
            }
        }

        IntPtr parentPidl = IntPtr.Zero;
        IntPtr itemFullPidl = IntPtr.Zero;
        uint outAttr1, outAttr2;
        int hr1 = SHParseDisplayName(parent, IntPtr.Zero, out parentPidl, 0, out outAttr1);
        if (hr1 != 0 || parentPidl == IntPtr.Zero) return hr1 != 0 ? hr1 : -2;
        int hr2 = SHParseDisplayName(fullPath, IntPtr.Zero, out itemFullPidl, 0, out outAttr2);
        if (hr2 != 0 || itemFullPidl == IntPtr.Zero) {
            ILFree(parentPidl);
            return hr2 != 0 ? hr2 : -3;
        }
        try {
            IntPtr childRelPidl = ILFindLastID(itemFullPidl);
            IntPtr[] apidl = new IntPtr[] { childRelPidl };
            return SHOpenFolderAndSelectItems(parentPidl, 1, apidl, 0);
        } finally {
            ILFree(itemFullPidl);
            ILFree(parentPidl);
        }
    }
}
`;

function spawnExplorerDirect(resolved, openInsideIfDir) {
  return new Promise((resolve, reject) => {
    const args = openInsideIfDir ? [`"${resolved}"`] : [`/select,"${resolved}"`];
    let settled = false;
    const child = spawn(EXPLORER_BIN, args, {
      detached: true,
      stdio: "ignore",
      windowsVerbatimArguments: true,
    });
    child.once("error", (err) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    });
    setTimeout(() => {
      if (!settled) {
        settled = true;
        child.unref();
        resolve({ pid: child.pid });
      }
    }, 150);
  });
}

async function ensureShellHelperDll(dataDir) {
  const dllPath = path.join(dataDir, "WorkbenchShellHelper-v2.dll");
  if (fs.existsSync(dllPath)) return dllPath;
  fs.mkdirSync(dataDir, { recursive: true });
  const buildScript = `
$dll = ${psSingleQuote(dllPath)}
$src = ${psSingleQuote(SHELL_HELPER_CS)}
if (-not (Test-Path -LiteralPath $dll)) {
  Add-Type -TypeDefinition $src -OutputAssembly $dll -OutputType Library -ErrorAction Stop | Out-Null
}
Write-Output 'ok'
`.trim();
  await runPowerShell(buildScript, { timeoutMs: 12000 });
  return dllPath;
}

async function revealWithWin32(resolved, openInsideIfDir, dataDir) {
  const dllPath = await ensureShellHelperDll(dataDir);
  const expectedFolder = openInsideIfDir ? resolved : path.dirname(resolved);
  const script = `
[void][System.Reflection.Assembly]::LoadFrom(${psSingleQuote(dllPath)})
$desk = [WorkbenchShellHelper]::GetDesktopName()
if ($desk -and ($desk -notmatch '^WinSta0\\\\Default$')) {
  @{ hr = -999; desktop = $desk; focused = $false; hwnd = 0 } | ConvertTo-Json -Compress
  exit 0
}
$hr = [WorkbenchShellHelper]::RevealItem(${psSingleQuote(resolved)}, $${openInsideIfDir ? "true" : "false"})
$focused = $false
$hwnd = [int64]0
if ($hr -eq 0) {
  function Normalize-FolderPath([string]$p) {
    if ([string]::IsNullOrWhiteSpace($p)) { return '' }
    $s = $p.Trim()
    if ($s -match '^file://') {
      try { $s = ([System.Uri]$s).LocalPath } catch {}
    }
    $s = $s.Replace('/', '\\\\').Trim().TrimEnd('\\\\')
    return $s.ToLowerInvariant()
  }
  $expected = Normalize-FolderPath ${psSingleQuote(expectedFolder)}
  $shell = $null
  try { $shell = New-Object -ComObject Shell.Application } catch {}
  $fallbackHwnd = [int64]0
  for ($i = 0; $i -lt 12; $i++) {
    if ($shell -ne $null) {
      try {
        foreach ($w in @($shell.Windows())) {
          if ($null -eq $w) { continue }
          $wHwnd = [int64]0
          try { $wHwnd = [int64]$w.HWND } catch { continue }
          if ($wHwnd -eq 0) { continue }
          $fullName = ''
          try { $fullName = [string]$w.FullName } catch {}
          if ($fullName -and ($fullName -notmatch 'explorer\\\\.exe$')) { continue }
          $fallbackHwnd = $wHwnd
          $wPath = ''
          try { $wPath = [string]$w.Document.Folder.Self.Path } catch {}
          if ([string]::IsNullOrWhiteSpace($wPath)) {
            try { $wPath = [string]$w.LocationURL } catch {}
          }
          if ($expected -and ((Normalize-FolderPath $wPath) -eq $expected)) {
            $hwnd = $wHwnd
            break
          }
        }
      } catch {}
    }
    if ($hwnd -ne 0) { break }
    if ($i -lt 11) { Start-Sleep -Milliseconds 40 }
  }
  if ($hwnd -eq 0) {
    $topExp = [WorkbenchShellHelper]::FindTopExplorerWindow()
    if ($topExp -ne [IntPtr]::Zero) {
      $hwnd = $topExp.ToInt64()
    } elseif ($fallbackHwnd -ne 0) {
      $hwnd = $fallbackHwnd
    }
  }
  if ($hwnd -ne 0) {
    $focused = [WorkbenchShellHelper]::BringWindowToFront([IntPtr]::new([int64]$hwnd))
  }
}
@{ hr = $hr; desktop = $desk; focused = [bool]$focused; hwnd = [int64]$hwnd } | ConvertTo-Json -Compress
`.trim();
  const { stdout } = await runPowerShell(script, { sta: true, timeoutMs: 6500 });
  const lastLine = stdout.trim().split(/\r?\n/).filter(Boolean).pop() || "{}";
  return JSON.parse(lastLine);
}

export async function revealTarget(targetPath, openInsideIfDir, { config, log }) {
  const t0 = Date.now();

  if (process.platform === "win32") {
    let win32Info = null;
    let win32Err = null;
    try {
      win32Info = await revealWithWin32(targetPath, openInsideIfDir, config.dataDir);
      if (win32Info && Number(win32Info.hr) === 0) {
        const focused = Boolean(win32Info.focused);
        const hwnd = typeof win32Info.hwnd === "number" ? win32Info.hwnd : 0;
        log({ action: "reveal", path: targetPath, openInsideIfDir, method: "win32", hr: 0, desktop: win32Info.desktop, focused, hwnd, ms: Date.now() - t0 });
        return { ok: true, path: targetPath, method: "win32", desktop: win32Info.desktop, focused, hwnd };
      }
    } catch (err) {
      win32Err = err?.message || String(err);
    }

    try {
      const fb = await spawnExplorerDirect(targetPath, openInsideIfDir);
      const hrHex =
        win32Info && typeof win32Info.hr === "number"
          ? "0x" + (win32Info.hr >>> 0).toString(16).padStart(8, "0")
          : null;
      log({ action: "reveal", path: targetPath, openInsideIfDir, method: "explorer_fallback", win32Hr: hrHex, win32Err, desktop: win32Info?.desktop || null, pid: fb.pid, ms: Date.now() - t0 });
      const isolatedDesk = win32Info?.desktop && !/^WinSta0\\Default$/i.test(win32Info.desktop);
      return {
        ok: true,
        path: targetPath,
        method: "explorer_fallback",
        desktop: win32Info?.desktop || null,
        note: isolatedDesk
          ? `Launched Explorer from non-interactive desktop (${win32Info.desktop}). Check logs if the window did not appear.`
          : undefined,
      };
    } catch (err) {
      log({ action: "reveal_error", path: targetPath, openInsideIfDir, win32Hr: win32Info?.hr ?? null, win32Err, fallbackErr: err?.message || String(err), ms: Date.now() - t0 });
      throw new Error(`Failed to reveal in Explorer: ${err?.message || win32Err || "unknown error"}`);
    }
  }

  if (process.platform === "darwin") {
    const args = openInsideIfDir ? [targetPath] : ["-R", targetPath];
    await execFileAsync("open", args, { timeoutMs: 8000 });
    log({ action: "reveal", path: targetPath, openInsideIfDir, method: "finder", ms: Date.now() - t0 });
    return { ok: true, path: targetPath, method: "finder" };
  }

  // Linux: prefer freedesktop FileManager1 D-Bus ShowItems/ShowFolders for exact item highlighting
  const dbusMethod = openInsideIfDir
    ? "org.freedesktop.FileManager1.ShowFolders"
    : "org.freedesktop.FileManager1.ShowItems";
  const uri = pathToFileURL(targetPath).href;
  try {
    await execFileAsync(
      "dbus-send",
      [
        "--session",
        "--dest=org.freedesktop.FileManager1",
        "--type=method_call",
        "/org/freedesktop/FileManager1",
        dbusMethod,
        `array:string:${uri}`,
        "string:",
      ],
      { timeoutMs: 5000 },
    );
    log({ action: "reveal", path: targetPath, openInsideIfDir, method: "dbus_filemanager1", ms: Date.now() - t0 });
    return { ok: true, path: targetPath, method: "dbus_filemanager1" };
  } catch (dbusErr) {
    const folder = openInsideIfDir ? targetPath : path.dirname(targetPath);
    await execFileAsync("xdg-open", [folder], { timeoutMs: 8000 });
    log({ action: "reveal", path: targetPath, openInsideIfDir, method: "xdg_open_fallback", dbusErr: dbusErr?.message, ms: Date.now() - t0 });
    return {
      ok: true,
      path: targetPath,
      method: "xdg_open_fallback",
      note: openInsideIfDir ? undefined : "Opened parent folder via xdg-open.",
    };
  }
}

function isLikelyTextForFallback(resolved) {
  const ext = path.extname(resolved).toLowerCase();
  if (
    IMAGE_MIME.has(ext) ||
    AUDIO_MIME.has(ext) ||
    VIDEO_MIME.has(ext) ||
    KNOWN_BINARY_EXT.has(ext) ||
    isExecutableExt(ext)
  ) {
    return false;
  }
  try {
    const fd = fs.openSync(resolved, "r");
    try {
      const buf = Buffer.alloc(4096);
      const bytesRead = fs.readSync(fd, buf, 0, 4096, 0);
      return !isBufferProbablyBinary(buf.subarray(0, bytesRead));
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return false;
  }
}

export async function openExternal(resolved, mode, { config, log }) {
  const t0 = Date.now();
  const isDir = fs.statSync(resolved).isDirectory();
  const ext = path.extname(resolved).toLowerCase();

  if (!isDir && mode === "default" && isExecutableExt(ext)) {
    if (config.readOnly || config.noExec) {
      throw new Error("Executable launch is disabled by --read-only / --no-exec policy.");
    }
  }

  if (mode === "vscode") {
    if (!EDITOR_INFO) {
      throw new Error("No supported editor (VS Code / Cursor) detected on this machine.");
    }
    if (process.platform === "win32") {
      const script = `$bin = ${psSingleQuote(EDITOR_INFO.bin)}; $p = ${psSingleQuote(resolved)}; Start-Process -FilePath $bin -ArgumentList @($p) -ErrorAction Stop`;
      await runPowerShell(script, { timeoutMs: 8000 });
    } else if (EDITOR_INFO.bin.startsWith("open-app:")) {
      await execFileAsync("open", ["-a", EDITOR_INFO.bin.slice("open-app:".length), resolved], { timeoutMs: 8000 });
    } else {
      await execFileAsync(EDITOR_INFO.bin, [resolved], { timeoutMs: 8000 });
    }
    log({ action: "open_external", path: resolved, mode: "vscode", editor: EDITOR_INFO.name, ok: true, ms: Date.now() - t0 });
    return { ok: true, mode: "vscode", editorName: EDITOR_INFO.name };
  }

  if (isDir) {
    const res = await revealTarget(resolved, true, { config, log });
    return { ...res, mode: "default" };
  }

  if (process.platform === "win32") {
    if (mode === "notepad") {
      const script = `$p = ${psSingleQuote(resolved)}; Start-Process -FilePath 'notepad.exe' -ArgumentList @($p) -ErrorAction Stop`;
      await runPowerShell(script, { timeoutMs: 8000 });
      log({ action: "open_external", path: resolved, mode: "notepad", ok: true, ms: Date.now() - t0 });
      return { ok: true, mode: "notepad" };
    }

    const workDir = path.dirname(resolved);
    const script = `
$p = ${psSingleQuote(resolved)}
$wd = ${psSingleQuote(workDir)}
try {
  Start-Process -FilePath $p -WorkingDirectory $wd -ErrorAction Stop
  Write-Output '{"status":"ok"}'
} catch {
  $ex = $_.Exception
  $code = $null
  if ($ex -is [System.ComponentModel.Win32Exception]) { $code = $ex.NativeErrorCode }
  elseif ($ex.InnerException -is [System.ComponentModel.Win32Exception]) { $code = $ex.InnerException.NativeErrorCode }
  @{ status = 'error'; code = $code; message = $ex.Message } | ConvertTo-Json -Compress
}
`.trim();

    const { stdout } = await runPowerShell(script, { timeoutMs: 10000 });
    const lastLine = stdout.trim().split(/\r?\n/).filter(Boolean).pop() || '{"status":"ok"}';
    let parsed = { status: "ok" };
    try {
      parsed = JSON.parse(lastLine);
    } catch {}

    if (parsed.status === "ok") {
      log({ action: "open_external", path: resolved, mode: "default", ok: true, ms: Date.now() - t0 });
      return { ok: true, mode: "default" };
    }

    const noAssoc =
      parsed.code === 1155 ||
      /no application is associated|没有应用程序与此操作的指定文件有关联/i.test(parsed.message || "");

    if (noAssoc) {
      if (isLikelyTextForFallback(resolved)) {
        const npScript = `$p = ${psSingleQuote(resolved)}; Start-Process -FilePath 'notepad.exe' -ArgumentList @($p) -ErrorAction Stop`;
        await runPowerShell(npScript, { timeoutMs: 8000 });
        log({ action: "open_external", path: resolved, mode: "notepad_fallback", ok: true, ms: Date.now() - t0 });
        return {
          ok: true,
          mode: "notepad",
          note: `No default app for ${ext || "this file"}; opened in Notepad.`,
        };
      }
      const openAsScript = `$p = ${psSingleQuote(resolved)}; Start-Process -FilePath 'C:\\Windows\\System32\\rundll32.exe' -ArgumentList @('shell32.dll,OpenAs_RunDLL', $p) -ErrorAction Stop`;
      await runPowerShell(openAsScript, { timeoutMs: 8000 });
      log({ action: "open_external", path: resolved, mode: "openas_fallback", ok: true, ms: Date.now() - t0 });
      return {
        ok: true,
        mode: "default",
        note: `No default app for ${ext || "this file"}; opened the system 'Open with' dialog.`,
      };
    }

    log({ action: "open_external_error", path: resolved, mode, code: parsed.code, message: parsed.message, ms: Date.now() - t0 });
    throw new Error(parsed.message || "Failed to open externally");
  }

  if (process.platform === "darwin") {
    if (mode === "notepad") {
      await execFileAsync("open", ["-t", resolved], { timeoutMs: 8000 });
      log({ action: "open_external", path: resolved, mode: "notepad", ok: true, ms: Date.now() - t0 });
      return { ok: true, mode: "notepad" };
    }
    await execFileAsync("open", [resolved], { timeoutMs: 8000 });
    log({ action: "open_external", path: resolved, mode: "default", ok: true, ms: Date.now() - t0 });
    return { ok: true, mode: "default" };
  }

  await execFileAsync("xdg-open", [resolved], { timeoutMs: 8000 });
  log({ action: "open_external", path: resolved, mode: "default", ok: true, ms: Date.now() - t0 });
  return { ok: true, mode: "default" };
}

function writeToCommandStdin(bin, args, text, timeoutMs = 4000) {
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { stdio: ["pipe", "ignore", "pipe"] });
    let stderr = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`${bin} timed out`));
    }, timeoutMs);
    child.stderr?.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.once("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.once("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(stderr.trim() || `${bin} exited with code ${code}`));
    });
    child.stdin.end(text, "utf8");
  });
}

export async function copyToClipboard(text) {
  if (process.platform === "win32") {
    const script = `Set-Clipboard -Value ${psSingleQuote(text)}`;
    await runPowerShell(script, { timeoutMs: 5000 });
    return { ok: true, method: "powershell" };
  }

  if (process.platform === "darwin") {
    await writeToCommandStdin("pbcopy", [], text);
    return { ok: true, method: "pbcopy" };
  }

  const linuxCandidates = [
    ["wl-copy", []],
    ["xclip", ["-selection", "clipboard"]],
    ["xsel", ["--clipboard", "--input"]],
  ];
  const errors = [];
  for (const [bin, args] of linuxCandidates) {
    try {
      await writeToCommandStdin(bin, args, text);
      return { ok: true, method: bin };
    } catch (err) {
      errors.push(`${bin}: ${err?.message || err}`);
    }
  }
  throw new Error(`No clipboard helper found (install wl-clipboard, xclip, or xsel). Details: ${errors.join("; ")}`);
}

async function resolveUnixDesktopDir() {
  const xdgConfig = path.join(os.homedir(), ".config", "user-dirs.dirs");
  try {
    const content = await fsp.readFile(xdgConfig, "utf8");
    const match = content.match(/^XDG_DESKTOP_DIR="?([^"\n]+)"?/m);
    if (match?.[1]) {
      const expanded = match[1].replace(/\$HOME/g, os.homedir());
      if (fs.existsSync(expanded)) return expanded;
    }
  } catch {
    // Fall back to ~/Desktop
  }
  const fallback = path.join(os.homedir(), "Desktop");
  if (!fs.existsSync(fallback)) {
    throw new Error(`Desktop directory not found: ${fallback}`);
  }
  return fallback;
}

export async function createDesktopShortcut(resolved, shortcutName, { config }) {
  if (config?.readOnly) {
    throw new Error("Creating desktop shortcuts is disabled in --read-only mode.");
  }
  const isDir = fs.statSync(resolved).isDirectory();
  const baseName =
    (shortcutName || path.parse(resolved).name || path.basename(resolved))
      .replace(/[\\/:*?"<>|]/g, "_")
      .trim() || "Shortcut";

  if (process.platform === "win32") {
    const workDir = isDir ? resolved : path.dirname(resolved);
    const script = `
$desktop = [Environment]::GetFolderPath('Desktop')
$lnk = Join-Path $desktop (${psSingleQuote(baseName)} + '.lnk')
$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut($lnk)
$sc.TargetPath = ${psSingleQuote(resolved)}
$sc.WorkingDirectory = ${psSingleQuote(workDir)}
$sc.Save()
Write-Output $lnk
`.trim();
    const { stdout } = await runPowerShell(script, { timeoutMs: 8000 });
    const createdPath = stdout.trim();
    return { ok: true, shortcutPath: createdPath };
  }

  const desktopDir = await resolveUnixDesktopDir();
  const ext = isDir ? "" : path.extname(resolved);
  const linkName = ext && !baseName.endsWith(ext) ? `${baseName}${ext}` : baseName;
  const linkPath = path.join(desktopDir, linkName);

  try {
    const lst = await fsp.lstat(linkPath);
    if (lst.isSymbolicLink()) {
      await fsp.unlink(linkPath);
    } else {
      throw new Error(`A non-shortcut file already exists on Desktop: ${linkPath}`);
    }
  } catch (err) {
    if (err?.code !== "ENOENT") throw err;
  }

  await fsp.symlink(resolved, linkPath, isDir ? "dir" : "file");
  return { ok: true, shortcutPath: linkPath };
}

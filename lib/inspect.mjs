import fsp from "node:fs/promises";
import path from "node:path";
import { assertPathAllowed, normalizeInputPath } from "./config.mjs";

export const MAX_READ_TEXT_BYTES = 2 * 1024 * 1024;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_MEDIA_BYTES = 8 * 1024 * 1024;

export const IMAGE_MIME = new Map([
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".gif", "image/gif"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"],
  [".bmp", "image/bmp"],
  [".ico", "image/x-icon"],
]);

export const AUDIO_MIME = new Map([
  [".mp3", "audio/mpeg"],
  [".wav", "audio/wav"],
  [".ogg", "audio/ogg"],
  [".m4a", "audio/mp4"],
  [".flac", "audio/flac"],
]);

export const VIDEO_MIME = new Map([
  [".mp4", "video/mp4"],
  [".webm", "video/webm"],
  [".mov", "video/quicktime"],
]);

export const EXECUTABLE_EXT = new Set([
  ".vbs",
  ".vbe",
  ".bat",
  ".cmd",
  ".exe",
  ".lnk",
  ".ps1",
  ".psm1",
  ".msi",
  ".msp",
  ".mst",
  ".hta",
  ".js",
  ".jse",
  ".wsf",
  ".wsh",
  ".scr",
  ".pif",
  ".com",
  ".jar",
  ".reg",
  ".cpl",
  ".msc",
  ".url",
  ".scf",
  ".inf",
  ".pyw",
  ".sh",
  ".bash",
  ".zsh",
  ".ksh",
  ".csh",
  ".fish",
  ".command",
  ".app",
  ".dmg",
  ".pkg",
  ".run",
  ".appimage",
  ".desktop",
  ".deb",
  ".rpm",
]);

export const KNOWN_BINARY_EXT = new Set([
  ".exe",
  ".dll",
  ".so",
  ".dylib",
  ".bin",
  ".zip",
  ".7z",
  ".rar",
  ".tar",
  ".gz",
  ".pdf",
  ".docx",
  ".xlsx",
  ".pptx",
  ".doc",
  ".xls",
  ".ppt",
  ".avi",
  ".woff",
  ".woff2",
  ".ttf",
  ".otf",
  ".sqlite",
  ".db",
  ".lnk",
  ".msi",
  ".dmg",
]);

export function isExecutableExt(ext) {
  return EXECUTABLE_EXT.has(String(ext || "").toLowerCase());
}

export function isBufferProbablyBinary(buf) {
  const len = Math.min(buf.length, 8192);
  for (let i = 0; i < len; i++) {
    if (buf[i] === 0) return true;
  }
  return false;
}

const WIN_RESERVED_NAME = /^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\..*)?$/i;

export function validateRenameName(newName) {
  const raw = String(newName ?? "");
  if (/[\0\r\n]/.test(raw)) {
    throw new Error("Invalid file name: control characters are not allowed");
  }
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "." || trimmed === ".." || /[\\/:*?"<>|]/.test(trimmed)) {
    throw new Error("Invalid file name: cannot be empty, '.'/'..', or contain path/reserved characters");
  }
  if (/[. ]$/.test(trimmed)) {
    throw new Error("Invalid file name: cannot end with a dot or space");
  }
  if (WIN_RESERVED_NAME.test(trimmed)) {
    throw new Error(`Invalid file name: "${trimmed}" is a reserved Windows device name`);
  }
  return trimmed;
}

export async function listDirectoryEntries(dirPath, { config = null } = {}) {
  const dirents = await fsp.readdir(dirPath, { withFileTypes: true });
  const items = await Promise.all(
    dirents.map(async (d) => {
      const full = path.join(dirPath, d.name);
      const isDir = d.isDirectory();
      const ext = isDir ? "" : path.extname(d.name).toLowerCase();
      let size = null;
      if (!isDir) {
        try {
          size = (await fsp.stat(full)).size;
        } catch {
          // Ignore unreadable metadata entries
        }
      }
      return {
        name: d.name,
        path: full,
        ext,
        kind: isDir ? "directory" : "file",
        size,
        isExecutable: isDir ? false : isExecutableExt(ext),
      };
    }),
  );

  items.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "directory" ? -1 : 1;
    return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });
  });

  if (config?.roots?.length) {
    return items.filter((item) => {
      try {
        assertPathAllowed(item.path, config);
        return true;
      } catch {
        return false;
      }
    });
  }
  return items;
}

export async function inspectEntry(rawPath, { includeContent = false, config = null } = {}) {
  const resolved = config ? assertPathAllowed(rawPath, config) : normalizeInputPath(rawPath);
  const name = path.basename(resolved) || resolved;
  const parentDir = path.dirname(resolved);
  const ext = path.extname(resolved).toLowerCase();
  const isExecutable = isExecutableExt(ext);

  let st;
  try {
    st = await fsp.stat(resolved);
  } catch {
    return { path: resolved, name, parentDir, ext, kind: "missing", isExecutable };
  }

  if (st.isDirectory()) {
    const entries = includeContent ? await listDirectoryEntries(resolved, { config }) : undefined;
    return {
      path: resolved,
      name,
      parentDir,
      ext: "",
      kind: "directory",
      mtimeMs: st.mtimeMs,
      entries,
      isExecutable: false,
    };
  }

  if (IMAGE_MIME.has(ext)) {
    let dataUrl = null;
    let noteCode = null;
    let note = null;
    if (includeContent) {
      if (st.size <= MAX_IMAGE_BYTES) {
        const buf = await fsp.readFile(resolved);
        dataUrl = `data:${IMAGE_MIME.get(ext)};base64,${buf.toString("base64")}`;
      } else {
        noteCode = "image_too_large";
        note = `Image is ${(st.size / (1024 * 1024)).toFixed(2)} MB (inline limit: 5 MB). Open externally to view.`;
      }
    }
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: "image",
      size: st.size,
      mtimeMs: st.mtimeMs,
      dataUrl,
      noteCode,
      note,
      isExecutable: false,
    };
  }

  if (AUDIO_MIME.has(ext)) {
    let dataUrl = null;
    let noteCode = null;
    let note = null;
    if (includeContent) {
      if (st.size <= MAX_MEDIA_BYTES) {
        const buf = await fsp.readFile(resolved);
        dataUrl = `data:${AUDIO_MIME.get(ext)};base64,${buf.toString("base64")}`;
      } else {
        noteCode = "audio_too_large";
        note = `Audio is ${(st.size / (1024 * 1024)).toFixed(2)} MB (inline limit: 8 MB). Open externally to play.`;
      }
    }
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: "audio",
      size: st.size,
      mtimeMs: st.mtimeMs,
      dataUrl,
      noteCode,
      note,
      isExecutable: false,
    };
  }

  if (VIDEO_MIME.has(ext)) {
    let dataUrl = null;
    let noteCode = null;
    let note = null;
    if (includeContent) {
      if (st.size <= MAX_MEDIA_BYTES) {
        const buf = await fsp.readFile(resolved);
        dataUrl = `data:${VIDEO_MIME.get(ext)};base64,${buf.toString("base64")}`;
      } else {
        noteCode = "video_too_large";
        note = `Video is ${(st.size / (1024 * 1024)).toFixed(2)} MB (inline limit: 8 MB). Open externally to play.`;
      }
    }
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: "video",
      size: st.size,
      mtimeMs: st.mtimeMs,
      dataUrl,
      noteCode,
      note,
      isExecutable: false,
    };
  }

  if (KNOWN_BINARY_EXT.has(ext)) {
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: "binary",
      size: st.size,
      mtimeMs: st.mtimeMs,
      isExecutable,
      noteCode: "binary_format",
      note: `Binary file (${ext}). Use Reveal in folder or Open externally.`,
    };
  }

  if (!includeContent) {
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: st.size > MAX_READ_TEXT_BYTES ? "binary" : "text",
      size: st.size,
      mtimeMs: st.mtimeMs,
      isExecutable,
    };
  }

  if (st.size > MAX_READ_TEXT_BYTES) {
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: "binary",
      size: st.size,
      mtimeMs: st.mtimeMs,
      isExecutable,
      noteCode: "text_too_large",
      note: "File exceeds the 2 MB inline editor limit. Open in an external editor.",
    };
  }

  const buf = await fsp.readFile(resolved);
  if (isBufferProbablyBinary(buf)) {
    return {
      path: resolved,
      name,
      parentDir,
      ext,
      kind: "file",
      fileType: "binary",
      size: st.size,
      mtimeMs: st.mtimeMs,
      isExecutable,
      noteCode: "binary_content",
      note: "Binary content detected. Inline text editing is unavailable.",
    };
  }

  return {
    path: resolved,
    name,
    parentDir,
    ext,
    kind: "file",
    fileType: "text",
    size: st.size,
    mtimeMs: st.mtimeMs,
    content: buf.toString("utf8"),
    isExecutable,
  };
}

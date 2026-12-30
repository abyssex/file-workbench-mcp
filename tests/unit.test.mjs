import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { normalizeInputPath, assertPathAllowed, parseConfig } from "../lib/config.mjs";
import { validateRenameName, inspectEntry } from "../lib/inspect.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.resolve(__dirname, "..", "bin", "cli.mjs");

test("normalizeInputPath handles quotes, file:// URIs, line suffixes, and tilde", () => {
  const sample = path.join(os.tmpdir(), "demo file.md");
  assert.equal(normalizeInputPath(`"${sample}"`), path.resolve(sample));
  assert.equal(normalizeInputPath(`'${sample}#L10-L20'`), path.resolve(sample));
  assert.equal(normalizeInputPath("~"), path.resolve(os.homedir()));
  const homeSub = normalizeInputPath("~/notes.txt");
  assert.equal(homeSub, path.resolve(path.join(os.homedir(), "notes.txt")));
  if (process.platform === "win32") {
    assert.equal(normalizeInputPath("file:///C:/temp/a%20b.txt#L3"), path.resolve("C:\\temp\\a b.txt"));
  } else {
    assert.equal(normalizeInputPath("file:///tmp/a%20b.txt#L3"), path.resolve("/tmp/a b.txt"));
  }
});

test("assertPathAllowed enforces --roots and blocks traversal or sibling prefix tricks", async () => {
  const base = await fsp.mkdtemp(path.join(os.tmpdir(), "fw-roots-"));
  const rootA = path.join(base, "root");
  const rootSibling = path.join(base, "root2");
  await fsp.mkdir(rootA, { recursive: true });
  await fsp.mkdir(rootSibling, { recursive: true });
  const inside = path.join(rootA, "ok.txt");
  const outside = path.join(rootSibling, "nope.txt");
  await fsp.writeFile(inside, "hello");
  await fsp.writeFile(outside, "secret");

  try {
    const cfg = parseConfig([`--roots=${rootA}`], {});
    assert.equal(assertPathAllowed(inside, cfg), fs.realpathSync(inside));
    assert.throws(() => assertPathAllowed(outside, cfg), /Access denied/);
    assert.throws(() => assertPathAllowed(path.join(rootA, "..", "root2", "nope.txt"), cfg), /Access denied/);
    assert.throws(() => assertPathAllowed(path.join(rootA, "..", "escaped.txt"), cfg), /Access denied/);
  } finally {
    await fsp.rm(base, { recursive: true, force: true });
  }
});

test("validateRenameName rejects invalid names", () => {
  assert.equal(validateRenameName(" report.md "), "report.md");
  for (const bad of ["", "   ", ".", "..", "a/b.txt", "a\\b.txt", "a:b", "a*b", "a?b", 'a"b', "a<b", "a>b", "a|b"]) {
    assert.throws(() => validateRenameName(bad));
  }
});

test("inspectEntry identifies text, media, binary, directory, and missing entries", async () => {
  const tmp = await fsp.mkdtemp(path.join(os.tmpdir(), "fw-inspect-"));
  try {
    const txt = path.join(tmp, "hello.md");
    const png = path.join(tmp, "img.png");
    const mp3 = path.join(tmp, "track.mp3");
    const mp4 = path.join(tmp, "clip.mp4");
    const bin = path.join(tmp, "data.bin");
    const sh = path.join(tmp, "run.sh");
    const sub = path.join(tmp, "subdir");

    await fsp.writeFile(txt, "# Hi", "utf8");
    await fsp.writeFile(png, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    await fsp.writeFile(mp3, Buffer.from([73, 68, 51, 3, 0, 0]));
    await fsp.writeFile(mp4, Buffer.from([0, 0, 0, 24, 102, 116, 121, 112]));
    await fsp.writeFile(bin, Buffer.from([0, 1, 2, 0, 3]));
    await fsp.writeFile(sh, "#!/bin/sh\necho hi\n", "utf8");
    await fsp.mkdir(sub);

    const rTxt = await inspectEntry(txt, { includeContent: true });
    assert.equal(rTxt.fileType, "text");
    assert.equal(rTxt.content, "# Hi");

    const rPng = await inspectEntry(png, { includeContent: true });
    assert.equal(rPng.fileType, "image");
    assert.ok(rPng.dataUrl.startsWith("data:image/png;base64,"));

    const rMp3 = await inspectEntry(mp3, { includeContent: true });
    assert.equal(rMp3.fileType, "audio");
    assert.ok(rMp3.dataUrl.startsWith("data:audio/mpeg;base64,"));

    const rMp4 = await inspectEntry(mp4, { includeContent: true });
    assert.equal(rMp4.fileType, "video");
    assert.ok(rMp4.dataUrl.startsWith("data:video/mp4;base64,"));

    const rBin = await inspectEntry(bin, { includeContent: true });
    assert.equal(rBin.fileType, "binary");

    const rSh = await inspectEntry(sh, { includeContent: false });
    assert.equal(rSh.isExecutable, true);

    const rDir = await inspectEntry(sub, { includeContent: true });
    assert.equal(rDir.kind, "directory");
    assert.deepEqual(rDir.entries, []);

    const rMissing = await inspectEntry(path.join(tmp, "nope.txt"), { includeContent: false });
    assert.equal(rMissing.kind, "missing");
  } finally {
    await fsp.rm(tmp, { recursive: true, force: true });
  }
});

test("CLI flags and setup generators produce valid output for all clients", () => {
  const help = execFileSync(process.execPath, [CLI, "--help"], { encoding: "utf8" });
  assert.match(help, /--roots=/);
  assert.match(help, /--read-only/);
  assert.match(help, /--no-exec/);

  const ver = execFileSync(process.execPath, [CLI, "--version"], { encoding: "utf8" });
  assert.match(ver.trim(), /^file-workbench-mcp v1\.0\.0$/);

  for (const client of ["claude-desktop", "cursor", "vscode", "antigravity", "goose", "windsurf", "claude-code", "codex"]) {
    const out = execFileSync(process.execPath, [CLI, "setup", client], { encoding: "utf8" });
    assert.match(out, /file-workbench/);
  }
});

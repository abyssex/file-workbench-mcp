import test from "node:test";
import assert from "node:assert/strict";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.resolve(__dirname, "..", "bin", "cli.mjs");

function createMcpClient(args) {
  const child = spawn(process.execPath, [CLI, ...args], {
    stdio: ["pipe", "pipe", "pipe"],
  });

  const rl = readline.createInterface({ input: child.stdout });
  const pending = new Map();
  let nextId = 1;

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      return;
    }
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`RPC timeout for ${method}`));
      }, 10000);
      pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    });
  }

  function notify(method, params = {}) {
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, params }) + "\n");
  }

  async function close() {
    rl.close();
    child.stdin.end();
    await new Promise((resolve) => {
      child.once("exit", resolve);
      setTimeout(() => {
        child.kill();
        resolve();
      }, 1500);
    });
  }

  return { send, notify, close };
}

test("stdio MCP E2E: handshake, resource, card tool, save/conflict, rename, and --roots guardrails", async () => {
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), "fw-e2e-root-"));
  const outsideDir = await fsp.mkdtemp(path.join(os.tmpdir(), "fw-e2e-out-"));
  const sampleFile = path.join(root, "notes.md");
  const outsideFile = path.join(outsideDir, "secret.txt");
  await fsp.writeFile(sampleFile, "# Initial\n", "utf8");
  await fsp.writeFile(outsideFile, "nope", "utf8");

  const client = createMcpClient([`--roots=${root}`, "--log-off"]);
  try {
    const init = await client.send("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "test-runner", version: "1.0.0" },
    });
    assert.equal(init.serverInfo.name, "file-workbench-mcp");
    client.notify("notifications/initialized");

    const toolsRes = await client.send("tools/list");
    const toolNames = toolsRes.tools.map((t) => t.name);
    assert.ok(toolNames.includes("open_file_workbench"));
    assert.ok(toolNames.includes("reveal_in_file_manager"));
    assert.ok(toolNames.includes("app_save_file"));

    const resList = await client.send("resources/list");
    assert.ok(resList.resources.some((r) => r.uri === "ui://file-workbench/app.html"));

    const htmlRes = await client.send("resources/read", { uri: "ui://file-workbench/app.html" });
    assert.equal(htmlRes.contents[0].mimeType, "text/html;profile=mcp-app");
    assert.match(htmlRes.contents[0].text, /<!DOCTYPE html>/i);

    const cardRes = await client.send("tools/call", {
      name: "open_file_workbench",
      arguments: {
        title: "Test Deliverables",
        files: [{ path: sampleFile, summary: "Demo note", action: "created" }],
      },
    });
    assert.ok(!cardRes.isError);
    assert.match(cardRes.content[0].text, /notes\.md/);
    assert.equal(cardRes.structuredContent.items.length, 1);

    const loaded = await client.send("tools/call", {
      name: "app_open_path",
      arguments: { path: sampleFile },
    });
    assert.equal(loaded.structuredContent.entry.content, "# Initial\n");
    const oldMtime = loaded.structuredContent.entry.mtimeMs;

    const saved = await client.send("tools/call", {
      name: "app_save_file",
      arguments: { path: sampleFile, content: "# Updated\n", expectedMtimeMs: oldMtime },
    });
    assert.equal(saved.structuredContent.conflict, false);

    // Conflict detection with stale mtime
    const conflict = await client.send("tools/call", {
      name: "app_save_file",
      arguments: { path: sampleFile, content: "# Stale\n", expectedMtimeMs: oldMtime - 5000 },
    });
    assert.equal(conflict.structuredContent.conflict, true);

    const renamed = await client.send("tools/call", {
      name: "app_rename_file",
      arguments: { path: sampleFile, newName: "renamed.md" },
    });
    assert.equal(renamed.structuredContent.entry.name, "renamed.md");

    // Outside --roots must be rejected
    const blocked = await client.send("tools/call", {
      name: "app_open_path",
      arguments: { path: outsideFile },
    });
    assert.equal(blocked.isError, true);
    assert.match(blocked.content[0].text, /Access denied/);
  } finally {
    await client.close();
    await fsp.rm(root, { recursive: true, force: true });
    await fsp.rm(outsideDir, { recursive: true, force: true });
  }
});

test("stdio MCP E2E: --read-only blocks save and rename", async () => {
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), "fw-e2e-ro-"));
  const file = path.join(root, "locked.txt");
  await fsp.writeFile(file, "immutable", "utf8");

  const client = createMcpClient([`--roots=${root}`, "--read-only", "--log-off"]);
  try {
    await client.send("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "test-runner-ro", version: "1.0.0" },
    });
    client.notify("notifications/initialized");

    const saveRes = await client.send("tools/call", {
      name: "app_save_file",
      arguments: { path: file, content: "hacked" },
    });
    assert.equal(saveRes.isError, true);
    assert.match(saveRes.content[0].text, /read-only/i);

    const renameRes = await client.send("tools/call", {
      name: "app_rename_file",
      arguments: { path: file, newName: "other.txt" },
    });
    assert.equal(renameRes.isError, true);
    assert.match(renameRes.content[0].text, /read-only/i);

    const clipRes = await client.send("tools/call", {
      name: "app_copy_to_clipboard",
      arguments: { text: "x".repeat(70 * 1024) },
    });
    assert.equal(clipRes.isError, true);
    assert.match(clipRes.content[0].text, /64 KiB/i);
  } finally {
    await client.close();
    await fsp.rm(root, { recursive: true, force: true });
  }
});

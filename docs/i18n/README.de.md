<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Schluss mit der Schnitzeljagd nach toten Dateipfaden im KI-Chat.</strong></p>
  <p>Verwandelt lokale Pfade in interaktive Dateikarten — direkt im Chat bearbeiten, abspielen, umbenennen und im Explorer / Finder hervorheben.</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md">🇰🇷 한국어</a> ·
    <a href="README.es.md">🇪🇸 Español</a> ·
    <a href="README.fr.md">🇫🇷 Français</a> ·
    <a href="README.de.md"><strong>🇩🇪 Deutsch</strong></a> ·
    <a href="README.pt-BR.md">🇧🇷 Português</a> ·
    <a href="README.ru.md">🇷🇺 Русский</a> ·
    <a href="README.it.md">🇮🇹 Italiano</a> ·
    <a href="README.ar.md">🇸🇦 العربية</a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

## 🤖 Keine Lust auf Config? Lass deine KI das erledigen

Einfach in **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex oder Windsurf** einfügen:

```text
Bitte installiere und konfiguriere File Workbench MCP (https://github.com/abyssex/file-workbench-mcp)
für diesen Client. Lies zuerst https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt
und führe `npx -y github:abyssex/file-workbench-mcp setup <client>` aus (frage vor Änderungen an globalen
Konfigurationsdateien und schlage `--roots=<mein Workspace>` sowie `--no-exec` vor).
Zeig mir außerdem, wo die Begleit-Regel/Skill abgelegt wird.
```

---

## Nie wieder Datei-Archäologie

KI erstellt blitzschnell Dateien — und überreicht sie dann als grauen Textpfad in neun Unterordnern. **File Workbench MCP** nutzt **MCP Apps (SEP-1865)** für interaktive Karten direkt im Chat: Inline-Editor (`Ctrl/Cmd+S`), Markdown-Vorschau, Audio/Video/Bild-Wiedergabe, zuverlässige Zwischenablage, Desktop-Verknüpfungen und echte Hervorhebung in Windows Explorer, macOS Finder und Linux FileManager.

## Sicherheit ([`SECURITY.md`](../../SECURITY.md))
- **Zero-Network Lokal**: nur `stdio`, keine Telemetrie, kein externes CDN.
- **Human-in-the-Loop (`visibility: ["app"]`)**: Speichern, Umbenennen und Ausführen sind vor dem Modell verborgen — nur ein echter Klick in der Karte löst sie aus.
- **Schutz-Flags**: `--roots`, `--read-only`, `--no-exec` (40+ blockierte Endungen), `--log-off`, `--lang=de`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

MIT-Lizenz · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Basta mandare il tuo umano a caccia di percorsi morti nella chat IA.</strong></p>
  <p>Trasforma i percorsi locali in schede interattive: modifica, riproduci media, rinomina e mostra in Explorer / Finder direttamente nella chat.</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md">🇰🇷 한국어</a> ·
    <a href="README.es.md">🇪🇸 Español</a> ·
    <a href="README.fr.md">🇫🇷 Français</a> ·
    <a href="README.de.md">🇩🇪 Deutsch</a> ·
    <a href="README.pt-BR.md">🇧🇷 Português</a> ·
    <a href="README.ru.md">🇷🇺 Русский</a> ·
    <a href="README.it.md"><strong>🇮🇹 Italiano</strong></a> ·
    <a href="README.ar.md">🇸🇦 العربية</a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

## 🤖 Pigrizia da configurazione? Lascia fare alla tua IA

Incolla questo messaggio in **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex o Windsurf**:

```text
Installa e configura File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) per questo client.
Leggi prima https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt ed esegui
`npx -y github:abyssex/file-workbench-mcp setup <client>` (chiedi conferma prima di modificare config
globali e suggerisci `--roots=<mio workspace>` e `--no-exec`).
Mostrami anche dove mettere la regola/skill per evitare schede superflue.
```

---

## Basta archeologia tra le cartelle

L'IA è un genio nel **creare file**, ma spesso li consegna come testo grigio nascosto in 9 sottocartelle. **File Workbench MCP** sfrutta **MCP Apps (SEP-1865)** per mostrare schede vive nella chat: editor `Ctrl/Cmd+S`, anteprima Markdown, player audio/video/immagini, copia percorso affidabile, collegamento sul Desktop e selezione nativa su Windows, macOS e Linux.

## Sicurezza ([`SECURITY.md`](../../SECURITY.md))
- **Locale, zero rete**: solo `stdio`, zero telemetria e zero CDN esterni.
- **Confine Human-in-the-Loop (`visibility: ["app"]`)**: salvataggio, rinomina e avvio esterno sono invisibili all'IA — solo un clic umano li attiva.
- **Flag di protezione**: `--roots`, `--read-only`, `--no-exec` (40+ estensioni bloccate), `--log-off`, `--lang=it`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

Licenza MIT · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

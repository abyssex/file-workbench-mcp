<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Arrêtez d'envoyer votre humain jouer à l'archéologue dans vos dossiers.</strong></p>
  <p>Transformez les chemins locaux morts du chat IA en cartes interactives : édition, lecture audio/vidéo, aperçu, renommage et ouverture dans Explorer / Finder.</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md">🇰🇷 한국어</a> ·
    <a href="README.es.md">🇪🇸 Español</a> ·
    <a href="README.fr.md"><strong>🇫🇷 Français</strong></a> ·
    <a href="README.de.md">🇩🇪 Deutsch</a> ·
    <a href="README.pt-BR.md">🇧🇷 Português</a> ·
    <a href="README.ru.md">🇷🇺 Русский</a> ·
    <a href="README.it.md">🇮🇹 Italiano</a> ·
    <a href="README.ar.md">🇸🇦 العربية</a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

## 🤖 La flemme de configurer ? Laissez votre IA l'installer

Collez ce message dans **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex ou Windsurf** :

```text
Installe et configure File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) pour ce client.
Lis d'abord https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt, puis lance
`npx -y github:abyssex/file-workbench-mcp setup <client>` (demande-moi confirmation avant de modifier
une config globale et propose `--roots=<mon workspace>` et `--no-exec`).
Indique-moi aussi où placer la règle/skill compagnon.
```

---

## Fini le pèlerinage des chemins gris

L'IA excelle à **produire** des fichiers, mais les livre souvent sous forme de texte inerte enfoui dans neuf sous-dossiers. **File Workbench MCP** s'appuie sur **MCP Apps (SEP-1865)** pour afficher de vraies cartes interactives dans le chat : éditeur `Ctrl/Cmd+S`, aperçu Markdown, lecture `.mp3/.wav/.mp4/.webm` et images, presse-papiers natif fiable, raccourci Bureau et mise en surbrillance sous Windows, macOS et Linux.

## Sécurité ([`SECURITY.md`](../../SECURITY.md))
- **100 % local, zéro réseau** : `stdio` uniquement, aucune télémétrie ni CDN externe.
- **Isolation humaine (`visibility: ["app"]`)** : sauvegarde, renommage et lancement externe sont invisibles pour le LLM — seul un clic humain les déclenche.
- **Garde-fous** : `--roots`, `--read-only`, `--no-exec` (40+ extensions bloquées), `--log-off`, `--lang=fr`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

Licence MIT · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

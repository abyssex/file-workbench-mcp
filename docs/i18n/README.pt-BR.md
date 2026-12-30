<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Pare de mandar seu humano caçar caminhos mortos no chat de IA.</strong></p>
  <p>Transforme caminhos locais em cartões interativos: edite, toque mídia, visualize, renomeie e revele no Explorer / Finder sem sair da conversa.</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md">🇰🇷 한국어</a> ·
    <a href="README.es.md">🇪🇸 Español</a> ·
    <a href="README.fr.md">🇫🇷 Français</a> ·
    <a href="README.de.md">🇩🇪 Deutsch</a> ·
    <a href="README.pt-BR.md"><strong>🇧🇷 Português</strong></a> ·
    <a href="README.ru.md">🇷🇺 Русский</a> ·
    <a href="README.it.md">🇮🇹 Italiano</a> ·
    <a href="README.ar.md">🇸🇦 العربية</a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

## 🤖 Preguiça de configurar? Deixe sua IA instalar para você

Cole esta mensagem no **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex ou Windsurf**:

```text
Instale e configure o File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) neste cliente.
Leia primeiro https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt e execute
`npx -y github:abyssex/file-workbench-mcp setup <client>` (peça confirmação antes de alterar configs
globais e sugira `--roots=<meu workspace>` e `--no-exec`).
Mostre também onde colocar a regra/skill complementar.
```

---

## Chega de arqueologia de pastas

A IA é genial para **criar arquivos**, mas adora entregá-los como uma string cinza perdida em 9 subpastas. O **File Workbench MCP** implementa **MCP Apps (SEP-1865)** para exibir cartões vivos no chat — editor com `Ctrl/Cmd+S`, prévia Markdown, player de áudio/vídeo/imagem, cópia dupla para área de transferência, atalho na Área de Trabalho e destaque real no Windows, macOS e Linux.

## Segurança ([`SECURITY.md`](../../SECURITY.md))
- **Local e zero rede**: apenas `stdio`, sem telemetria nem CDNs externos.
- **Fronteira Humana (`visibility: ["app"]`)**: salvar, renomear e abrir externamente ficam ocultos para a IA — apenas seu clique aciona.
- **Proteções CLI**: `--roots`, `--read-only`, `--no-exec` (40+ extensões bloqueadas), `--log-off`, `--lang=pt`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

Licença MIT · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

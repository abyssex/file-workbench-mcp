<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Deja de mandar a tu humano de búsqueda del tesoro por rutas muertas.</strong></p>
  <p>Convierte rutas locales en el chat de IA en tarjetas interactivas: edita, reproduce, previsualiza, renombra y muestra en Explorer / Finder sin salir de la conversación.</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md">🇰🇷 한국어</a> ·
    <a href="README.es.md"><strong>🇪🇸 Español</strong></a> ·
    <a href="README.fr.md">🇫🇷 Français</a> ·
    <a href="README.de.md">🇩🇪 Deutsch</a> ·
    <a href="README.pt-BR.md">🇧🇷 Português</a> ·
    <a href="README.ru.md">🇷🇺 Русский</a> ·
    <a href="README.it.md">🇮🇹 Italiano</a> ·
    <a href="README.ar.md">🇸🇦 العربية</a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

## 🤖 ¿Pereza de configurar? Deja que tu IA lo instale por ti

Copia y pega este mensaje en **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex o Windsurf**:

```text
Instala y configura File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) en este cliente.
Lee primero https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt y ejecuta
`npx -y github:abyssex/file-workbench-mcp setup <client>` (pídeme permiso antes de editar configuraciones
globales y sugiere añadir `--roots=<mi workspace>` y `--no-exec`).
Indícame también dónde colocar la regla/skill para no llenar el chat de tarjetas innecesarias.
```

---

## El fin de la «peregrinación de carpetas»

La IA es un genio **creando archivos**, pero a veces los entrega como si estuviéramos en 1999: una línea gris imposible de clicar en 9 subcarpetas. **File Workbench MCP** usa el estándar oficial **MCP Apps (SEP-1865)** para renderizar tarjetas interactivas dentro del chat — edición con `Ctrl/Cmd+S`, vista previa Markdown, audio/vídeo/imágenes integrados, portapapeles nativo de doble vía, acceso directo en el Escritorio y resaltado real en Windows, macOS y Linux.

## Seguridad ([`SECURITY.md`](../../SECURITY.md))
- **Local y sin red**: solo transporte `stdio`, sin telemetría ni CDN externos.
- **Límite Human-in-the-Loop (`visibility: ["app"]`)**: guardar, renombrar y abrir externamente están ocultos para la IA — solo un clic humano los activa.
- **Barreras CLI**: `--roots`, `--read-only`, `--no-exec` (40+ extensiones bloqueadas), `--log-off`, `--lang=es`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

MIT License · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

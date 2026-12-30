<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>Хватит отправлять человека на квест по мёртвым путям в чате с ИИ.</strong></p>
  <p>Превращает локальные пути в живые интерактивные карточки: правка, аудио/видео/фото, переименование и подсветка в Explorer / Finder.</p>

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
    <a href="README.ru.md"><strong>🇷🇺 Русский</strong></a> ·
    <a href="README.it.md">🇮🇹 Italiano</a> ·
    <a href="README.ar.md">🇸🇦 العربية</a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

## 🤖 Лень настраивать вручную? Поручите это ИИ

Вставьте этот текст в **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex или Windsurf**:

```text
Установи и настрой File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) для этого клиента.
Сначала прочитай https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt, затем запусти
`npx -y github:abyssex/file-workbench-mcp setup <client>` (спроси перед изменением глобальных конфигов
и предложи флаги `--roots=<мой workspace>` и `--no-exec`).
Также подскажи, куда положить файл правила/skill.
```

---

## Конец «археологии папок»

ИИ блестяще **создаёт файлы**, но часто вручает их как некликабельную серую строку в глубине 9 папок. **File Workbench MCP** построен на официальном стандарте **MCP Apps (SEP-1865)** и рендерит интерактивные карточки прямо в чате: редактор с `Ctrl/Cmd+S`, предпросмотр Markdown, плеер `.mp3/.wav/.mp4/.webm` и картинок, надёжное копирование пути, ярлык на рабочий стол и точная подсветка в Windows, macOS и Linux.

## Безопасность ([`SECURITY.md`](../../SECURITY.md))
- **Ноль сети**: только локальный `stdio`, без телеметрии и внешних CDN.
- **Граница Human-in-the-Loop (`visibility: ["app"]`)**: запись, переименование и запуск программ скрыты от модели — срабатывают только по клику пользователя.
- **Защита CLI**: `--roots`, `--read-only`, `--no-exec` (40+ опасных расширений), `--log-off`, `--lang=ru`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

Лицензия MIT · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

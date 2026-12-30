<div dir="rtl" align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>توقف عن إرسال المستخدم في رحلة بحث عن مسارات ملفات ميتة داخل محادثة الذكاء الاصطناعي.</strong></p>
  <p>حوّل المسارات المحلية إلى بطاقات تفاعلية حيّة: عدّل، شغّل الصوت والفيديو، عاين الصور، أعد التسمية، وافتح الملف مباشرةً في Explorer / Finder.</p>

  <p dir="ltr">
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
    <a href="README.it.md">🇮🇹 Italiano</a> ·
    <a href="README.ar.md"><strong>🇸🇦 العربية</strong></a>
  </p>

  <img src="../../assets/demo-walkthrough.gif" alt="Live interactive walkthrough" width="100%" />
</div>

---

<div dir="rtl">

## 🤖 لا ترغب في الإعداد اليدوي؟ دع الذكاء الاصطناعي يثبّته لك

انسخ هذا النص وأرسله إلى **Claude Code أو Cursor أو Antigravity أو VS Code Copilot أو Codex أو Windsurf**:

</div>

```text
Please install and configure File Workbench MCP (https://github.com/abyssex/file-workbench-mcp) for this client.
Read https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt first, then run
`npx -y github:abyssex/file-workbench-mcp setup <client>` (ask before editing global configs and suggest
adding `--roots=<my workspace>` and `--no-exec` guardrails). Also show where to place the companion rule/skill.
```

<div dir="rtl">

---

## وداعاً للتنقيب داخل تسعة مجلدات

الذكاء الاصطناعي بارع في **إنشاء الملفات**، لكنه غالباً يسلّمك نصاً رمادياً لا يمكن النقر عليه. يعتمد **File Workbench MCP** على معيار **MCP Apps (SEP-1865)** لعرض بطاقات تفاعلية متكيفة مع الثيم واللغة (بما فيها دعم العربية من اليمين إلى اليسار RTL) داخل المحادثة نفسها: محرر مباشر مع `Ctrl/Cmd+S`، معاينة Markdown، تشغيل الصوت والفيديو والصور، نسخ موثوق للمسار، اختصار على سطح المكتب، وتمييز الملف في Windows وmacOS وLinux.

## الأمان ([`SECURITY.md`](../../SECURITY.md))
- **محلي بالكامل بدون شبكة**: اتصال `stdio` فقط، بدون تتبّع أو شبكات CDN خارجية.
- **عزل التفاعل البشري (`visibility: ["app"]`)**: أدوات الحفظ وإعادة التسمية والتشغيل الخارجي مخفية عن النموذج — لا تُنفَّذ إلا بنقرة بشرية صريحة.
- **حواجز حماية**: `--roots` و`--read-only` و`--no-exec` (حظر أكثر من 40 امتداداً تنفيذياً) و`--log-off` و`--lang=ar`.

</div>

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

<div dir="rtl">

رخصة MIT · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

</div>

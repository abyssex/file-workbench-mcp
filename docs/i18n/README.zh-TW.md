<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP（檔案工作台）</h1>
  <p><strong>別再讓人類替 AI 跑一場「滿盤找檔案」的尋寶遊戲了。</strong></p>
  <p>把 AI 對話裡的「死路徑」，變成可原地編輯、播放、預覽、重新命名、高亮定位的互動式檔案卡片。</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md"><strong>🇹🇼 繁體中文</strong></a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md">🇰🇷 한국어</a> ·
    <a href="README.es.md">🇪🇸 Español</a> ·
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

## 🤖 懶得手動設定？直接交給你的 AI 幫你裝

把這段話貼給 **Claude Code、Cursor、Antigravity、VS Code Copilot、Codex 或 Windsurf**：

```text
請幫我安裝並設定 File Workbench MCP（https://github.com/abyssex/file-workbench-mcp）。
先讀取 https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt，
再執行對應的 `npx -y github:abyssex/file-workbench-mcp setup <client>`（修改全域設定前請先詢問我，
並建議加上 `--roots=<我的工作區>` 與 `--no-exec` 安全護欄）。
同時告訴我配套的 Skill/規則檔該放哪裡，避免平常聊天洗版。
```

---

## 終結「AI 路徑考古學」

> **AI**：「完成！文案潤飾好了、圖片渲染好了、旁白也錄好了！」
> `C:\Users\你\...\final\真最終版_v3\voiceover.mp3`
>
> **你**：（盯著一行灰字複製沒反應 → 開檔案總管 → 連點九層資料夾 → 開播放器 → 發現錯一個字 → 再開編輯器 → 嘆氣。）

**File Workbench MCP** 基於官方 **MCP Apps（SEP-1865）**，直接把可操作的檔案卡片嵌在對話裡：原地編輯（`Ctrl/Cmd+S` 儲存）、音訊/影片/圖片即時預覽、雙通道系統剪貼簿複製、安全重新命名、一鍵放桌面、跨平台高亮定位（Windows / macOS / Linux）。

## 安全設計（完整見 [`SECURITY.md`](../../SECURITY.md)）
- **零聯網本機執行**：純 `stdio` 通道，無遙測、無外部 CDN。
- **人工點擊隔離（`visibility: ["app"]`）**：寫入、重新命名、外部啟動全部對 AI 隱藏，提示詞注入無法私自改檔或執行腳本。
- **硬護欄參數**：`--roots`（防 `../` 與軟連結越界）、`--read-only`、`--no-exec`（封鎖 40+ 高危副檔名）、`--log-off`、`--lang=zh-tw`。

## 支援客戶端與快速安裝
- **完整互動卡片**：Claude Desktop、Cursor、VS Code Copilot（開啟 `"chat.mcp.apps.enabled": true`）、Antigravity 2.0、Goose
- **Markdown 優雅降級**：Claude Code、OpenAI Codex CLI、Windsurf、Cline

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

MIT 授權 · [回到英文主頁](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

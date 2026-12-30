<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>AI チャットの「クリックできないファイルパス」で、もう迷子にならない。</strong></p>
  <p>その場で編集・再生・プレビュー・名前変更・Explorer / Finder ハイライト表示ができるインタラクティブカード。</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md"><strong>🇯🇵 日本語</strong></a> ·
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

## 🤖 設定が面倒？AI に丸投げしてインストールしよう

**Claude Code / Cursor / Antigravity / VS Code Copilot / Codex / Windsurf** にそのまま貼り付けてください：

```text
File Workbench MCP（https://github.com/abyssex/file-workbench-mcp）をこのクライアントに導入してください。
まず https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt を読み、
適切な `npx -y github:abyssex/file-workbench-mcp setup <client>` を案内・実行してください
（グローバル設定の変更前には必ず確認を取り、`--roots=<作業ディレクトリ>` と `--no-exec` の追加を提案してください）。
また、通常の会話でうるさくならないよう同梱の Skill / ルールファイルの配置場所も教えてください。
```

---

## 「パス発掘ゲーム」は今日で終わり

> **AI**：「完了しました！リリースノート、バナー、音声を全部作りました！」
> `/Users/you/.../final/really_final_v3/voiceover.mp3`
>
> **あなた**：（グレーの死んだ文字列を睨む → 9階層下のフォルダを手動で掘る → プレイヤーを開く → 誤字を1つ発見 → エディタを開く → ため息。）

**File Workbench MCP** は公式 **MCP Apps（SEP-1865）** 拡張を使い、チャット内に直接インタラクティブなファイルカードを描画します。`Ctrl/Cmd+S` 保存・Markdown プレビュー・音声/動画/画像再生・安全な名前変更・クリップボード確実コピー・デスクトップショートカット・Windows / macOS / Linux のファイルハイライト表示に対応。

## セキュリティ設計（詳細：[`SECURITY.md`](../../SECURITY.md)）
- **完全ローカル・ゼロ通信**：`stdio` のみ、テレメトリなし、外部 CDN なし。
- **Human-in-the-Loop 境界（`visibility: ["app"]`）**：保存・名前変更・外部起動ツールは AI のスキーマから完全に非表示。プロンプトインジェクションだけでは実行できず、人間がカードをクリックしたときのみ動作します。
- **保護フラグ**：`--roots`（シンボリックリンク越境防止）、`--read-only`、`--no-exec`（40種類以上の実行形式をブロック）、`--log-off`、`--lang=ja`。

## 対応クライアントと導入

- **フルインタラクティブ UI**：Claude Desktop、Cursor、VS Code Copilot（`"chat.mcp.apps.enabled": true`）、Antigravity 2.0、Goose
- **Markdown フォールバック**：Claude Code、OpenAI Codex CLI、Windsurf、Cline

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

MIT License · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

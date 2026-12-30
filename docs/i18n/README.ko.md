<div align="center">
  <img src="../../assets/logo.svg" alt="File Workbench MCP Logo" width="84" height="84" />
  <h1>File Workbench MCP</h1>
  <p><strong>AI 채팅 속 '죽은 파일 경로'를 따라 보물찾기하지 마세요.</strong></p>
  <p>채팅 안에서 바로 편집, 재생, 미리보기, 이름 변경, Explorer / Finder 위치 표시까지 가능한 인터랙티브 파일 카드.</p>

  <p>
    <a href="../../README.md">🇺🇸 English</a> ·
    <a href="../../README.zh-CN.md">🇨🇳 简体中文</a> ·
    <a href="README.zh-TW.md">🇹🇼 繁體中文</a> ·
    <a href="README.ja.md">🇯🇵 日本語</a> ·
    <a href="README.ko.md"><strong>🇰🇷 한국어</strong></a> ·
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

## 🤖 직접 설정하기 귀찮으신가요? AI에게 맡기세요

아래 문장을 **Claude Code, Cursor, Antigravity, VS Code Copilot, Codex, Windsurf**에 그대로 붙여 넣으세요:

```text
File Workbench MCP(https://github.com/abyssex/file-workbench-mcp)를 이 클라이언트에 설치하고 설정해 주세요.
먼저 https://raw.githubusercontent.com/abyssex/file-workbench-mcp/main/llms.txt 를 읽고
적절한 `npx -y github:abyssex/file-workbench-mcp setup <client>` 명령을 실행해 주세요
(전역 설정을 수정하기 전에 반드시 확인하고, `--roots=<작업 폴더>` 및 `--no-exec` 보안 옵션 추가를 제안해 주세요).
또한 실제 결과물에만 카드가 뜨도록 동반 Skill/규칙 파일 위치도 안내해 주세요.
```

---

## 이제 '파일 경로 순례'는 끝입니다

AI는 파일을 **만드는 건 천재**지만, **건네주는 건 의외로 1998년 스타일**입니다. 회색 경로 한 줄 던져놓고 9단계 아래 폴더를 직접 파게 만드는 대신, **File Workbench MCP**는 공식 **MCP Apps(SEP-1865)** 표준으로 채팅 안에 라이브 카드를 띄웁니다.

- 인라인 편집 및 `Ctrl/Cmd+S` 저장, Markdown 미리보기, 외부 변경 충돌 감지
- `.mp3`, `.wav`, `.mp4`, `.webm`, `.png`, `.svg`, `.webp` 채팅 내 즉시 재생/미리보기
- 샌드박스 iframe에서도 작동하는 이중 클립보드 복사 & 원클릭 바탕화면 바로가기
- Windows Win32 포그라운드 포커스 / macOS `open -R` / Linux D-Bus `FileManager1`

## 보안 설계 ([`SECURITY.md`](../../SECURITY.md))
- **제로 네트워크 로컬 실행**: `stdio` 전용, 텔레메트리·외부 CDN 없음.
- **Human-in-the-Loop 격리(`visibility: ["app"]`)**: 저장·이름변경·외부 실행 도구는 AI 스키마에서 완전히 숨겨져 프롬프트 인젝션만으로 실행되지 않습니다.
- **하드 가드레일**: `--roots`, `--read-only`, `--no-exec`(40개+ 위험 확장자 차단), `--log-off`, `--lang=ko`.

```bash
npx -y github:abyssex/file-workbench-mcp setup claude-desktop --write
npx -y github:abyssex/file-workbench-mcp setup cursor --write
npx -y github:abyssex/file-workbench-mcp setup vscode --write
npx -y github:abyssex/file-workbench-mcp setup all
```

MIT License · [English README](../../README.md) · [`SECURITY.md`](../../SECURITY.md) · [`llms.txt`](../../llms.txt)

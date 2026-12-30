import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";

const app = new App({ name: "File Workbench", version: "1.1.0" });

const BASE_EN = {
  defaultTitle: "File Workbench",
  loading: "Loading files…",
  empty: "No files",
  items: (n) => `${n} ${n === 1 ? "item" : "items"}`,
  readOnly: "Read-only",
  noExec: "No-exec",
  badgeMissing: "Missing",
  badgeFolder: "Folder",
  badgeAudio: "Audio",
  badgeVideo: "Video",
  badgeImage: "Image",
  badgeExec: "Launcher",
  badgeCreated: "New",
  badgeModified: "Modified",
  badgeFile: "File",
  btnBrowse: "Browse",
  btnPlay: "Play",
  btnPreview: "Preview",
  btnRun: "Run",
  btnEdit: "Edit",
  btnView: "View",
  btnEditSource: "Source",
  btnOpenDir: "Open Folder",
  btnRevealExplorer: "Reveal",
  btnRevealFinder: "Finder",
  btnRevealLinux: "Show Folder",
  btnRevealShort: "Reveal",
  btnRevealParent: "Open Parent",
  btnCopy: "Copy Path",
  btnShortcut: "Desktop",
  btnShortcutTip: "Create a shortcut on your Desktop",
  btnOpenExt: "Open",
  btnRename: "Rename",
  btnConfirm: "Save",
  btnCancel: "Cancel",
  btnBackList: (n) => `← Back (${n})`,
  btnSaveShortcut: "Save (Ctrl+S)",
  btnMdPreview: "Preview",
  btnMdEdit: "Edit",
  btnForceOverwrite: "Overwrite",
  btnReloadLatest: "Reload",
  dirty: "● Unsaved",
  conflictMsg: "⚠️ File changed on disk. Overwrite or reload?",
  emptyDir: "Empty directory",
  upDir: "⬆ .. (Parent folder)",
  copiedFlash: "✓ Copied",
  copiedStatus: (p) => `Copied path: ${p}`,
  copiedSysStatus: (p) => `Copied via OS clipboard: ${p}`,
  copyFail: (m) => `Copy failed: ${m}`,
  revealedFlash: "✓ Opened",
  revealedStatus: (p) => `Revealed in file manager: ${p}`,
  revealFail: (m) => `Reveal failed: ${m}`,
  launchedFlash: "✓ Launched",
  launchedStatus: (label, p) => `Opened with ${label}: ${p}`,
  openFail: (m) => `Open failed: ${m}`,
  shortcutFlash: "✓ Pinned",
  shortcutStatus: (p) => `Desktop shortcut created: ${p}`,
  shortcutFail: (m) => `Shortcut failed: ${m}`,
  loadingPath: (p) => `Loading: ${p}…`,
  loadFail: (m) => `Load failed: ${m}`,
  savedStatus: (n) => `Saved: ${n}`,
  saveFail: (m) => `Save failed: ${m}`,
  renamedStatus: (n) => `Renamed to: ${n}`,
  renameFail: (m) => `Rename failed: ${m}`,
  noExecTip: "Launching executables is blocked by --no-exec",
  binaryFallback: "Inline editing unavailable for this file. Use Reveal or Open.",
  defaultApp: "default app",
  notepadApp: "text editor",
  initFail: (m) => `Initialization failed: ${m}`,
};

const I18N = {
  en: BASE_EN,
  zh: {
    ...BASE_EN,
    defaultTitle: "文件工作台",
    loading: "正在加载文件…",
    empty: "暂无文件",
    items: (n) => `${n} 项`,
    readOnly: "只读",
    noExec: "禁执行",
    badgeMissing: "不存在",
    badgeFolder: "文件夹",
    badgeAudio: "音频",
    badgeVideo: "视频",
    badgeImage: "图片",
    badgeExec: "启动器",
    badgeCreated: "新建",
    badgeModified: "已修改",
    badgeFile: "文件",
    btnBrowse: "浏览目录",
    btnPlay: "原地播放",
    btnPreview: "预览图片",
    btnRun: "直接运行",
    btnEdit: "编辑",
    btnView: "查看",
    btnEditSource: "改源码",
    btnOpenDir: "打开目录",
    btnRevealExplorer: "定位文件夹",
    btnRevealFinder: "Finder 显示",
    btnRevealLinux: "定位文件夹",
    btnRevealShort: "定位",
    btnRevealParent: "打开上级目录",
    btnCopy: "复制路径",
    btnShortcut: "放桌面",
    btnShortcutTip: "在桌面创建快捷方式或替身",
    btnOpenExt: "外部打开",
    btnRename: "重命名",
    btnConfirm: "确认",
    btnCancel: "取消",
    btnBackList: (n) => `← 返回列表 (${n})`,
    btnSaveShortcut: "保存 (Ctrl+S)",
    btnMdPreview: "渲染预览",
    btnMdEdit: "编辑源码",
    btnForceOverwrite: "强制覆盖",
    btnReloadLatest: "加载最新",
    dirty: "● 未保存",
    conflictMsg: "⚠️ 磁盘文件已被外部更新，是否覆盖？",
    emptyDir: "空目录",
    upDir: "⬆ .. （返回上一级）",
    copiedFlash: "✓ 已复制",
    copiedStatus: (p) => `已复制路径：${p}`,
    copiedSysStatus: (p) => `已写入系统剪贴板：${p}`,
    copyFail: (m) => `复制失败：${m}`,
    revealedFlash: "✓ 已打开",
    revealedStatus: (p) => `已在文件管理器中定位：${p}`,
    revealFail: (m) => `定位失败：${m}`,
    launchedFlash: "✓ 已启动",
    launchedStatus: (label, p) => `已用 ${label} 打开：${p}`,
    openFail: (m) => `打开失败：${m}`,
    shortcutFlash: "✓ 已放桌面",
    shortcutStatus: (p) => `已在桌面创建快捷方式：${p}`,
    shortcutFail: (m) => `创建桌面快捷方式失败：${m}`,
    loadingPath: (p) => `正在加载：${p}…`,
    loadFail: (m) => `加载失败：${m}`,
    savedStatus: (n) => `保存成功：${n}`,
    saveFail: (m) => `保存失败：${m}`,
    renamedStatus: (n) => `已重命名为：${n}`,
    renameFail: (m) => `重命名失败：${m}`,
    noExecTip: "已启用 --no-exec 安全策略，禁止直接运行可执行文件",
    binaryFallback: "该文件不支持直接文本编辑，请点击上方定位或外部打开。",
    defaultApp: "系统默认程序",
    notepadApp: "记事本",
    initFail: (m) => `初始化失败：${m}`,
  },
  "zh-tw": {
    ...BASE_EN,
    defaultTitle: "檔案工作台",
    loading: "正在載入檔案…",
    empty: "尚無檔案",
    items: (n) => `${n} 項`,
    readOnly: "唯讀",
    noExec: "禁執行",
    badgeMissing: "不存在",
    badgeFolder: "資料夾",
    badgeAudio: "音訊",
    badgeVideo: "影片",
    badgeImage: "圖片",
    badgeExec: "啟動器",
    badgeCreated: "新增",
    badgeModified: "已修改",
    badgeFile: "檔案",
    btnBrowse: "瀏覽目錄",
    btnPlay: "原地播放",
    btnPreview: "預覽圖片",
    btnRun: "直接執行",
    btnEdit: "編輯",
    btnView: "檢視",
    btnEditSource: "改原始碼",
    btnOpenDir: "開啟資料夾",
    btnRevealExplorer: "定位資料夾",
    btnRevealFinder: "Finder 顯示",
    btnRevealLinux: "定位資料夾",
    btnRevealShort: "定位",
    btnRevealParent: "開啟上層目錄",
    btnCopy: "複製路徑",
    btnShortcut: "放桌面",
    btnShortcutTip: "在桌面建立捷徑",
    btnOpenExt: "外部開啟",
    btnRename: "重新命名",
    btnConfirm: "確認",
    btnCancel: "取消",
    btnBackList: (n) => `← 返回清單 (${n})`,
    btnSaveShortcut: "儲存 (Ctrl+S)",
    btnMdPreview: "預覽",
    btnMdEdit: "編輯原始碼",
    btnForceOverwrite: "強制覆蓋",
    btnReloadLatest: "重新載入",
    dirty: "● 未儲存",
    conflictMsg: "⚠️ 磁碟檔案已被外部更新，是否覆蓋？",
    emptyDir: "空目錄",
    upDir: "⬆ .. （返回上一層）",
    copiedFlash: "✓ 已複製",
    copiedStatus: (p) => `已複製路徑：${p}`,
    copiedSysStatus: (p) => `已寫入系統剪貼簿：${p}`,
    copyFail: (m) => `複製失敗：${m}`,
    revealedFlash: "✓ 已開啟",
    revealedStatus: (p) => `已在檔案管理員中定位：${p}`,
    revealFail: (m) => `定位失敗：${m}`,
    launchedFlash: "✓ 已啟動",
    launchedStatus: (label, p) => `已使用 ${label} 開啟：${p}`,
    openFail: (m) => `開啟失敗：${m}`,
    shortcutFlash: "✓ 已放桌面",
    shortcutStatus: (p) => `已在桌面建立捷徑：${p}`,
    shortcutFail: (m) => `建立捷徑失敗：${m}`,
    loadingPath: (p) => `正在載入：${p}…`,
    loadFail: (m) => `載入失敗：${m}`,
    savedStatus: (n) => `儲存成功：${n}`,
    saveFail: (m) => `儲存失敗：${m}`,
    renamedStatus: (n) => `已重新命名為：${n}`,
    renameFail: (m) => `重新命名失敗：${m}`,
    noExecTip: "已啟用 --no-exec 安全原則，禁止直接執行檔案",
    binaryFallback: "此檔案不支援文字編輯，請點擊定位或外部開啟。",
    defaultApp: "系統預設程式",
    notepadApp: "記事本",
    initFail: (m) => `初始化失敗：${m}`,
  },
  ja: {
    ...BASE_EN,
    defaultTitle: "ファイルワークベンチ",
    loading: "ファイルを読み込み中…",
    empty: "ファイルなし",
    items: (n) => `${n} 件`,
    readOnly: "読取専用",
    noExec: "実行禁止",
    badgeMissing: "未検出",
    badgeFolder: "フォルダ",
    badgeAudio: "音声",
    badgeVideo: "動画",
    badgeImage: "画像",
    badgeExec: "ランチャー",
    badgeCreated: "新規",
    badgeModified: "変更済",
    badgeFile: "ファイル",
    btnBrowse: "開く",
    btnPlay: "再生",
    btnPreview: "プレビュー",
    btnRun: "実行",
    btnEdit: "編集",
    btnView: "表示",
    btnEditSource: "ソース",
    btnOpenDir: "フォルダを開く",
    btnRevealExplorer: "場所を開く",
    btnRevealFinder: "Finderで表示",
    btnRevealLinux: "場所を開く",
    btnRevealShort: "表示",
    btnRevealParent: "親フォルダ",
    btnCopy: "パスをコピー",
    btnShortcut: "デスクトップ",
    btnShortcutTip: "デスクトップにショートカットを作成",
    btnOpenExt: "外部で開く",
    btnRename: "名前変更",
    btnConfirm: "確定",
    btnCancel: "キャンセル",
    btnBackList: (n) => `← 一覧に戻る (${n})`,
    btnSaveShortcut: "保存 (Ctrl+S)",
    btnMdPreview: "プレビュー",
    btnMdEdit: "編集",
    btnForceOverwrite: "上書き保存",
    btnReloadLatest: "再読込",
    dirty: "● 未保存",
    conflictMsg: "⚠️ ファイルが外部で変更されました。上書きしますか？",
    emptyDir: "空のフォルダ",
    upDir: "⬆ .. (上の階層へ)",
    copiedFlash: "✓ コピー完了",
    copiedStatus: (p) => `コピーしました: ${p}`,
    copiedSysStatus: (p) => `クリップボードに保存しました: ${p}`,
    revealedFlash: "✓ 表示済",
    launchedFlash: "✓ 起動済",
    shortcutFlash: "✓ 作成済",
    savedStatus: (n) => `保存しました: ${n}`,
    renamedStatus: (n) => `変更しました: ${n}`,
    noExecTip: "--no-exec ポリシーにより実行はブロックされています",
    binaryFallback: "直接編集できない形式です。外部アプリまたは場所を開くをご利用ください。",
    defaultApp: "既定のアプリ",
    notepadApp: "テキストエディタ",
  },
  ko: {
    ...BASE_EN,
    defaultTitle: "파일 워크벤치",
    loading: "파일 불러오는 중…",
    empty: "파일 없음",
    items: (n) => `${n}개`,
    readOnly: "읽기 전용",
    noExec: "실행 금지",
    badgeMissing: "없음",
    badgeFolder: "폴더",
    badgeAudio: "오디오",
    badgeVideo: "비디오",
    badgeImage: "이미지",
    badgeExec: "실행기",
    badgeCreated: "새 파일",
    badgeModified: "수정됨",
    badgeFile: "파일",
    btnBrowse: "탐색",
    btnPlay: "재생",
    btnPreview: "미리보기",
    btnRun: "실행",
    btnEdit: "편집",
    btnView: "보기",
    btnEditSource: "소스",
    btnOpenDir: "폴더 열기",
    btnRevealExplorer: "폴더에서 보기",
    btnRevealFinder: "Finder에서 보기",
    btnRevealLinux: "폴더에서 보기",
    btnRevealShort: "위치",
    btnRevealParent: "상위 폴더",
    btnCopy: "경로 복사",
    btnShortcut: "바탕화면",
    btnShortcutTip: "바탕화면에 바로가기 만들기",
    btnOpenExt: "외부 열기",
    btnRename: "이름 변경",
    btnConfirm: "저장",
    btnCancel: "취소",
    btnBackList: (n) => `← 목록 (${n})`,
    btnSaveShortcut: "저장 (Ctrl+S)",
    btnMdPreview: "미리보기",
    btnMdEdit: "편집",
    btnForceOverwrite: "덮어쓰기",
    btnReloadLatest: "새로고침",
    dirty: "● 미저장",
    conflictMsg: "⚠️ 외부에서 파일이 변경되었습니다. 덮어쓰시겠습니까?",
    emptyDir: "빈 폴더",
    upDir: "⬆ .. (상위 폴더로)",
    copiedFlash: "✓ 복사됨",
    savedStatus: (n) => `저장됨: ${n}`,
    renamedStatus: (n) => `이름 변경됨: ${n}`,
    noExecTip: "--no-exec 정책으로 실행이 차단되었습니다",
    binaryFallback: "인라인 편집을 지원하지 않는 파일입니다.",
    defaultApp: "기본 앱",
    notepadApp: "텍스트 편집기",
  },
  es: {
    ...BASE_EN,
    defaultTitle: "Mesa de Archivos",
    loading: "Cargando archivos…",
    empty: "Sin archivos",
    items: (n) => `${n} ${n === 1 ? "elemento" : "elementos"}`,
    readOnly: "Solo lectura",
    noExec: "Sin ejecución",
    badgeMissing: "Falta",
    badgeFolder: "Carpeta",
    badgeAudio: "Audio",
    badgeVideo: "Vídeo",
    badgeImage: "Imagen",
    badgeExec: "Lanzador",
    badgeCreated: "Nuevo",
    badgeModified: "Modificado",
    badgeFile: "Archivo",
    btnBrowse: "Explorar",
    btnPlay: "Reproducir",
    btnPreview: "Vista previa",
    btnRun: "Ejecutar",
    btnEdit: "Editar",
    btnView: "Ver",
    btnEditSource: "Código",
    btnOpenDir: "Abrir carpeta",
    btnRevealExplorer: "Mostrar",
    btnRevealFinder: "Finder",
    btnRevealLinux: "Mostrar",
    btnRevealShort: "Mostrar",
    btnRevealParent: "Carpeta superior",
    btnCopy: "Copiar ruta",
    btnShortcut: "Escritorio",
    btnShortcutTip: "Crear acceso directo en el Escritorio",
    btnOpenExt: "Abrir",
    btnRename: "Renombrar",
    btnConfirm: "Guardar",
    btnCancel: "Cancelar",
    btnBackList: (n) => `← Volver (${n})`,
    btnSaveShortcut: "Guardar (Ctrl+S)",
    btnMdPreview: "Vista previa",
    btnMdEdit: "Editar",
    btnForceOverwrite: "Sobrescribir",
    btnReloadLatest: "Recargar",
    dirty: "● Sin guardar",
    conflictMsg: "⚠️ El archivo cambió en disco. ¿Sobrescribir o recargar?",
    emptyDir: "Carpeta vacía",
    upDir: "⬆ .. (Carpeta superior)",
    copiedFlash: "✓ Copiado",
    revealedFlash: "✓ Abierto",
    launchedFlash: "✓ Iniciado",
    shortcutFlash: "✓ Fijado",
    savedStatus: (n) => `Guardado: ${n}`,
    renamedStatus: (n) => `Renombrado a: ${n}`,
    noExecTip: "La ejecución está bloqueada por --no-exec",
    binaryFallback: "Edición en línea no disponible. Usa Mostrar o Abrir.",
    defaultApp: "app predeterminada",
    notepadApp: "editor de texto",
  },
  fr: {
    ...BASE_EN,
    defaultTitle: "Atelier Fichiers",
    loading: "Chargement des fichiers…",
    empty: "Aucun fichier",
    items: (n) => `${n} ${n === 1 ? "élément" : "éléments"}`,
    readOnly: "Lecture seule",
    noExec: "Sans exéc.",
    badgeMissing: "Absent",
    badgeFolder: "Dossier",
    badgeAudio: "Audio",
    badgeVideo: "Vidéo",
    badgeImage: "Image",
    badgeExec: "Lanceur",
    badgeCreated: "Nouveau",
    badgeModified: "Modifié",
    badgeFile: "Fichier",
    btnBrowse: "Parcourir",
    btnPlay: "Lire",
    btnPreview: "Aperçu",
    btnRun: "Lancer",
    btnEdit: "Modifier",
    btnView: "Voir",
    btnEditSource: "Source",
    btnOpenDir: "Ouvrir dossier",
    btnRevealExplorer: "Afficher",
    btnRevealFinder: "Finder",
    btnRevealLinux: "Afficher",
    btnRevealShort: "Afficher",
    btnRevealParent: "Dossier parent",
    btnCopy: "Copier chemin",
    btnShortcut: "Bureau",
    btnShortcutTip: "Créer un raccourci sur le Bureau",
    btnOpenExt: "Ouvrir",
    btnRename: "Renommer",
    btnConfirm: "Valider",
    btnCancel: "Annuler",
    btnBackList: (n) => `← Retour (${n})`,
    btnSaveShortcut: "Enregistrer (Ctrl+S)",
    btnMdPreview: "Aperçu",
    btnMdEdit: "Éditer",
    btnForceOverwrite: "Écraser",
    btnReloadLatest: "Recharger",
    dirty: "● Non enregistré",
    conflictMsg: "⚠️ Fichier modifié sur le disque. Écraser ou recharger ?",
    emptyDir: "Dossier vide",
    upDir: "⬆ .. (Dossier parent)",
    copiedFlash: "✓ Copié",
    revealedFlash: "✓ Ouvert",
    launchedFlash: "✓ Lancé",
    shortcutFlash: "✓ Épinglé",
    savedStatus: (n) => `Enregistré : ${n}`,
    renamedStatus: (n) => `Renommé en : ${n}`,
    noExecTip: "Exécution bloquée par --no-exec",
    binaryFallback: "Édition intégrée indisponible. Utilisez Afficher ou Ouvrir.",
    defaultApp: "application par défaut",
    notepadApp: "éditeur de texte",
  },
  de: {
    ...BASE_EN,
    defaultTitle: "Datei-Werkbank",
    loading: "Dateien werden geladen…",
    empty: "Keine Dateien",
    items: (n) => `${n} ${n === 1 ? "Eintrag" : "Einträge"}`,
    readOnly: "Schreibgeschützt",
    noExec: "Kein Start",
    badgeMissing: "Fehlt",
    badgeFolder: "Ordner",
    badgeAudio: "Audio",
    badgeVideo: "Video",
    badgeImage: "Bild",
    badgeExec: "Starter",
    badgeCreated: "Neu",
    badgeModified: "Geändert",
    badgeFile: "Datei",
    btnBrowse: "Öffnen",
    btnPlay: "Abspielen",
    btnPreview: "Vorschau",
    btnRun: "Ausführen",
    btnEdit: "Bearbeiten",
    btnView: "Ansehen",
    btnEditSource: "Quelltext",
    btnOpenDir: "Ordner öffnen",
    btnRevealExplorer: "Im Explorer",
    btnRevealFinder: "Finder",
    btnRevealLinux: "Im Ordner",
    btnRevealShort: "Zeigen",
    btnRevealParent: "Übergeordnet",
    btnCopy: "Pfad kopieren",
    btnShortcut: "Desktop",
    btnShortcutTip: "Verknüpfung auf dem Desktop erstellen",
    btnOpenExt: "Öffnen",
    btnRename: "Umbenennen",
    btnConfirm: "Speichern",
    btnCancel: "Abbrechen",
    btnBackList: (n) => `← Zurück (${n})`,
    btnSaveShortcut: "Speichern (Ctrl+S)",
    btnMdPreview: "Vorschau",
    btnMdEdit: "Bearbeiten",
    btnForceOverwrite: "Überschreiben",
    btnReloadLatest: "Neu laden",
    dirty: "● Ungespeichert",
    conflictMsg: "⚠️ Datei extern geändert. Überschreiben oder neu laden?",
    emptyDir: "Leerer Ordner",
    upDir: "⬆ .. (Übergeordneter Ordner)",
    copiedFlash: "✓ Kopiert",
    revealedFlash: "✓ Geöffnet",
    launchedFlash: "✓ Gestartet",
    shortcutFlash: "✓ Angeheftet",
    savedStatus: (n) => `Gespeichert: ${n}`,
    renamedStatus: (n) => `Umbenannt in: ${n}`,
    noExecTip: "Ausführung durch --no-exec blockiert",
    binaryFallback: "Direktes Bearbeiten nicht verfügbar.",
    defaultApp: "Standard-App",
    notepadApp: "Texteditor",
  },
  pt: {
    ...BASE_EN,
    defaultTitle: "Bancada de Arquivos",
    loading: "Carregando arquivos…",
    empty: "Sem arquivos",
    items: (n) => `${n} ${n === 1 ? "item" : "itens"}`,
    readOnly: "Somente leitura",
    noExec: "Sem exec.",
    badgeMissing: "Ausente",
    badgeFolder: "Pasta",
    badgeAudio: "Áudio",
    badgeVideo: "Vídeo",
    badgeImage: "Imagem",
    badgeExec: "Atalho",
    badgeCreated: "Novo",
    badgeModified: "Modificado",
    badgeFile: "Arquivo",
    btnBrowse: "Explorar",
    btnPlay: "Reproduzir",
    btnPreview: "Prévia",
    btnRun: "Executar",
    btnEdit: "Editar",
    btnView: "Ver",
    btnEditSource: "Código",
    btnOpenDir: "Abrir pasta",
    btnRevealExplorer: "Mostrar",
    btnRevealFinder: "Finder",
    btnRevealLinux: "Mostrar",
    btnRevealShort: "Mostrar",
    btnRevealParent: "Pasta pai",
    btnCopy: "Copiar caminho",
    btnShortcut: "Desktop",
    btnShortcutTip: "Criar atalho na Área de Trabalho",
    btnOpenExt: "Abrir",
    btnRename: "Renomear",
    btnConfirm: "Salvar",
    btnCancel: "Cancelar",
    btnBackList: (n) => `← Voltar (${n})`,
    btnSaveShortcut: "Salvar (Ctrl+S)",
    btnMdPreview: "Prévia",
    btnMdEdit: "Editar",
    btnForceOverwrite: "Sobrescrever",
    btnReloadLatest: "Recarregar",
    dirty: "● Não salvo",
    conflictMsg: "⚠️ Arquivo alterado no disco. Sobrescrever ou recarregar?",
    emptyDir: "Pasta vazia",
    upDir: "⬆ .. (Pasta superior)",
    copiedFlash: "✓ Copiado",
    savedStatus: (n) => `Salvo: ${n}`,
    renamedStatus: (n) => `Renomeado para: ${n}`,
    noExecTip: "Execução bloqueada por --no-exec",
    binaryFallback: "Edição inline indisponível para este arquivo.",
    defaultApp: "app padrão",
    notepadApp: "editor de texto",
  },
  ru: {
    ...BASE_EN,
    defaultTitle: "Файловый верстак",
    loading: "Загрузка файлов…",
    empty: "Нет файлов",
    items: (n) => `${n} шт.`,
    readOnly: "Только чтение",
    noExec: "Без запуска",
    badgeMissing: "Нет",
    badgeFolder: "Папка",
    badgeAudio: "Аудио",
    badgeVideo: "Видео",
    badgeImage: "Изобр.",
    badgeExec: "Запуск",
    badgeCreated: "Новый",
    badgeModified: "Изменён",
    badgeFile: "Файл",
    btnBrowse: "Открыть",
    btnPlay: "Играть",
    btnPreview: "Просмотр",
    btnRun: "Запустить",
    btnEdit: "Правка",
    btnView: "Вид",
    btnEditSource: "Код",
    btnOpenDir: "Открыть папку",
    btnRevealExplorer: "Показать",
    btnRevealFinder: "Finder",
    btnRevealLinux: "Показать",
    btnRevealShort: "Папка",
    btnRevealParent: "Выше",
    btnCopy: "Копировать путь",
    btnShortcut: "Ярлык",
    btnShortcutTip: "Создать ярлык на рабочем столе",
    btnOpenExt: "Внешне",
    btnRename: "Переим.",
    btnConfirm: "Сохранить",
    btnCancel: "Отмена",
    btnBackList: (n) => `← Назад (${n})`,
    btnSaveShortcut: "Сохранить (Ctrl+S)",
    btnMdPreview: "Превью",
    btnMdEdit: "Код",
    btnForceOverwrite: "Перезаписать",
    btnReloadLatest: "Обновить",
    dirty: "● Не сохранено",
    conflictMsg: "⚠️ Файл изменён на диске. Перезаписать или обновить?",
    emptyDir: "Пустая папка",
    upDir: "⬆ .. (На уровень выше)",
    copiedFlash: "✓ Скопировано",
    savedStatus: (n) => `Сохранено: ${n}`,
    renamedStatus: (n) => `Переименовано: ${n}`,
    noExecTip: "Запуск заблокирован флагом --no-exec",
    binaryFallback: "Встроенное редактирование недоступно.",
    defaultApp: "приложение по умолчанию",
    notepadApp: "текстовый редактор",
  },
  it: {
    ...BASE_EN,
    defaultTitle: "Banco File",
    loading: "Caricamento file…",
    empty: "Nessun file",
    items: (n) => `${n} ${n === 1 ? "elemento" : "elementi"}`,
    readOnly: "Sola lettura",
    noExec: "No-exec",
    badgeMissing: "Assente",
    badgeFolder: "Cartella",
    badgeAudio: "Audio",
    badgeVideo: "Video",
    badgeImage: "Immagine",
    badgeExec: "Avviatore",
    badgeCreated: "Nuovo",
    badgeModified: "Modificato",
    badgeFile: "File",
    btnBrowse: "Esplora",
    btnPlay: "Riproduci",
    btnPreview: "Anteprima",
    btnRun: "Esegui",
    btnEdit: "Modifica",
    btnView: "Visualizza",
    btnEditSource: "Sorgente",
    btnOpenDir: "Apri cartella",
    btnRevealExplorer: "Mostra",
    btnRevealFinder: "Finder",
    btnRevealLinux: "Mostra",
    btnRevealShort: "Mostra",
    btnRevealParent: "Cartella padre",
    btnCopy: "Copia percorso",
    btnShortcut: "Desktop",
    btnShortcutTip: "Crea collegamento sul Desktop",
    btnOpenExt: "Apri",
    btnRename: "Rinomina",
    btnConfirm: "Salva",
    btnCancel: "Annulla",
    btnBackList: (n) => `← Indietro (${n})`,
    btnSaveShortcut: "Salva (Ctrl+S)",
    btnMdPreview: "Anteprima",
    btnMdEdit: "Modifica",
    btnForceOverwrite: "Sovrascrivi",
    btnReloadLatest: "Ricarica",
    dirty: "● Non salvato",
    conflictMsg: "⚠️ File modificato su disco. Sovrascrivere o ricaricare?",
    emptyDir: "Cartella vuota",
    upDir: "⬆ .. (Cartella superiore)",
    copiedFlash: "✓ Copiato",
    savedStatus: (n) => `Salvato: ${n}`,
    renamedStatus: (n) => `Rinominato in: ${n}`,
    noExecTip: "Esecuzione bloccata da --no-exec",
    binaryFallback: "Modifica inline non disponibile per questo file.",
    defaultApp: "app predefinita",
    notepadApp: "editor di testo",
  },
  ar: {
    ...BASE_EN,
    defaultTitle: "منصة الملفات",
    loading: "جارٍ تحميل الملفات…",
    empty: "لا توجد ملفات",
    items: (n) => `${n} عنصر`,
    readOnly: "للقراءة فقط",
    noExec: "بدون تشغيل",
    badgeMissing: "غير موجود",
    badgeFolder: "مجلد",
    badgeAudio: "صوت",
    badgeVideo: "فيديو",
    badgeImage: "صورة",
    badgeExec: "مشغّل",
    badgeCreated: "جديد",
    badgeModified: "معدّل",
    badgeFile: "ملف",
    btnBrowse: "تصفح",
    btnPlay: "تشغيل",
    btnPreview: "معاينة",
    btnRun: "تشغيل",
    btnEdit: "تعديل",
    btnView: "عرض",
    btnEditSource: "المصدر",
    btnOpenDir: "فتح المجلد",
    btnRevealExplorer: "إظهار",
    btnRevealFinder: "Finder",
    btnRevealLinux: "إظهار",
    btnRevealShort: "إظهار",
    btnRevealParent: "المجلد الأعلى",
    btnCopy: "نسخ المسار",
    btnShortcut: "سطح المكتب",
    btnShortcutTip: "إنشاء اختصار على سطح المكتب",
    btnOpenExt: "فتح",
    btnRename: "إعادة تسمية",
    btnConfirm: "حفظ",
    btnCancel: "إلغاء",
    btnBackList: (n) => `→ رجوع (${n})`,
    btnSaveShortcut: "حفظ (Ctrl+S)",
    btnMdPreview: "معاينة",
    btnMdEdit: "تعديل",
    btnForceOverwrite: "استبدال",
    btnReloadLatest: "إعادة تحميل",
    dirty: "● غير محفوظ",
    conflictMsg: "⚠️ تغيّر الملف على القرص. هل تريد الاستبدال أو إعادة التحميل؟",
    emptyDir: "مجلد فارغ",
    upDir: "⬆ .. (المجلد الأعلى)",
    copiedFlash: "✓ تم النسخ",
    revealedFlash: "✓ تم الفتح",
    launchedFlash: "✓ تم التشغيل",
    shortcutFlash: "✓ تم التثبيت",
    savedStatus: (n) => `تم الحفظ: ${n}`,
    renamedStatus: (n) => `أعيدت التسمية إلى: ${n}`,
    noExecTip: "تم حظر التشغيل بواسطة --no-exec",
    binaryFallback: "التعديل المباشر غير متاح لهذا الملف.",
    defaultApp: "التطبيق الافتراضي",
    notepadApp: "محرر النصوص",
  },
};

function detectInitialLang(hostLocale) {
  const raw = String(hostLocale || navigator.language || "en").toLowerCase().replace(/_/g, "-");
  if (raw === "zh-tw" || raw === "zh-hk" || raw === "zh-mo" || raw.startsWith("zh-hant")) return "zh-tw";
  if (raw.startsWith("zh")) return "zh";
  if (raw.startsWith("ja")) return "ja";
  if (raw.startsWith("ko")) return "ko";
  if (raw.startsWith("es")) return "es";
  if (raw.startsWith("fr")) return "fr";
  if (raw.startsWith("de")) return "de";
  if (raw.startsWith("pt")) return "pt";
  if (raw.startsWith("ru")) return "ru";
  if (raw.startsWith("it")) return "it";
  if (raw.startsWith("ar")) return "ar";
  return "en";
}

function isSafeDataUrl(url, expectedPrefix) {
  return typeof url === "string" && url.startsWith(expectedPrefix);
}

const state = {
  lang: detectInitialLang(),
  langManual: false,
  platform: "win32",
  fileManager: "explorer",
  title: "",
  hasVsCode: false,
  editorName: "VS Code",
  readOnly: false,
  noExec: false,
  items: [],
  renamingPath: null,
  focused: null,
  statusTimer: null,
};

const els = {
  cardHeader: document.getElementById("cardHeader"),
  cardTitle: document.getElementById("cardTitle"),
  cardCount: document.getElementById("cardCount"),
  policyPill: document.getElementById("policyPill"),
  langSelect: document.getElementById("langSelect"),
  statusBanner: document.getElementById("statusBanner"),
  statusText: document.getElementById("statusText"),
  itemList: document.getElementById("itemList"),
};

function t() {
  return I18N[state.lang] || I18N.en;
}

function revealLabel() {
  const dict = t();
  if (state.fileManager === "finder") return dict.btnRevealFinder;
  if (state.fileManager === "fileManager") return dict.btnRevealLinux;
  return dict.btnRevealExplorer;
}

function showStatus(msg, type = "info", sticky = false) {
  clearTimeout(state.statusTimer);
  els.statusText.textContent = msg;
  els.statusBanner.className = `status-banner ${type === "ok" ? "ok" : type === "err" ? "err" : ""}`;
  if (!sticky) {
    state.statusTimer = setTimeout(() => {
      els.statusBanner.classList.add("hidden");
    }, 3500);
  }
}

function flashButton(btn, tempText, ok = true) {
  if (!btn) return;
  const orig = btn.dataset.origText || btn.textContent;
  btn.dataset.origText = orig;
  btn.textContent = tempText;
  if (ok) btn.classList.add("ok-flash");
  setTimeout(() => {
    btn.textContent = orig;
    btn.classList.remove("ok-flash");
  }, 1400);
}

function formatSize(bytes) {
  if (bytes == null) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderSimpleMarkdown(mdText) {
  const lines = String(mdText || "").split(/\r?\n/);
  const html = [];
  let inCode = false;
  let inList = false;
  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };
  const inlineFmt = (s) => {
    let out = escapeHtml(s);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return out;
  };
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      closeList();
      if (!inCode) {
        html.push("<pre><code>");
        inCode = true;
      } else {
        html.push("</code></pre>");
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      html.push(escapeHtml(line) + "\n");
      continue;
    }
    const h3 = line.match(/^###\s+(.+)/);
    if (h3) { closeList(); html.push(`<h3>${inlineFmt(h3[1])}</h3>`); continue; }
    const h2 = line.match(/^##\s+(.+)/);
    if (h2) { closeList(); html.push(`<h2>${inlineFmt(h2[1])}</h2>`); continue; }
    const h1 = line.match(/^#\s+(.+)/);
    if (h1) { closeList(); html.push(`<h1>${inlineFmt(h1[1])}</h1>`); continue; }
    const li = line.match(/^\s*[-*]\s+(.+)/);
    if (li) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inlineFmt(li[1])}</li>`);
      continue;
    }
    closeList();
    if (line.trim() === "") html.push("<div style='height:5px'></div>");
    else html.push(`<p>${inlineFmt(line)}</p>`);
  }
  closeList();
  if (inCode) html.push("</code></pre>");
  return html.join("\n");
}

function getToolData(res) {
  if (!res) return null;
  if (res.structuredContent) return res.structuredContent;
  try {
    const text = res.content?.find((c) => c.type === "text")?.text;
    if (text && text.trim().startsWith("{")) return JSON.parse(text);
  } catch {}
  return null;
}

async function callAppTool(name, args = {}) {
  const res = await app.callServerTool({ name, arguments: args });
  if (res?.isError) {
    const errText = res.content?.map((c) => c.text).join(" ") || "Error";
    throw new Error(errText);
  }
  return getToolData(res);
}

function actionLabel(item) {
  const dict = t();
  if (item.kind === "missing") return { text: dict.badgeMissing, cls: "missing" };
  if (item.kind === "directory" || item.action === "folder") return { text: dict.badgeFolder, cls: "folder" };
  if (item.fileType === "audio") return { text: dict.badgeAudio, cls: "media" };
  if (item.fileType === "video") return { text: dict.badgeVideo, cls: "media" };
  if (item.fileType === "image") return { text: dict.badgeImage, cls: "media" };
  if (item.isExecutable) return { text: dict.badgeExec, cls: "exec" };
  if (item.action === "created") return { text: dict.badgeCreated, cls: "created" };
  if (item.action === "modified") return { text: dict.badgeModified, cls: "modified" };
  return { text: dict.badgeFile, cls: "" };
}

async function copyTextReliable(text, btn) {
  const dict = t();
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      flashButton(btn, dict.copiedFlash);
      showStatus(dict.copiedStatus(text), "ok");
      return;
    }
  } catch {}

  try {
    if (btn) btn.disabled = true;
    await callAppTool("app_copy_to_clipboard", { text });
    flashButton(btn, dict.copiedFlash);
    showStatus(dict.copiedSysStatus(text), "ok");
  } catch (err) {
    showStatus(dict.copyFail(err.message), "err", true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function revealPath(targetPath, btn, openInsideIfDir = false) {
  const dict = t();
  try {
    if (btn) btn.disabled = true;
    const data = await callAppTool("app_reveal_in_explorer", { path: targetPath, openInsideIfDir });
    flashButton(btn, dict.revealedFlash);
    showStatus(data?.note || dict.revealedStatus(targetPath), "ok", Boolean(data?.note));
  } catch (err) {
    showStatus(dict.revealFail(err.message), "err", true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function openExternal(targetPath, mode, btn) {
  const dict = t();
  try {
    if (btn) btn.disabled = true;
    const data = await callAppTool("app_open_external", { path: targetPath, mode });
    flashButton(btn, dict.launchedFlash);
    const effectiveMode = data?.mode || mode;
    const label =
      effectiveMode === "vscode"
        ? data?.editorName || state.editorName || "VS Code"
        : effectiveMode === "notepad"
          ? dict.notepadApp
          : dict.defaultApp;
    showStatus(data?.note || dict.launchedStatus(label, targetPath), "ok");
  } catch (err) {
    showStatus(dict.openFail(err.message), "err", true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function createDesktopShortcut(item, btn) {
  const dict = t();
  try {
    if (btn) btn.disabled = true;
    const data = await callAppTool("app_create_desktop_shortcut", { path: item.path });
    flashButton(btn, dict.shortcutFlash);
    showStatus(dict.shortcutStatus(data?.shortcutPath || item.name), "ok");
  } catch (err) {
    showStatus(dict.shortcutFail(err.message), "err", true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function openInFocus(ownerPath, targetPath, btn = null) {
  const dict = t();
  try {
    if (btn) btn.disabled = true;
    showStatus(dict.loadingPath(targetPath), "info");
    const data = await callAppTool("app_open_path", { path: targetPath });
    const entry = data?.entry;
    if (!entry) return;
    if (typeof data.hasVsCode === "boolean") state.hasVsCode = data.hasVsCode;
    if (data.editorName) state.editorName = data.editorName;
    if (typeof data.readOnly === "boolean") state.readOnly = data.readOnly;
    if (typeof data.noExec === "boolean") state.noExec = data.noExec;
    state.focused = {
      ownerPath,
      entry,
      draftContent: entry.fileType === "text" ? (entry.content ?? "") : "",
      savedContent: entry.fileType === "text" ? (entry.content ?? "") : "",
      dirty: false,
      mdPreview: false,
      conflict: false,
    };
    els.statusBanner.classList.add("hidden");
    render();
  } catch (err) {
    showStatus(dict.loadFail(err.message), "err", true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function saveFocused(force = false) {
  const dict = t();
  const exp = state.focused;
  if (!exp || exp.entry.fileType !== "text" || state.readOnly) return;
  try {
    const data = await callAppTool("app_save_file", {
      path: exp.entry.path,
      content: exp.draftContent,
      expectedMtimeMs: exp.entry.mtimeMs,
      force,
    });
    if (data?.conflict) {
      exp.conflict = true;
      render();
      showStatus(dict.conflictMsg, "err", true);
      return;
    }
    exp.conflict = false;
    exp.entry.mtimeMs = data.mtimeMs;
    exp.entry.size = data.size;
    exp.savedContent = exp.draftContent;
    exp.dirty = false;
    render();
    showStatus(dict.savedStatus(exp.entry.name), "ok");
  } catch (err) {
    showStatus(dict.saveFail(err.message), "err", true);
  }
}

async function doRename(item, newName) {
  const dict = t();
  const trimmed = newName.trim();
  if (!trimmed || trimmed === item.name) {
    state.renamingPath = null;
    render();
    return;
  }
  try {
    const data = await callAppTool("app_rename_file", { path: item.path, newName: trimmed });
    const updated = data?.entry;
    if (updated) {
      const idx = state.items.findIndex((x) => x.path === item.path);
      if (idx >= 0) state.items[idx] = { ...state.items[idx], ...updated };
    }
    state.renamingPath = null;
    render();
    showStatus(dict.renamedStatus(trimmed), "ok");
  } catch (err) {
    showStatus(dict.renameFail(err.message), "err", true);
  }
}

function buildFocusedView(exp) {
  const dict = t();
  const entry = exp.entry;
  const execBlocked = state.readOnly || state.noExec;
  const shell = document.createElement("div");
  shell.className = "focus-shell";

  const bar = document.createElement("div");
  bar.className = "drawer-bar";

  const backListBtn = document.createElement("button");
  backListBtn.textContent = dict.btnBackList(state.items.length);
  backListBtn.addEventListener("click", () => {
    state.focused = null;
    render();
  });

  const title = document.createElement("div");
  title.className = "drawer-title";
  title.textContent = entry.path;
  if (exp.dirty && !state.readOnly) {
    const dt = document.createElement("span");
    dt.className = "dirty-tag";
    dt.textContent = dict.dirty;
    title.appendChild(dt);
  }

  const barBtns = document.createElement("div");
  barBtns.className = "row-actions";

  if (entry.kind === "file" && entry.fileType === "text") {
    if (!state.readOnly) {
      const saveBtn = document.createElement("button");
      saveBtn.className = "primary";
      saveBtn.textContent = dict.btnSaveShortcut;
      saveBtn.disabled = !exp.dirty;
      saveBtn.addEventListener("click", () => saveFocused(false));
      barBtns.appendChild(saveBtn);
    }

    if (/\.(md|markdown)$/i.test(entry.name || "")) {
      const mdBtn = document.createElement("button");
      mdBtn.textContent = exp.mdPreview ? dict.btnMdEdit : dict.btnMdPreview;
      mdBtn.addEventListener("click", () => {
        exp.mdPreview = !exp.mdPreview;
        render();
      });
      barBtns.appendChild(mdBtn);
    }
  }

  const locBtn = document.createElement("button");
  locBtn.textContent = revealLabel();
  locBtn.addEventListener("click", () => revealPath(entry.path, locBtn, entry.kind === "directory"));
  barBtns.appendChild(locBtn);

  const copyBtn = document.createElement("button");
  copyBtn.textContent = dict.btnCopy;
  copyBtn.addEventListener("click", () => copyTextReliable(entry.path, copyBtn));
  barBtns.appendChild(copyBtn);

  if (!(entry.isExecutable && execBlocked)) {
    const extBtn = document.createElement("button");
    extBtn.textContent = entry.isExecutable ? dict.btnRun : dict.btnOpenExt;
    extBtn.addEventListener("click", () => openExternal(entry.path, "default", extBtn));
    barBtns.appendChild(extBtn);
  }

  bar.append(backListBtn, title, barBtns);
  shell.appendChild(bar);

  if (exp.conflict && !state.readOnly) {
    const cBar = document.createElement("div");
    cBar.className = "conflict-strip";
    const span = document.createElement("span");
    span.textContent = dict.conflictMsg;
    const forceBtn = document.createElement("button");
    forceBtn.className = "danger";
    forceBtn.textContent = dict.btnForceOverwrite;
    forceBtn.addEventListener("click", () => saveFocused(true));
    const reloadBtn = document.createElement("button");
    reloadBtn.textContent = dict.btnReloadLatest;
    reloadBtn.addEventListener("click", () => openInFocus(exp.ownerPath, entry.path));
    cBar.append(span, forceBtn, reloadBtn);
    shell.appendChild(cBar);
  }

  if (entry.kind === "directory") {
    const list = document.createElement("div");
    list.className = "dir-list";
    if (entry.parentDir && entry.parentDir !== entry.path) {
      const up = document.createElement("div");
      up.className = "dir-entry";
      const upSpan = document.createElement("span");
      upSpan.className = "dir-entry-name";
      upSpan.textContent = dict.upDir;
      up.appendChild(upSpan);
      up.addEventListener("click", () => openInFocus(exp.ownerPath, entry.parentDir));
      list.appendChild(up);
    }
    for (const sub of entry.entries || []) {
      const row = document.createElement("div");
      row.className = "dir-entry";
      const icon = sub.kind === "directory" ? "📁" : "📄";
      const meta = sub.kind === "directory" ? dict.badgeFolder : formatSize(sub.size);
      const nameSpan = document.createElement("span");
      nameSpan.className = "dir-entry-name";
      nameSpan.textContent = `${icon} ${sub.name}`;
      nameSpan.addEventListener("click", () => openInFocus(exp.ownerPath, sub.path));

      const subBtns = document.createElement("div");
      subBtns.className = "row-actions";
      const metaSpan = document.createElement("span");
      metaSpan.className = "dir-entry-meta";
      metaSpan.textContent = meta;
      const sLoc = document.createElement("button");
      sLoc.textContent = dict.btnRevealShort;
      sLoc.addEventListener("click", (e) => {
        e.stopPropagation();
        revealPath(sub.path, sLoc, false);
      });
      subBtns.append(metaSpan, sLoc);
      if (!(sub.isExecutable && execBlocked)) {
        const sOpen = document.createElement("button");
        sOpen.textContent = dict.btnOpenExt;
        sOpen.addEventListener("click", (e) => {
          e.stopPropagation();
          openExternal(sub.path, "default", sOpen);
        });
        subBtns.appendChild(sOpen);
      }

      row.append(nameSpan, subBtns);
      list.appendChild(row);
    }
    if ((entry.entries || []).length === 0) {
      const nb = document.createElement("div");
      nb.className = "note-box";
      nb.textContent = dict.emptyDir;
      list.appendChild(nb);
    }
    shell.appendChild(list);
  } else if (entry.kind === "file" && entry.fileType === "text") {
    if (exp.mdPreview) {
      const prev = document.createElement("div");
      prev.className = "md-preview";
      prev.innerHTML = renderSimpleMarkdown(exp.draftContent);
      shell.appendChild(prev);
    } else {
      const ta = document.createElement("textarea");
      ta.className = "editor";
      ta.spellcheck = false;
      ta.readOnly = state.readOnly;
      ta.value = exp.draftContent;
      if (!state.readOnly) {
        ta.addEventListener("input", () => {
          exp.draftContent = ta.value;
          const nextDirty = exp.draftContent !== exp.savedContent;
          if (nextDirty !== exp.dirty) {
            exp.dirty = nextDirty;
            const saveBtn = barBtns.querySelector("button.primary");
            if (saveBtn) saveBtn.disabled = !exp.dirty;
            let dt = title.querySelector(".dirty-tag");
            if (exp.dirty && !dt) {
              dt = document.createElement("span");
              dt.className = "dirty-tag";
              dt.textContent = dict.dirty;
              title.appendChild(dt);
            } else if (!exp.dirty && dt) {
              dt.remove();
            }
          }
        });
        ta.addEventListener("keydown", (e) => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
            e.preventDefault();
            saveFocused(false);
          } else if (e.key === "Tab") {
            e.preventDefault();
            const s = ta.selectionStart;
            const end = ta.selectionEnd;
            ta.setRangeText("  ", s, end, "end");
            exp.draftContent = ta.value;
            exp.dirty = exp.draftContent !== exp.savedContent;
            const saveBtn = barBtns.querySelector("button.primary");
            if (saveBtn) saveBtn.disabled = !exp.dirty;
          }
        });
      }
      shell.appendChild(ta);
    }
  } else if (entry.kind === "file" && entry.fileType === "image") {
    const box = document.createElement("div");
    box.className = "media-box";
    if (isSafeDataUrl(entry.dataUrl, "data:image/")) {
      const img = document.createElement("img");
      img.src = entry.dataUrl;
      img.alt = entry.name;
      box.appendChild(img);
    } else {
      box.textContent = entry.note || dict.binaryFallback;
    }
    shell.appendChild(box);
  } else if (entry.kind === "file" && entry.fileType === "audio") {
    const box = document.createElement("div");
    box.className = "media-box";
    if (isSafeDataUrl(entry.dataUrl, "data:audio/")) {
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.src = entry.dataUrl;
      box.appendChild(audio);
    } else {
      box.textContent = entry.note || dict.binaryFallback;
    }
    shell.appendChild(box);
  } else if (entry.kind === "file" && entry.fileType === "video") {
    const box = document.createElement("div");
    box.className = "media-box";
    if (isSafeDataUrl(entry.dataUrl, "data:video/")) {
      const video = document.createElement("video");
      video.controls = true;
      video.src = entry.dataUrl;
      box.appendChild(video);
    } else {
      box.textContent = entry.note || dict.binaryFallback;
    }
    shell.appendChild(box);
  } else {
    const nb = document.createElement("div");
    nb.className = "note-box";
    nb.textContent = entry.note || dict.binaryFallback;
    shell.appendChild(nb);
  }

  return shell;
}

function renderHeader() {
  const dict = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  els.cardTitle.textContent = state.title || dict.defaultTitle;
  els.langSelect.value = I18N[state.lang] ? state.lang : "en";
  if (state.items.length > 0) {
    els.cardCount.textContent = dict.items(state.items.length);
    els.cardCount.classList.remove("hidden");
  } else {
    els.cardCount.classList.add("hidden");
  }
  const policies = [];
  if (state.readOnly) policies.push(dict.readOnly);
  if (state.noExec) policies.push(dict.noExec);
  if (policies.length > 0) {
    els.policyPill.textContent = policies.join(" · ");
    els.policyPill.classList.remove("hidden");
  } else {
    els.policyPill.classList.add("hidden");
  }
}

function render() {
  const dict = t();
  const execBlocked = state.readOnly || state.noExec;
  renderHeader();
  els.itemList.innerHTML = "";

  if (state.focused) {
    els.itemList.appendChild(buildFocusedView(state.focused));
    return;
  }

  if (state.items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "note-box";
    empty.textContent = dict.empty;
    els.itemList.appendChild(empty);
    return;
  }

  for (const item of state.items) {
    const row = document.createElement("div");
    row.className = "file-row";

    const main = document.createElement("div");
    main.className = "row-main";

    const info = document.createElement("div");
    info.className = "row-info";

    const titleLine = document.createElement("div");
    titleLine.className = "row-title";

    const b = actionLabel(item);
    const badge = document.createElement("span");
    badge.className = `badge ${b.cls}`;
    badge.textContent = b.text;

    const nameEl = document.createElement("span");
    nameEl.className = "file-name";
    nameEl.textContent = item.name;
    if (item.kind !== "missing") {
      nameEl.addEventListener("click", () => openInFocus(item.path, item.path));
    }

    titleLine.append(badge, nameEl);
    if (item.size != null && item.kind === "file") {
      const sp = document.createElement("span");
      sp.className = "size-pill";
      sp.textContent = formatSize(item.size);
      titleLine.appendChild(sp);
    }
    info.appendChild(titleLine);

    if (item.summary) {
      const sum = document.createElement("div");
      sum.className = "file-summary";
      sum.textContent = item.summary;
      info.appendChild(sum);
    }

    const pathEl = document.createElement("div");
    pathEl.className = "file-path";
    pathEl.textContent = item.path;
    info.appendChild(pathEl);

    const actions = document.createElement("div");
    actions.className = "row-actions";

    if (item.kind !== "missing") {
      const primaryBtn = document.createElement("button");
      primaryBtn.className = "primary";
      if (item.kind === "directory") {
        primaryBtn.textContent = dict.btnBrowse;
        primaryBtn.addEventListener("click", () => openInFocus(item.path, item.path, primaryBtn));
      } else if (item.fileType === "audio" || item.fileType === "video") {
        primaryBtn.textContent = dict.btnPlay;
        primaryBtn.addEventListener("click", () => openInFocus(item.path, item.path, primaryBtn));
      } else if (item.fileType === "image") {
        primaryBtn.textContent = dict.btnPreview;
        primaryBtn.addEventListener("click", () => openInFocus(item.path, item.path, primaryBtn));
      } else if (item.isExecutable && !execBlocked) {
        primaryBtn.textContent = dict.btnRun;
        primaryBtn.addEventListener("click", () => openExternal(item.path, "default", primaryBtn));
      } else if (item.isExecutable && execBlocked) {
        primaryBtn.textContent = item.fileType === "text" ? dict.btnEditSource : dict.btnRun;
        if (item.fileType === "text") {
          primaryBtn.addEventListener("click", () => openInFocus(item.path, item.path, primaryBtn));
        } else {
          primaryBtn.disabled = true;
          primaryBtn.title = dict.noExecTip;
        }
      } else {
        primaryBtn.textContent = state.readOnly ? dict.btnView : dict.btnEdit;
        primaryBtn.addEventListener("click", () => openInFocus(item.path, item.path, primaryBtn));
      }
      actions.appendChild(primaryBtn);

      const locBtn = document.createElement("button");
      locBtn.textContent = item.kind === "directory" ? dict.btnOpenDir : revealLabel();
      locBtn.addEventListener("click", () => revealPath(item.path, locBtn, item.kind === "directory"));
      actions.appendChild(locBtn);

      const copyBtn = document.createElement("button");
      copyBtn.textContent = dict.btnCopy;
      copyBtn.addEventListener("click", () => copyTextReliable(item.path, copyBtn));
      actions.appendChild(copyBtn);

      if (!state.readOnly && (item.kind === "directory" || item.isExecutable)) {
        const deskBtn = document.createElement("button");
        deskBtn.textContent = dict.btnShortcut;
        deskBtn.title = dict.btnShortcutTip;
        deskBtn.addEventListener("click", () => createDesktopShortcut(item, deskBtn));
        actions.appendChild(deskBtn);
      }

      if (item.isExecutable && item.fileType === "text" && !execBlocked) {
        const editScriptBtn = document.createElement("button");
        editScriptBtn.textContent = dict.btnEditSource;
        editScriptBtn.addEventListener("click", () => openInFocus(item.path, item.path, editScriptBtn));
        actions.appendChild(editScriptBtn);
      } else if (!item.isExecutable) {
        const extBtn = document.createElement("button");
        const useEditor = state.hasVsCode && item.fileType === "text";
        extBtn.textContent = useEditor ? state.editorName || "VS Code" : dict.btnOpenExt;
        const mode = useEditor ? "vscode" : "default";
        extBtn.addEventListener("click", () => openExternal(item.path, mode, extBtn));
        actions.appendChild(extBtn);
      }

      if (!state.readOnly) {
        const renBtn = document.createElement("button");
        renBtn.textContent = dict.btnRename;
        renBtn.addEventListener("click", () => {
          state.renamingPath = state.renamingPath === item.path ? null : item.path;
          render();
        });
        actions.appendChild(renBtn);
      }
    } else {
      const locBtn = document.createElement("button");
      locBtn.textContent = dict.btnRevealParent;
      locBtn.addEventListener("click", () => revealPath(item.path, locBtn, false));
      actions.appendChild(locBtn);
    }

    main.append(info, actions);
    row.appendChild(main);

    if (!state.readOnly && state.renamingPath === item.path) {
      const rBox = document.createElement("div");
      rBox.className = "rename-box";
      const inp = document.createElement("input");
      inp.value = item.name;
      const okBtn = document.createElement("button");
      okBtn.className = "primary";
      okBtn.textContent = dict.btnConfirm;
      okBtn.addEventListener("click", () => doRename(item, inp.value));
      const cancelBtn = document.createElement("button");
      cancelBtn.textContent = dict.btnCancel;
      cancelBtn.addEventListener("click", () => {
        state.renamingPath = null;
        render();
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") doRename(item, inp.value);
        if (e.key === "Escape") {
          state.renamingPath = null;
          render();
        }
      });
      rBox.append(inp, okBtn, cancelBtn);
      row.appendChild(rBox);
      queueMicrotask(() => {
        inp.focus();
        inp.select();
      });
    }

    els.itemList.appendChild(row);
  }
}

function applyTheme(theme) {
  const mode = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", mode);
  applyDocumentTheme(mode);
}

els.langSelect.addEventListener("change", () => {
  state.lang = I18N[els.langSelect.value] ? els.langSelect.value : "en";
  state.langManual = true;
  render();
});

app.ontoolinput = ({ arguments: args }) => {
  if (args?.title) {
    state.title = args.title;
    renderHeader();
  }
};

app.ontoolresult = async (result) => {
  const data = getToolData(result);
  if (!data) return;
  if (data.defaultLang && data.defaultLang !== "auto" && I18N[data.defaultLang]) {
    if (!state.langManual) state.lang = data.defaultLang;
  }
  if (data.platform) state.platform = data.platform;
  if (data.fileManager) state.fileManager = data.fileManager;
  state.title = data.title || "";
  state.hasVsCode = Boolean(data.hasVsCode);
  state.editorName = data.editorName || "VS Code";
  state.readOnly = Boolean(data.readOnly);
  state.noExec = Boolean(data.noExec);
  state.items = Array.isArray(data.items) ? data.items : [];
  state.focused = null;
  state.renamingPath = null;
  render();

  if (data.expandFirst && state.items[0] && state.items[0].kind !== "missing") {
    await openInFocus(state.items[0].path, state.items[0].path);
  }
};

app.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) applyTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx?.locale && !state.langManual) {
    state.lang = detectInitialLang(ctx.locale);
    render();
  }
};

async function init() {
  renderHeader();
  await app.connect();
  const ctx = app.getHostContext();
  if (ctx?.theme) applyTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx?.locale && !state.langManual) {
    state.lang = detectInitialLang(ctx.locale);
    renderHeader();
  }
}

init().catch((err) => {
  const box = document.createElement("div");
  box.className = "note-box";
  box.textContent = t().initFail(err?.message || err);
  els.itemList.innerHTML = "";
  els.itemList.appendChild(box);
});

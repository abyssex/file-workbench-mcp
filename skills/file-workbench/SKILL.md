---
name: file-workbench
description: Present key local deliverables (created/modified files, scripts, images, audio, video, or target folders) as compact interactive inline file cards using the file-workbench-mcp server's open_file_workbench tool.
---

# File Workbench Skill

When your response delivers **local files or directories that the user actually needs to open, edit, play, run, rename, or locate**, invoke `open_file_workbench` to render an interactive card inline in the conversation.

## Invocation Guidelines

1. **Be selective**: Only include primary deliverables the user will immediately act on (final artifacts, edited configs, launchers, media outputs, or the target folder). Do not spam cards with internal intermediate reads or minor fragments.
2. **Provide concise summaries**: Pass objects with `path` (absolute path), `summary` (one short sentence explaining what the item is for, matching the user's language), and `action` (`created` | `modified` | `mentioned` | `folder`).
3. **Skip on pure Q&A**: Do not call `open_file_workbench` for purely informational answers unless referencing a key local file the user wants to inspect or open.
4. **CLI / text-only clients**: If the host does not render MCP Apps UI, `open_file_workbench` automatically returns clean Markdown cards. You may also call `reveal_in_file_manager` when the user explicitly asks to locate a file on disk.

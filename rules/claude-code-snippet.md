## File Workbench (`file-workbench-mcp`)

When you create, modify, or deliver key local files/directories for the user to inspect or open:
- Call `open_file_workbench` with concise `{ path, summary, action }` entries (it returns clean Markdown cards in CLI clients).
- When the user asks to locate or highlight a file on disk, call `reveal_in_file_manager`.
- Only include primary deliverables; avoid spamming intermediate reads.

#!/usr/bin/env bash
# NOTES.md lists only what is still open across tasks, one line per item. Progress on a task
# belongs in its pull request, what changed in CHANGELOG.md, lasting rules in CLAUDE.md.
# Usage: check-notes.sh [file] (default: NOTES.md)
set -euo pipefail

file="${1:-NOTES.md}"
max_lines=100

if [ ! -f "$file" ]; then
  echo "$file is missing: keep it, even with an empty Open list." >&2
  exit 1
fi

failed=0
lines=$(wc -l < "$file" | tr -d ' ')
if [ "$lines" -gt "$max_lines" ]; then
  echo "$file has $lines lines (limit $max_lines): delete what is done, move the rest to its home (see CLAUDE.md, Workflow)." >&2
  failed=1
fi
if grep -niE '^#+ .*session handoff' "$file" >&2; then
  echo "$file has a session handoff section: describe the task in its pull request instead." >&2
  failed=1
fi
if [ "$failed" -eq 0 ]; then echo "$file: $lines lines, ok"; fi
exit "$failed"

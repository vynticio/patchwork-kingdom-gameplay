#!/usr/bin/env bash
# PostToolUse hook: run tsc after TypeScript edits.
# Exit 2 feeds stderr back to Claude so the error is fixed immediately.
input=$(cat)
file=$(printf '%s' "$input" | node -e "
let d='';
process.stdin.on('data',c=>d+=c).on('end',()=>{
  try { const j = JSON.parse(d); process.stdout.write(j.tool_input?.file_path || ''); }
  catch {}
});")

case "$file" in
  *.ts|*.tsx) ;;
  *) exit 0 ;;
esac

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
# Worktrees without their own bun install can't type-check; skip quietly.
[ -d node_modules ] || exit 0

if ! errors=$(bunx tsc --noEmit 2>&1); then
  printf '%s\n' "$errors" | head -40 >&2
  exit 2
fi
exit 0

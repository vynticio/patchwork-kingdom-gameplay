# Usage-Report Recommendations Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Codify the actionable recommendations from the Claude Code usage-insights report (`~/.claude/usage-data/report-2026-07-16-144745.html`, 55 sessions, 2026-05-21 → 2026-07-15) into the user's global and project-level Claude Code configuration.

**Architecture:** Cross-project behavior rules go into `~/.claude/CLAUDE.md` (global, not a git repo — no commits there). A reusable safe-deploy checklist becomes a global skill at `~/.claude/skills/deploy-verified/`. Project-specific automation (TypeScript type-check hook, wedged-HMR guidance) lives in the patchwork-kingdom repo (`.claude/settings.json`, `.claude/hooks/`, `CLAUDE.md`) and is committed on this worktree's branch.

**Tech Stack:** Claude Code settings hooks (PostToolUse), bash, `bunx tsc --noEmit`, markdown SKILL.md files.

---

## What the report recommended, and how each item maps to a task

| Report recommendation | Disposition |
|---|---|
| CLAUDE.md: "use bun, never npm" | Already in patchwork-kingdom `CLAUDE.md`. Generalized into a global lockfile-detection rule (Task 1) since the user works across many projects. |
| CLAUDE.md: incremental deploys, pause before destructive ops | Task 1 (global). |
| CLAUDE.md: worktree/branch discipline, no new subagent when one should resume, no branch deletion without confirmation | Task 1 (global). |
| CLAUDE.md: TDD plan → per-task execution → visual verification | **Skipped** — already codified by the superpowers plugin skills (`writing-plans`, `executing-plans`, `verification-before-completion`) which are enabled globally. |
| CLAUDE.md: Vercel CLI can create empty-valued env vars; verify values before claiming a fix | Task 1 (global) + baked into the deploy skill (Task 2). |
| Custom skill: verified Vercel deploy | Task 2 (global skill `deploy-verified`). |
| Hook: `ruff check --fix . && tsc --noEmit` on every Edit (global) | **Adapted, not adopted verbatim.** A global hook would fail in every non-TypeScript project, and `ruff` is irrelevant to this repo. Instead: a project-level PostToolUse hook scoped to `.ts`/`.tsx` edits (Task 3). |
| Hook: auto-restart preview/HMR after subagent edits | **Adapted.** Auto-restarting a dev server from a hook is fragile (no reliable handle on the vite process). Instead: a CLAUDE.md rule to restart the preview server before diagnosing rendering bugs (Task 4). |
| MCP: GitHub server | **Already done** — `github@claude-plugins-official` plugin is enabled in `~/.claude/settings.json` and provides the GitHub MCP server. Task 5 verifies only. |
| Checkpointed tasks to survive token/usage-limit interruptions | Task 1 (global rule). |

---

### Task 1: Global workflow rules in `~/.claude/CLAUDE.md`

**Files:**
- Modify: `~/.claude/CLAUDE.md` (currently contains only the graphify section — append below it)

`~/.claude` is **not** a git repository. There is no commit step; verification is by reading the file back.

**Step 1: Read the current file**

Run: `cat ~/.claude/CLAUDE.md`
Expected: only the `# graphify` section. If more content exists, append after it anyway — do not overwrite existing content.

**Step 2: Append the workflow-rules section**

Append exactly this block to the end of `~/.claude/CLAUDE.md` (Edit tool, appending after the existing content):

```markdown

# Workflow rules (from usage insights, 2026-07-16)

## Package manager
Detect the package manager from the lockfile before running any package command
(`bun.lockb`/`bun.lock` → bun, `pnpm-lock.yaml` → pnpm, `yarn.lock` → yarn,
`package-lock.json` → npm). Never default to npm.

## Destructive and long-running operations
Keep investigations and deploys focused and incremental. Pause for explicit
confirmation before: production deploys, force-pushes, branch deletion,
`terraform apply`, or any operation that is hard to reverse.

## Git worktrees
Before the first edit in any session involving worktrees, state the absolute
path of the target worktree and confirm it matches the user's intent. Resume
an existing subagent instead of dispatching a new one when the existing one
owns the relevant context. Never delete branches without explicit confirmation.

## Deployment claims require evidence
Never claim a deploy or 403/auth issue is fixed without verifying it live
(curl the URL, expect the intended status). The Vercel CLI can create
empty-valued env vars — verify actual values are non-empty (e.g.
`vercel env pull` and inspect) before concluding env vars are configured.

## Long pipelines checkpoint
For multi-task pipelines, commit after each completed task with a one-line
status summary, so a token-limit or usage-limit interruption never loses work.
```

**Step 3: Verify the append**

Run: `grep -c "Workflow rules (from usage insights" ~/.claude/CLAUDE.md && grep -c "graphify" ~/.claude/CLAUDE.md`
Expected: `1` on both lines (new section present, existing section intact).

---

### Task 2: Global `deploy-verified` skill

**Files:**
- Create: `~/.claude/skills/deploy-verified/SKILL.md`

**Step 1: Confirm the skill doesn't already exist**

Run: `ls ~/.claude/skills/deploy-verified 2>/dev/null || echo "absent"`
Expected: `absent`

**Step 2: Write the skill file**

Create `~/.claude/skills/deploy-verified/SKILL.md` with exactly:

```markdown
---
name: deploy-verified
description: Safe Vercel deploy with pre-flight checks and live verification. Use whenever deploying to Vercel or when the user says "deploy", "ship it", or "push to prod" for a Vercel-hosted project. Never report a deploy as successful without the live-URL check in this skill.
---

# Verified Vercel Deploy

A deploy is not done when the CLI exits 0. It is done when the live URL
responds correctly. Follow every step; do not skip verification.

## Pre-flight (before deploying anything)

1. **Confirm the target.** Run `vercel project ls` or read `.vercel/project.json`
   and state the project name and scope to the user. If there is any ambiguity
   about which project or which git branch is being deployed, stop and ask.
2. **Build locally.** Run the project's build command (respect the lockfile's
   package manager). A local build failure aborts the deploy.
3. **Verify env vars have values.** The Vercel CLI can create env vars with
   empty string values. Run `vercel env ls` for the target environment, and for
   any credential the deploy depends on, pull and confirm the value is
   non-empty (`vercel env pull /tmp/deploy-env-check --environment=production`
   then check the relevant keys; delete the temp file afterwards). An empty
   credential is a blocker — report it, do not deploy around it.

## Deploy

4. Ask for confirmation before a production deploy (`vercel --prod`). Preview
   deploys may proceed without confirmation.
5. Run the deploy and capture the deployment URL from the output.

## Verify (mandatory before claiming success)

6. `curl -s -o /dev/null -w "%{http_code}" <deployment-url>` — expect `200`
   (or the app's known-correct status). A `401`/`403` on a Vercel URL may be
   project-level deployment protection — check the production alias domain too
   before diagnosing app auth.
7. If the app has a health endpoint or a known page, fetch it and confirm the
   body is the app, not a Vercel error page.
8. Only after steps 6–7 pass, report success — include the URL and the
   observed status code as evidence.

## If verification fails

Do not iterate blindly on env-var names or redeploys. Diagnose root cause
first (deployment logs via `vercel inspect --logs`, then env values, then
project settings), state the diagnosis, and propose one targeted fix.
```

**Step 3: Verify frontmatter and content**

Run: `head -5 ~/.claude/skills/deploy-verified/SKILL.md`
Expected: `---`, `name: deploy-verified`, a `description:` line, `---`.

Run: `grep -c "curl -s -o /dev/null" ~/.claude/skills/deploy-verified/SKILL.md`
Expected: `1`

---

### Task 3: Project PostToolUse type-check hook (patchwork-kingdom)

Catches type errors at edit time instead of at `bun run build` time — the report counted 15 buggy-code friction events. Scoped to this repo and to `.ts`/`.tsx` files only; a global hook was deliberately rejected (see mapping table).

**Files:**
- Create: `.claude/hooks/typecheck.sh` (repo-relative; this worktree)
- Create: `.claude/settings.json` (repo-relative — the shared, checked-in settings file; only `settings.local.json` exists today, and it must not be touched)

**Step 1: Write the hook script**

Create `.claude/hooks/typecheck.sh`:

```bash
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
```

**Step 2: Make it executable**

Run: `chmod +x .claude/hooks/typecheck.sh`

**Step 3: Test — non-TS file is a fast no-op (failing-test baseline)**

Run:
```bash
echo '{"tool_input":{"file_path":"/tmp/readme.md"}}' | .claude/hooks/typecheck.sh; echo "exit=$?"
```
Expected: `exit=0`, instant (no tsc run).

**Step 4: Test — a real type error is caught**

Create `src/__hooktest__.ts` containing exactly:
```typescript
const x: number = 'not a number'
export default x
```

Run:
```bash
echo "{\"tool_input\":{\"file_path\":\"$PWD/src/__hooktest__.ts\"}}" | .claude/hooks/typecheck.sh; echo "exit=$?"
```
Expected: `exit=2`, stderr contains `TS2322` referencing `__hooktest__.ts`.

**Step 5: Clean up and confirm green path**

Run:
```bash
rm src/__hooktest__.ts
echo "{\"tool_input\":{\"file_path\":\"$PWD/src/App.tsx\"}}" | .claude/hooks/typecheck.sh; echo "exit=$?"
```
Expected: `exit=0` (repo currently type-checks clean; if it doesn't, fix the reported error first — that's the hook doing its job).

**Step 6: Wire the hook into shared project settings**

Create `.claude/settings.json` (new file — do NOT modify `.claude/settings.local.json`):

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/typecheck.sh"
          }
        ]
      }
    ]
  }
}
```

**Step 7: Validate the JSON**

Run: `node -e "JSON.parse(require('fs').readFileSync('.claude/settings.json','utf8')); console.log('valid')"`
Expected: `valid`

**Step 8: Commit**

```bash
git add .claude/hooks/typecheck.sh .claude/settings.json
git commit -m "chore: add PostToolUse tsc hook for TypeScript edits"
```

Note: the hook takes effect for **new** sessions (settings are read at session start), and `git worktree` checkouts each need their own `bun install` for the hook to run there (it skips quietly otherwise).

---

### Task 4: Wedged-HMR verification rule in project `CLAUDE.md`

**Files:**
- Modify: `CLAUDE.md` (patchwork-kingdom repo root, this worktree) — add one bullet to the `## Known Issues` section

**Step 1: Add the rule**

In `CLAUDE.md`, append a new numbered item to the end of the `## Known Issues` list (after item 4):

```markdown
5. **Wedged HMR after subagent edits** — when multiple agents edit files mid-run, Vite's HMR state can wedge: screenshots come back blank or the DOM shows 0 rendered elements despite correct code. **Before diagnosing any rendering bug, restart the preview server** (stop/start via the preview tools) and re-verify with a screenshot plus DOM inspection. Only investigate the code if the symptom survives a server restart.
```

**Step 2: Verify placement**

Run: `grep -n "Wedged HMR" CLAUDE.md`
Expected: one match, line number inside the Known Issues section (currently ends around the item-4 paragraph).

**Step 3: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: known issue — restart preview server before diagnosing rendering bugs (wedged HMR)"
```

---

### Task 5: Verify GitHub MCP coverage (no changes expected)

The report suggested `claude mcp add github -- npx -y @modelcontextprotocol/server-github`. The `github@claude-plugins-official` plugin is already enabled in `~/.claude/settings.json` and ships a GitHub MCP server, so adding a second one would duplicate tools.

**Step 1: Confirm the plugin is enabled**

Run: `node -e "const s=require(process.env.HOME+'/.claude/settings.json'); console.log(s.enabledPlugins['github@claude-plugins-official'])"`
Expected: `true`

**Step 2: Done**

If Step 1 prints `true`, this task is complete with no changes. Only if it prints `false`/`undefined`, run the report's command instead:
`claude mcp add github -- npx -y @modelcontextprotocol/server-github`

---

## Out of scope (deliberately)

- **Parallel worktree agent orchestration** ("On the Horizon" section) — a workflow practice, not a config change; nothing to install.
- **`ruff` hook** — no Python in this repo; the Python projects from the report live elsewhere and should get their own project-level hook when worked on next.
- **Global Edit-time hooks** — rejected; hooks that assume a toolchain must live at project level.

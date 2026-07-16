# All-Eras Screen Fidelity — Orchestration Plan (e0, e1, e2, e3, e5)

> **For Claude:** REQUIRED SUB-SKILL: Use @superpowers:subagent-driven-development to execute this plan. Every implementation subagent MUST be told to use the project skill `implementing-era-designs` (`.claude/skills/implementing-era-designs/SKILL.md`) and MUST be given the absolute path of the era's worktree. One era = one worktree = one PR; remove the worktree after the PR is open.

**Goal:** Bring the five remaining eras' screens (Situation Report, Party Selection, Decision, Historical Record, Verdict Dossier — plus the derived PartyDeduction treatment) to design-handoff fidelity, era by era, exactly as was done for Managed Care (e4), while preserving every game mechanic unchanged.

**Architecture:** The six screens are shared React components restyled per era via `eraThemeVars`/`eraMediumClass` + `<MediumChrome kind>`. The e4 pass (`docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md`) is the binding precedent: per-screen-configurable chrome via an opts bag on `MediumChrome`, shared primitives extracted on 2nd–3rd duplication, every change gated on `kind === '<medium>'` so sibling eras stay byte-identical. Framed eras (e1 newsprint, e2 federal, e3 greenbar) extend their existing chrome component (`NewsprintMasthead`/`FederalFolder`/`GreenbarShell`) the way `DesktopWindow` was extended. Frameless eras (e0 engraving, e5 modern) have no chrome component — their "outer frame" (engraving plate ornament / modern app-shell header) is implemented **inside** the gated screen branches, and they keep the reel bar (`hideBar` is desktop-only).

**Tech Stack:** React 18 · TypeScript 5.3 · Tailwind 3.4 · Vite 5 · **bun** · `bun:test` · `gh` CLI for PRs · visual acceptance via Preview MCP against the real era (dev era switcher).

---

## Ground truth & precedent (read before anything)

- **Design handoff:** `docs/handoff/cinematic-all-eras/source.decoded.html` (decoded from `~/Downloads/Patchwork Kingdom - Cinematic Screens (All Eras).html`; verified 2026-07-16 that a re-decode is byte-identical — the download is NOT a new design version). Badge-id → line map in `docs/handoff/cinematic-all-eras/NOTES.md`.
- **Precedent plan (structure to copy):** `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md`.
- **Methodology skill:** `.claude/skills/implementing-era-designs/SKILL.md` — CSS traps, stale-server trap, verification gates, invariants.
- **Repo guide:** `patchwork-kingdom/CLAUDE.md` — GL-8, i18n, "Per-Era Visual Mediums", Known Issues #4 (`useStandaloneScreenHeight`).

## Era table (one row = one worktree = one PR)

| Order | Badge | Era id | Medium (`kind`) | Chrome | Handoff lines | Switcher index | Outer-frame signature in handoff |
|---|---|---|---|---|---|---|---|
| 1 | e1 | `E_PROGRESSIVE` | `newsprint` | `NewsprintMasthead` | 997–1223 | 1 | "The Patchwork Clarion" masthead: Vol. II, "Established 1875", "Price Two Cents", per-screen edition line |
| 2 | e2 | `E_NEW_DEAL` | `federal` | `FederalFolder` | 1224–1448 | 2 | "DEPT. OF THE UNION — FILE COPY", "FORM PWK-2 (REV. 1940)", §-numbered sections |
| 3 | e3 | `E_GREAT_SOCIETY` | `greenbar` | `GreenbarShell` | 1449–1686 | 3 | `PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 /// PAGE 001` header, `== SEC N ==` rules, `[####....]` ASCII bars |
| 4 | e0 | `E_GILDED` | `engraving` (frameless) | none — in-screen ornament | 744–996 | 0 | Reel bar stays (`REEL I … SEPIA`); engraved plate borders/ornaments inside the screen |
| 5 | e5 | `E_ACA_ERA` | `modern` (frameless) | none — in-screen app shell | 1922–2100 | 5 | Reel bar stays; flat app-shell header "Patchwork Kingdom / ACA Era · Status as of 2016" |

Screen badges per era: `e{N}-dash` → `Dashboard.tsx` · `e{N}-party` → `PartyPick.tsx` · `e{N}-dil` → `PartyVote.tsx` · `e{N}-rec` → `DilemmaModal.tsx` · `e{N}-ver` → `ScoreBoard.tsx`. `PartyDeduction.tsx` has no badge in any era — give it a *derived* on-medium treatment (e4 Task 16 precedent).

**Why framed eras first:** e1/e2/e3 reuse the desktop precedent almost mechanically (extend an existing chrome component with a per-screen opts bag). e0/e5 need a slightly different pattern (in-screen frame, no chrome component) and benefit from the primitives extracted along the way.

---

## Cross-era requirements (from the design review — every era must satisfy these)

1. **Outer frame is part of the design.** Each era's frame must reach handoff fidelity *per screen*, not one fixed frame: framed eras get an opts bag on `MediumChrome` (e.g. `newsprint={{ edition, headline, … }}`) following the `desktop={{…}}` + `desktopChromeConfig()` TDD precedent in `DesktopWindow.tsx`; frameless eras implement the handoff's frame elements inside the gated screen branch. Only desktop hides the reel bar — every other era keeps it.
2. **All 5 handoff screens per era + the derived PartyDeduction — mechanics unchanged.** Restyle, never delete: all 3 stake options, skip vote, party prediction, deductions (`is_correct_if_patch_present` logic untouched), player standings, replay-as-another-party, world comparison, scoring. The handoff is a mockup, not a mechanic spec. No state-machine changes.
3. **Verdict Dossier: international comparison always open.** On `ScoreBoard` the "How Other Nations Chose" section (`ScoreBoard.tsx:483`) must render expanded whenever data exists — never behind a tab, toggle, or collapse, in any medium (decorative tab strips like e4's Verdict/World/Ledger are fine, but the comparison stays in the main flow). Additionally (one-time, Era 1 worktree): flip the reveal-screen `WorldComparison` widget default from collapsed to expanded — `src/components/WorldComparison.tsx:11` `useState(false)` → `useState(true)` (keep the collapse button).

## Invariants (identical to the e4 plan; every task holds them)

- **Sibling eras byte-identical.** Every screen edit sits inside a `kind === '<medium>'` branch; the else branch is a byte-identical move (confirm via `git diff`). Acceptance for every screen task includes a regression screenshot of the same screen in **Gilded** (until Era 4 lands) **and e4 Managed Care** — identical to `main`.
- GL-8 (no `gameData` imports in components) · i18n keys in `en` AND `he` (`<medium>_*` prefix; build fails otherwise) · RTL via logical properties, semantic arrows flipped in Hebrew · fluid-first at 375/768/1280 (1200px canvas is a reference) · reduced-motion gates on new animation · metric colors and `RELATION_COLORS` never overridden per-medium · Start screen and Case Board stay medium-invariant.
- The pk-hook CSS traps: elements carrying `pk-surface`/`pk-btn-primary`/`pk-section-head` get bare classes (no inline background/color/border); new `mediums.css` rules need `!important` longhands on contested properties (read the audit comments at the top of that file first).

## Standard verification gate (every task, and mandatory before each PR)

```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

Visual verification: `VITE_DEV_ERA_SWITCHER=true bun run dev --port <unique per worktree>` started **from the era's worktree directory** (stale-server trap: landmark-check by curling a changed module for a new symbol before trusting the browser). Reach the real era via the dev switcher — `__pkApply()` cannot verify chrome/structure.

---

## Orchestration — one era at a time

Eras run **sequentially**: all five touch the same shared files (`Dashboard.tsx`, `PartyPick.tsx`, `PartyVote.tsx`, `DilemmaModal.tsx`, `ScoreBoard.tsx`, `PartyDeduction.tsx`, `i18n/index.ts`, `mediums.css`), so parallel worktrees would guarantee merge conflicts. Era N+1's worktree branches from `main` **after Era N's PR is merged**. If the user hasn't merged Era N yet, branch Era N+1 from Era N's branch and open the PR with `--base era/eN-…` (stacked PR), noting that in the PR body.

`$REPO` below = the main checkout: `/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom`.

### Per-era task sequence (repeat for each row of the era table, in order)

Placeholders: `{N}` badge number · `{ERA_ID}` · `{kind}` · `{slug}` (e.g. `e1-progressive`) · `{lines}` handoff range · `{idx}` switcher index.

#### Task {N}.0 — Create the era worktree

```bash
cd "$REPO"
git fetch origin && git worktree add ".claude/worktrees/era-{slug}" -b "era/{slug}-fidelity" origin/main
cd ".claude/worktrees/era-{slug}" && bun install
bun run build   # sanity: green before any change
```

State the absolute worktree path in the session before the first edit (per user's global worktree rule). All subsequent subagents for this era work **only** in this path.

#### Task {N}.1 — Author the era's detailed implementation plan (audit subagent)

Dispatch a fresh subagent (in the era worktree) with the `implementing-era-designs` skill to:

1. Read the handoff section `{lines}` of `docs/handoff/cinematic-all-eras/source.decoded.html` screen-by-screen (re-anchor with `grep -n 'id="e{N}-'`), and the current state of the six screen components + the era's `mediums.css` rules + chrome component (if framed).
2. Produce a **screen-by-screen delta audit**: what already matches (the base skin/textures largely exist from the 2026-07-07 full-fidelity pass) vs. what is missing (frame variants per screen, layout structure, panel framing, copy, figures).
3. Write `docs/plans/2026-07-XX-{slug}-screen-fidelity.md` **in the era worktree**, copying the e4 plan's structure exactly: Before-you-start · screen↔component mapping table · **Design decisions** (each mockup/mechanic divergence resolved as "adopt the visual, keep the mechanic") · Invariants · Phase 0 chrome foundations (framed: opts bag + `{kind}ChromeConfig()` descriptor, TDD via `bun:test`, precedent `desktopChromeConfig`; frameless: in-screen frame primitives) · one phase per screen (dash → party → dil → rec → ver) with bite-sized steps, exact file:line targets, i18n keys in en+he, per-task commit messages · derived PartyDeduction task · i18n sweep · full-flow acceptance + sibling-era regression · docs update.
4. The plan MUST encode cross-era requirements 1–3 above; the e{N}-ver phase MUST state the always-open international-comparison acceptance criterion explicitly. **Era 1 only:** include the one-line `WorldComparison.tsx` default flip as its own task.
5. Commit: `docs(plan): {slug} screen fidelity plan`.

**Review checkpoint (orchestrator):** read the produced plan; check it against the handoff and the Design-decision posture (no deleted mechanics, no per-era screen forks, no invented copy claiming playthrough-specific outcomes). Fix before implementation starts.

#### Task {N}.2 … {N}.k — Execute the era plan, one task per fresh subagent

Follow @superpowers:subagent-driven-development: dispatch one implementation subagent per plan task (chrome foundation first, then the five screens in handoff order, then PartyDeduction, i18n sweep, acceptance). Each subagent prompt includes: the absolute worktree path, the plan file path + its task number, the skill name `implementing-era-designs`, and the standard verification gate. Each task ends in a commit (long-pipeline checkpoint rule). Orchestrator reviews the diff between tasks; use @superpowers:requesting-code-review after the last screen task.

#### Task {N}.final — PR + worktree removal

```bash
cd "$REPO/.claude/worktrees/era-{slug}"
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
git push -u origin "era/{slug}-fidelity"
gh pr create --base main \
  --title "feat({slug}): bring era screens to design-handoff fidelity" \
  --body "$(cat <<'EOF'
## Summary
- All 5 handoff screens (e{N}-dash/party/dil/rec/ver) + derived PartyDeduction at handoff fidelity for {ERA_ID} ({kind} medium)
- Per-screen outer-frame chrome included; sibling eras byte-identical (regression screenshots attached)
- Game mechanics unchanged (stakes, skip, deductions, standings, replay, world comparison)
- Verdict Dossier: international comparison always open

## Verification
- bun run build / bun test / verify-content / verify-entity-graph all green
- Screenshots at 375/768/1280 + RTL per screen; Gilded + e4 regression screenshots identical to main

Plan: docs/plans/2026-07-XX-{slug}-screen-fidelity.md
EOF
)"
cd "$REPO"
git worktree remove ".claude/worktrees/era-{slug}"   # branch + PR survive; only the local checkout is removed
```

Do **not** delete the branch and do **not** merge the PR without the user's say-so. Then wait for merge (or stack) before starting the next era.

---

## Definition of done (whole plan)

- Five PRs open (or merged), one per era, in order e1 → e2 → e3 → e0 → e5; five worktrees removed.
- Every era: 5 screens + PartyDeduction match their handoff section at 1280 and reflow at 768/375 + RTL; outer frame varies per screen where the handoff varies it; reel bar present on all non-desktop mediums.
- All mechanics intact and scored identically (spot-check one full playthrough per era: all three stakes, a skip, a deduction, a replay).
- International comparison expanded on every era's Verdict Dossier (and the reveal-screen `WorldComparison` defaults open, from Era 1 on).
- Verification gate green on every PR; sibling-era regression screenshots attached to each PR.

## Risk notes

- **Highest regression risk: `ScoreBoard.tsx`** — its physical-dossier styling is shared across eras (the e4 pass already gated the desktop path). Every new medium gate needs before/after screenshots of *all other* eras' ScoreBoards.
- **i18n/mediums.css are the conflict hot-spots** across eras — a stacked-PR chain (not parallel worktrees) is what keeps this tractable.
- **e0 engraving is the current "default" look** — much of its dash may already match; its plan should be delta-driven, not a rebuild (YAGNI).
- **e5 modern is frameless but chrome-heavy in the mock** (app-shell header) — resist the urge to invent a sixth chrome component unless the handoff shows the same shell on ≥3 screens; prefer an in-screen shared sub-component first.
- If the handoff mock shows playthrough-specific figures (e.g. "20M newly insured"), derive from state or use generic-but-accurate copy — never hardcode outcome claims.

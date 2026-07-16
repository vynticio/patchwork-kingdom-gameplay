---
name: implementing-era-designs
description: Use when implementing or refining an era's screen designs against the cinematic handoff — e.g. "bring the Progressive/New Deal/Great Society/ACA era screens to handoff fidelity", styling a pk-m-* medium, adding per-screen chrome variants, or matching an e{N}-{dash,party,dil,rec,ver} mockup.
---

# Implementing Era Designs

## Overview

Six shared screens, restyled per era medium. Precedent: the Managed Care (desktop) pass — `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md` + CLAUDE.md "Per-Era Visual Mediums". Core principle: **gate every change on the target medium; sibling eras stay byte-identical; verify against the real era, never a reskin shortcut.**

## Workflow

1. **Handoff**: `grep -n 'id="e{N}-{screen}"' docs/handoff/cinematic-all-eras/source.decoded.html` (badge map in NOTES.md). The 1200px canvas is a reference, not a layout contract — fluid-first, verify at 375/768/1280.
2. **Gate**: `const isX = kind === '<medium>'` via `useStandaloneScreenHeight(eraId)` for PartyPick/PartyVote/PartyDeduction/DilemmaModal (no `<Layout>` ancestor — Known Issues #4) or `useMediumChromeInfo` for Dashboard/ScoreBoard. Fork `isX ? (...) : (...)`; the else branch is a byte-identical move — confirm via `git diff`.
3. **Chrome**: thread an optional per-medium opts bag through `MediumChrome` (follow the `desktop={{...}}` + `desktopChromeConfig()` TDD precedent in `DesktopWindow.tsx`).
4. **Primitives**: reuse/extend `cinematic/mediums/` primitives (`DesktopFieldset`/`DesktopRadioList` analogs); extract on the 2nd–3rd duplication.
5. **i18n**: all strings via `t()`, keys `<medium>_*`, `en` AND `he` together (build fails otherwise). Flip semantic arrows (`→`→`←`) in Hebrew; skeuomorphic wizard glyphs (`< Back`/`Next >`) may stay.

## The two CSS traps (both produced real bugs in e4)

`.pk-m-<x> .pk-<hook>` rules in `src/styles/mediums.css` use `!important`:

- **Elements carrying `pk-surface`/`pk-btn-primary`/`pk-section-head`**: bare class, no inline `background`/`color`/`border` — inline values there are dead code (beaten by `!important`) or silently defeat the skin. "Inline is safe inside my gated branch" is FALSE when the element also carries a pk-hook class.
- **New mediums.css rules**: plain class rules lose to inline styles — read the audit comments at the top of `mediums.css` first; contested properties need `!important` longhands.

## Verification (where every e4 agent got burned at least once)

- `__pkApply()` swaps CSS class+vars only — it CANNOT verify chrome/structure. Reach the real era: `VITE_DEV_ERA_SWITCHER=true` in `.env.local`, dev switcher → era → play into the screen.
- **Stale-server trap**: `preview_start` repeatedly launched Vite from the MAIN repo cwd, serving pre-change code. Start `bun run dev --port <p>` via Bash FROM the directory you're editing, then **landmark-check** — curl the changed module from the server and grep for a symbol you just added — BEFORE trusting the browser. Visuals contradict code? Suspect the server first.
- Gate: `bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts`.
- Regression: screenshot the same screen in Gilded (frameless) + one other framed era — identical to before.

## Invariants (never break)

- Metric colors and `RELATION_COLORS` are data legends — no per-medium override.
- Handoff = mockup, not mechanic spec: restyle mechanics (all 3 stakes, skip, replay, standings, deductions), never delete. Labels stay honest (a scored skip is not "Cancel"). ScoreBoard is an era aggregate, not the mock's single-dilemma view.
- No playthrough-specific copy (metric-trend captions, outcome claims) — derive from state or omit.
- `hideBar` is desktop-only; every other medium keeps its reel bar.
- Start screen and Case Board are medium-invariant. GL-8: no `gameData` imports in components.

## Common mistakes

| Mistake | Fix |
|---|---|
| Trusting the browser without a landmark check | curl the served module for your new symbol first |
| Inline colors on pk-hook elements | bare class; mediums.css supplies the skin |
| Verifying via `__pkApply` | real era via dev switcher |
| Copying the handoff's absolute 1200px layout | fluid-first, in-flow, logical properties |
| Hardcoding dilemma-specific headlines/captions | generic-but-accurate copy or derive from data |
| Hiding the reel bar on a non-desktop medium | only desktop hides it |

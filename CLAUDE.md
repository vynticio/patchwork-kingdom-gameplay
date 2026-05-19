# Patchwork Kingdom — CLAUDE.md

Local hot-seat multiplayer educational strategy game simulating the structural history of US healthcare. Players predict historical dilemma outcomes; the world changes unconditionally based on what actually happened; players are scored on prediction quality.

**Stack:** React 18 + TypeScript 5.3 + Tailwind CSS 3.4 + Recharts 2.10 + Vite 5  
**Package manager:** `bun` (not npm)  
**Language:** Bilingual EN/HE with RTL support

---

## Commands

```bash
bun install          # install dependencies
bun run dev          # dev server → http://localhost:3000
bun run build        # tsc + vite build (use this to type-check)
bun run preview      # preview production build
```

---

## Architecture

```
src/
  types/index.ts          # All TypeScript types — single source of truth for data shape
  data/gameData.ts         # All game content (eras, dilemmas, characters, glossary)
  data/eraMeta.ts          # UI metadata per era (icon, accentColor)
  data/map.ts              # SVG tilegram grid layout for InteractiveMap
  data/metrics.ts          # MetricConfig[] for MetricsPanel display
  data/playerConfig.ts     # playerColors, maxPlayers
  engine/scoring.ts        # Pure functions: scoreVote(), scoreDeduction()
  engine/selectors.ts      # Pure state derivations: selectCurrentEra(), selectCurrentDilemma(), etc.
  store/gameReducer.ts     # useReducer state machine + initialState
  store/GameContext.tsx     # Context provider + useGame() hook
  i18n/index.ts            # EN/HE translation strings + useT() hook
  utils/glossary.tsx       # <GlossaryText> component (parses text, wraps terms as clickable)
  components/              # One component per game phase (see phase map below)
  App.tsx                  # Phase router with 150ms opacity fade between phases
```

### The GL-8 Rule — enforced, do not break

**Components must never import `gameData` directly.** All game content and derived state flows through `useGame()`. Components access:
- `state` — raw GameState (for indices, flags, arrays)
- `currentEra`, `currentDilemma`, `currentCatalyst`, `currentVoter`, `nextVoter` — pre-derived by context
- `charactersForEra` — characters for the **current dilemma** only (scoped by `currentDilemma.characters_involved`)
- `activePatchDetails`, `sortedPlayers`, `isLastDilemma`, `isLastEra`
- `actions` — helper methods that wrap dispatch calls

If you need a new derived value in a component, add it to `selectors.ts` first, then expose it through `GameContext.tsx`.

---

## State Machine

Game phases in order:

```
ERA_INTRO
  ↓ ADVANCE_FROM_ERA_INTRO
CATALYST_GATE  (skipped if era has no catalyst_events)
  ↓ DISMISS_CATALYST (repeats for each catalyst in era)
DASHBOARD
  ↓ GO_TO_DILEMMA_SETUP
DILEMMA_PLAYER_SELECT        ← player picks 1–3 participants for this dilemma
  ↓ SET_DILEMMA_PLAYER_COUNT
CHARACTER_DETECTIVE           ← shows characters from currentDilemma.characters_involved only
  ↓ START_DILEMMA
DILEMMA_VOTE                  ← hot-seat, one player at a time
  ↓ CAST_VOTE + CONFIRM_VOTE (repeats per player; shows PassScreen between players)
DILEMMA_REVEAL
  ↓ APPLY_DILEMMA_OUTCOME
    → DILEMMA_PLAYER_SELECT   (if more dilemmas remain in era)
    → ERA_SCORE_BOARD         (if last dilemma)
ERA_SCORE_BOARD
  ↓ NEXT_ERA
    → ERA_INTRO               (if more eras remain)
    → GAME_OVER               (if last era)
GAME_OVER
  ↓ RESTART_GAME → ERA_INTRO
```

**No setup screen.** `initialState` auto-starts at `ERA_INTRO` with 3 generic players (Player 1/2/3).

---

## Scoring

- **Correct vote** (player predicted the historical choice): `+20 pts`
- **Wrong vote**: `-debt.penalty_points` (varies per dilemma, usually 10–15)
- **Correct deduction**: `+challenge.points_value` (usually 20 pts)
- Wrong deduction: no penalty

Scoring is in `src/engine/scoring.ts`. The reducer applies vote scores during `APPLY_DILEMMA_OUTCOME` and deduction scores during `SUBMIT_CHARACTER_ANSWER`. Only `state.players.slice(0, state.currentDilemmaPlayerCount)` participate in each dilemma — non-selected players are invisible on that dilemma's screens.

---

## Game Data Structure

All content lives in `src/data/gameData.ts`, typed by `src/types/index.ts`.

### Top-level shape
```typescript
gameData = {
  registry: { characters: Record<charId, Character> },
  timeline: { eras: Record<eraId, Era> },
  glossary: { clickable_terms: Record<termId, GlossaryTerm> },
}
export const eraOrder: string[]  // ordered era IDs, drives progression
```

### Era shape (abbreviated)
```typescript
Era = {
  id, name, years, theme_description,
  catalyst_events: Record<eventId, CatalystEvent>,   // empty {} = no catalysts
  dilemmas: Record<dilemmaId, Dilemma>,
  era_dashboard: { demographics, historical_charts, geo_distribution }
}
```

### Dilemma shape
```typescript
Dilemma = {
  id, topic,
  characters_involved: string[],          // character IDs shown in CHARACTER_DETECTIVE
  the_historical_dilemma: string,         // narrative text (supports glossary terms)
  options: Record<optId, { title, represented_interest }>,
  historical_truth_node: {
    historical_choice_id: string,         // the option that actually happened
    narrative_reveal: string,
    structural_debt_generated: {
      patch_id, patch_name, penalty_points,
      metrics_modifiers: Partial<MacroMetrics>   // applied unconditionally on reveal
    }
  }
}
```

### Character deduction correctness rule
`DeductionOption.is_correct_if_patch_present`:
- `null` / `undefined` → **always correct** (required for Era 0 — no patches exist yet)
- `"P_SOME_PATCH"` → correct only if that patch is in `state.activePatchIds`

**A deduction in Era N must only require patches from Era N−1 or earlier.** Never reference a patch that is created in the same era as the character.

---

## Components → Phases

| Component | Phase(s) | Key values used |
|-----------|----------|-----------------|
| `EraIntro` | `ERA_INTRO` | `currentEra`, `eraMeta[currentEra.id]` |
| `CatalystGate` | `CATALYST_GATE` | `currentCatalyst`, `actions.dismissCatalyst()` |
| `Dashboard` | `DASHBOARD` | `currentEra`, `state.chartData`, `state.unlockedWidgets` |
| `DilemmaPlayerSelect` | `DILEMMA_PLAYER_SELECT` | `currentDilemma`, `actions.selectPlayerCount()` |
| `CharacterRegistry` | `CHARACTER_DETECTIVE` | `charactersForEra`, `state.currentDilemmaPlayerCount` |
| `DilemmaModal` | `DILEMMA_VOTE` + `DILEMMA_REVEAL` | `currentVoter`, `actions.submitVote()`, `actions.advanceFromReveal()` |
| `ScoreBoard` | `ERA_SCORE_BOARD` | `sortedPlayers`, `activePatchDetails` |
| `GameOver` | `GAME_OVER` | `sortedPlayers`, `activePatchDetails` |
| `GlossaryQuiz` | overlay (any phase) | `activeGlossaryTermData` |

`Layout` is a shared wrapper (top bar: era name, player scores, language toggle). Used by Dashboard, CharacterRegistry, DilemmaModal, ScoreBoard, GameOver.

---

## i18n

All user-facing strings go through `t(key)` from `useGame()`. Keys are defined in `src/i18n/index.ts` under both `en` and `he` objects. `TranslationKey` is inferred — TypeScript errors on undefined keys.

```typescript
const { t } = useGame()
t('era_label')                          // → "Era"
t('points_earned', { pts: 20 })         // → "+20 pts"
```

RTL: wrap top-level divs with `dir={state.language === 'he' ? 'rtl' : 'ltr'}`. Use Tailwind logical properties (`start-4`, `end-4`) instead of `left-4`/`right-4` in positioned elements.

---

## Tailwind Conventions

```
bg-ink-950          dark background (body)
bg-ink-900          card/panel backgrounds
border-ink-700      default card borders
text-ink-400        muted label text — pair with uppercase tracking-widest
text-white          primary content text
text-amber-400/500  highlights, CTAs, active states
bg-amber-500        primary button background
text-rose-400/300   structural debt / danger
bg-emerald-950      success / unlocked content
font-mono           used for ALL text in this project (no sans-serif)
```

---

## Known Issues

1. **Era 0 deductions always show "Incorrect"** — correct options for Era 0 characters have `is_correct_if_patch_present` set, but no patches exist at game start. Fix: set `is_correct_if_patch_present: undefined` on the correct options in `gameData.ts` for all characters in `E_GILDED`.

2. **Player names are fixed** — `initialState` hardcodes "Player 1/2/3". A lightweight name-entry step before `ERA_INTRO` would improve the experience.

3. **Glossary quiz has no score feedback** — `CLOSE_GLOSSARY` awards points silently. A brief "+10 pts" toast would close the loop.

---

## Adding a New Era

See `docs/plans/2026-05-19-03-track-b-data-extension.md` for the full research plan. Quick checklist:

1. Add the era object to `gameData.timeline.eras` following the `Era` type shape.
2. Append the era ID to `eraOrder` at the correct position.
3. Add `eraMeta[eraId]` in `src/data/eraMeta.ts` (icon + accentColor).
4. For characters appearing in the new era: add `evolution_history[eraId]`. Deduction options must only reference patches from **prior** eras.
5. Run `bun run build` — TypeScript will surface any shape mismatches.

Statistical data for charts goes in `src/data/stats/` (currently empty; import into `gameData.ts` chart definitions). Do not start statistical research before the era's patch graph is fully designed — see the parent `CLAUDE.md` for why.

---

## Research Vault

`docs/vault/` contains the historical research backing the game data:
- `eras/` — era-level context and sourcing
- `dilemmas/dilemma_index.md` — all dilemmas with sourcing notes
- `patches/patch_index.md` — patch chain reasoning
- `players/` — institutional actor profiles (AMA, insurance industry, labor)
- `quotes/verified_quotes.md` — primary source quotes for narrative text
- `sources/` — academic and web bibliography

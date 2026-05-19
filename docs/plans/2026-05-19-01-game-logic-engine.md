# Game Logic Engine Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a clean, UI-independent game logic layer. The UI (Track A) consumes this layer via context and never computes game state itself.

**Architecture:** Three layers kept strictly separate:
1. **Data** (`src/data/`) — static config and content; no logic
2. **Engine** (`src/engine/`) — pure functions for scoring, selectors for derived state; no React
3. **Context** (`src/store/`) — wires engine to React; exposes a rich API so components never touch raw state

**Naming convention throughout:** `camelCase` for all JS/TS identifiers. `PascalCase` for types and components. No `SCREAMING_SNAKE_CASE` for runtime values.

**Dependency order:** This plan must be completed before Track A (UI Build).

---

## Task GL-1: Rename all exported constants to camelCase

**Files:**
- Modify: `src/data/gameData.ts`
- Modify: `src/store/gameReducer.ts`
- Modify: `src/store/GameContext.tsx`
- Modify: `src/components/PlayerSetup.tsx`
- Modify: `src/components/EraIntro.tsx`

**Context:** The existing codebase exports `GAME_DATA`, `ERA_ORDER`, `PLAYER_COLORS`, and `INITIAL_STATE`. These violate the naming convention and make it harder to grep for data vs logic.

**Step 1: Rename exports in gameData.ts**

Find and rename:
```typescript
// Before
export const GAME_DATA: GameData = { ... }
export const ERA_ORDER = ['E_GILDED', 'E_PROGRESSIVE']
export const PLAYER_COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#f43f5e']

// After
export const gameData: GameData = { ... }
export const eraOrder = ['E_GILDED', 'E_PROGRESSIVE']
export const playerColors = ['#f59e0b', '#3b82f6', '#10b981', '#f43f5e']
```

**Step 2: Rename in gameReducer.ts**

```typescript
// Before
import { GAME_DATA, ERA_ORDER, PLAYER_COLORS } from '../data/gameData'
export const INITIAL_STATE: GameState = { ... eraOrder: [...ERA_ORDER] ... }

// After
import { gameData, eraOrder as defaultEraOrder, playerColors } from '../data/gameData'
export const initialState: GameState = { ... eraOrder: [...defaultEraOrder] ... }
```

Also update all references inside the reducer body: `GAME_DATA.` → `gameData.`

**Step 3: Update GameContext.tsx**

```typescript
import { gameReducer, initialState } from './gameReducer'
const [state, dispatch] = useReducer(gameReducer, initialState)
```

**Step 4: Update PlayerSetup.tsx and EraIntro.tsx**

```typescript
import { playerColors } from '../data/gameData'
// Replace PLAYER_COLORS references with playerColors
```

**Step 5: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 6: Commit**

```bash
git add src/
git commit -m "refactor: rename exported constants to camelCase"
```

---

## Task GL-2: Move all hardcoded display config to data files

**Context:** Components in Track A's original plan contained inline config arrays (`METRIC_CONFIG`, `STATE_GRID`, `ERA_ICONS`, etc.). Any change to labels, colors, or layout requires touching component code. These belong in `src/data/`.

### GL-2a: Metric display config

**File:** Create `src/data/metrics.ts`

```typescript
import type { TranslationKey } from '../i18n'

export interface MetricConfig {
  key: 'royal_treasury_or_federal_power'
      | 'social_cohesion_or_labor_protection'
      | 'market_capitalization_private'
      | 'institutional_debt_index'
  labelKey: TranslationKey
  color: string
  goodHigh: boolean  // true = higher is better; false = lower is better
}

export const metricConfig: MetricConfig[] = [
  { key: 'royal_treasury_or_federal_power',    labelKey: 'federal_power',    color: '#3b82f6', goodHigh: true  },
  { key: 'social_cohesion_or_labor_protection', labelKey: 'labor_protection', color: '#10b981', goodHigh: true  },
  { key: 'market_capitalization_private',        labelKey: 'market_cap',       color: '#f59e0b', goodHigh: false },
  { key: 'institutional_debt_index',             labelKey: 'debt_index',       color: '#f43f5e', goodHigh: false },
]
```

### GL-2b: Map grid positions

**File:** Create `src/data/map.ts`

```typescript
export const stateGrid: Record<string, [col: number, row: number]> = {
  ME:[11,0], NH:[10,1], VT:[9,1],
  WA:[1,1],  MT:[2,1],  ND:[3,1],  MN:[4,1],
  OR:[1,2],  ID:[2,2],  SD:[3,2],  WI:[5,2],  MI:[6,2],  NY:[8,2],  MA:[10,2], RI:[11,2],
  CA:[1,3],  NV:[2,3],  WY:[3,3],  NE:[4,3],  IA:[5,3],  IL:[6,3],  IN:[7,3],  OH:[8,3],  PA:[9,3],  NJ:[10,3], CT:[11,3],
  AZ:[2,4],  UT:[3,4],  CO:[4,4],  KS:[5,4],  MO:[6,4],  KY:[7,4],  WV:[8,4],  VA:[9,4],  MD:[10,4], DE:[11,4],
  NM:[3,5],  OK:[4,5],  AR:[5,5],  TN:[6,5],  NC:[7,5],  SC:[8,5],  DC:[10,5],
  TX:[4,6],  LA:[5,6],  MS:[6,6],  AL:[7,6],  GA:[8,6],
  AK:[1,7],  HI:[2,7],  FL:[9,7],
}

export const mapCellSize = 42
export const mapGap = 2
```

### GL-2c: Era display meta

**File:** Create `src/data/eraMeta.ts`

```typescript
export interface EraDisplayMeta {
  icon: string
  accentColor: string
}

export const eraMeta: Record<string, EraDisplayMeta> = {
  E_GILDED:      { icon: '⚙️',  accentColor: '#f59e0b' },
  E_PROGRESSIVE: { icon: '📋', accentColor: '#3b82f6' },
  E_NEW_DEAL:    { icon: '🏛️', accentColor: '#10b981' },
  E_GREAT_SOCIETY: { icon: '🤝', accentColor: '#8b5cf6' },
  E_MANAGED_CARE:  { icon: '💊', accentColor: '#f43f5e' },
  E_ACA_ERA:       { icon: '📜', accentColor: '#06b6d4' },
}
```

### GL-2d: Player config

**File:** Create `src/data/playerConfig.ts`

```typescript
export const playerColors = ['#f59e0b', '#3b82f6', '#10b981', '#f43f5e']
export const maxPlayers = 4
export const minPlayers = 2
```

Remove `playerColors` export from `gameData.ts` and update the import in `gameReducer.ts` to come from `playerConfig.ts`.

**Step: Type-check and commit**

```bash
npx tsc --noEmit
git add src/data/
git commit -m "feat: move display config to data files (metrics, map, eraMeta, playerConfig)"
```

---

## Task GL-3: Create the scoring engine

**Context:** Scoring logic currently lives embedded in the reducer (`NEXT_DILEMMA` case) and was going to be duplicated in components. Extracting it to pure functions makes it testable, auditable, and independent of React.

**File:** Create `src/engine/scoring.ts`

```typescript
import type { PlayerVote, DeductionOption } from '../types'
import type { HistoricalTruthNode } from '../types'

export const glossaryAnswerPoints = 10

export function scoreVote(
  vote: PlayerVote,
  truth: HistoricalTruthNode
): number {
  const isCorrect = vote.choiceId === truth.historical_choice_id
  if (isCorrect) return 20
  return -truth.structural_debt_generated.penalty_points
}

export function scoreDeduction(
  option: DeductionOption | undefined,
  activePatchIds: string[]
): boolean {
  if (!option) return false
  // No patch requirement = always correct (used for Era 0 tutorial deductions)
  if (option.is_correct_if_patch_present == null) return true
  return activePatchIds.includes(option.is_correct_if_patch_present)
}

export function deductionPoints(option: DeductionOption | undefined, pointsValue: number): number {
  return option ? pointsValue : 0
}
```

**Update gameReducer.ts to use scoring engine:**

In the `NEXT_DILEMMA` case, replace the inline scoring logic:
```typescript
// Before
const correct = vote.choiceId === truth.historical_choice_id
if (correct) players = addPoints(players, vote.playerId, 20)
else players = addPoints(players, vote.playerId, -debt.penalty_points)

// After
import { scoreVote } from '../engine/scoring'
const delta = scoreVote(vote, truth)
players = addPoints(players, vote.playerId, delta)
```

In the `SUBMIT_CHARACTER_ANSWER` case, replace inline correctness check:
```typescript
// Before
const isCorrect =
  selected?.is_correct_if_patch_present != null &&
  state.activePatchIds.includes(selected.is_correct_if_patch_present)

// After
import { scoreDeduction } from '../engine/scoring'
const isCorrect = scoreDeduction(selected, state.activePatchIds)
```

**Type-check and commit:**

```bash
npx tsc --noEmit
git add src/engine/scoring.ts src/store/gameReducer.ts
git commit -m "feat: extract scoring engine as pure functions"
```

---

## Task GL-4: Create state selectors

**Context:** Components should never compute derived state. All "what is the current dilemma?" or "who is voting now?" logic belongs in selectors, called once in the context provider.

**File:** Create `src/engine/selectors.ts`

```typescript
import type { GameState } from '../types'
import type { Era, Dilemma, Player, Character, CharacterEvolution } from '../types'
import { gameData } from '../data/gameData'

export function selectCurrentEra(state: GameState): Era {
  const eraId = state.eraOrder[state.currentEraIndex]
  return gameData.timeline.eras[eraId]
}

export function selectCurrentDilemma(state: GameState): Dilemma | null {
  const era = selectCurrentEra(state)
  const key = state.currentDilemmaKeys[state.currentDilemmaIndex]
  return key ? era.dilemmas[key] ?? null : null
}

export function selectCurrentCatalyst(state: GameState) {
  const era = selectCurrentEra(state)
  const key = state.currentCatalystKeys[state.currentCatalystIndex]
  return key ? era.catalyst_events[key] ?? null : null
}

export function selectCurrentVoter(state: GameState): Player | null {
  return state.players[state.votingPlayerIndex] ?? null
}

export function selectNextVoter(state: GameState): Player | null {
  return state.players[state.votingPlayerIndex + 1] ?? null
}

export function selectSortedPlayers(state: GameState): Player[] {
  return [...state.players].sort((a, b) => b.score - a.score)
}

export interface PatchDetail {
  id: string
  name: string
  eraId: string
  modifiers: Record<string, number>
}

export function selectActivePatchDetails(state: GameState): PatchDetail[] {
  const details: PatchDetail[] = []
  for (const patchId of state.activePatchIds) {
    for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
      for (const dilemma of Object.values(era.dilemmas)) {
        const debt = dilemma.historical_truth_node.structural_debt_generated
        if (debt.patch_id === patchId) {
          details.push({
            id: patchId,
            name: debt.patch_name,
            eraId,
            modifiers: debt.metrics_modifiers as Record<string, number>,
          })
        }
      }
    }
  }
  return details
}

export interface CharacterWithEvolution {
  character: Character
  evolution: CharacterEvolution
  hasAnswered: boolean
  answeredCorrectly: boolean | null
}

export function selectCharactersForCurrentEra(state: GameState): CharacterWithEvolution[] {
  const era = selectCurrentEra(state)
  const eraId = state.eraOrder[state.currentEraIndex]

  const involvedIds = [...new Set(
    Object.values(era.dilemmas).flatMap(d => d.characters_involved)
  )]

  return involvedIds.flatMap(charId => {
    const character = gameData.registry.characters[charId]
    const evolution = character?.evolution_history[eraId]
    if (!character || !evolution) return []

    const answeredOptionId = state.characterAnswers[charId]
    let answeredCorrectly: boolean | null = null
    if (answeredOptionId) {
      const option = evolution.deduction_challenge.options.find(
        o => o.thesis_id === answeredOptionId
      )
      // Import scoreDeduction lazily to avoid circular dep
      answeredCorrectly = option
        ? (option.is_correct_if_patch_present == null ||
           state.activePatchIds.includes(option.is_correct_if_patch_present))
        : false
    }

    return [{ character, evolution, hasAnswered: !!answeredOptionId, answeredCorrectly }]
  })
}

export function selectIsLastDilemma(state: GameState): boolean {
  return state.currentDilemmaIndex + 1 >= state.currentDilemmaKeys.length
}

export function selectIsLastEra(state: GameState): boolean {
  return state.currentEraIndex + 1 >= state.eraOrder.length
}
```

**Type-check and commit:**

```bash
npx tsc --noEmit
git add src/engine/selectors.ts
git commit -m "feat: add state selectors for all derived game state"
```

---

## Task GL-5: Enrich GameContext with the selector layer

**Context:** Currently the context exposes `{ state, dispatch, t }`. Components that need derived values re-derive them locally. After this task, context exposes everything a component could need. Components never import `gameData` directly or compute derived state.

**File:** Modify `src/store/GameContext.tsx`

```typescript
import React, { createContext, useContext, useReducer } from 'react'
import type { GameState } from '../types'
import { gameReducer, initialState } from './gameReducer'
import type { GameAction } from './gameReducer'
import { useT } from '../i18n'
import type { TranslationKey } from '../i18n'
import {
  selectCurrentEra,
  selectCurrentDilemma,
  selectCurrentCatalyst,
  selectCurrentVoter,
  selectNextVoter,
  selectSortedPlayers,
  selectActivePatchDetails,
  selectCharactersForCurrentEra,
  selectIsLastDilemma,
  selectIsLastEra,
  type PatchDetail,
  type CharacterWithEvolution,
} from '../engine/selectors'
import type { Era, Dilemma, Player } from '../types'

interface GameContextValue {
  // Core — state and dispatch, available for edge cases
  state: GameState
  dispatch: React.Dispatch<GameAction>
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string

  // Derived — pre-computed, never recompute in components
  currentEra: Era
  currentDilemma: Dilemma | null
  currentCatalyst: ReturnType<typeof selectCurrentCatalyst>
  currentVoter: Player | null
  nextVoter: Player | null
  sortedPlayers: Player[]
  activePatchDetails: PatchDetail[]
  charactersForEra: CharacterWithEvolution[]
  isLastDilemma: boolean
  isLastEra: boolean
}

const GameContext = createContext<GameContextValue | null>(null)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const t = useT(state.language)

  const value: GameContextValue = {
    state,
    dispatch,
    t,
    currentEra: selectCurrentEra(state),
    currentDilemma: selectCurrentDilemma(state),
    currentCatalyst: selectCurrentCatalyst(state),
    currentVoter: selectCurrentVoter(state),
    nextVoter: selectNextVoter(state),
    sortedPlayers: selectSortedPlayers(state),
    activePatchDetails: selectActivePatchDetails(state),
    charactersForEra: selectCharactersForCurrentEra(state),
    isLastDilemma: selectIsLastDilemma(state),
    isLastEra: selectIsLastEra(state),
  }

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
```

**Result:** Any component can now write:

```typescript
const { currentDilemma, currentVoter, sortedPlayers, isLastEra } = useGame()
```

No component ever needs to import `gameData` or write array index lookups.

**Type-check and commit:**

```bash
npx tsc --noEmit
git add src/store/GameContext.tsx
git commit -m "feat: enrich GameContext with full selector-derived API"
```

---

## Task GL-6: Refine the reducer — split reveal timing

**Context:** `NEXT_DILEMMA` currently applies the patch AND scores players in one action. The reveal screen must read the dilemma's patch info before it's applied. This timing bug means the reveal screen cannot show "before state" vs "after state."

**Solution:** Split into two actions:
- `REVEAL_DILEMMA` — reads truth node, moves to `DILEMMA_REVEAL` phase. No state change.
- `APPLY_DILEMMA_OUTCOME` — applies patch, scores players, advances index.

**File:** Modify `src/store/gameReducer.ts`

**Step 1: Add new action type**

```typescript
export type GameAction =
  // ... existing actions ...
  | { type: 'REVEAL_DILEMMA' }          // already exists — keep
  | { type: 'APPLY_DILEMMA_OUTCOME' }   // new — replaces NEXT_DILEMMA's patch logic
  | { type: 'NEXT_DILEMMA' }            // keep for legacy — now just calls APPLY logic
```

**Step 2: Update reducer cases**

```typescript
// REVEAL_DILEMMA — pure phase transition, no state mutation
case 'REVEAL_DILEMMA':
  return { ...state, phase: 'DILEMMA_REVEAL' }

// APPLY_DILEMMA_OUTCOME — scoring + patch + advance
case 'APPLY_DILEMMA_OUTCOME':
case 'NEXT_DILEMMA': {
  const eraId = state.eraOrder[state.currentEraIndex]
  const era = gameData.timeline.eras[eraId]
  const dilemmaKey = state.currentDilemmaKeys[state.currentDilemmaIndex]
  const dilemma = era.dilemmas[dilemmaKey]
  const truth = dilemma?.historical_truth_node

  let macroMetrics = state.macroMetrics
  let activePatchIds = state.activePatchIds
  let players = state.players

  if (truth) {
    const debt = truth.structural_debt_generated
    macroMetrics = applyMetrics(macroMetrics, debt.metrics_modifiers)
    if (!activePatchIds.includes(debt.patch_id)) {
      activePatchIds = [...activePatchIds, debt.patch_id]
    }
    for (const vote of state.currentVotes) {
      const delta = scoreVote(vote, truth)
      players = addPoints(players, vote.playerId, delta)
    }
  }

  const nextIndex = state.currentDilemmaIndex + 1
  const hasMore = nextIndex < state.currentDilemmaKeys.length

  return {
    ...state,
    macroMetrics,
    activePatchIds,
    players,
    currentDilemmaIndex: nextIndex,
    currentVotes: [],
    votingPlayerIndex: 0,
    showPassScreen: false,
    phase: hasMore ? 'DILEMMA_VOTE' : 'ERA_SCORE_BOARD',
  }
}
```

**Result:** The reveal screen dispatches `REVEAL_DILEMMA` (already handled), reads the truth node from `currentDilemma` (exposed by selectors), then the "Next" button dispatches `APPLY_DILEMMA_OUTCOME`. The reveal screen always shows accurate "what will happen" info.

**Type-check and commit:**

```bash
npx tsc --noEmit
git add src/store/gameReducer.ts
git commit -m "fix: split dilemma reveal from patch application for correct timing"
```

---

## Task GL-7: Player wiring — hot-seat protocol as context actions

**Context:** Hot-seat management (who votes next, pass screen logic) is scattered across the reducer and was going to be duplicated in `DilemmaModal`. Centralize the protocol so UI only calls named actions.

The existing reducer already handles this correctly via `CAST_VOTE` → `CONFIRM_VOTE` → `PASS_CONFIRMED`. The issue is that `DilemmaModal` in the old plan was going to dispatch both `CAST_VOTE` and `CONFIRM_VOTE` in sequence from the same click handler — which works, but makes the UI aware of protocol details.

**Solution:** Add a single `submitVote` helper to context that encapsulates the two-dispatch sequence.

**File:** Modify `src/store/GameContext.tsx`

Add to `GameContextValue`:
```typescript
// Player action helpers — UI calls these instead of raw dispatch
actions: {
  submitVote: (playerId: string, choiceId: string) => void
  submitDeduction: (characterId: string, optionId: string) => void
  dismissCatalyst: () => void
  advanceFromReveal: () => void
}
```

Implement in `GameProvider`:
```typescript
const actions = {
  submitVote(playerId: string, choiceId: string) {
    dispatch({ type: 'CAST_VOTE', playerId, choiceId })
    dispatch({ type: 'CONFIRM_VOTE' })
  },
  submitDeduction(characterId: string, optionId: string) {
    dispatch({ type: 'SUBMIT_CHARACTER_ANSWER', characterId, optionId })
  },
  dismissCatalyst() {
    dispatch({ type: 'DISMISS_CATALYST' })
  },
  advanceFromReveal() {
    dispatch({ type: 'APPLY_DILEMMA_OUTCOME' })
  },
}
```

**Result:** `DilemmaModal` calls `actions.submitVote(player.id, choice)` — one call, zero protocol knowledge.

**Type-check and commit:**

```bash
npx tsc --noEmit
git add src/store/GameContext.tsx
git commit -m "feat: add action helpers to context for hot-seat player wiring"
```

---

## Task GL-8: Audit and lock the public API surface

**Context:** Track A (UI) will be built against this engine. Lock what Track A can and cannot do.

**Rules (enforce via TypeScript, not convention):**

1. Components import only from `useGame()` — no direct imports from `gameData`, `gameReducer`, or `selectors`.
2. Components dispatch only named `GameAction` types or call `actions.*` helpers.
3. Components never access `state.eraOrder[state.currentEraIndex]` — they use `currentEra`.
4. Components never call `Object.values(gameData.timeline.eras)` — they use `activePatchDetails` from context.

**Verification checklist for Track A implementer:**

```bash
# These should return 0 results after UI is built:
grep -r "gameData\." src/components/
grep -r "state\.eraOrder\[" src/components/
grep -r "state\.currentDilemmaKeys\[" src/components/
grep -r "Object\.values(gameData" src/components/
```

**Commit:**

```bash
git add docs/
git commit -m "docs: add GL engine audit checklist for Track A implementer"
```

---

## Summary: What Track A components receive from context

After this plan is complete, every UI component has access to:

```typescript
const {
  // Identity
  state,          // full state for edge cases only
  dispatch,       // raw dispatch (avoid — prefer actions.*)
  t,              // translation function

  // Derived game state (never compute these in components)
  currentEra,           // Era object
  currentDilemma,       // Dilemma | null
  currentCatalyst,      // CatalystEvent | null
  currentVoter,         // Player | null (who's voting now)
  nextVoter,            // Player | null (who votes next)
  sortedPlayers,        // Player[] sorted by score desc
  activePatchDetails,   // PatchDetail[] with id/name/era/modifiers
  charactersForEra,     // CharacterWithEvolution[] for current era
  isLastDilemma,        // boolean
  isLastEra,            // boolean

  // Action helpers (call these, not raw dispatch)
  actions: {
    submitVote,
    submitDeduction,
    dismissCatalyst,
    advanceFromReveal,
  }
} = useGame()
```

Track A components should be buildable without ever looking at `gameData.ts` or `gameReducer.ts`.

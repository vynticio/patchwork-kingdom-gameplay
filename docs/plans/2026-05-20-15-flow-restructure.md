# Flow Restructure Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Restructure the game flow so setup captures names + count once, parties are chosen per-dilemma alongside a party-tailored deduction, the per-dilemma vote becomes "what did *your party* advocate?" (not "what did history do?"), catalysts and dilemmas interleave by historical year, the dashboard uses one widget per metric on a full 1860→present timeline with catalyst dots, and a fixed footer Timeline navigates between eras.

**Architecture:**
- One unified event cursor per era (`currentEraEvents[idx]`) replaces the split catalyst/dilemma cursors.
- Metrics migrate from a rigid `MacroMetrics` interface to `Record<string, number>` so catalysts and dilemmas can introduce new metrics dynamically.
- Per-dilemma sequence is identical for solo and multiplayer: pick party → answer party-deduction → vote for party's historical advocacy. Skip available only when `defaultPlayerCount >= 2`. Replay-as-another-party is an optional unscored learning loop from the reveal screen.
- Historical truth becomes purely revelatory — it's shown in `DILEMMA_REVEAL` but is never the answer to a player vote. The structural debt + metric mods still apply unconditionally (Principle 1).
- `CharacterEvolution.deduction_challenge` becomes flavor text only (kept for backward compat); a follow-up todo removes it once all dilemmas have `party_deductions`.
- Vertical-slice content: only `E_GILDED` gets full `party_positions` + `party_deductions` content in this plan. Other eras are gated behind a "coming soon" overlay until follow-up content sessions land. Follow-up tracked in `docs/todo.md`.

**Tech Stack:** React 18, TypeScript 5.3, Vite 5, Tailwind 3.4, Recharts 2.10, bun (package manager). No test framework installed — verification = `bun run build` (TypeScript check) + manual smoke in `bun run dev`.

**Out of scope (deferred to follow-up plans):**
- Party SVG assets generation. The `Party.svg` field is added and the loader path wired up, but actual SVG files are generated in a separate session via the existing asset prompt generator (see `scripts/generate-asset-prompts.ts`). Emoji icons remain as fallback.
- Full content migration for the 5 non-Gilded eras (gated as "coming soon").
- Removal of `CharacterEvolution.deduction_challenge` (tracked in `docs/todo.md`).

---

## Conventions for this plan

- **GL-8 rule:** Components NEVER import `gameData` directly. New derived values go in `selectors.ts` first, then through `GameContext.tsx`.
- **Commit cadence:** Each numbered Task ends with a commit. Conventional commits, following the recent style in `git log`: `feat(scope): …` / `refactor(scope): …` / `chore(scope): …`.
- **Verification per task:** Always run `bun run build` to type-check. For UI-touching tasks, also boot `bun run dev` and walk the affected phase once.
- **No tests written:** there is no test infrastructure. Do not introduce one in this plan — it's a separate concern. Use type checks + smoke runs as the gate.
- **i18n:** Every new user-facing string needs both `en` and `he` entries in `src/i18n/index.ts`. TypeScript will fail the build if a key is missing.
- **RTL:** Wrap new top-level divs with `dir={state.language === 'he' ? 'rtl' : 'ltr'}`. Use Tailwind logical properties (`start-*`, `end-*`).

---

## Phase 0 — Project bookkeeping

### Task 0.1: Create `docs/todo.md` with follow-up items

**Files:**
- Create: `docs/todo.md`

**Step 1: Write the todo doc**

Content:
```markdown
# Patchwork Kingdom — Follow-up Todos

Tracked work items deferred from `docs/plans/2026-05-20-15-flow-restructure.md`.

## Open

### 1. Remove `CharacterEvolution.deduction_challenge`
**Why:** During the flow-restructure (Plan 15), deductions moved off Characters and onto Dilemmas (`Dilemma.party_deductions`). The character-tied deduction field is kept as flavor text only — it is no longer scored. Once all dilemmas in all 6 eras have `party_deductions` populated, this field can be removed from the type and all era data files.

**Acceptance:**
- All dilemmas in `src/data/eras/*.ts` have a complete `party_deductions: Record<PartyId, DeductionChallenge>`.
- `CharacterEvolution.deduction_challenge` removed from `src/types/index.ts`.
- All `evolution_history[eraId].deduction_challenge` blocks removed from era data files.
- `src/engine/scoring.ts:scoreDeduction()` removed or marked unused.
- `bun run build` passes.

### 2. Migrate remaining 5 eras to `party_positions` + `party_deductions`
**Why:** Plan 15 ships a vertical slice — only `E_GILDED` has the new per-party content. The other 5 eras are gated behind a "coming soon" overlay. This todo unlocks them.

**Per-era sub-items:**
- [ ] `E_PROGRESSIVE` (1900–1929)
- [ ] `E_NEW_DEAL` (1929–1945)
- [ ] `E_GREAT_SOCIETY` (1945–1980)
- [ ] `E_MANAGED_CARE` (1980–2010)
- [ ] `E_ACA_ERA` (2010–present)

**Per-era acceptance:**
- Each dilemma in the era has `party_positions: Record<PartyId, { advocated_option_id, rationale }>` filled for all four parties.
- Each dilemma has `party_deductions: Record<PartyId, DeductionChallenge>` with party-tailored questions.
- Optional: `priming_metric` populated where it sharpens the party-pick moment.
- "Coming soon" overlay removed for that era in `Dashboard` / `EraIntro` (or wherever it lives — see Plan 15 Task 10.4).

### 3. Generate party SVG assets
**Why:** Plan 15 wires `Party.svg` paths into the type system and UI but emoji fallbacks remain because asset generation is out of scope. Run the prompt generator to produce the four SVGs.

**Spec (already in plan 15):**
- 64×64 viewBox, single-color (party accent), transparent background, ~1.5px stroke, no text, no gradients.
- `labor_consumer.svg` (emerald), `medical_profession.svg` (sapphire), `private_industry.svg` (amber), `public_health.svg` (violet).
- Save to `public/assets/parties/<id>.svg`. Reference via `/assets/parties/<id>.svg`.

## Completed

(none yet)
```

**Step 2: Commit**

```bash
git add docs/todo.md
git commit -m "docs(todo): seed follow-up todos for plan 15 flow restructure"
```

---

## Phase 1 — Setup cleanup; kill `DILEMMA_PLAYER_SELECT`

### Task 1.1: Capture `playerCount` in `CONFIRM_SETUP`

**Files:**
- Modify: `src/store/gameReducer.ts` (the `CONFIRM_SETUP` action + the `GameAction` union)
- Modify: `src/components/PlayerSetup.tsx` (dispatch payload)

**Step 1: Update the action union**

In `src/store/gameReducer.ts`, change:
```typescript
| { type: 'CONFIRM_SETUP'; playerNames: string[] }
```
to:
```typescript
| { type: 'CONFIRM_SETUP'; playerNames: string[]; playerCount: number }
```

**Step 2: Update the reducer case**

In `src/store/gameReducer.ts`, replace the `case 'CONFIRM_SETUP'` block:
```typescript
case 'CONFIRM_SETUP': {
  const players = action.playerNames.map((name, i) => ({
    id: `P${i + 1}`,
    name: name.trim() || `Player ${i + 1}`,
    score: 0,
    color: playerColors[i],
    partyId: null as PartyId | null,
    collectedTermIds: [] as string[],
  }));
  return {
    ...state,
    players,
    defaultPlayerCount: action.playerCount,
    phase: 'ERA_INTRO',
  };
}
```

**Step 3: Update PlayerSetup dispatch**

In `src/components/PlayerSetup.tsx`, change `handleStart()`:
```typescript
const handleStart = () => {
  const playerNames = activePlayers.map(
    (name, i) => name.trim() || defaultNames[i] || `Player ${i + 1}`
  )
  dispatch({ type: 'CONFIRM_SETUP', playerNames, playerCount: count })
}
```

**Step 4: Type-check**

Run: `bun run build`
Expected: PASS

**Step 5: Commit**

```bash
git add src/store/gameReducer.ts src/components/PlayerSetup.tsx
git commit -m "feat(setup): capture player count in CONFIRM_SETUP"
```

### Task 1.2: Remove setup-era `PARTY_SELECT` routing (parties are now per-dilemma)

**Files:**
- Modify: `src/store/gameReducer.ts:202-213` (the `needsPartySelect` block in `ADVANCE_FROM_ERA_INTRO`)
- Delete: `src/components/PartySelect.tsx`
- Modify: `src/App.tsx:7,89` (remove PartySelect import + route)
- Modify: `src/types/index.ts:299-310` (remove `'PARTY_SELECT'` from `GamePhase`)
- Modify: `src/store/gameReducer.ts` (remove `SELECT_PARTY` + `CONFIRM_PARTY_SELECTIONS` actions and cases — they're setup-era; per-dilemma equivalents come in Phase 7)

**Step 1: Remove from `ADVANCE_FROM_ERA_INTRO`**

In `src/store/gameReducer.ts`, replace the end of `case 'ADVANCE_FROM_ERA_INTRO'`:
```typescript
// (delete the needsPartySelect const + the ternary referencing PARTY_SELECT)
return {
  ...state,
  currentDilemmaPlayerCount: state.defaultPlayerCount,
  dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets, ...characterWidgets],
  phase: hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD',
};
```

**Step 2: Remove the `SELECT_PARTY` and `CONFIRM_PARTY_SELECTIONS` actions + cases**

In `src/store/gameReducer.ts`, delete:
- The two lines in the `GameAction` union (`SELECT_PARTY`, `CONFIRM_PARTY_SELECTIONS`)
- The two `case` blocks (lines 441-452)

**Step 3: Remove from `GamePhase` union**

In `src/types/index.ts`:
```typescript
export type GamePhase =
  | 'SETUP'
  | 'ERA_INTRO'
  | 'CATALYST_GATE'
  | 'DASHBOARD'
  | 'DILEMMA_PLAYER_SELECT'      // removed in Phase 1 Task 1.3
  | 'CHARACTER_DETECTIVE'         // kept for now; removed in Phase 7
  | 'DILEMMA_VOTE'
  | 'DILEMMA_REVEAL'
  | 'ERA_SCORE_BOARD'
  | 'GAME_OVER';
```
(Just remove the `'PARTY_SELECT'` line.)

**Step 4: Delete `PartySelect.tsx`**

```bash
git rm src/components/PartySelect.tsx
```

**Step 5: Remove from `App.tsx`**

Remove the import line and the `{phase === 'PARTY_SELECT' && <PartySelect />}` line.

**Step 6: Type-check**

Run: `bun run build`
Expected: PASS. If `Layout.tsx` references `partyId`, that's fine — players have `partyId: null` until Phase 7.

**Step 7: Commit**

```bash
git add -A
git commit -m "refactor(setup): remove setup-era PARTY_SELECT — parties are now per-dilemma"
```

### Task 1.3: Delete `DilemmaPlayerSelect` component and phase

**Files:**
- Delete: `src/components/DilemmaPlayerSelect.tsx`
- Modify: `src/App.tsx` (remove import + route)
- Modify: `src/types/index.ts` (remove `'DILEMMA_PLAYER_SELECT'` from `GamePhase`)
- Modify: `src/store/gameReducer.ts` (remove `GO_TO_DILEMMA_SETUP`, `SET_DILEMMA_PLAYER_COUNT`, `CONFIRM_DILEMMA_PLAYER_COUNT` actions + their cases)

**Step 1: Delete the component**

```bash
git rm src/components/DilemmaPlayerSelect.tsx
```

**Step 2: Remove from App.tsx**

Remove the import line and `{phase === 'DILEMMA_PLAYER_SELECT' && <DilemmaPlayerSelect />}` route.

**Step 3: Remove from GamePhase union**

In `src/types/index.ts`, remove `'DILEMMA_PLAYER_SELECT'`.

**Step 4: Remove actions from reducer**

In `src/store/gameReducer.ts`:
- Remove `GO_TO_DILEMMA_SETUP`, `SET_DILEMMA_PLAYER_COUNT`, `CONFIRM_DILEMMA_PLAYER_COUNT` from the `GameAction` union (lines 114-116).
- Remove the three corresponding `case` blocks (lines 263-284).

**Step 5: Find Dashboard CTA that dispatched `GO_TO_DILEMMA_SETUP`**

Run: `grep -n "GO_TO_DILEMMA_SETUP" src/components/Dashboard.tsx`

The Dashboard "Next dilemma" button currently dispatches `GO_TO_DILEMMA_SETUP`. Temporarily change it to dispatch `{ type: 'START_DILEMMA' }` — Phase 7 will introduce the proper per-dilemma flow, but for now this gets us past type-check.

Actually wait — `START_DILEMMA` currently goes `CHARACTER_DETECTIVE → DILEMMA_VOTE`. The chain is: Dashboard → ??? → CharacterRegistry → DilemmaModal. For Phase 1, dispatch `{ type: 'OPEN_CHARACTER_DETECTIVE' }`. Add this action:

In the union: `| { type: 'OPEN_CHARACTER_DETECTIVE' }`
In the reducer:
```typescript
case 'OPEN_CHARACTER_DETECTIVE':
  return {
    ...state,
    currentDilemmaPlayerCount: state.defaultPlayerCount,
    characterAnswers: {},
    deductionPlayerIndex: 0,
    phase: 'CHARACTER_DETECTIVE',
  };
```

In Dashboard CTA, replace the dispatch with `dispatch({ type: 'OPEN_CHARACTER_DETECTIVE' })`.

**Step 6: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 7: Commit**

```bash
git add -A
git commit -m "refactor(flow): remove DILEMMA_PLAYER_SELECT — default count used throughout"
```

### Task 1.4: Collapse `currentDilemmaPlayerCount` into `defaultPlayerCount`

**Files:**
- Modify: `src/types/index.ts:330` (remove `currentDilemmaPlayerCount` field from `GameState`)
- Modify: `src/store/gameReducer.ts` (remove all references)
- Modify: `src/engine/selectors.ts` (any reference)
- Modify: any component that reads `state.currentDilemmaPlayerCount`

**Step 1: Find all references**

Run: `grep -rn "currentDilemmaPlayerCount" src/`

Expected: ~10–15 references across reducer, selectors, components.

**Step 2: Replace with `defaultPlayerCount`**

For each reference, replace `state.currentDilemmaPlayerCount` with `state.defaultPlayerCount`. Use `replace_all` in the Edit tool per file.

**Step 3: Remove the field from `GameState`**

In `src/types/index.ts`, delete the line:
```typescript
currentDilemmaPlayerCount: number;
```

**Step 4: Remove from `initialState`**

In `src/store/gameReducer.ts`, delete the `currentDilemmaPlayerCount: 2,` line from `initialState`.

**Step 5: Remove from any `return` block in reducer**

Search reducer for `currentDilemmaPlayerCount:` (with the colon — i.e., setter usage) and delete those lines.

**Step 6: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 7: Smoke test**

Run: `bun run dev` and walk: PlayerSetup → ERA_INTRO → CATALYST_GATE → Dashboard → click "Next dilemma" CTA → should reach `CHARACTER_DETECTIVE` directly (skipping player-count selection).

**Step 8: Commit**

```bash
git add -A
git commit -m "refactor(state): collapse currentDilemmaPlayerCount into defaultPlayerCount"
```

---

## Phase 2 — Metrics migrate to `Record<string, number>`

### Task 2.1: Loosen `MacroMetrics` type

**Files:**
- Modify: `src/types/index.ts:26-38`

**Step 1: Change the types**

Replace:
```typescript
export interface MetricModifiers {
  royal_treasury_or_federal_power?: number;
  social_cohesion_or_labor_protection?: number;
  market_capitalization_private?: number;
  institutional_debt_index?: number;
}

export interface MacroMetrics {
  royal_treasury_or_federal_power: number;
  social_cohesion_or_labor_protection: number;
  market_capitalization_private: number;
  institutional_debt_index: number;
}
```

with:
```typescript
/**
 * Dynamic metric map. Metrics may be introduced at game start (the four founders)
 * or by catalysts/dilemmas during play. All values are clamped 0–100.
 */
export type MacroMetrics = Record<string, number>;
export type MetricModifiers = Partial<Record<string, number>>;

/** String-literal union of metrics that exist at game start. New metrics extend this. */
export type FounderMetricId =
  | 'royal_treasury_or_federal_power'
  | 'social_cohesion_or_labor_protection'
  | 'market_capitalization_private'
  | 'institutional_debt_index';
```

**Step 2: Type-check**

Run: `bun run build`
Expected: likely a few errors in `applyMetrics()` and metric-display code that destructured the four keys explicitly. Fix in Task 2.2.

### Task 2.2: Update `applyMetrics` helper to tolerate unknown keys

**Files:**
- Modify: `src/store/gameReducer.ts:7-19`

**Step 1: Rewrite the helper**

Replace the existing `applyMetrics`:
```typescript
function applyMetrics(current: MacroMetrics, mods: MetricModifiers): MacroMetrics {
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const out: MacroMetrics = { ...current };
  for (const [key, delta] of Object.entries(mods)) {
    if (delta === undefined) continue;
    const prev = out[key] ?? 0;
    out[key] = clamp(prev + delta);
  }
  return out;
}
```

**Step 2: Type-check**

Run: `bun run build`
Expected: any remaining errors are in display code (`MetricsPanel`, `MiniDashboard`). Fix them by iterating `Object.entries(state.macroMetrics)` and using the `metrics.ts` config for labels rather than typed keys.

**Step 3: Smoke test**

Run: `bun run dev` and verify the dashboard metric panel still shows the four founding metrics with values, and a structural-debt-applying dilemma still moves them.

**Step 4: Commit**

```bash
git add -A
git commit -m "refactor(metrics): migrate MacroMetrics to Record<string,number> for dynamic introduction"
```

### Task 2.3: Make `metrics.ts` extensible

**Files:**
- Modify: `src/data/metrics.ts`

**Step 1: Read current shape**

Read `src/data/metrics.ts`. It exports `MetricConfig[]`.

**Step 2: Allow runtime registration**

Convert to a mutable map + a registration helper:
```typescript
import type { LS } from '../types'

export interface MetricConfig {
  id: string
  label: LS
  description: LS
  color: string
  /** True for metrics that should appear from game start (the four founders). */
  founder?: boolean
}

const _registry: Map<string, MetricConfig> = new Map()

export function registerMetric(config: MetricConfig): void {
  if (!_registry.has(config.id)) _registry.set(config.id, config)
}

export function getMetricConfig(id: string): MetricConfig | undefined {
  return _registry.get(id)
}

export function listMetrics(): MetricConfig[] {
  return Array.from(_registry.values())
}

// ── Founders (registered eagerly at module load) ───────────────
const founders: MetricConfig[] = [
  // copy the existing 4 entries here, with founder: true on each
]
founders.forEach(registerMetric)
```

**Step 3: Update consumers**

`grep -rn "metrics.ts\|MetricConfig" src/` — update any component that imported the array to call `listMetrics()` instead.

**Step 4: Type-check + smoke test**

Run: `bun run build` (PASS), `bun run dev` (metric panel still renders all four).

**Step 5: Commit**

```bash
git add -A
git commit -m "refactor(metrics): registry pattern allows runtime metric introduction"
```

---

## Phase 3 — Year-ordered event queue per era

### Task 3.1: Add `year: number` to `Dilemma` + populate in E_GILDED

**Files:**
- Modify: `src/types/index.ts:122-129`
- Modify: `src/data/eras/e_gilded.ts`

**Step 1: Add field to type**

In `src/types/index.ts`:
```typescript
export interface Dilemma {
  id: string;
  year: number;                  // historical year used for chronological event ordering
  topic: LS;
  characters_involved: string[];
  the_historical_dilemma: LS;
  options: Record<string, DilemmaOption>;
  historical_truth_node: HistoricalTruthNode;
}
```

**Step 2: Populate in E_GILDED**

Read `src/data/eras/e_gilded.ts`. For each dilemma in the era, add a `year:` field. Reference the existing `historical_truth_node.narrative_reveal` text and `docs/vault/dilemmas/dilemma_index.md` to pick historically accurate years. Gilded Age dilemmas should land in 1880–1900.

**Step 3: Populate stub years in other 5 eras**

For each of `e_progressive.ts`, `e_new_deal.ts`, `e_great_society.ts`, `e_managed_care.ts`, `e_aca_era.ts`, add a `year` to each dilemma. Use the midpoint of the era's year range as a placeholder — exact dates land when each era's content migrates (todo #2).

**Step 4: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat(data): add year field to Dilemma for chronological event ordering"
```

### Task 3.2: Define `EraEventRef` + state cursor

**Files:**
- Modify: `src/types/index.ts`
- Modify: `src/store/gameReducer.ts` (`initialState`, `GameState`)

**Step 1: Add types**

In `src/types/index.ts` near the bottom (or near `GamePhase`):
```typescript
export type EraEventRef =
  | { kind: 'catalyst'; key: string; year: number }
  | { kind: 'dilemma';  key: string; year: number };
```

**Step 2: Add to `GameState`**

Add field:
```typescript
currentEraEvents: EraEventRef[];
currentEraEventIndex: number;
```

**Step 3: Keep old cursors temporarily**

Do NOT remove `currentCatalystKeys/Index` and `currentDilemmaKeys/Index` yet — Task 3.5 will remove them after selectors are migrated. This avoids a build break mid-task.

**Step 4: Initialise in `initialState`**

Add a helper:
```typescript
function buildEraEvents(eraId: string): EraEventRef[] {
  const era = gameData.timeline.eras[eraId];
  const catalysts: EraEventRef[] = Object.entries(era.catalyst_events).map(
    ([key, c]) => ({ kind: 'catalyst', key, year: c.year })
  );
  const dilemmas: EraEventRef[] = Object.entries(era.dilemmas).map(
    ([key, d]) => ({ kind: 'dilemma', key, year: d.year })
  );
  return [...catalysts, ...dilemmas].sort((a, b) => a.year - b.year);
}
```

In `initialState`:
```typescript
currentEraEvents: buildEraEvents(firstEraId),
currentEraEventIndex: 0,
```

**Step 5: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 6: Commit**

```bash
git add -A
git commit -m "feat(state): introduce EraEventRef + currentEraEvents cursor"
```

### Task 3.3: Update selectors to use the event cursor

**Files:**
- Modify: `src/engine/selectors.ts`

**Step 1: Read current selectors**

Read `src/engine/selectors.ts` to find `selectCurrentCatalyst` and `selectCurrentDilemma`.

**Step 2: Rewrite both**

```typescript
import type { CatalystEvent, Dilemma, GameState } from '../types'
import { gameData } from '../data/gameData'

export function selectCurrentEvent(state: GameState) {
  return state.currentEraEvents[state.currentEraEventIndex];
}

export function selectCurrentCatalyst(state: GameState): CatalystEvent | undefined {
  const evt = selectCurrentEvent(state);
  if (!evt || evt.kind !== 'catalyst') return undefined;
  const eraId = state.eraOrder[state.currentEraIndex];
  return gameData.timeline.eras[eraId].catalyst_events[evt.key];
}

export function selectCurrentDilemma(state: GameState): Dilemma | undefined {
  const evt = selectCurrentEvent(state);
  if (!evt || evt.kind !== 'dilemma') return undefined;
  const eraId = state.eraOrder[state.currentEraIndex];
  return gameData.timeline.eras[eraId].dilemmas[evt.key];
}
```

Keep `selectCurrentEra`, `selectCurrentVoter`, etc. unchanged.

**Step 3: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 4: Commit**

```bash
git add -A
git commit -m "refactor(selectors): derive current catalyst/dilemma from event cursor"
```

### Task 3.4: Rewire `ADVANCE_FROM_ERA_INTRO`, `DISMISS_CATALYST`, `APPLY_DILEMMA_OUTCOME`

**Files:**
- Modify: `src/store/gameReducer.ts`

**Step 1: `ADVANCE_FROM_ERA_INTRO`**

After the existing widget-spawn logic, decide next phase by inspecting the first event:
```typescript
const firstEvent = state.currentEraEvents[0];
const nextPhase =
  firstEvent?.kind === 'catalyst' ? 'CATALYST_GATE'
  : firstEvent?.kind === 'dilemma' ? 'DASHBOARD'   // dilemmas still flow through Dashboard CTA
  : 'DASHBOARD';

return {
  ...state,
  currentEraEventIndex: 0,
  dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets, ...characterWidgets],
  phase: nextPhase,
};
```

(Note: dilemmas always flow through Dashboard so the player can survey before entering. Catalysts pre-empt that.)

**Step 2: `DISMISS_CATALYST`**

After applying chart updates and spawning the catalyst widget, advance the cursor:
```typescript
const nextEventIndex = state.currentEraEventIndex + 1;
const nextEvent = state.currentEraEvents[nextEventIndex];
const phase =
  !nextEvent ? 'ERA_SCORE_BOARD'
  : nextEvent.kind === 'catalyst' ? 'CATALYST_GATE'
  : 'DASHBOARD';

return {
  ...state,
  chartData: newChartData,
  dashboardWidgets: newDashboardWidgets,
  currentEraEventIndex: nextEventIndex,
  phase,
};
```

**Step 3: `APPLY_DILEMMA_OUTCOME`**

Replace `currentDilemmaIndex` advancement with event cursor advancement:
```typescript
const nextEventIndex = state.currentEraEventIndex + 1;
const nextEvent = state.currentEraEvents[nextEventIndex];
const phase =
  !nextEvent ? 'ERA_SCORE_BOARD'
  : nextEvent.kind === 'catalyst' ? 'CATALYST_GATE'
  : 'DASHBOARD';

return {
  ...state,
  macroMetrics,
  activePatchIds,
  players,
  dashboardWidgets,
  currentEraEventIndex: nextEventIndex,
  currentVotes: [],
  votingPlayerIndex: 0,
  showPassScreen: false,
  deductionPlayerIndex: 0,
  characterAnswers: {},
  phase,
};
```

**Step 4: `NEXT_ERA`**

Replace the catalyst/dilemma key initialization with event-list build:
```typescript
const nextEraId = state.eraOrder[nextEraIndex];
return {
  ...state,
  currentEraIndex: nextEraIndex,
  currentEraEvents: buildEraEvents(nextEraId),
  currentEraEventIndex: 0,
  // ... rest unchanged
  phase: 'ERA_INTRO',
};
```

**Step 5: Type-check**

Run: `bun run build`
Expected: PASS. Some unused-variable errors from leftover `currentCatalystKeys` / `currentDilemmaKeys` — fine, leave them; Task 3.5 removes them.

**Step 6: Commit**

```bash
git add -A
git commit -m "refactor(flow): drive era progression from unified event cursor"
```

### Task 3.5: Remove dead `currentCatalystKeys/Index` + `currentDilemmaKeys/Index`

**Files:**
- Modify: `src/types/index.ts` (`GameState`)
- Modify: `src/store/gameReducer.ts`

**Step 1: Find remaining references**

Run: `grep -rn "currentCatalystKeys\|currentCatalystIndex\|currentDilemmaKeys\|currentDilemmaIndex" src/`

**Step 2: Delete the field declarations from `GameState`**

Remove all four lines from `src/types/index.ts`.

**Step 3: Delete from `initialState`**

Remove the four field initializers.

**Step 4: Replace any remaining read usage**

Components that read `state.currentDilemmaIndex` (e.g., progress indicators like "Dilemma 2 of 4") should derive from `currentEraEvents.filter(e => e.kind === 'dilemma')` indexed by current event. Add a selector:
```typescript
export function selectCurrentDilemmaOrdinal(state: GameState): { ordinal: number; total: number } {
  const dilemmaEvents = state.currentEraEvents.filter(e => e.kind === 'dilemma');
  const currentDilemmaEventKey = (() => {
    const evt = state.currentEraEvents[state.currentEraEventIndex];
    return evt?.kind === 'dilemma' ? evt.key : null;
  })();
  const ordinal = currentDilemmaEventKey
    ? dilemmaEvents.findIndex(e => e.key === currentDilemmaEventKey) + 1
    : 0;
  return { ordinal, total: dilemmaEvents.length };
}
```

**Step 5: Type-check + smoke test**

Run: `bun run build` (PASS), `bun run dev`. Walk a full era: catalyst → dashboard → dilemma → reveal → next dilemma → ... → score board. Order should match historical year sort.

**Step 6: Commit**

```bash
git add -A
git commit -m "refactor(state): remove split catalyst/dilemma cursors — events drive progression"
```

---

## Phase 4 — Fixed footer Timeline

### Task 4.1: Add `viewingEraIndex` + `JUMP_TO_ERA_REVIEW` action

**Files:**
- Modify: `src/types/index.ts` (`GameState`)
- Modify: `src/store/gameReducer.ts`

**Step 1: Add field**

In `GameState`:
```typescript
viewingEraIndex: number | null;   // null = view current era; number = read-only review of past era
```

**Step 2: Initialise**

In `initialState`: `viewingEraIndex: null,`

**Step 3: Add action**

In the `GameAction` union:
```typescript
| { type: 'JUMP_TO_ERA_REVIEW'; eraIndex: number }
| { type: 'EXIT_ERA_REVIEW' }
```

**Step 4: Add reducer cases**

```typescript
case 'JUMP_TO_ERA_REVIEW': {
  if (action.eraIndex > state.currentEraIndex) return state; // future eras locked
  return { ...state, viewingEraIndex: action.eraIndex, phase: 'DASHBOARD' };
}
case 'EXIT_ERA_REVIEW': {
  return { ...state, viewingEraIndex: null };
}
```

**Step 5: Add a "viewing era" selector**

In `src/engine/selectors.ts`:
```typescript
export function selectViewingEra(state: GameState) {
  const idx = state.viewingEraIndex ?? state.currentEraIndex;
  return gameData.timeline.eras[state.eraOrder[idx]];
}
```

Expose `viewingEra` via `GameContext.tsx`.

**Step 6: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat(timeline): add viewingEraIndex + JUMP_TO_ERA_REVIEW action"
```

### Task 4.2: Create `TimelineFooter` component

**Files:**
- Create: `src/components/TimelineFooter.tsx`

**Step 1: Write the component**

```tsx
import { useGame } from '../store/GameContext'
import { eraMeta } from '../data/eraMeta'
import { gameData } from '../data/gameData'

export function TimelineFooter() {
  const { state, dispatch, t, loc } = useGame()

  // Hide rules: not visible on ERA_INTRO or during voting/party-pick secrecy phases
  const hidden =
    state.phase === 'ERA_INTRO' ||
    state.phase === 'DILEMMA_VOTE' ||
    state.phase === 'PARTY_PICK' ||
    state.phase === 'PARTY_DEDUCTION' ||
    state.phase === 'PARTY_VOTE'
  if (hidden) return null

  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex

  return (
    <div className="fixed bottom-0 inset-x-0 z-20 border-t border-ink-700 bg-ink-900/95 backdrop-blur px-4 py-2">
      <div className="flex items-center gap-1 overflow-x-auto">
        {state.eraOrder.map((eraId, idx) => {
          const era = gameData.timeline.eras[eraId]
          const meta = eraMeta[eraId]
          const isCurrent = idx === state.currentEraIndex
          const isViewing = idx === viewingIdx
          const isLocked = idx > state.currentEraIndex

          return (
            <button
              key={eraId}
              disabled={isLocked}
              onClick={() => {
                if (idx === state.currentEraIndex) {
                  dispatch({ type: 'EXIT_ERA_REVIEW' })
                } else {
                  dispatch({ type: 'JUMP_TO_ERA_REVIEW', eraIndex: idx })
                }
              }}
              className={`flex-shrink-0 font-mono text-xs px-3 py-1.5 border transition-colors ${
                isLocked
                  ? 'text-ink-700 border-ink-800 cursor-not-allowed'
                  : isViewing
                  ? 'text-ink-950 border-amber-500'
                  : 'text-ink-300 border-ink-700 hover:border-amber-500'
              }`}
              style={{
                backgroundColor: isViewing
                  ? meta?.accentColor ?? '#fbbf24'
                  : 'transparent',
              }}
              title={loc(era.name)}
            >
              <span className="font-bold">{era.years}</span>
              <span className="hidden sm:inline ml-2 opacity-80">{loc(era.name)}</span>
              {isCurrent && state.viewingEraIndex !== null && (
                <span className="ml-2 text-amber-400">●</span>
              )}
            </button>
          )
        })}
        {state.viewingEraIndex !== null && (
          <button
            onClick={() => dispatch({ type: 'EXIT_ERA_REVIEW' })}
            className="ms-auto font-mono text-xs px-3 py-1.5 border border-amber-600 text-amber-400 hover:bg-amber-950"
          >
            {t('timeline_return_current')} →
          </button>
        )}
      </div>
    </div>
  )
}
```

**Step 2: Add i18n key `timeline_return_current`**

In `src/i18n/index.ts`:
- `en: { timeline_return_current: 'Return to current era' }`
- `he: { timeline_return_current: 'חזור לעידן הנוכחי' }`

**Step 3: Mount in App**

In `src/App.tsx`, add import and render in `GameRouter`:
```tsx
import { TimelineFooter } from './components/TimelineFooter'
// ...
<TimelineFooter />
```

Place it as a sibling of `BottomToolbar`.

**Step 4: Adjust BottomToolbar position**

In `BottomToolbar` in `App.tsx:27`: change `bottom-4` to `bottom-16` so the toolbar sits above the timeline footer.

**Step 5: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 6: Smoke test**

Run: `bun run dev`:
- Start game → ERA_INTRO: footer should be hidden.
- Continue → CATALYST/DASHBOARD: footer visible, current era pill highlighted with era accent color.
- Future eras: disabled, ink-800 styling.
- Click a past era pill (after game advances): dashboard re-renders for that era; "Return to current era" link appears at the end.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat(timeline): fixed footer for era navigation w/ read-only past-era review"
```

### Task 4.3: Dashboard uses `viewingEra` instead of `currentEra`

**Files:**
- Modify: `src/components/Dashboard.tsx`
- Modify: `src/store/GameContext.tsx`

**Step 1: Expose `viewingEra` via context**

In `src/store/GameContext.tsx`, add:
```typescript
const viewingEra = selectViewingEra(state);
// ... include in context value
```

**Step 2: Dashboard reads viewingEra**

In `src/components/Dashboard.tsx`, replace `currentEra` references with `viewingEra` where they affect:
- Which era's charts to highlight
- Which dilemma CTA to render (only if `viewingEra === currentEra`; otherwise show "Review only" badge)

**Step 3: Smoke test**

Boot dev. After completing era 0, click era 0 in the footer from era 1. Dashboard should re-render era 0 content with a "Review only" indicator and no "Next dilemma" CTA.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat(dashboard): respect viewingEraIndex for read-only past-era review"
```

---

## Phase 5 — Dashboard: one widget per metric, full timeline, catalyst dots

### Task 5.1: One chart widget per metric (drop per-era proliferation)

**Files:**
- Modify: `src/store/gameReducer.ts:160-172` (`ADVANCE_FROM_ERA_INTRO` chart widget spawn)

**Step 1: Find the spawn block**

The current logic creates `widget_chart_${eraId}_${chartId}` widgets — one per era per chart. Replace with a single widget per chart, era-agnostic.

**Step 2: Rewrite**

```typescript
// Spawn chart widgets ONCE per chartId across the whole game.
const chartWidgets: DashboardWidget[] = Object.entries(era.era_dashboard.historical_charts)
  .map(([chartId, chart]) => ({
    id: `widget_chart_${chartId}`,
    type: 'stat_chart' as const,
    title: chart.chart_title,
    description: chart.axis_y_label,
    sourceId: chartId,
    sourceType: 'chart' as const,
    unlockedAtEraIndex: state.currentEraIndex,
    size: 'large' as const,
    chartData: { chartId, eraId },
  }))
  .filter(w => !state.dashboardWidgets.some(existing => existing.id === w.id));
```

**Step 3: Verify chartData payload still works**

`widgets/StatChartWidget` (or wherever charts render) reads `widget.chartData.chartId` and looks up `state.chartData[chartId]`. With era-agnostic IDs, that's fine — `state.chartData` is already keyed by chartId.

**Step 4: Type-check + smoke**

Run: `bun run build`, then `bun run dev`. Advance through 2 eras; verify only one widget per metric exists in the dashboard, and its line extends as new years come in.

**Step 5: Commit**

```bash
git add -A
git commit -m "refactor(dashboard): one chart widget per metric (era-agnostic)"
```

### Task 5.2: Load full 1860→present chart data at game start

**Files:**
- Modify: `src/store/gameReducer.ts:27-38` (`initChartData`)

**Step 1: Rewrite `initChartData`**

Instead of loading only the first era's `historical_data_up_to_now`, walk ALL eras at game start and merge:
```typescript
function initFullChartData(): Record<string, Array<{ year: number; us_value: number; global_value: number }>> {
  const result: Record<string, Array<{ year: number; us_value: number; global_value: number }>> = {};
  for (const eraId of defaultEraOrder) {
    const era = gameData.timeline.eras[eraId];
    for (const [chartId, chart] of Object.entries(era.era_dashboard.historical_charts)) {
      const incoming = Object.entries(chart.historical_data_up_to_now).map(([yr, vals]) => ({
        year: Number(yr),
        us_value: vals.us_value,
        global_value: vals.global_value,
      }));
      const existing = result[chartId] ?? [];
      // Dedupe by year — later eras may overlap with earlier
      const byYear = new Map<number, { year: number; us_value: number; global_value: number }>();
      [...existing, ...incoming].forEach(p => byYear.set(p.year, p));
      result[chartId] = Array.from(byYear.values()).sort((a, b) => a.year - b.year);
    }
  }
  return result;
}
```

**Step 2: Use it in initialState**

```typescript
chartData: initFullChartData(),
```

**Step 3: Remove the per-era reload in `NEXT_ERA`**

Catalysts still extend chartData via `graph_progression_update` — keep that. But remove the `chartData: { ...state.chartData, ...initChartData(nextEraId) }` line in `NEXT_ERA` since data is pre-loaded.

**Step 4: Type-check + smoke**

Run: `bun run build`, then `bun run dev`. Dashboard charts at game start should already span the full historical range.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat(dashboard): preload full 1860→present chart data at game start"
```

### Task 5.3: Highlight current era band on charts

**Files:**
- Modify: the chart widget renderer (likely `src/components/widgets/StatChartWidget.tsx`)

**Step 1: Locate the chart renderer**

Run: `grep -rn "stat_chart\|ResponsiveContainer\|LineChart" src/components/`

**Step 2: Add a current-era band**

In the chart renderer, derive the current era's year range from `gameData.timeline.eras[state.eraOrder[state.currentEraIndex]].years` (parse "1860–1900" format). Add a Recharts `<ReferenceArea>`:
```tsx
import { ReferenceArea } from 'recharts'
// ...inside <LineChart>:
<ReferenceArea
  x1={eraStartYear}
  x2={eraEndYear}
  fill="var(--era-accent)"
  fillOpacity={0.08}
  ifOverflow="visible"
/>
```

Add a parser helper in `src/utils/eraYears.ts`:
```typescript
export function parseEraYears(yearsStr: string): { start: number; end: number } {
  const [a, b] = yearsStr.split(/[–-]/).map(s => parseInt(s.trim(), 10));
  return { start: a, end: b || new Date().getFullYear() };
}
```

**Step 3: Smoke test**

Run: `bun run dev`. The current era's range should be visually banded on every chart. Past/future remain at full opacity.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat(dashboard): shade current-era band on metric charts"
```

### Task 5.4: Catalyst dots on charts

**Files:**
- Modify: the chart widget renderer

**Step 1: Collect catalyst-year refs**

From within the chart widget, derive all catalysts:
```typescript
import { gameData } from '../../data/gameData'
const catalystRefs = Object.values(gameData.timeline.eras).flatMap(era =>
  Object.values(era.catalyst_events).map(c => ({
    id: c.id,
    year: c.year,
    title: c.title,
    accent: eraMeta[era.id]?.accentColor ?? '#fbbf24',
  }))
)
```

(GL-8 reminder: this is a widget reading `gameData` directly. To stay compliant, add a selector `selectAllCatalystRefs()` to `selectors.ts` and expose via context, OR move catalyst-derivation to a memoised hook in `src/hooks/useCatalystRefs.ts`. Prefer the hook for widgets — same effect, cleaner ownership.)

**Step 2: Render `<ReferenceDot>` per catalyst**

```tsx
import { ReferenceDot } from 'recharts'
{catalystRefs.map(c => (
  <ReferenceDot
    key={c.id}
    x={c.year}
    y={/* some value on the chart — top of chart works fine */}
    r={4}
    fill={c.accent}
    stroke="#fff"
    strokeWidth={1}
    ifOverflow="visible"
    isFront
  >
    <title>{loc(c.title)}</title>
  </ReferenceDot>
))}
```

For y-placement, anchor to the chart's max value or use a fixed `yAxisId` "events" trick. Simplest: anchor at the top boundary using `y={chartMax}`.

**Step 3: Smoke test**

Run: `bun run dev`. Every chart should show colored dots at catalyst years across the full timeline. Hover shows the catalyst title.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat(dashboard): catalyst event dots overlay on metric charts"
```

---

## Phase 6 — Cinematic catalyst + `DASHBOARD_WALKTHROUGH`

### Task 6.1: Extend `CatalystEvent` with `metric_introduced`

**Files:**
- Modify: `src/types/index.ts:221-231`

**Step 1: Add the optional field**

```typescript
export interface CatalystEvent {
  id: string;
  title: LS;
  year: number;
  narrative_context: LS;
  widget_unlock: WidgetUnlock;
  graph_progression_update: {
    target_chart_id: string;
    new_data_points: DataPoint[];
  };
  metric_introduced?: {
    metric_id: string;        // can be a new ID, or align with existing FounderMetricId
    label: LS;
    explanation: LS;
    baseline_value: number;
    tension_with?: string;
    color?: string;
  };
}
```

**Step 2: Type-check**

Run: `bun run build`
Expected: PASS (existing catalysts have no `metric_introduced`, so they're unaffected).

**Step 3: Commit**

```bash
git add -A
git commit -m "feat(types): CatalystEvent.metric_introduced for runtime metric introduction"
```

### Task 6.2: Add `DASHBOARD_WALKTHROUGH` phase + routing

**Files:**
- Modify: `src/types/index.ts` (GamePhase)
- Modify: `src/store/gameReducer.ts` (DISMISS_CATALYST + new action)

**Step 1: Add to GamePhase**

```typescript
| 'DASHBOARD_WALKTHROUGH'
```

**Step 2: Add state field**

```typescript
walkthroughTargetMetricId: string | null;
```

In `initialState`: `walkthroughTargetMetricId: null,`

**Step 3: Add action**

```typescript
| { type: 'DISMISS_WALKTHROUGH' }
```

**Step 4: Update `DISMISS_CATALYST`**

After applying chart updates / spawning catalyst widget, check for new metric:
```typescript
let nextPhase: GamePhase;
let newMacroMetrics = state.macroMetrics;
let walkthroughTargetMetricId: string | null = null;

if (catalyst?.metric_introduced) {
  const { metric_id, baseline_value, label, explanation, color } = catalyst.metric_introduced;
  if (!(metric_id in newMacroMetrics)) {
    newMacroMetrics = { ...newMacroMetrics, [metric_id]: baseline_value };
    registerMetric({   // imported from data/metrics
      id: metric_id,
      label,
      description: explanation,
      color: color ?? '#fbbf24',
    });
    walkthroughTargetMetricId = metric_id;
  }
}

const nextEventIndex = state.currentEraEventIndex + 1;
const nextEvent = state.currentEraEvents[nextEventIndex];

if (walkthroughTargetMetricId) {
  nextPhase = 'DASHBOARD_WALKTHROUGH';
} else if (!nextEvent) {
  nextPhase = 'ERA_SCORE_BOARD';
} else if (nextEvent.kind === 'catalyst') {
  nextPhase = 'CATALYST_GATE';
} else {
  nextPhase = 'DASHBOARD';
}

return {
  ...state,
  chartData: newChartData,
  dashboardWidgets: newDashboardWidgets,
  macroMetrics: newMacroMetrics,
  walkthroughTargetMetricId,
  currentEraEventIndex: nextEventIndex,
  phase: nextPhase,
};
```

**Step 5: Add `DISMISS_WALKTHROUGH` case**

```typescript
case 'DISMISS_WALKTHROUGH': {
  const nextEvent = state.currentEraEvents[state.currentEraEventIndex];
  const phase =
    !nextEvent ? 'ERA_SCORE_BOARD'
    : nextEvent.kind === 'catalyst' ? 'CATALYST_GATE'
    : 'DASHBOARD';
  return { ...state, walkthroughTargetMetricId: null, phase };
}
```

**Step 6: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat(metrics): DASHBOARD_WALKTHROUGH phase when catalyst introduces new metric"
```

### Task 6.3: Cinematic CatalystGate

**Files:**
- Modify: `src/components/CatalystGate.tsx`

**Step 1: Rewrite as full-bleed staged sequence**

```tsx
import { useEffect, useState } from 'react'
import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'

type Stage = 'year' | 'title' | 'narrative' | 'metric' | 'ready'

export function CatalystGate() {
  const { state, actions, t, loc, currentCatalyst } = useGame()
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const [stage, setStage] = useState<Stage>('year')

  useEffect(() => {
    setStage('year')
    const t1 = setTimeout(() => setStage('title'), 900)
    const t2 = setTimeout(() => setStage('narrative'), 1800)
    const t3 = setTimeout(() => setStage(currentCatalyst?.metric_introduced ? 'metric' : 'ready'), 2700)
    const t4 = setTimeout(() => setStage('ready'), 4200)
    return () => { [t1, t2, t3, t4].forEach(clearTimeout) }
  }, [currentCatalyst?.id])

  if (!currentCatalyst) return null

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: 'var(--era-accent-bg, #0a0a0a)' }}
    >
      <div className={`transition-opacity duration-700 ${stage === 'year' || stage !== 'year' ? 'opacity-100' : 'opacity-0'}`}>
        <div className="font-mono text-7xl md:text-9xl font-bold text-white tracking-tighter">
          {currentCatalyst.year}
        </div>
      </div>

      <div className={`mt-8 max-w-3xl transition-all duration-700 ${stage === 'title' || stage === 'narrative' || stage === 'metric' || stage === 'ready' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="font-mono text-xs text-rose-400 uppercase tracking-widest mb-3">
          ⚡ {t('breaking_news')}
        </div>
        <h1 className="font-mono text-3xl md:text-5xl font-bold text-white leading-tight">
          {loc(currentCatalyst.title)}
        </h1>
      </div>

      <div className={`mt-8 max-w-2xl transition-opacity duration-700 ${stage === 'narrative' || stage === 'metric' || stage === 'ready' ? 'opacity-100' : 'opacity-0'}`}>
        <p className="font-mono text-base text-ink-200 leading-relaxed">
          <GlossaryText text={loc(currentCatalyst.narrative_context)} />
        </p>
      </div>

      {currentCatalyst.metric_introduced && (
        <div className={`mt-8 border border-amber-600 bg-ink-900 p-5 max-w-xl transition-opacity duration-700 ${stage === 'metric' || stage === 'ready' ? 'opacity-100' : 'opacity-0'}`}>
          <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-2">
            📊 {t('new_metric_introduced')}
          </div>
          <div className="font-mono text-lg font-bold text-amber-300 mb-1">
            {loc(currentCatalyst.metric_introduced.label)}
          </div>
          <div className="font-mono text-sm text-ink-300">
            {loc(currentCatalyst.metric_introduced.explanation)}
          </div>
        </div>
      )}

      <button
        onClick={actions.dismissCatalyst}
        disabled={stage !== 'ready'}
        className={`mt-12 bg-rose-800 hover:bg-rose-700 disabled:opacity-30 text-white font-mono font-bold py-3 px-12 tracking-wider uppercase transition-all`}
      >
        {t('dismiss_catalyst')} →
      </button>
    </div>
  )
}
```

**Step 2: Add i18n key `new_metric_introduced`**

`en: 'New metric introduced'`, `he: 'מדד חדש הוצג'`

**Step 3: Smoke test**

Run: `bun run dev`. Watch a catalyst gate — year fades in, then title, then narrative, then (if metric_introduced) the metric box. Continue button only active at the end.

**Step 4: Commit**

```bash
git add -A
git commit -m "feat(catalyst): cinematic full-bleed catalyst gate w/ staged reveal"
```

### Task 6.4: `DashboardWalkthrough` overlay

**Files:**
- Create: `src/components/DashboardWalkthrough.tsx`
- Modify: `src/App.tsx`

**Step 1: Write the overlay**

```tsx
import { useGame } from '../store/GameContext'
import { Dashboard } from './Dashboard'
import { getMetricConfig } from '../data/metrics'

export function DashboardWalkthrough() {
  const { state, dispatch, t, loc } = useGame()
  const targetId = state.walkthroughTargetMetricId
  const target = targetId ? getMetricConfig(targetId) : null

  return (
    <div>
      <Dashboard />
      {target && (
        <div className="fixed inset-0 z-30 bg-ink-950/70 flex items-end justify-center pb-24">
          <div className="bg-ink-900 border border-amber-500 p-6 max-w-xl mx-4">
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-3">
              📊 {t('walkthrough_new_metric')}
            </div>
            <div className="font-mono text-xl font-bold text-white mb-2">{loc(target.label)}</div>
            <div className="font-mono text-sm text-ink-300 mb-4">{loc(target.description)}</div>
            <button
              onClick={() => dispatch({ type: 'DISMISS_WALKTHROUGH' })}
              className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
            >
              {t('walkthrough_got_it')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
```

**Step 2: Add i18n keys**

`walkthrough_new_metric: 'A new metric joins the dashboard'`, `walkthrough_got_it: 'Got it'` (+ Hebrew).

**Step 3: Mount in App**

In `src/App.tsx`:
```tsx
{phase === 'DASHBOARD_WALKTHROUGH' && <DashboardWalkthrough />}
```

**Step 4: Add to a future catalyst's data for testing**

Edit one catalyst in E_GILDED to include a `metric_introduced` for smoke-test purposes. (Keep this minimal — content adjustments come in Task 10.)

**Step 5: Smoke test**

Run: `bun run dev`. Trigger the catalyst with the new metric. Verify cinematic gate → walkthrough overlay → dismiss returns to event loop.

**Step 6: Commit**

```bash
git add -A
git commit -m "feat(metrics): DashboardWalkthrough overlay introduces new metric to player"
```

---

## Phase 7 — Per-dilemma flow: party pick + party deduction + party vote

### Task 7.1: Type changes — `party_positions`, `party_deductions`, `priming_metric`

**Files:**
- Modify: `src/types/index.ts`

**Step 1: Extend `Dilemma`**

```typescript
export interface PartyPosition {
  advocated_option_id: string;
  rationale: LS;
}

export interface Dilemma {
  id: string;
  year: number;
  topic: LS;
  characters_involved: string[];
  the_historical_dilemma: LS;
  options: Record<string, DilemmaOption>;
  historical_truth_node: HistoricalTruthNode;

  // NEW — these are optional during migration; gating UI checks presence
  party_positions?: Record<PartyId, PartyPosition>;
  party_deductions?: Record<PartyId, DeductionChallenge>;
  priming_metric?: {
    metric_id: string;
    label: LS;
    value: number;
    explanation: LS;
  };
}
```

**Step 2: Add `dilemmaPartyChoices` to GameState**

```typescript
/** Per-dilemma temporary store: which party each player picked for the CURRENT dilemma. Cleared on APPLY_DILEMMA_OUTCOME. */
dilemmaPartyChoices: Record<string, PartyId>;   // playerId → partyId

/** Replay history for the current era — list of unscored replay attempts. */
replayHistory: Array<{
  dilemmaId: string;
  playerId: string;
  partyId: PartyId;
  voteCorrect: boolean;
  deductionCorrect: boolean;
}>;
```

**Step 3: Add 3 new phases**

```typescript
| 'PARTY_PICK'
| 'PARTY_DEDUCTION'
| 'PARTY_VOTE'
```

`CHARACTER_DETECTIVE` stays for now — Task 7.7 deletes it after the new flow lands.

**Step 4: Initialise**

In `initialState`: `dilemmaPartyChoices: {}, replayHistory: [],`

**Step 5: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 6: Commit**

```bash
git add -A
git commit -m "feat(types): Dilemma party_positions, party_deductions, priming_metric"
```

### Task 7.2: New reducer actions for the per-player loop

**Files:**
- Modify: `src/store/gameReducer.ts`

**Step 1: Add to action union**

```typescript
| { type: 'START_PARTY_PICK' }              // Dashboard CTA → first player's PARTY_PICK
| { type: 'SELECT_PARTY_FOR_DILEMMA'; playerId: string; partyId: PartyId }
| { type: 'SUBMIT_PARTY_DEDUCTION'; playerId: string; partyId: PartyId; optionId: string }
| { type: 'CAST_PARTY_VOTE'; playerId: string; choiceId: string }   // replaces CAST_VOTE for new flow
| { type: 'SKIP_PARTY_VOTE'; playerId: string }
| { type: 'ADVANCE_TO_NEXT_PARTY_VOTER' }
| { type: 'REPLAY_DILEMMA_AS_PARTY'; playerId: string; partyId: PartyId }
```

(Note: keep the old `CAST_VOTE` / `CONFIRM_VOTE` for now — they go away in Task 7.7.)

**Step 2: Add case `START_PARTY_PICK`**

```typescript
case 'START_PARTY_PICK': {
  return {
    ...state,
    phase: 'PARTY_PICK',
    votingPlayerIndex: 0,
    dilemmaPartyChoices: {},
    showPassScreen: false,
  };
}
```

**Step 3: Add case `SELECT_PARTY_FOR_DILEMMA`**

```typescript
case 'SELECT_PARTY_FOR_DILEMMA': {
  const dilemma = state.currentEraEvents[state.currentEraEventIndex];
  if (!dilemma || dilemma.kind !== 'dilemma') return state;
  // If priming_metric is new, surface walkthrough BEFORE moving to deduction
  const eraId = state.eraOrder[state.currentEraIndex];
  const d = gameData.timeline.eras[eraId].dilemmas[dilemma.key];
  let walkthroughTargetMetricId: string | null = state.walkthroughTargetMetricId;
  let macroMetrics = state.macroMetrics;
  if (d?.priming_metric && !(d.priming_metric.metric_id in macroMetrics)) {
    macroMetrics = { ...macroMetrics, [d.priming_metric.metric_id]: d.priming_metric.value };
    registerMetric({
      id: d.priming_metric.metric_id,
      label: d.priming_metric.label,
      description: d.priming_metric.explanation,
      color: '#a78bfa',
    });
    walkthroughTargetMetricId = d.priming_metric.metric_id;
  }
  return {
    ...state,
    macroMetrics,
    walkthroughTargetMetricId,
    dilemmaPartyChoices: { ...state.dilemmaPartyChoices, [action.playerId]: action.partyId },
    phase: walkthroughTargetMetricId ? 'DASHBOARD_WALKTHROUGH' : 'PARTY_DEDUCTION',
  };
}
```

(Note: `DISMISS_WALKTHROUGH` from Task 6.2 needs to know to return to `PARTY_DEDUCTION` if we came from a dilemma path. Adjust it now:)

**Step 4: Update `DISMISS_WALKTHROUGH`**

```typescript
case 'DISMISS_WALKTHROUGH': {
  // Two entry points:
  // a) catalyst introduced the metric → resume event loop
  // b) dilemma priming introduced the metric → go to PARTY_DEDUCTION
  const evt = state.currentEraEvents[state.currentEraEventIndex];
  const fromDilemma = evt?.kind === 'dilemma' && Object.keys(state.dilemmaPartyChoices).length > 0;
  if (fromDilemma) {
    return { ...state, walkthroughTargetMetricId: null, phase: 'PARTY_DEDUCTION' };
  }
  const nextPhase = !evt ? 'ERA_SCORE_BOARD' : evt.kind === 'catalyst' ? 'CATALYST_GATE' : 'DASHBOARD';
  return { ...state, walkthroughTargetMetricId: null, phase: nextPhase };
}
```

**Step 5: Add case `SUBMIT_PARTY_DEDUCTION`**

```typescript
case 'SUBMIT_PARTY_DEDUCTION': {
  const eraId = state.eraOrder[state.currentEraIndex];
  const evt = state.currentEraEvents[state.currentEraEventIndex];
  if (!evt || evt.kind !== 'dilemma') return state;
  const d = gameData.timeline.eras[eraId].dilemmas[evt.key];
  const challenge = d.party_deductions?.[action.partyId];
  if (!challenge) {
    // No deduction available — skip scoring, advance to vote
    return { ...state, phase: 'PARTY_VOTE' };
  }
  const selected = challenge.options.find(o => o.thesis_id === action.optionId);
  const isCorrect = scoreDeduction(selected, state.activePatchIds);
  let players = state.players;
  if (isCorrect) {
    players = addPoints(players, action.playerId, challenge.points_value);
  }
  return {
    ...state,
    players,
    characterAnswers: { ...state.characterAnswers, [action.playerId]: action.optionId },
    phase: 'PARTY_VOTE',
  };
}
```

(Note `characterAnswers` is reused as a per-dilemma "answer log" — the existing field doubles as a per-player per-dilemma answer record. Rename to `dilemmaAnswers` for clarity in a follow-up; doesn't change behaviour.)

**Step 6: Add case `CAST_PARTY_VOTE`**

```typescript
case 'CAST_PARTY_VOTE': {
  const vote: PlayerVote = { playerId: action.playerId, choiceId: action.choiceId };
  return {
    ...state,
    currentVotes: [...state.currentVotes.filter(v => v.playerId !== action.playerId), vote],
  };
}
```

**Step 7: Add case `SKIP_PARTY_VOTE`**

```typescript
case 'SKIP_PARTY_VOTE': {
  if (state.defaultPlayerCount < 2) return state;   // skip only available 2+
  const vote: PlayerVote = { playerId: action.playerId, choiceId: '__SKIP__' };
  return {
    ...state,
    currentVotes: [...state.currentVotes.filter(v => v.playerId !== action.playerId), vote],
  };
}
```

**Step 8: Add case `ADVANCE_TO_NEXT_PARTY_VOTER`**

```typescript
case 'ADVANCE_TO_NEXT_PARTY_VOTER': {
  const nextIndex = state.votingPlayerIndex + 1;
  const allVoted = nextIndex >= state.defaultPlayerCount;
  if (allVoted) {
    return { ...state, phase: 'DILEMMA_REVEAL', showPassScreen: false };
  }
  // Solo case: never show pass screen
  const showPass = state.defaultPlayerCount > 1;
  return { ...state, votingPlayerIndex: nextIndex, showPassScreen: showPass, phase: 'PARTY_PICK' };
}
```

**Step 9: Update `scoreVote()` to compare against the player's chosen party position**

In `src/engine/scoring.ts`, change signature to accept a `PartyPosition` instead of the dilemma's truth:
```typescript
import type { PlayerVote, PartyPosition, StructuralDebt } from '../types'

export function scoreVote(
  vote: PlayerVote,
  partyPosition: PartyPosition | undefined,
  debt: StructuralDebt
): number {
  if (vote.choiceId === '__SKIP__') return 0;
  if (!partyPosition) return 0;
  return vote.choiceId === partyPosition.advocated_option_id
    ? 20
    : -debt.penalty_points;
}
```

**Step 10: Update `APPLY_DILEMMA_OUTCOME`**

```typescript
// inside the truth-application block:
for (const vote of state.currentVotes) {
  const partyId = state.dilemmaPartyChoices[vote.playerId];
  const partyPos = partyId ? dilemma.party_positions?.[partyId] : undefined;
  const delta = scoreVote(vote, partyPos, truth.structural_debt_generated);
  players = addPoints(players, vote.playerId, delta);
}
// ... return now also clears:
return {
  ...,
  dilemmaPartyChoices: {},
};
```

**Step 11: Add case `REPLAY_DILEMMA_AS_PARTY`**

```typescript
case 'REPLAY_DILEMMA_AS_PARTY': {
  const eraId = state.eraOrder[state.currentEraIndex];
  const evt = state.currentEraEvents[state.currentEraEventIndex];
  if (!evt || evt.kind !== 'dilemma') return state;
  const d = gameData.timeline.eras[eraId].dilemmas[evt.key];
  // Set a "replay context" — same playerId, new partyId
  // Move back to PARTY_DEDUCTION for that player; vote will be re-collected to replayHistory
  return {
    ...state,
    dilemmaPartyChoices: { ...state.dilemmaPartyChoices, [action.playerId]: action.partyId },
    votingPlayerIndex: state.players.findIndex(p => p.id === action.playerId),
    phase: 'PARTY_DEDUCTION',
    // mark this as replay — handled in next reducer pass: we tag the next deduction submission as unscored
    // simplest: introduce isReplayingPlayerId flag
  };
}
```

(Note: this introduces complexity. To keep it clean, add `replayingPlayerId: string | null` to state. When set, `SUBMIT_PARTY_DEDUCTION` writes to `replayHistory` instead of `players[].score`, and `CAST_PARTY_VOTE` → on confirm advances back to `DILEMMA_REVEAL` writing only to `replayHistory`. Spell this out in Task 8.2.)

**Step 12: Type-check**

Run: `bun run build`
Expected: PASS (with possibly some type errors in old `CAST_VOTE`/`CONFIRM_VOTE` flow that we're leaving alone for now).

**Step 13: Commit**

```bash
git add -A
git commit -m "feat(flow): per-player party-pick → party-deduction → party-vote actions"
```

### Task 7.3: New components — `PartyPick`, `PartyDeduction`, `PartyVote`

**Files:**
- Create: `src/components/PartyPick.tsx`
- Create: `src/components/PartyDeduction.tsx`
- Create: `src/components/PartyVote.tsx`

**Step 1: Add `Party.svg` field**

In `src/types/index.ts`:
```typescript
export interface Party {
  id: PartyId
  name: LS
  description: LS
  color: string
  icon: string         // emoji fallback
  svg?: string         // path under /public, e.g. '/assets/parties/labor_consumer.svg'
}
```

In `src/data/playerConfig.ts`, add `svg: '/assets/parties/<id>.svg'` to each party. The actual SVGs are tracked in `docs/todo.md` #3 — for now the field is wired but the file won't exist, so the `<img>` will 404 and emoji fallback shows.

**Step 2: Write `PartyPick.tsx`**

```tsx
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import { useState } from 'react'
import type { PartyId } from '../types'

export function PartyPick() {
  const { state, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const [selected, setSelected] = useState<PartyId | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!player || !currentDilemma) return null

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4 pb-24">
      {state.showPassScreen && (
        <div className="absolute inset-0 z-10 bg-ink-950 flex flex-col items-center justify-center">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
            {t('pass_device_to')}
          </div>
          <div className="font-mono text-3xl font-bold text-white mb-6" style={{ color: player.color }}>
            {player.name}
          </div>
          <button
            onClick={() => dispatch({ type: 'PASS_CONFIRMED' })}
            className="bg-amber-500 text-ink-950 font-mono font-bold px-8 py-3 tracking-wider uppercase"
          >
            {t('pass_ready')}
          </button>
        </div>
      )}

      <div className="w-full max-w-3xl">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
          {t('party_pick_step')} — {player.name}
        </div>
        <h1 className="font-mono text-2xl font-bold text-white mb-2">{loc(currentDilemma.topic)}</h1>
        <p className="font-mono text-sm text-ink-400 mb-6">{loc(currentDilemma.the_historical_dilemma)}</p>

        {currentDilemma.priming_metric && (
          <div className="border border-violet-700 bg-violet-950/30 p-4 mb-6">
            <div className="font-mono text-xs text-violet-400 uppercase mb-1">
              {t('priming_metric_label')}: {loc(currentDilemma.priming_metric.label)}
            </div>
            <div className="font-mono text-2xl font-bold text-white">
              {currentDilemma.priming_metric.value}
            </div>
            <div className="font-mono text-xs text-ink-400 mt-1">
              {loc(currentDilemma.priming_metric.explanation)}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {parties.map(p => (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className={`text-start border p-4 transition-colors ${
                selected === p.id
                  ? 'border-amber-500 bg-amber-950/20'
                  : 'border-ink-700 bg-ink-900 hover:border-ink-500'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                {p.svg ? (
                  <img
                    src={p.svg}
                    alt=""
                    className="w-10 h-10"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                ) : (
                  <span className="text-3xl">{p.icon}</span>
                )}
                <div className="font-mono font-bold text-sm" style={{ color: p.color }}>
                  {loc(p.name)}
                </div>
              </div>
              <div className="font-mono text-xs text-ink-300 leading-relaxed">{loc(p.description)}</div>
            </button>
          ))}
        </div>

        <button
          onClick={() => selected && dispatch({ type: 'SELECT_PARTY_FOR_DILEMMA', playerId: player.id, partyId: selected })}
          disabled={!selected}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
        >
          {t('party_pick_confirm')}
        </button>
      </div>
    </div>
  )
}
```

**Step 3: Write `PartyDeduction.tsx`**

```tsx
import { useGame } from '../store/GameContext'
import { useState } from 'react'

export function PartyDeduction() {
  const { state, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const partyId = player ? state.dilemmaPartyChoices[player.id] : null
  const [selected, setSelected] = useState<string | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!player || !partyId || !currentDilemma) return null

  const challenge = currentDilemma.party_deductions?.[partyId]
  if (!challenge) {
    // No deduction defined — skip straight to vote
    dispatch({ type: 'SUBMIT_PARTY_DEDUCTION', playerId: player.id, partyId, optionId: '__none__' })
    return null
  }

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4 pb-24">
      <div className="w-full max-w-2xl">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
          {t('party_deduction_step')} — {player.name}
        </div>
        <div className="border border-ink-700 bg-ink-900 p-6 mb-4">
          <div className="font-mono text-xs text-amber-500 uppercase mb-3">{t('deduction_prompt_intro')}</div>
          <p className="font-mono text-lg text-white leading-relaxed">{loc(challenge.question)}</p>
        </div>

        <div className="space-y-2 mb-6">
          {challenge.options.map(opt => (
            <button
              key={opt.thesis_id}
              onClick={() => setSelected(opt.thesis_id)}
              className={`w-full text-start border p-4 transition-colors ${
                selected === opt.thesis_id ? 'border-amber-500 bg-amber-950/20' : 'border-ink-700 hover:border-ink-500'
              }`}
            >
              <div className="font-mono text-sm text-white">{loc(opt.text)}</div>
            </button>
          ))}
        </div>

        <button
          onClick={() => selected && dispatch({ type: 'SUBMIT_PARTY_DEDUCTION', playerId: player.id, partyId, optionId: selected })}
          disabled={!selected}
          className="w-full bg-amber-500 disabled:opacity-30 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
        >
          {t('deduction_confirm')}
        </button>
      </div>
    </div>
  )
}
```

**Step 4: Write `PartyVote.tsx`**

```tsx
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import { useState } from 'react'

export function PartyVote() {
  const { state, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const partyId = player ? state.dilemmaPartyChoices[player.id] : null
  const party = partyId ? parties.find(p => p.id === partyId) : null
  const [selected, setSelected] = useState<string | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!player || !party || !currentDilemma) return null

  const handleVote = () => {
    if (!selected) return
    dispatch({ type: 'CAST_PARTY_VOTE', playerId: player.id, choiceId: selected })
    dispatch({ type: 'ADVANCE_TO_NEXT_PARTY_VOTER' })
  }

  const handleSkip = () => {
    dispatch({ type: 'SKIP_PARTY_VOTE', playerId: player.id })
    dispatch({ type: 'ADVANCE_TO_NEXT_PARTY_VOTER' })
  }

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4 pb-24">
      <div className="w-full max-w-2xl">
        <div className="font-mono text-xs text-ink-500 uppercase mb-2">{t('party_vote_step')} — {player.name}</div>
        <div className="border border-ink-700 bg-ink-900 p-5 mb-4">
          <div className="font-mono text-xs uppercase mb-1" style={{ color: party.color }}>
            {loc(party.name)}
          </div>
          <div className="font-mono text-lg font-bold text-white">
            {t('vote_party_question')}
          </div>
          <div className="font-mono text-xs text-ink-400 mt-2">
            {t('vote_party_subtitle')}
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {Object.entries(currentDilemma.options).map(([optId, opt]) => (
            <button
              key={optId}
              onClick={() => setSelected(optId)}
              className={`w-full text-start border p-4 transition-colors ${
                selected === optId ? 'border-amber-500 bg-amber-950/20' : 'border-ink-700 hover:border-ink-500'
              }`}
            >
              <div className="font-mono text-sm font-bold text-white">{loc(opt.title)}</div>
              <div className="font-mono text-xs text-ink-400 mt-1">{loc(opt.represented_interest)}</div>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleVote}
            disabled={!selected}
            className="flex-1 bg-amber-500 disabled:opacity-30 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
          >
            {t('party_vote_confirm')}
          </button>
          {state.defaultPlayerCount >= 2 && (
            <button
              onClick={handleSkip}
              className="border border-ink-600 text-ink-300 font-mono py-3 px-6 uppercase tracking-wider hover:border-rose-700 hover:text-rose-400"
            >
              {t('party_vote_skip')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
```

**Step 5: Add i18n keys**

```
party_pick_step: 'Choose your party'
party_pick_confirm: 'Confirm party'
party_deduction_step: 'Think like your party'
deduction_prompt_intro: 'A question for your party:'
deduction_confirm: 'Submit answer'
party_vote_step: 'Cast your party vote'
vote_party_question: 'Which option did your party historically advocate for?'
vote_party_subtitle: 'Predict your party — not the country.'
party_vote_confirm: 'Confirm vote'
party_vote_skip: 'Skip'
priming_metric_label: 'Context'
pass_device_to: 'Pass device to'
pass_ready: 'Ready'
```

(+ Hebrew equivalents in `src/i18n/index.ts`).

**Step 6: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat(flow): PartyPick, PartyDeduction, PartyVote components"
```

### Task 7.4: Mount new phases in App; wire Dashboard CTA

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/Dashboard.tsx`

**Step 1: Mount new phases**

```tsx
import { PartyPick } from './components/PartyPick'
import { PartyDeduction } from './components/PartyDeduction'
import { PartyVote } from './components/PartyVote'
// ...
{phase === 'PARTY_PICK' && <PartyPick />}
{phase === 'PARTY_DEDUCTION' && <PartyDeduction />}
{phase === 'PARTY_VOTE' && <PartyVote />}
```

**Step 2: Wire Dashboard CTA**

In `src/components/Dashboard.tsx`, find the "next dilemma" button. Change its dispatch from `{ type: 'OPEN_CHARACTER_DETECTIVE' }` (added in Task 1.3) to `{ type: 'START_PARTY_PICK' }`. The CTA should only render when:
- `state.viewingEraIndex === null` (not reviewing past era), AND
- `selectCurrentEvent(state)?.kind === 'dilemma'`

**Step 3: Add "coming soon" gate**

Add a check: if `currentDilemma && !currentDilemma.party_positions`, render a "coming soon" placeholder card instead of the CTA:
```tsx
{currentDilemma && !currentDilemma.party_positions ? (
  <div className="border border-ink-700 bg-ink-900 p-4 text-center">
    <div className="font-mono text-xs text-amber-500 uppercase">{t('coming_soon')}</div>
    <div className="font-mono text-sm text-ink-300 mt-1">
      {t('era_content_pending')}
    </div>
  </div>
) : (
  <button onClick={() => dispatch({ type: 'START_PARTY_PICK' })} className="...">
    {t('start_dilemma_cta')}
  </button>
)}
```

**Step 4: Add i18n**

```
coming_soon: 'Coming soon'
era_content_pending: 'This era is still being researched. Continue the timeline to skip.'
start_dilemma_cta: 'Begin dilemma'
```

**Step 5: Add a temporary "skip this dilemma" reducer action for gated dilemmas**

```typescript
| { type: 'SKIP_GATED_DILEMMA' }
// case:
case 'SKIP_GATED_DILEMMA': {
  const nextEventIndex = state.currentEraEventIndex + 1;
  const nextEvent = state.currentEraEvents[nextEventIndex];
  const phase =
    !nextEvent ? 'ERA_SCORE_BOARD'
    : nextEvent.kind === 'catalyst' ? 'CATALYST_GATE'
    : 'DASHBOARD';
  return { ...state, currentEraEventIndex: nextEventIndex, phase };
}
```

Render a "Skip (coming soon)" link next to the gated card.

**Step 6: Smoke test**

Run: `bun run dev`. E_GILDED dilemmas should still be gated until Task 10 fills content. For now, the "skip" button advances through them so the era can finish.

**Step 7: Commit**

```bash
git add -A
git commit -m "feat(flow): wire PartyPick/Deduction/Vote into App router; gate ungated eras"
```

### Task 7.5: `Layout` shows the active player's party for the current dilemma

**Files:**
- Modify: `src/components/Layout.tsx`

**Step 1: Read the chosen party from `dilemmaPartyChoices` instead of `player.partyId`**

Since parties are now per-dilemma, `player.partyId` is no longer the source of truth. In `Layout.tsx:22-40`, change:
```typescript
const party = p.partyId ? parties.find(party => party.id === p.partyId) : null
```
to:
```typescript
const choiceId = state.dilemmaPartyChoices[p.id]
const party = choiceId ? parties.find(party => party.id === choiceId) : null
```

**Step 2: Hide party badge outside dilemma context**

Only show the party badge when `state.phase` is one of `PARTY_PICK | PARTY_DEDUCTION | PARTY_VOTE | DILEMMA_REVEAL`. Otherwise omit.

**Step 3: Remove `Player.partyId` field**

In `src/types/index.ts`, remove `partyId: PartyId | null` from `Player`. Update reducer's player init (in `CONFIRM_SETUP` and `initialState`) to not set it. Search the codebase for `partyId` on Player and remove all usages (they shouldn't exist outside `Layout.tsx` after Task 1.2; verify with `grep`).

**Step 4: Type-check + smoke**

Run: `bun run build` (PASS), `bun run dev` (Layout no longer breaks during non-dilemma phases).

**Step 5: Commit**

```bash
git add -A
git commit -m "refactor(layout): party badge derives from per-dilemma choice; drop Player.partyId"
```

### Task 7.6: Delete `CharacterRegistry` + `CHARACTER_DETECTIVE` phase + old `CAST_VOTE`/`CONFIRM_VOTE`

**Files:**
- Delete: `src/components/CharacterRegistry.tsx`
- Modify: `src/App.tsx`
- Modify: `src/types/index.ts`
- Modify: `src/store/gameReducer.ts`
- Modify: `src/components/DilemmaModal.tsx`

**Step 1: Audit old vote flow**

`grep -rn "CHARACTER_DETECTIVE\|CharacterRegistry\|CAST_VOTE\|CONFIRM_VOTE\|START_DILEMMA\|OPEN_CHARACTER_DETECTIVE" src/`

**Step 2: Decide DilemmaModal fate**

DilemmaModal currently handles both `DILEMMA_VOTE` and `DILEMMA_REVEAL`. Since `DILEMMA_VOTE` is gone (replaced by `PARTY_VOTE`), DilemmaModal becomes the **reveal-only** screen. Rename → `DilemmaReveal.tsx` (or keep filename, just remove vote branches). Recommend: keep filename, remove the vote branch — preserves git blame for the reveal portion.

**Step 3: Delete `CharacterRegistry.tsx`**

```bash
git rm src/components/CharacterRegistry.tsx
```

**Step 4: Remove from App.tsx**

Remove import and route line.

**Step 5: Strip from GamePhase**

Remove `'CHARACTER_DETECTIVE'` and `'DILEMMA_VOTE'` from `GamePhase`.

**Step 6: Strip dead actions**

Remove from `GameAction` union and reducer:
- `OPEN_CHARACTER_DETECTIVE`
- `SUBMIT_CHARACTER_ANSWER`
- `ADVANCE_DEDUCTION_PLAYER`
- `START_DILEMMA`
- `CAST_VOTE`
- `CONFIRM_VOTE`
- `PASS_CONFIRMED` (keep — still used for the pass screen in PARTY_PICK)
- `REVEAL_DILEMMA`

Remove their `case` blocks.

**Step 7: Strip dead state fields**

In `GameState`:
- `deductionPlayerIndex` — no longer needed (party deduction is part of per-player loop using `votingPlayerIndex`).
- `characterAnswers` — keep if still used in reveal panel; otherwise rename to `dilemmaAnswers` and update accordingly. Recommend keep & rename in a follow-up.

**Step 8: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 9: Smoke test**

Run: `bun run dev`. Walking the gated flow should reach: `ERA_INTRO` → `CATALYST_GATE` (if first event) → `DASHBOARD` → (gated dilemma card) → skip → next event → `ERA_SCORE_BOARD`. No `CHARACTER_DETECTIVE` should appear anywhere.

**Step 10: Commit**

```bash
git add -A
git commit -m "refactor(flow): remove CHARACTER_DETECTIVE/DILEMMA_VOTE — replaced by party flow"
```

---

## Phase 8 — Reveal + replay-as-another-party

### Task 8.1: New reveal panel — show each party's position

**Files:**
- Modify: `src/components/DilemmaModal.tsx` (or new `DilemmaReveal.tsx`)

**Step 1: Update reveal UI**

The reveal panel now needs:
1. Each party's historical position with rationale (from `currentDilemma.party_positions`)
2. Highlight which option actually won (`historical_truth_node.historical_choice_id`)
3. Each player's vote vs. their chosen party's `advocated_option_id` → correct/wrong indicator
4. Structural debt + metric mods (existing)
5. World comparison (existing)
6. Replay CTA

**Step 2: Render**

```tsx
// inside reveal body
<div className="space-y-4">
  <h2 className="font-mono text-xl font-bold text-white">{t('reveal_party_positions')}</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {parties.map(party => {
      const pos = currentDilemma.party_positions?.[party.id]
      if (!pos) return null
      const winningOption = pos.advocated_option_id === currentDilemma.historical_truth_node.historical_choice_id
      return (
        <div key={party.id} className={`border p-4 ${winningOption ? 'border-emerald-500 bg-emerald-950/20' : 'border-ink-700 bg-ink-900'}`}>
          <div className="font-mono text-xs uppercase mb-1" style={{ color: party.color }}>
            {loc(party.name)} {winningOption && '✓'}
          </div>
          <div className="font-mono text-sm font-bold text-white mb-1">
            {loc(currentDilemma.options[pos.advocated_option_id]?.title ?? '?')}
          </div>
          <div className="font-mono text-xs text-ink-300">{loc(pos.rationale)}</div>
        </div>
      )
    })}
  </div>

  <h2 className="font-mono text-xl font-bold text-white mt-6">{t('reveal_what_won')}</h2>
  <div className="border border-amber-600 bg-amber-950/20 p-4">
    {/* existing narrative_reveal content here */}
  </div>

  <h2 className="font-mono text-xl font-bold text-white mt-6">{t('reveal_player_results')}</h2>
  <div className="space-y-2">
    {state.players.slice(0, state.defaultPlayerCount).map(p => {
      const vote = state.currentVotes.find(v => v.playerId === p.id)
      const partyId = state.dilemmaPartyChoices[p.id]
      const partyPos = partyId ? currentDilemma.party_positions?.[partyId] : null
      if (!vote || !partyPos) return null
      const skipped = vote.choiceId === '__SKIP__'
      const correct = !skipped && vote.choiceId === partyPos.advocated_option_id
      return (
        <div key={p.id} className="flex items-center gap-3 border border-ink-700 p-3">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="font-mono text-sm text-white flex-1">{p.name}</span>
          <span className="font-mono text-xs text-ink-400">
            {partyId && parties.find(x => x.id === partyId)?.icon}
          </span>
          {skipped ? (
            <span className="font-mono text-xs text-ink-500 uppercase">{t('skipped')}</span>
          ) : correct ? (
            <span className="font-mono text-xs text-emerald-400 uppercase">{t('correct_plus_20')}</span>
          ) : (
            <span className="font-mono text-xs text-rose-400 uppercase">{t('wrong_minus', { pts: currentDilemma.historical_truth_node.structural_debt_generated.penalty_points })}</span>
          )}
        </div>
      )
    })}
  </div>
</div>
```

**Step 3: Add i18n keys**

```
reveal_party_positions: "Each party's historical position"
reveal_what_won: 'What actually happened'
reveal_player_results: 'How players did'
skipped: 'Skipped'
correct_plus_20: '+20'
wrong_minus: '-{pts}'
```

**Step 4: Smoke test**

For E_GILDED post-Task 10, walk a full dilemma and verify the reveal shows all 4 parties' positions, winning option highlighted, per-player scoring shown.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat(reveal): show all party positions, winning option, per-player scoring"
```

### Task 8.2: Replay-as-another-party

**Files:**
- Modify: `src/types/index.ts` (`GameState`)
- Modify: `src/store/gameReducer.ts`
- Modify: `src/components/DilemmaModal.tsx`

**Step 1: Add `replayingPlayerId` to state**

```typescript
replayingPlayerId: string | null;
```

In `initialState`: `replayingPlayerId: null,`

**Step 2: Update `REPLAY_DILEMMA_AS_PARTY` case**

```typescript
case 'REPLAY_DILEMMA_AS_PARTY': {
  return {
    ...state,
    replayingPlayerId: action.playerId,
    dilemmaPartyChoices: { ...state.dilemmaPartyChoices, [action.playerId]: action.partyId },
    votingPlayerIndex: state.players.findIndex(p => p.id === action.playerId),
    phase: 'PARTY_DEDUCTION',
    showPassScreen: false,
  };
}
```

**Step 3: Update `SUBMIT_PARTY_DEDUCTION` to handle replay mode**

```typescript
case 'SUBMIT_PARTY_DEDUCTION': {
  // ... existing logic up to isCorrect ...
  if (state.replayingPlayerId === action.playerId) {
    // Replay: record to replayHistory, no score change
    // ... record to replayHistory and advance to PARTY_VOTE ...
    return { ...state, /* replayHistory entry */, phase: 'PARTY_VOTE' };
  }
  // ... existing scoring path ...
}
```

(Implementation detail: replayHistory is committed at vote time, after we know voteCorrect. So we can defer recording until `CAST_PARTY_VOTE` in replay mode.)

**Step 4: Update `CAST_PARTY_VOTE` for replay**

```typescript
case 'CAST_PARTY_VOTE': {
  if (state.replayingPlayerId === action.playerId) {
    // Replay path: don't write to currentVotes; write to replayHistory and return to reveal
    const eraId = state.eraOrder[state.currentEraIndex];
    const evt = state.currentEraEvents[state.currentEraEventIndex];
    if (!evt || evt.kind !== 'dilemma') return state;
    const d = gameData.timeline.eras[eraId].dilemmas[evt.key];
    const partyId = state.dilemmaPartyChoices[action.playerId];
    const partyPos = d.party_positions?.[partyId];
    const voteCorrect = partyPos ? action.choiceId === partyPos.advocated_option_id : false;
    // (deductionCorrect — for simplicity, mark false unless we tracked it; leave a TODO)
    return {
      ...state,
      replayingPlayerId: null,
      replayHistory: [
        ...state.replayHistory,
        { dilemmaId: d.id, playerId: action.playerId, partyId, voteCorrect, deductionCorrect: false },
      ],
      phase: 'DILEMMA_REVEAL',
    };
  }
  // ... existing path ...
}
```

**Step 5: Add replay CTA to reveal panel**

In the reveal component, render an "Explore as a different party" section:
```tsx
{!state.replayingPlayerId && (
  <div className="border-t border-ink-700 pt-6 mt-6">
    <div className="font-mono text-xs uppercase text-ink-500 mb-3">{t('replay_label')}</div>
    {state.players.slice(0, state.defaultPlayerCount).map(player => {
      const usedPartyId = state.dilemmaPartyChoices[player.id]
      return (
        <div key={player.id} className="mb-3">
          <div className="font-mono text-xs text-ink-400 mb-1">{player.name}: {t('replay_try_other_party')}</div>
          <div className="flex gap-2 flex-wrap">
            {parties.filter(p => p.id !== usedPartyId).map(p => (
              <button
                key={p.id}
                onClick={() => dispatch({ type: 'REPLAY_DILEMMA_AS_PARTY', playerId: player.id, partyId: p.id })}
                className="font-mono text-xs border border-ink-700 hover:border-amber-500 px-3 py-1.5"
                style={{ color: p.color }}
              >
                {p.icon} {loc(p.name)}
              </button>
            ))}
          </div>
        </div>
      )
    })}
  </div>
)}
```

**Step 6: i18n**

```
replay_label: 'Explore'
replay_try_other_party: 'Replay as another party (unscored)'
```

**Step 7: Type-check + smoke**

Run: `bun run build`. Run `bun run dev`. After a reveal, click "Replay as labor_consumer" → should re-enter PartyDeduction for that player → vote → return to reveal. Score unchanged.

**Step 8: Commit**

```bash
git add -A
git commit -m "feat(reveal): replay-as-another-party unscored learning loop"
```

---

## Phase 9 — Asset wiring (SVG)

### Task 9.1: Stub asset directory + emoji fallback verified

**Files:**
- Create: `public/assets/parties/.gitkeep`

**Step 1: Create the directory**

```bash
mkdir -p public/assets/parties
touch public/assets/parties/.gitkeep
```

**Step 2: Verify fallback**

The `<img onError>` in PartyPick should hide the image silently when files are missing. Smoke: open PartyPick — emoji should appear (since SVGs don't exist yet).

**Step 3: Commit**

```bash
git add public/assets/parties/.gitkeep
git commit -m "chore(assets): seed party SVG directory; actual SVGs deferred (see todo)"
```

(Actual SVG generation is `docs/todo.md` item #3.)

---

## Phase 10 — Vertical slice content: E_GILDED full migration

### Task 10.1: Populate `party_positions` for every E_GILDED dilemma

**Files:**
- Modify: `src/data/eras/e_gilded.ts`

**Step 1: Read existing dilemmas**

Run `cat src/data/eras/e_gilded.ts` and note each dilemma id + options. Cross-reference with `docs/vault/dilemmas/dilemma_index.md` for which party historically advocated which option.

**Step 2: For each dilemma, write `party_positions` for all 4 parties**

Example structure (use real historical positions, sourced from the vault):
```typescript
party_positions: {
  labor_consumer: {
    advocated_option_id: 'opt_X',
    rationale: {
      en: 'Labor groups pushed for X because Y',
      he: 'קבוצות עבודה דחפו לעבר X כי Y',
    },
  },
  medical_profession: { advocated_option_id: 'opt_Y', rationale: {...} },
  private_industry: { advocated_option_id: 'opt_Z', rationale: {...} },
  public_health: { advocated_option_id: 'opt_W', rationale: {...} },
}
```

**Step 3: Type-check**

Run: `bun run build`
Expected: PASS.

**Step 4: Commit**

```bash
git add src/data/eras/e_gilded.ts
git commit -m "feat(content): E_GILDED party_positions for all dilemmas"
```

### Task 10.2: Populate `party_deductions` for every E_GILDED dilemma

**Files:**
- Modify: `src/data/eras/e_gilded.ts`

**Step 1: Design deductions**

For each dilemma × party (4 parties), write a deduction that primes the player to think like that party. The deduction should:
- Be about the structural condition the party cares about (e.g., labor → unionization rate; medical_profession → fee schedule autonomy)
- Have 3 options
- Have one option correct under current `activePatchIds` (era 0 → `is_correct_if_patch_present: undefined` for the correct option, since no patches exist yet)

**Step 2: Add to data file**

```typescript
party_deductions: {
  labor_consumer: {
    question: { en: '...', he: '...' },
    options: [
      { thesis_id: 'a', text: {...}, is_correct_if_patch_present: undefined },
      { thesis_id: 'b', text: {...} /* not correct */ },
      { thesis_id: 'c', text: {...} /* not correct */ },
    ],
    points_value: 20,
  },
  // ... 3 other parties
}
```

**Step 3: Type-check + smoke**

Run: `bun run build`, then `bun run dev`. Walk an E_GILDED dilemma — for each player, the deduction question shown should differ depending on selected party.

**Step 4: Commit**

```bash
git add src/data/eras/e_gilded.ts
git commit -m "feat(content): E_GILDED party_deductions for all dilemmas"
```

### Task 10.3: Optional `priming_metric` on selected E_GILDED dilemmas

**Files:**
- Modify: `src/data/eras/e_gilded.ts`

**Step 1: Pick 1-2 dilemmas that benefit from a priming metric**

Example: a dilemma about labor reform might surface a "unionization rate (1880)" metric on the party-pick screen.

**Step 2: Add `priming_metric`**

```typescript
priming_metric: {
  metric_id: 'unionization_rate',
  label: { en: 'Unionization rate', he: '...' },
  value: 2.5,
  explanation: { en: '...', he: '...' },
}
```

The walkthrough flow (Task 6.4) handles introducing this metric when it first appears.

**Step 3: Smoke test**

Run: `bun run dev`. Reach a dilemma with `priming_metric`. After party pick, walkthrough should appear before deduction.

**Step 4: Commit**

```bash
git add src/data/eras/e_gilded.ts
git commit -m "feat(content): priming metric on selected E_GILDED dilemmas"
```

### Task 10.4: Ensure other eras are gated

**Files:**
- Verify (already done in Task 7.4) that `Dashboard` renders "coming soon" card whenever `currentDilemma && !currentDilemma.party_positions`.

**Step 1: Run a full game through all 6 eras**

Run: `bun run dev` → start a 1-player game → walk era 0 fully (parties land, scoring happens) → in era 1+, dilemmas show "coming soon" with a Skip button → era's events still progress via Skip → score board → next era.

**Step 2: Commit (no code changes if smoke passed)**

If smoke discovered a flow break, fix it in this task and commit. Otherwise:
```bash
git commit --allow-empty -m "chore(content): verified non-Gilded eras gated correctly"
```

---

## Phase 11 — Verification + housekeeping

### Task 11.1: Update CLAUDE.md to reflect new flow

**Files:**
- Modify: `patchwork-kingdom/CLAUDE.md`

**Step 1: Replace the state-machine diagram**

In `## State Machine`, replace the old diagram with the new event-driven one (see top of this plan).

**Step 2: Update the Components → Phases table**

Remove `DilemmaPlayerSelect`, `CharacterRegistry`. Add `PartyPick`, `PartyDeduction`, `PartyVote`, `TimelineFooter`, `DashboardWalkthrough`. Re-keys: `currentDilemmaPlayerCount` → `defaultPlayerCount`; `currentCatalystKeys/Index` + `currentDilemmaKeys/Index` → `currentEraEvents/currentEraEventIndex`.

**Step 3: Update the Scoring section**

Reflect: vote scoring now compares against `party_positions[choice].advocated_option_id`. Historical truth never asked of players. Skip = 0. Replay = unscored.

**Step 4: Update Known Issues**

Remove resolved ones; add new ones if any surfaced during smoke testing.

**Step 5: Commit**

```bash
git add patchwork-kingdom/CLAUDE.md
git commit -m "docs(claude.md): reflect plan-15 flow restructure"
```

### Task 11.2: Final full-game smoke test

**Step 1: Boot dev**

Run: `bun run dev`

**Step 2: Walk a 1-player game through E_GILDED end-to-end**

- Setup screen: enter name + count = 1.
- ERA_INTRO: footer hidden; cinematic intro plays.
- Event loop: catalysts cinematic; dashboard between events; per-dilemma party flow (no pass screen for solo); reveal shows party positions + winner + score; replay button works.
- Skip button hidden (solo).
- After all era 0 events: score board appears; advance to era 1.
- In era 1+: dilemmas show "coming soon"; skip works.
- Footer timeline: clickable past era pills; future locked; "Return to current era" works.
- Reach GAME_OVER without crash.

**Step 3: Walk a 3-player game through E_GILDED**

- Pass screen between players.
- Skip button visible.
- Test skip on player 2.
- Reveal scoring: player 2 marked SKIPPED, others scored against their own party.

**Step 4: Type-check final**

Run: `bun run build`
Expected: PASS, no warnings.

**Step 5: If any issues found, fix + commit; otherwise:**

```bash
git commit --allow-empty -m "chore(verify): full-game smoke pass for plan-15"
```

---

## Done criteria

- [ ] Setup captures names + count; no per-dilemma player count UI.
- [ ] Parties are picked per-dilemma per-player; no setup-time party selection.
- [ ] Each player's dilemma sequence is `PartyPick → PartyDeduction → PartyVote`; identical for solo and multi.
- [ ] Skip button visible only when `defaultPlayerCount >= 2`.
- [ ] Vote prediction asks "what did your party advocate?" — scored against `party_positions[choice].advocated_option_id`.
- [ ] Historical truth shown only in reveal — never asked.
- [ ] Catalysts and dilemmas interleave by historical year within an era.
- [ ] Catalyst gate is cinematic (staged year → title → narrative → metric).
- [ ] Catalysts that introduce a new metric trigger a `DASHBOARD_WALKTHROUGH`.
- [ ] Footer Timeline: fixed, hides on `ERA_INTRO/PARTY_*`, past eras navigable read-only.
- [ ] Dashboard: one widget per metric, charts span 1860→present, current era shaded, catalyst dots overlaid.
- [ ] `MacroMetrics` is `Record<string, number>`; new metrics register at runtime.
- [ ] Reveal shows all 4 parties' positions, winning option, per-player scoring.
- [ ] Replay-as-another-party works and is unscored.
- [ ] E_GILDED fully migrated with `party_positions` + `party_deductions`; other 5 eras gated.
- [ ] `docs/todo.md` lists: remove `CharacterEvolution.deduction_challenge`, migrate 5 remaining eras, generate party SVGs.
- [ ] `CLAUDE.md` updated.
- [ ] `bun run build` passes cleanly.

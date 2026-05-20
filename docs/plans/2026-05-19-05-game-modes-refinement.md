# Plan 05 — Game Modes Refinement

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deepen the core gameplay loop with four targeted improvements:
1. Default player count set at game start (instead of per-dilemma)
2. Per-dilemma add/remove player toggle (lightweight adjustment from default)
3. Each player selects a party (institutional actor lens) at game start
4. Deductions and votes are individually isolated — true hot-seat protocol enforced

**Architecture:** All changes flow through the state machine. New phases and actions added to reducer. No new external dependencies.

**Dependency:** None. Implement before Plan 06 (Persistent Glossary) since glossary collection uses per-player turn tracking built here.

---

## Task GM-1: Add default player count to Setup and GameState

Currently `state.currentDilemmaPlayerCount` is set per-dilemma in `DILEMMA_PLAYER_SELECT`. We add `defaultPlayerCount` to state so it persists across dilemmas and can be overridden per-round.

**Files:**
- `src/types/index.ts` — add `defaultPlayerCount` to `GameState`
- `src/store/gameReducer.ts` — initialState + new action
- `src/i18n/index.ts` — new strings

**Step 1: Add `defaultPlayerCount` to `GameState` in `src/types/index.ts`**

Find the `GameState` interface and add:
```typescript
defaultPlayerCount: number   // set at game start; used as default for each dilemma
```

**Step 2: Update `initialState` in `src/store/gameReducer.ts`**

```typescript
defaultPlayerCount: 2,
```

**Step 3: Add `SET_DEFAULT_PLAYER_COUNT` action**

```typescript
// In GameAction union:
| { type: 'SET_DEFAULT_PLAYER_COUNT'; count: number }

// In reducer:
case 'SET_DEFAULT_PLAYER_COUNT':
  return { ...state, defaultPlayerCount: action.count }
```

**Step 4: Expose in context actions**

In `src/store/GameContext.tsx`, add to `actions`:
```typescript
setDefaultPlayerCount(count: number) {
  dispatch({ type: 'SET_DEFAULT_PLAYER_COUNT', count })
},
```

**Step 5: Add i18n strings to `src/i18n/index.ts`**

```typescript
// en
default_player_count_label: 'Default Players Per Dilemma',
default_player_count_hint: 'You can adjust this before each individual dilemma.',

// he
default_player_count_label: 'מספר שחקנים כברירת מחדל',
default_player_count_hint: 'ניתן לשנות זאת לפני כל דילמה בנפרד.',
```

**Step 6: Add a player count selector to EraIntro (pre-game setup moment)**

The best UX moment for setting default player count is at the very first ERA_INTRO, where the "Proceed to Investigation" button sits. Add a compact inline selector above the proceed button — only visible on the first era (era index 0).

In `src/components/EraIntro.tsx`, before the proceed button, add:

```typescript
{state.currentEraIndex === 0 && (
  <div className="mb-6">
    <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
      {t('default_player_count_label')}
    </div>
    <div className="flex gap-2">
      {[1, 2, 3].map(n => (
        <button
          key={n}
          onClick={() => actions.setDefaultPlayerCount(n)}
          className={`font-mono text-sm font-bold px-4 py-2 border transition-colors ${
            state.defaultPlayerCount === n
              ? 'border-amber-500 bg-amber-950 text-amber-400'
              : 'border-ink-700 bg-ink-900 text-ink-400 hover:border-ink-500'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
    <p className="font-mono text-xs text-ink-600 mt-1">{t('default_player_count_hint')}</p>
  </div>
)}
```

**Step 7: Update `SET_DILEMMA_PLAYER_COUNT` to default from `defaultPlayerCount`**

In the reducer, when advancing from `ERA_INTRO` to the first dilemma, pre-seed `currentDilemmaPlayerCount`:

```typescript
case 'ADVANCE_FROM_ERA_INTRO':
  return {
    ...state,
    currentDilemmaPlayerCount: state.defaultPlayerCount,  // add this line
    phase: hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD',
  }
```

**Step 8: Update `GO_TO_DILEMMA_SETUP` similarly:**

```typescript
case 'GO_TO_DILEMMA_SETUP':
  return {
    ...state,
    currentDilemmaPlayerCount: state.defaultPlayerCount,  // reset to default each dilemma
    phase: 'DILEMMA_PLAYER_SELECT',
  }
```

**Step 9:** Type-check:
```bash
bun run build
```
Expected: 0 errors.

**Step 10:** Commit:
```bash
git add src/types/index.ts src/store/gameReducer.ts src/store/GameContext.tsx src/components/EraIntro.tsx src/i18n/index.ts
git commit -m "feat(modes): add default player count setting at game start"
```

---

## Task GM-2: Per-dilemma player count adjustment

The `DILEMMA_PLAYER_SELECT` screen currently asks players to choose 1–3 from scratch each dilemma. Refactor it to show the default as pre-selected, with +/− controls to adjust.

**File:** `src/components/DilemmaPlayerSelect.tsx`

**Step 1:** Replace the static option buttons with a pre-selected count derived from `state.defaultPlayerCount`:

```typescript
const { actions, t, loc, currentDilemma, state } = useGame()
// Remove local `selected` state — use state.currentDilemmaPlayerCount as the selected value
// The SET_DILEMMA_PLAYER_COUNT action already sets this; we just adjust it
```

**Step 2:** Replace the 3-option list with a +/− stepper pre-filled from `state.currentDilemmaPlayerCount`:

```typescript
const count = state.currentDilemmaPlayerCount

// Render:
<div className="flex items-center gap-6 my-8">
  <button
    onClick={() => count > 1 && dispatch({ type: 'SET_DILEMMA_PLAYER_COUNT', count: count - 1 })}
    disabled={count <= 1}
    className="font-mono text-2xl font-bold text-amber-500 w-10 h-10 border border-ink-700 flex items-center justify-center hover:border-amber-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
  >
    −
  </button>
  <span className="font-mono text-5xl font-bold text-white">{count}</span>
  <button
    onClick={() => count < 3 && dispatch({ type: 'SET_DILEMMA_PLAYER_COUNT', count: count + 1 })}
    disabled={count >= 3}
    className="font-mono text-2xl font-bold text-amber-500 w-10 h-10 border border-ink-700 flex items-center justify-center hover:border-amber-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
  >
    +
  </button>
</div>

{state.defaultPlayerCount !== count && (
  <p className="font-mono text-xs text-amber-600 text-center mb-4">
    {t('adjusted_from_default', { default: state.defaultPlayerCount })}
  </p>
)}
```

**Step 3:** Add i18n strings:
```typescript
// en
adjusted_from_default: 'Adjusted from default ({default})',
// he
adjusted_from_default: 'שונה מברירת המחדל ({default})',
```

**Step 4:** The proceed button no longer needs a local `selected` state check — it's always enabled (minimum is 1):

```typescript
<button
  onClick={() => actions.selectPlayerCount(state.currentDilemmaPlayerCount)}
  className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
>
  {t('proceed_to_characters')} →
</button>
```

**Step 5:** Type-check and commit:
```bash
bun run build
git add src/components/DilemmaPlayerSelect.tsx src/i18n/index.ts
git commit -m "feat(modes): per-dilemma player count stepper pre-filled from default"
```

---

## Task GM-3: Player party selection

Each player selects one of 4 institutional actor "parties" at the very start of the game. This party acts as their analytical lens — it doesn't change their vote options (history is unconditional) but adds a roleplay layer to deduction challenges and frames their perspective.

The 4 parties map to real institutional interests in the game:
- **Labor & Consumer** (federal power, broad coverage)
- **Medical Profession** (professional autonomy, fee-for-service)
- **Private Industry** (market growth, employer-based models)
- **Public Health Reformers** (epidemiological outcomes, equity)

**Step 1: Add `Party` type and player party to `src/types/index.ts`**

```typescript
export type PartyId = 'labor_consumer' | 'medical_profession' | 'private_industry' | 'public_health'

export interface Party {
  id: PartyId
  name: LS
  description: LS
  color: string
  icon: string
}

// Add to Player interface:
partyId: PartyId | null
```

**Step 2: Add party config to `src/data/playerConfig.ts`**

```typescript
import type { Party } from '../types'

export const parties: Party[] = [
  {
    id: 'labor_consumer',
    name: { en: 'Labor & Consumer', he: 'עבודה וצרכנים' },
    description: {
      en: 'You represent workers and patients. Federal authority and broad coverage are your structural interests.',
      he: 'אתה מייצג עובדים ומטופלים. סמכות פדרלית וכיסוי רחב הם האינטרסים המבניים שלך.',
    },
    color: '#10b981',
    icon: '⚖️',
  },
  {
    id: 'medical_profession',
    name: { en: 'Medical Profession', he: 'מקצוע הרפואה' },
    description: {
      en: 'You represent organized medicine. Professional autonomy and fee-for-service are your structural interests.',
      he: 'אתה מייצג רפואה מאורגנת. אוטונומיה מקצועית ותשלום לפי שירות הם האינטרסים המבניים שלך.',
    },
    color: '#3b82f6',
    icon: '🏥',
  },
  {
    id: 'private_industry',
    name: { en: 'Private Industry', he: 'תעשייה פרטית' },
    description: {
      en: 'You represent insurers and employers. Market growth and employer-based models are your structural interests.',
      he: 'אתה מייצג מבטחים ומעסיקים. צמיחת שוק ומודלים מבוססי מעסיק הם האינטרסים המבניים שלך.',
    },
    color: '#f59e0b',
    icon: '🏦',
  },
  {
    id: 'public_health',
    name: { en: 'Public Health Reform', he: 'רפורמה בבריאות הציבור' },
    description: {
      en: 'You represent epidemiologists and reformers. Population outcomes and equity are your structural interests.',
      he: 'אתה מייצג אפידמיולוגים ורפורמים. תוצאות אוכלוסייה ושוויון הם האינטרסים המבניים שלך.',
    },
    color: '#8b5cf6',
    icon: '📊',
  },
]
```

**Step 3: Update `initialState` — players start with `partyId: null`**

In `src/store/gameReducer.ts`, update the default player objects:
```typescript
{ id: 'p1', name: 'Player 1', color: playerColors[0], score: 0, partyId: null },
```

**Step 4: Add `SELECT_PARTY` action**

```typescript
| { type: 'SELECT_PARTY'; playerId: string; partyId: PartyId }

case 'SELECT_PARTY':
  return {
    ...state,
    players: state.players.map(p =>
      p.id === action.playerId ? { ...p, partyId: action.partyId } : p
    ),
  }
```

**Step 5: Add a `PARTY_SELECT` phase**

```typescript
// In GameState.phase union:
| 'PARTY_SELECT'

// PARTY_SELECT comes after initial ERA_INTRO setup and before the game begins
// Trigger: after SET_DEFAULT_PLAYER_COUNT confirm on first era intro
// Advance action: CONFIRM_PARTY_SELECTIONS → ERA_INTRO (resumes from start)
```

Add `CONFIRM_PARTY_SELECTIONS` action:
```typescript
| { type: 'CONFIRM_PARTY_SELECTIONS' }

case 'CONFIRM_PARTY_SELECTIONS':
  return { ...state, phase: 'ERA_INTRO' }
```

Update `ADVANCE_FROM_ERA_INTRO` on first run to route through `PARTY_SELECT`:
```typescript
case 'ADVANCE_FROM_ERA_INTRO':
  // Only show party select if players haven't selected parties yet (first era)
  if (state.currentEraIndex === 0 && state.players.some(p => p.partyId === null)) {
    return { ...state, phase: 'PARTY_SELECT' }
  }
  // ... existing logic
```

**Step 6: Create `src/components/PartySelect.tsx`**

A hot-seat flow — each player in `state.players.slice(0, state.defaultPlayerCount)` selects their party privately. Device is passed between players.

Structure: shows which player is selecting, presents 4 party cards, player taps one, confirms, device is passed to next player. After all players have selected → `CONFIRM_PARTY_SELECTIONS`.

Key UI pattern (one player at a time):
```typescript
// Track which player index is currently selecting
const [selectingIndex, setSelectingIndex] = useState(0)
const player = state.players[selectingIndex]
```

After all players select, dispatch `CONFIRM_PARTY_SELECTIONS`.

Add to `src/App.tsx` phase router:
```typescript
{state.phase === 'PARTY_SELECT' && <PartySelect />}
```

**Step 7: Show party badge in Layout header next to each player score**

In `src/components/Layout.tsx`, next to the player score display, add the party icon:
```typescript
{p.partyId && (
  <span className="font-mono text-xs" title={loc(parties.find(party => party.id === p.partyId)?.name ?? { en: '', he: '' })}>
    {parties.find(party => party.id === p.partyId)?.icon}
  </span>
)}
```

**Step 8: Add i18n strings:**
```typescript
// en
party_select_title: 'Choose Your Institutional Lens',
party_select_subtitle: "Your party shapes your analytical perspective — not your vote. History is unconditional.",
party_confirm: 'Lock In This Lens →',
party_pass_device: 'Pass the device to the next player.',
party_all_selected: 'All players have chosen their lens.',
party_begin: 'Begin the Investigation →',

// he
party_select_title: 'בחר את העדשה המוסדית שלך',
party_select_subtitle: 'המפלגה שלך מעצבת את הפרספקטיבה האנליטית שלך — לא את הצבעה שלך. ההיסטוריה אינה מותנית.',
party_confirm: 'נעל עדשה זו →',
party_pass_device: 'העבר את המכשיר לשחקן הבא.',
party_all_selected: 'כל השחקנים בחרו את העדשה שלהם.',
party_begin: 'התחל את החקירה →',
```

**Step 9:** Type-check and commit:
```bash
bun run build
git add src/
git commit -m "feat(modes): add party selection phase with 4 institutional actor lenses"
```

---

## Task GM-4: Enforce strict hot-seat isolation for votes and deductions

Currently the `DILEMMA_VOTE` phase uses a `showPassScreen` flag, but the protocol isn't fully enforced — a player could see another player's vote by scrolling. Lock it down.

**Step 1: Verify pass screen is full-screen in `src/components/DilemmaModal.tsx`**

The pass screen (shown between voters) must be fullscreen with no "go back" affordance. Read `DilemmaModal.tsx` and confirm the pass screen renders as a full overlay that hides all vote content.

If not: add `fixed inset-0 z-40 bg-ink-950 flex flex-col items-center justify-center` to the pass screen container.

**Step 2: Add "Cover the Screen" instruction styling**

The instruction to cover the screen while passing should be visually prominent. Update the pass screen to use large, centered text with a visual separator:

```typescript
<div className="text-center">
  <div className="font-mono text-4xl mb-4">🙈</div>
  <div className="font-mono text-xl font-bold text-white mb-2">{t('pass_device')}</div>
  <div className="font-mono text-sm text-ink-400">{t('player_voting', { name: nextVoter.name })}</div>
</div>
```

**Step 3: Enforce deduction isolation in `CharacterRegistry`**

Currently all players see the same character registry view. In hot-seat mode, each player should answer deductions privately. Add a hot-seat protocol for deductions mirroring the vote protocol:

Add to `GameState`:
```typescript
deductionPlayerIndex: number   // which player is currently answering deductions
```

Add action:
```typescript
| { type: 'ADVANCE_DEDUCTION_PLAYER' }

case 'ADVANCE_DEDUCTION_PLAYER':
  const next = state.deductionPlayerIndex + 1
  if (next >= state.currentDilemmaPlayerCount) {
    // All players answered — advance to START_DILEMMA
    return { ...state, deductionPlayerIndex: 0, phase: 'DILEMMA_VOTE' }
  }
  return { ...state, deductionPlayerIndex: next }
```

Update `CHARACTER_DETECTIVE` phase to show a pass screen between players, identical to the vote pass screen pattern.

**Step 4:** Type-check and commit:
```bash
bun run build
git add src/
git commit -m "feat(modes): enforce strict hot-seat isolation for votes and deductions"
```

---

## Task GM-5: Browser verification

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** Verify default player count selector appears on first ERA_INTRO. Set to 2, proceed.

**Step 3:** Verify Party Select screen appears before Investigation. Both players select parties. Verify party icons appear in header.

**Step 4:** Proceed through Investigation → Dilemma Player Select. Verify stepper shows "2" pre-selected (from default). Adjust to 3, verify "Adjusted from default (2)" message appears.

**Step 5:** Proceed through Character Registry. Verify deductions are shown per-player with pass screen.

**Step 6:** Proceed to Dilemma Vote. Verify full-screen pass screen between players. Verify no vote leakage.

**Step 7:** Toggle to Hebrew. Verify party descriptions and all new strings appear in Hebrew.

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(modes): browser test corrections"
```

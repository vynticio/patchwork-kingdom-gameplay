# Plan 06 — Persistent Glossary

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make the glossary always accessible as a floating side panel (not just via clickable terms in narrative text). In couch mode, each player's glossary session is scoped to their own turn — terms clicked during Player A's turn are attributed to Player A only.

**Architecture:** A floating button triggers a slide-in panel. Per-player term collections are tracked in `GameState`. The panel is suppressed during voting (vote integrity) but available everywhere else.

**Dependency:** Implement after Plan 05 (Game Modes Refinement) because per-player turn tracking uses `currentVoter` / `deductionPlayerIndex` from that plan.

---

## Task PG-1: Add per-player glossary collection to state

**File:** `src/types/index.ts`

**Step 1:** Add `collectedTermIds` to the `Player` interface:

```typescript
// In Player interface:
collectedTermIds: string[]   // glossary term IDs collected during this player's turns
```

**Step 2:** Add `glossaryPanelOpen` to `GameState`:

```typescript
// In GameState interface:
glossaryPanelOpen: boolean
```

**Step 3:** Update `initialState` in `src/store/gameReducer.ts`:

```typescript
// In player objects:
{ id: 'p1', name: 'Player 1', color: playerColors[0], score: 0, partyId: null, collectedTermIds: [] },
// repeat for p2, p3

// In state:
glossaryPanelOpen: false,
```

**Step 4:** Add new actions:

```typescript
| { type: 'TOGGLE_GLOSSARY_PANEL' }
| { type: 'COLLECT_GLOSSARY_TERM'; playerId: string; termId: string }

case 'TOGGLE_GLOSSARY_PANEL':
  return { ...state, glossaryPanelOpen: !state.glossaryPanelOpen }

case 'COLLECT_GLOSSARY_TERM': {
  const players = state.players.map(p =>
    p.id === action.playerId && !p.collectedTermIds.includes(action.termId)
      ? { ...p, collectedTermIds: [...p.collectedTermIds, action.termId] }
      : p
  )
  return { ...state, players }
}
```

**Step 5:** Expose helpers in `GameContext.tsx` actions:

```typescript
toggleGlossaryPanel() {
  dispatch({ type: 'TOGGLE_GLOSSARY_PANEL' })
},
collectGlossaryTerm(playerId: string, termId: string) {
  dispatch({ type: 'COLLECT_GLOSSARY_TERM', playerId, termId })
},
```

**Step 6:** Type-check:
```bash
bun run build
```

**Step 7:** Commit:
```bash
git add src/types/index.ts src/store/gameReducer.ts src/store/GameContext.tsx
git commit -m "feat(glossary): add per-player term collection and panel toggle to state"
```

---

## Task PG-2: Build the GlossaryPanel component

**File:** Create `src/components/GlossaryPanel.tsx`

The panel slides in from the right (or left in RTL). It shows:
1. A search input
2. All glossary terms filtered by search
3. Each term shows its name, and whether the current active player has collected it
4. Clicking a term opens the existing `GlossaryQuiz` modal (via `OPEN_GLOSSARY` dispatch)

**Step 1:** Create the component:

```typescript
import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { gameData } from '../data/gameData'

export function GlossaryPanel() {
  const { state, dispatch, t, loc, actions, currentVoter } = useGame()
  const [search, setSearch] = useState('')

  const allTerms = Object.entries(gameData.glossary.clickable_terms)
  const filtered = search.trim()
    ? allTerms.filter(([, gt]) =>
        loc(gt.term).toLowerCase().includes(search.toLowerCase())
      )
    : allTerms

  const activePlayerId = currentVoter?.id ?? state.players[0]?.id ?? null
  const activePlayer = state.players.find(p => p.id === activePlayerId)

  return (
    <div
      className={`fixed top-0 end-0 h-full w-80 bg-ink-900 border-s border-ink-700 z-40 flex flex-col transition-transform duration-300 ${
        state.glossaryPanelOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      style={{ direction: state.language === 'he' ? 'rtl' : 'ltr' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink-700">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-400">
          {t('glossary_panel_title')}
        </span>
        <button
          onClick={() => actions.toggleGlossaryPanel()}
          className="font-mono text-xs text-ink-500 hover:text-ink-300 transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Active player indicator */}
      {activePlayer && (
        <div className="px-4 py-2 border-b border-ink-700">
          <span className="font-mono text-xs text-ink-500">
            {t('glossary_collecting_for')}
          </span>{' '}
          <span className="font-mono text-xs font-bold" style={{ color: activePlayer.color }}>
            {activePlayer.name}
          </span>
          <span className="font-mono text-xs text-ink-600 ml-2">
            ({activePlayer.collectedTermIds.length} {t('glossary_terms_collected')})
          </span>
        </div>
      )}

      {/* Search */}
      <div className="px-4 py-3 border-b border-ink-700">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={t('glossary_search_placeholder')}
          className="w-full bg-ink-800 border border-ink-600 text-ink-200 font-mono text-xs px-3 py-2 outline-none focus:border-amber-500 transition-colors placeholder-ink-600"
        />
      </div>

      {/* Term list */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map(([termId, gt]) => {
          const isCollected = activePlayer?.collectedTermIds.includes(termId) ?? false
          return (
            <button
              key={termId}
              onClick={() => dispatch({ type: 'OPEN_GLOSSARY', termId })}
              className="w-full flex items-center justify-between px-4 py-2.5 border-b border-ink-800 hover:bg-ink-800 transition-colors text-left"
            >
              <span className={`font-mono text-xs ${isCollected ? 'text-amber-400' : 'text-ink-300'}`}>
                {loc(gt.term)}
              </span>
              {isCollected && (
                <span className="font-mono text-xs text-amber-600">✓</span>
              )}
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div className="px-4 py-6 font-mono text-xs text-ink-600 text-center">
            {t('glossary_no_results')}
          </div>
        )}
      </div>
    </div>
  )
}
```

**Step 2:** Add i18n strings to `src/i18n/index.ts`:

```typescript
// en
glossary_panel_title: 'Glossary',
glossary_collecting_for: 'Collecting for:',
glossary_terms_collected: 'terms',
glossary_search_placeholder: 'Search terms…',
glossary_no_results: 'No terms match your search.',
glossary_panel_toggle: 'Glossary',

// he
glossary_panel_title: 'מילון מונחים',
glossary_collecting_for: 'אוסף עבור:',
glossary_terms_collected: 'מונחים',
glossary_search_placeholder: 'חפש מונחים…',
glossary_no_results: 'לא נמצאו מונחים תואמים.',
glossary_panel_toggle: 'מילון',
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/components/GlossaryPanel.tsx src/i18n/index.ts
git commit -m "feat(glossary): create slide-in GlossaryPanel with search and collection indicators"
```

---

## Task PG-3: Add floating glossary toggle button

The toggle button is always visible (a small fixed button at the bottom-right of the screen), except during vote screens (`DILEMMA_VOTE` phase) to protect vote secrecy.

**File:** `src/App.tsx`

**Step 1:** Import `GlossaryPanel` and add it just before the closing fragment:

```typescript
import { GlossaryPanel } from './components/GlossaryPanel'

// In App return, before closing </>:
<GlossaryPanel />
<GlossaryToggleButton />
```

**Step 2:** Create `GlossaryToggleButton` as a local component in `App.tsx` or inline in the render:

```typescript
function GlossaryToggleButton() {
  const { state, actions, t } = useGame()
  // Suppress during vote to protect secrecy
  if (state.phase === 'DILEMMA_VOTE') return null

  return (
    <button
      onClick={() => actions.toggleGlossaryPanel()}
      className="fixed bottom-4 end-4 z-30 bg-ink-800 border border-ink-700 hover:border-amber-500 hover:text-amber-400 text-ink-400 font-mono text-xs px-3 py-2 transition-colors flex items-center gap-1.5"
    >
      <span>📖</span>
      <span className="hidden sm:inline">{t('glossary_panel_toggle')}</span>
    </button>
  )
}
```

**Step 3:** Add a click-outside-to-close overlay behind the panel (only when panel is open):

```typescript
// In App return, before GlossaryPanel:
{state.glossaryPanelOpen && (
  <div
    className="fixed inset-0 z-30 bg-ink-950/50"
    onClick={() => actions.toggleGlossaryPanel()}
  />
)}
```

**Step 4:** Type-check:
```bash
bun run build
```

**Step 5:** Commit:
```bash
git add src/App.tsx
git commit -m "feat(glossary): floating toggle button with click-outside-close overlay"
```

---

## Task PG-4: Attribute term collections to the active player

When a player clicks a term from the `GlossaryPanel` (which opens `OPEN_GLOSSARY`), and then answers the quiz correctly (in `GlossaryQuiz`), the term should be attributed to the current active player.

**Step 1: Determine the active player at quiz close time**

The "active player" during `DASHBOARD`, `CHARACTER_DETECTIVE`, `ERA_SCORE_BOARD` phases is ambiguous (multiple players might be present). Use this priority:
1. If `phase === 'CHARACTER_DETECTIVE'` → `state.players[state.deductionPlayerIndex]`
2. If `phase === 'DILEMMA_VOTE'` → `currentVoter` (but panel is hidden — shouldn't happen)
3. Otherwise → all participating players receive the term (shared investigation)

**Step 2: Update `CLOSE_GLOSSARY` in `gameReducer.ts`**

Find the existing `CLOSE_GLOSSARY` case. When the quiz was answered correctly, also dispatch `COLLECT_GLOSSARY_TERM` for the appropriate player(s).

Since reducers are synchronous and we can't dispatch from within a reducer, handle this in `GameContext.tsx` actions instead:

```typescript
// In GameContext actions, add:
closeGlossaryWithCollection(termId: string | null, wasCorrect: boolean) {
  dispatch({ type: 'CLOSE_GLOSSARY' })
  if (wasCorrect && termId) {
    const phase = stateRef.current.phase
    const playerCount = stateRef.current.currentDilemmaPlayerCount
    if (phase === 'CHARACTER_DETECTIVE') {
      const idx = stateRef.current.deductionPlayerIndex
      const playerId = stateRef.current.players[idx]?.id
      if (playerId) dispatch({ type: 'COLLECT_GLOSSARY_TERM', playerId, termId })
    } else {
      // Award to all participating players
      stateRef.current.players.slice(0, playerCount).forEach(p => {
        dispatch({ type: 'COLLECT_GLOSSARY_TERM', playerId: p.id, termId })
      })
    }
  }
},
```

To make `stateRef` available, add at the top of `GameProvider`:
```typescript
const stateRef = React.useRef(state)
React.useEffect(() => { stateRef.current = state }, [state])
```

**Step 3: Update `GlossaryQuiz.tsx` to call `closeGlossaryWithCollection`**

In `src/components/GlossaryQuiz.tsx`, replace the `CLOSE_GLOSSARY` dispatch with:
```typescript
const { actions, state } = useGame()
// on close button click:
actions.closeGlossaryWithCollection(state.activeGlossaryTermId ?? null, answeredCorrectly)
```

Track `answeredCorrectly` as local state in `GlossaryQuiz`:
```typescript
const [answeredCorrectly, setAnsweredCorrectly] = useState(false)
// Set to true when correct answer is selected
```

**Step 4:** Type-check:
```bash
bun run build
```

**Step 5:** Commit:
```bash
git add src/store/GameContext.tsx src/components/GlossaryQuiz.tsx
git commit -m "feat(glossary): attribute collected terms to active player on correct quiz answer"
```

---

## Task PG-5: Show per-player glossary collections on ScoreBoard

The Score Board at end of era should show each player's collected term count alongside their score, reinforcing the collection mechanic.

**File:** `src/components/ScoreBoard.tsx`

**Step 1:** In the player score rows, add a terms-collected count:

```typescript
<span className="font-mono text-xs text-amber-600">
  {p.collectedTermIds.length} {t('glossary_terms_collected')}
</span>
```

**Step 2:** Type-check and commit:
```bash
bun run build
git add src/components/ScoreBoard.tsx
git commit -m "feat(glossary): show per-player collected term count on ScoreBoard"
```

---

## Task PG-6: Browser verification

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** Verify floating glossary button appears on ERA_INTRO, DASHBOARD, CHARACTER_DETECTIVE, ERA_SCORE_BOARD.

**Step 3:** Verify floating button is **absent** on DILEMMA_VOTE phase.

**Step 4:** Click the button — verify panel slides in from the right. Verify click-outside closes it.

**Step 5:** Search for a term — verify filtering works.

**Step 6:** Click a term from the panel — verify GlossaryQuiz opens.

**Step 7:** Answer correctly — verify term gets a ✓ indicator in the panel for the active player.

**Step 8:** On ScoreBoard, verify collected term count shows.

**Step 9:** Toggle to Hebrew — verify panel, button, and all strings render in Hebrew RTL.

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(glossary): browser test corrections"
```

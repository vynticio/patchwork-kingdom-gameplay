# CLAUDE.md — Patchwork Kingdom: Claude Code Implementation Handoff

## Project Overview

**Patchwork Kingdom** is a local hot-seat multiplayer educational strategy game (2–4 players) that simulates the structural and historical evolution of the US healthcare system. Players make judgments on real historical dilemmas; the system changes unconditionally based on what actually happened, and players are scored on whether they predicted correctly.

**Tech stack:** React 18 + TypeScript + Tailwind CSS + Recharts + Vite  
**Language:** Bilingual EN/HE (context-based, RTL-aware)  
**Target:** Run fully in-browser, no backend

---

## Current Completion State

### ✅ DONE — Do not rewrite these

| File | Status | Notes |
|------|--------|-------|
| `package.json` | Complete | Vite, React 18, Recharts, Lucide |
| `vite.config.ts` | Complete | |
| `tsconfig.json` | Complete | |
| `index.html` | Complete | IBM Plex font loaded |
| `tailwind.config.js` | Complete | Custom `ink` palette + fonts |
| `postcss.config.js` | Complete | |
| `src/types/index.ts` | Complete | Full game schema typed |
| `src/data/gameData.ts` | Complete | Era 0 (1875–1891) + Era 1 (1910–1920) data |
| `src/i18n/index.ts` | Complete | EN + HE strings, `useT()` hook |
| `src/store/gameReducer.ts` | Complete | Full state machine, all actions |
| `src/store/GameContext.tsx` | Complete | Context + Provider + `useGame()` hook |
| `src/components/PlayerSetup.tsx` | Complete | |
| `src/components/EraIntro.tsx` | Complete | |

### ❌ NOT YET BUILT — Your job starts here

All files below need to be created from scratch. Follow this exact order — each file depends on the ones before it.

---

## Phase 1: Install Dependencies (do this first)

```bash
cd "patchwork-kingdom"
npm install
```

If Tailwind IntelliSense complains about PostCSS, run:
```bash
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
```

---

## Phase 2: Core Entry Points

### `src/main.tsx`
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

### `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* { box-sizing: border-box; }
body { background-color: #08182d; margin: 0; }
```

### `src/App.tsx`

The App is a single switch on `state.phase`. Import all components and render the correct one:

```tsx
import { GameProvider, useGame } from './store/GameContext'
import { PlayerSetup } from './components/PlayerSetup'
import { EraIntro } from './components/EraIntro'
import { CatalystGate } from './components/CatalystGate'
import { Dashboard } from './components/Dashboard'
import { CharacterRegistry } from './components/CharacterRegistry'
import { DilemmaModal } from './components/DilemmaModal'
import { ScoreBoard } from './components/ScoreBoard'
import { GameOver } from './components/GameOver'
import { GlossaryQuiz } from './components/GlossaryQuiz'

function GameRouter() {
  const { state } = useGame()

  return (
    <>
      {state.activeGlossaryTerm && <GlossaryQuiz />}
      {state.phase === 'SETUP' && <PlayerSetup />}
      {state.phase === 'ERA_INTRO' && <EraIntro />}
      {state.phase === 'CATALYST_GATE' && <CatalystGate />}
      {state.phase === 'DASHBOARD' && <Dashboard />}
      {state.phase === 'CHARACTER_DETECTIVE' && <CharacterRegistry />}
      {(state.phase === 'DILEMMA_VOTE' || state.phase === 'DILEMMA_REVEAL') && <DilemmaModal />}
      {state.phase === 'ERA_SCORE_BOARD' && <ScoreBoard />}
      {state.phase === 'GAME_OVER' && <GameOver />}
    </>
  )
}

export default function App() {
  return (
    <GameProvider>
      <GameRouter />
    </GameProvider>
  )
}
```

---

## Phase 3: Game Components (build in this order)

---

### `src/components/CatalystGate.tsx`

**Purpose:** Full-screen dramatic overlay when a catalyst event fires. Appears before DASHBOARD.

**Data source:**
```typescript
const eraId = state.eraOrder[state.currentEraIndex]
const era = GAME_DATA.timeline.eras[eraId]
const catalystKey = state.currentCatalystKeys[state.currentCatalystIndex]
const catalyst = era.catalyst_events[catalystKey]
```

**Layout (dark, dramatic):**
```
┌──────────────────────────────────────────────────┐
│  ⚡ BREAKING HISTORICAL EVENT — [year]            │
│                                                  │
│  [catalyst.title] in large dramatic type         │
│                                                  │
│  [catalyst.narrative_context]  — full paragraph  │
│  (parse for glossary clickable terms)            │
│                                                  │
│  ┌────────────────────────────────┐              │
│  │  🔓 New Widget Unlocked:       │              │
│  │  [widget_unlock.title]         │              │
│  │  [widget_unlock.description]   │              │
│  └────────────────────────────────┘              │
│                                                  │
│  [Continue to Investigation →]  button           │
└──────────────────────────────────────────────────┘
```

**Actions:**
- "Continue" button → `dispatch({ type: 'DISMISS_CATALYST' })`

**Styling notes:**
- Background: `bg-ink-950` with `border border-rose-800`
- Year badge: `font-mono text-rose-400`
- Title: `text-3xl font-bold text-white font-mono`
- Widget unlock box: `bg-emerald-950 border border-emerald-700`
- Use a pulsing animation on the `⚡` or the border

**Glossary integration:** Use the `parseGlossaryText()` helper (see below) on `narrative_context`.

---

### `src/components/MetricsPanel.tsx`

**Purpose:** Sidebar/header strip showing the 4 macro metrics as progress bars. Visible in Dashboard, CharacterRegistry, and DilemmaModal.

**Data source:** `state.macroMetrics`

**Metrics to display:**
```typescript
const METRIC_CONFIG = [
  {
    key: 'royal_treasury_or_federal_power',
    labelEn: 'Federal Authority',
    labelHe: 'סמכות פדרלית',
    color: '#3b82f6',
    icon: '🏛️',
    goodDirection: 'high',  // higher is better
  },
  {
    key: 'social_cohesion_or_labor_protection',
    labelEn: 'Labor Protection',
    labelHe: 'הגנת עבודה',
    color: '#10b981',
    icon: '✊',
    goodDirection: 'high',
  },
  {
    key: 'market_capitalization_private',
    labelEn: 'Private Market Power',
    labelHe: 'כוח שוק פרטי',
    color: '#f59e0b',
    icon: '📈',
    goodDirection: 'low',  // lower is better for public health
  },
  {
    key: 'institutional_debt_index',
    labelEn: 'Structural Debt',
    labelHe: 'חוב מבני',
    color: '#f43f5e',
    icon: '⚠️',
    goodDirection: 'low',
  },
]
```

**Layout:** Horizontal strip of 4 bars with label + value. Each bar should show the current value with a thin colored fill. Color the value text red if the metric is moving in the "bad" direction.

**Active Patches section:** Below the metrics, show all `state.activePatchIds` as small badges:
```
[P_EMPLOYER_TIE] [P_VAX_MANDATE] [P_NHI_DEFEAT]
```
Each badge should be clickable — show a tooltip with the patch name and metrics impact.

---

### `src/components/InteractiveMap.tsx`

**Purpose:** SVG tilegram of US states, colored by political control, clickable for state info.

**Tilegram layout** — use this exact grid (col, row, both 0-indexed):
```typescript
const STATE_GRID: Record<string, [number, number]> = {
  ME:[11,0], NH:[10,1], VT:[9,1],
  WA:[1,1], MT:[2,1], ND:[3,1], MN:[4,1],
  OR:[1,2], ID:[2,2], SD:[3,2], WI:[5,2], MI:[6,2], NY:[8,2], MA:[10,2], RI:[11,2],
  CA:[1,3], NV:[2,3], WY:[3,3], NE:[4,3], IA:[5,3], IL:[6,3], IN:[7,3], OH:[8,3], PA:[9,3], NJ:[10,3], CT:[11,3],
  AZ:[2,4], UT:[3,4], CO:[4,4], KS:[5,4], MO:[6,4], KY:[7,4], WV:[8,4], VA:[9,4], MD:[10,4], DE:[11,4],
  NM:[3,5], OK:[4,5], AR:[5,5], TN:[6,5], NC:[7,5], SC:[8,5], DC:[10,5],
  TX:[4,6], LA:[5,6], MS:[6,6], AL:[7,6], GA:[8,6],
  AK:[1,7], HI:[2,7], FL:[9,7],
}
```

**Cell size:** 40×40px, gap 2px. Total SVG ~500×340px.

**Render each state as a `<rect>` + `<text>` abbreviation:**
```tsx
<rect
  x={col * 42} y={row * 42}
  width={38} height={38}
  fill={stateInfo?.fill_color_hex ?? '#1e293b'}
  stroke={selectedStateCode === code ? '#fbbf24' : '#334e68'}
  strokeWidth={selectedStateCode === code ? 2 : 1}
  onClick={() => dispatch({ type: 'SELECT_STATE', code })}
  className="cursor-pointer hover:opacity-80 transition-opacity"
/>
<text x={col*42+19} y={row*42+24} textAnchor="middle"
  fill="white" fontSize="9" fontFamily="IBM Plex Mono">
  {code}
</text>
```

**States NOT in the current era's `state_political_geography`** → render with `fill: #1e293b` (dark neutral).

**Sidebar on state click:**
```
┌─────────────────────────────┐
│ [State Name]                │
│ Political Control: DEM/REP  │
│                             │
│ Active Regulations:         │
│  • [reg_id]: [title]        │
│    [impact_description]     │
└─────────────────────────────┘
```

**Map Markers:** Show era's `map_markers` as `<circle>` elements at approximate positions (hardcode lat/lng → SVG coord mapping using a simple projection, or just use a lookup table of known city positions).

---

### `src/components/Dashboard.tsx`

**Purpose:** The main investigation hub. Tabbed layout with all unlocked information.

**Tabs:**
1. **Overview** — demographics + MetricsPanel
2. **Charts** — one chart per entry in `chartData` using Recharts LineChart
3. **Map** — the InteractiveMap + state sidebar
4. **Widgets** — grid of `state.unlockedWidgets` cards

**Chart rendering (Recharts):**
```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts'

// Convert chartData[chartId] (already sorted by year) directly to Recharts data prop
// Two lines: us_value (amber) and global_value (slate)
// Add a ReferenceLine for each activePatch that has a year annotation
```

**Glossary parsing:** Any text rendered in the Dashboard should pass through `parseGlossaryText()`. Highlighted terms become clickable spans that dispatch `{ type: 'OPEN_GLOSSARY', termId }`.

**Bottom CTA:** `[Proceed to Character Registry →]` button → `dispatch({ type: 'GO_TO_CHARACTERS' })`

---

### `src/utils/glossary.tsx`

**Purpose:** Parse free text and wrap glossary terms in clickable spans.

```typescript
// src/utils/glossary.tsx

import { GAME_DATA } from '../data/gameData'
import { useGame } from '../store/GameContext'

export function GlossaryText({ text }: { text: string }) {
  const { dispatch } = useGame()
  const terms = GAME_DATA.glossary.clickable_terms

  // Build a regex from all term strings
  const termMap: Record<string, string> = {}
  for (const [id, gt] of Object.entries(terms)) {
    termMap[gt.term.toLowerCase()] = id
  }
  const pattern = new RegExp(
    `(${Object.keys(termMap).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'gi'
  )

  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, i) => {
        const termId = termMap[part.toLowerCase()]
        if (termId) {
          return (
            <span
              key={i}
              className="text-amber-400 underline decoration-dotted cursor-pointer hover:text-amber-300"
              onClick={() => dispatch({ type: 'OPEN_GLOSSARY', termId })}
            >
              {part}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
```

---

### `src/components/GlossaryQuiz.tsx`

**Purpose:** Modal overlay triggered when a glossary term is clicked.

**Data source:**
```typescript
const term = GAME_DATA.glossary.clickable_terms[state.activeGlossaryTerm!]
```

**Layout:**
```
┌────────────────────────────────────────┐
│  📖 HISTORICAL TERM QUIZ               │
│  ─────────────────────────────────────│
│  Term: "[term.term]"                   │
│                                        │
│  [term.quiz.question]                  │
│                                        │
│  ○ [option 0]                          │
│  ○ [option 1]                          │
│  ○ [option 2]                          │
│                                        │
│  Who's answering? [player selector]    │
│                                        │
│  [Submit Answer]                       │
└────────────────────────────────────────┘
```

**Logic:**
- Player selects their name from a dropdown (they identify themselves)
- On submit: if `option.is_correct === true` → `dispatch({ type: 'CLOSE_GLOSSARY', playerId, correct: true })`
- Show result (correct/wrong) for 1.5s before auto-closing

---

### `src/components/CharacterRegistry.tsx`

**Purpose:** Phase 3 — players examine how each character has evolved and solve deduction challenges.

**Data source:**
```typescript
const eraId = state.eraOrder[state.currentEraIndex]
const era = GAME_DATA.timeline.eras[eraId]
const involvedCharacterIds = [...new Set(
  Object.values(era.dilemmas).flatMap(d => d.characters_involved)
)]
```

**For each character, show a "character card":**
```
┌──────────────────────────────────────────────────┐
│  [avatar_emoji]  [displayed_name]                │
│  Archetype: [meta_vibe]                          │
│                                                  │
│  ANALYST NOTE: [symptom_hint]                    │
│                                                  │
│  ── DEDUCTION CHALLENGE ─────────────────────── │
│  [deduction_challenge.question]                  │
│                                                  │
│  ○ [option T1]: [text]                           │
│  ○ [option T2]: [text]   ← highlight if selected │
│  ○ [option T3]: [text]                           │
│                                                  │
│  [Submit Deduction]   [+20 pts if correct]       │
└──────────────────────────────────────────────────┘
```

**Correctness logic (from reducer — already implemented):**
```typescript
const isCorrect =
  selected.is_correct_if_patch_present != null &&
  state.activePatchIds.includes(selected.is_correct_if_patch_present)
```

The deduction is only correct if a specific patch from a PREVIOUS era is already active.
Show a visual result (✓ green / ✗ red) after submission. Do not reveal which patch was required.

**Bottom CTA:** `[Proceed to The Dilemma →]` → `dispatch({ type: 'START_DILEMMA' })`

---

### `src/components/DilemmaModal.tsx`

**Purpose:** Phases DILEMMA_VOTE and DILEMMA_REVEAL combined in one component (switch on `state.phase`).

**Data source:**
```typescript
const eraId = state.eraOrder[state.currentEraIndex]
const dilemmaKey = state.currentDilemmaKeys[state.currentDilemmaIndex]
const dilemma = GAME_DATA.timeline.eras[eraId].dilemmas[dilemmaKey]
```

#### Sub-phase: DILEMMA_VOTE

Show **one player at a time** (hot-seat). Track current voter via `state.votingPlayerIndex`.

**If `state.showPassScreen === true`:** Show a "Pass the device" interstitial:
```
┌────────────────────────────────────┐
│  ✅ Vote recorded.                  │
│                                    │
│  Pass the device to:               │
│  [next player name + color dot]    │
│                                    │
│  [I'm ready →]                     │
└────────────────────────────────────┘
```
Button dispatches `{ type: 'PASS_CONFIRMED' }`.

**Voting screen for current player:**
```
┌────────────────────────────────────────────────┐
│  THE HISTORICAL DILEMMA                        │
│  Topic: [dilemma.topic]                        │
│  ──────────────────────────────────────────── │
│  [dilemma.the_historical_dilemma]              │
│  (parse for glossary terms)                    │
│                                                │
│  ═══ [PlayerName]'s Secret Judgment ═══       │
│  What actually happened in real history?       │
│                                                │
│  ○ [O_A]: [title] — [represented_interest]    │
│  ○ [O_B]: [title] — [represented_interest]    │
│  ○ [O_C]: [title] — [represented_interest]    │
│                                                │
│  [Cast My Vote →]                              │
└────────────────────────────────────────────────┘
```

**Cast My Vote logic:**
```typescript
// 1. dispatch({ type: 'CAST_VOTE', playerId: currentPlayer.id, choiceId: selected })
// 2. dispatch({ type: 'CONFIRM_VOTE' })
//    → reducer sets showPassScreen=true if more players remain, or goes to DILEMMA_REVEAL
```

#### Sub-phase: DILEMMA_REVEAL

**CRITICAL RULE:** The historical choice ALWAYS executes, regardless of player votes. Show this dramatically.

```
┌─────────────────────────────────────────────────────┐
│  THE HISTORICAL RECORD REVEALS…                     │
│  ════════════════════════════════════════════════   │
│                                                     │
│  ✦ WHAT ACTUALLY HAPPENED:                         │
│  [historical_truth_node.narrative_reveal]           │
│  (use GlossaryText component)                       │
│                                                     │
│  ┌─────────────────────────────────────────────┐   │
│  │  ⚠ STRUCTURAL DEBT CREATED                  │   │
│  │  PATCH: [patch_name]                         │   │
│  │  Metrics impact: [list of changes]          │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  ── PLAYER JUDGMENTS ──────────────────────────    │
│  [PlayerA] ● CORRECT  +20pts                       │
│  [PlayerB] ● WRONG   −15pts                        │
│                                                     │
│  [Next Dilemma →]  or  [End of Era →]              │
└─────────────────────────────────────────────────────┘
```

**Next button logic:**
- If `currentDilemmaIndex + 1 < currentDilemmaKeys.length` → `dispatch({ type: 'NEXT_DILEMMA' })` (shows next dilemma vote)
- Else → `dispatch({ type: 'NEXT_DILEMMA' })` which automatically → `ERA_SCORE_BOARD` per reducer

---

### `src/components/ScoreBoard.tsx`

**Purpose:** End-of-era score summary + active patches.

**Layout:**
```
┌─────────────────────────────────────────┐
│  ERA COMPLETE: [era.name]               │
│  [era.years]                            │
│  ─────────────────────────────────────  │
│                                         │
│  SCORE REPORT                           │
│  1st  [PlayerA]  ████████  450 pts     │
│  2nd  [PlayerB]  ████████  320 pts     │
│  3rd  [PlayerC]  ████████  280 pts     │
│                                         │
│  ACTIVE STRUCTURAL PATCHES:            │
│  [patch badge] [patch badge] ...        │
│                                         │
│  SYSTEM HEALTH:                         │
│  [MetricsPanel embedded]                │
│                                         │
│  [Proceed to Next Era →]               │
└─────────────────────────────────────────┘
```

**Button logic:**
- If `currentEraIndex + 1 < eraOrder.length` → `dispatch({ type: 'NEXT_ERA' })`
- Else → `dispatch({ type: 'NEXT_ERA' })` which goes to GAME_OVER per reducer

---

### `src/components/GameOver.tsx`

**Purpose:** Final game screen. Rank players. Show total patch chain consequences.

**Layout:**
```
┌──────────────────────────────────────────────┐
│  THE FINAL LEDGER                            │
│  You have navigated American healthcare      │
│  history. The patches you created define     │
│  the system future generations inherit.      │
│  ──────────────────────────────────────────  │
│                                              │
│  🏆 HISTORICAL CHAMPION: [winner name]       │
│                                              │
│  Final Rankings:                             │
│  1. [P1]  950 pts                           │
│  2. [P2]  720 pts                           │
│                                              │
│  SYSTEM FINAL STATE:                        │
│  [MetricsPanel]                              │
│                                              │
│  ALL STRUCTURAL PATCHES APPLIED:            │
│  [patch cards with full names + impacts]    │
│                                              │
│  [Start New Game]                            │
└──────────────────────────────────────────────┘
```

**Button:** `dispatch({ type: 'RESTART_GAME' })`

---

## Phase 4: Shared Layout Component

### `src/components/Layout.tsx`

A persistent top bar that appears in DASHBOARD, CHARACTER_DETECTIVE, DILEMMA_VOTE, DILEMMA_REVEAL, ERA_SCORE_BOARD:

```tsx
// Top bar contents:
// Left: "◈ PATCHWORK KINGDOM" + era name + years
// Center: Player score chips (colored dots + name + score)
// Right: Language toggle
```

Use this in Dashboard and other components by wrapping their content.

---

## Phase 5: Styling & Polish

### Tailwind classes to use consistently:
- Background: `bg-ink-950`
- Cards: `bg-ink-900 border border-ink-700`
- Primary action: `bg-amber-500 hover:bg-amber-400 text-ink-950`
- Danger/debt: `bg-rose-900 border border-rose-700`
- Success: `bg-emerald-900 border border-emerald-700`
- Monospace labels: `font-mono text-xs text-ink-400 uppercase tracking-widest`
- Headings: `font-mono font-bold text-white`

### RTL support:
- Wrap all top-level render in `<div dir={state.language === 'he' ? 'rtl' : 'ltr'}>`
- In Hebrew, swap `left-4` → `right-4` for positioned elements by using `start-4 end-4` (Tailwind logical properties)

---

## Phase 6: Verification Checklist

Run these checks after implementing each component:

```bash
# Type-check
npx tsc --noEmit

# Start dev server
npm run dev
```

Test this exact game flow:

1. [ ] Setup screen: enter 2–4 player names, click Begin
2. [ ] Era 0 intro renders correctly with years and theme
3. [ ] "Begin Investigation" → skips to DASHBOARD (Era 0 has no catalysts)
4. [ ] Dashboard tabs all render without crash
5. [ ] Click a state on the map → sidebar shows state info
6. [ ] Click a highlighted glossary term → quiz modal opens
7. [ ] Correct glossary answer → +10 pts to selected player
8. [ ] "Proceed to Characters" → character cards show Era 0 evolution
9. [ ] Submit deduction → feedback shown (correct only if P_EMPLOYER_TIE is active)
10. [ ] Dilemma 1 (Vaccination) voting: all players vote in turn with pass screen
11. [ ] Revelation: P_VAX_MANDATE applied, metrics shift, players scored
12. [ ] Dilemma 2 (Railroad) plays through correctly
13. [ ] Dilemma 3 (Patent Medicine) plays through correctly
14. [ ] Era Score Board shows rankings + active patches
15. [ ] "Proceed to Era 2" → Flexner catalyst fires (Era 1 has CE_FLEXNER)
16. [ ] Catalyst gate shows Flexner Report content + widget unlock badge
17. [ ] Dashboard now has 3 tabs including the new MED_SCHOOLS chart
18. [ ] Era 1 plays through 2 dilemmas correctly
19. [ ] Game Over screen shows final rankings and all patches
20. [ ] "Start New Game" resets to Setup

---

## Known Issues to Fix Before Shipping

1. **EraIntro i18n key removed:** The key `begin_minigame` was removed; EraIntro now hardcodes "Begin Investigation" inline. Move this to i18n properly.

2. **Character deductions in Era 0 require patches from Era 0 itself:** The game starts with no active patches. The deduction challenges for `C_PATENT_DOC` in Era 0 require `P_PATENT_MED_VOID`, which isn't created until the 3rd dilemma of Era 0. Consider reordering the dilemmas so the patch that enables a deduction is from the previous era. For Era 0, mark all deductions as always-learnable (set `is_correct_if_patch_present: undefined` and use a separate `is_always_correct` flag).

3. **`NEXT_DILEMMA` applies metrics immediately** but the user sees the reveal first. Ensure the reveal screen reads the patch BEFORE it's applied to show the "before/after" state. Consider splitting into `SHOW_REVEAL` (no state change) and `APPLY_DILEMMA_PATCH` (state change, goes to next dilemma).

4. **No loading state between phases:** Add a 300ms fade transition between phase changes. Use a simple CSS transition on opacity in App.tsx.

---

## Data Extension Work (See Separate Plans)

- **Plan A** (`PLAN_A_DATA_STRUCTURE.md`): How to add Eras 3–6 and full character arcs
- **Plan B** (`PLAN_B_STATISTICAL_RESEARCH.md`): What statistical datasets to gather and from where

Do **not** start on eras 3–6 until the Plan B research session has been completed and `src/data/stats/` files have been written.

---

## File Creation Order Summary

```
src/main.tsx
src/index.css
src/App.tsx
src/utils/glossary.tsx
src/components/Layout.tsx
src/components/MetricsPanel.tsx
src/components/InteractiveMap.tsx
src/components/GlossaryQuiz.tsx
src/components/CatalystGate.tsx
src/components/Dashboard.tsx
src/components/CharacterRegistry.tsx
src/components/DilemmaModal.tsx
src/components/ScoreBoard.tsx
src/components/GameOver.tsx
```

Each file should be self-contained React components using only `useGame()` for state and `GAME_DATA` for content. No prop-drilling beyond what's necessary.

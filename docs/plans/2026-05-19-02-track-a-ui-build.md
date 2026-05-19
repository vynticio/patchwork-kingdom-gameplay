# Track A — UI Build Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build every missing React component so the full Era 0 → Era 1 → Game Over loop plays in-browser without crash.

**Prerequisite:** The Game Logic Engine plan (`2026-05-19-game-logic-engine.md`) must be complete first. Track A components consume the enriched context API — they do not compute game state themselves.

**Architecture:** Components are pure view layers. `useGame()` provides everything: derived state (`currentEra`, `currentDilemma`, `sortedPlayers`, etc.), action helpers (`actions.submitVote`, etc.), and the translation function `t`. Components never import `gameData` directly, never index into `state.eraOrder`, never duplicate scoring logic.

**Naming:** All identifiers in `camelCase`. Display config comes from `src/data/` files (`metricConfig`, `stateGrid`, `eraMeta`) — never hardcoded in components.

**Tech Stack:** React 18, TypeScript 5.3, Tailwind CSS 3.4, Recharts 2.10, Vite 5, IBM Plex Mono font (loaded via index.html)

**No test framework is installed.** Each task verifies via: `npx tsc --noEmit` (type check) + browser smoke test (specified per task).

---

## Task 1: Install dependencies and verify build environment

**Files:**
- No file changes — verify environment only

**Step 1: Install node modules**

```bash
cd "patchwork-kingdom"
npm install
```

Expected: `node_modules/` created, no errors. If Tailwind warns about PostCSS, run:
```bash
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
```

**Step 2: Confirm TypeScript compiles the existing files**

```bash
npx tsc --noEmit
```

Expected: Exits 0 with no output (existing files are clean).

**Step 3: Commit**

No files changed; nothing to commit. Move to Task 2.

---

## Task 2: Entry points — main.tsx, index.css, App.tsx (stub)

**Files:**
- Create: `src/main.tsx`
- Create: `src/index.css`
- Create: `src/App.tsx` (stub — renders "Loading…" until all components exist)

**Step 1: Create src/main.tsx**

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

**Step 2: Create src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* { box-sizing: border-box; }
body { background-color: #08182d; margin: 0; }
```

**Step 3: Create src/App.tsx (stub)**

```tsx
import { GameProvider, useGame } from './store/GameContext'
import { PlayerSetup } from './components/PlayerSetup'
import { EraIntro } from './components/EraIntro'

function GameRouter() {
  const { state } = useGame()
  return (
    <>
      {state.phase === 'SETUP' && <PlayerSetup />}
      {state.phase === 'ERA_INTRO' && <EraIntro />}
      {/* remaining phases added in Task 14 */}
      {!['SETUP', 'ERA_INTRO'].includes(state.phase) && (
        <div className="min-h-screen bg-ink-950 flex items-center justify-center text-white font-mono">
          Phase: {state.phase} — component not yet built
        </div>
      )}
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

**Step 4: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 5: Start dev server and verify**

```bash
npm run dev
```

Open browser. Expected: Dark background, PlayerSetup screen renders. Language toggle works. Entering names and clicking "Begin the Era" transitions to EraIntro.

**Step 6: Commit**

```bash
git add src/main.tsx src/index.css src/App.tsx
git commit -m "feat: add entry points and App stub router"
```

---

## Task 3: Fix EraIntro i18n (move inline string to i18n)

**Files:**
- Modify: `src/i18n/index.ts` — add `begin_investigation` key
- Modify: `src/components/EraIntro.tsx` — use `t('begin_investigation')`

**Step 1: Add key to i18n**

In `src/i18n/index.ts`, inside the `en` block, add after `proceed_to_dashboard`:
```typescript
begin_investigation: 'Begin Investigation →',
```

In the `he` block, add after `proceed_to_dashboard`:
```typescript
begin_investigation: 'התחל חקירה ←',
```

Also add `begin_investigation` to the `as const` object — TypeScript will infer the type automatically.

**Step 2: Update EraIntro.tsx**

Replace this line in `src/components/EraIntro.tsx:64`:
```tsx
{state.language === 'en' ? 'Begin Investigation →' : 'התחל חקירה ←'}
```
With:
```tsx
{t('begin_investigation')}
```

**Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 4: Commit**

```bash
git add src/i18n/index.ts src/components/EraIntro.tsx
git commit -m "fix: move begin_investigation to i18n"
```

---

## Task 4: GlossaryText utility component

**Files:**
- Create: `src/utils/glossary.tsx`

**Step 1: Create the file**

```tsx
import { GAME_DATA } from '../data/gameData'
import { useGame } from '../store/GameContext'

export function GlossaryText({ text }: { text: string }) {
  const { dispatch } = useGame()
  const terms = GAME_DATA.glossary.clickable_terms

  const termMap: Record<string, string> = {}
  for (const [id, gt] of Object.entries(terms)) {
    termMap[gt.term.toLowerCase()] = id
  }

  if (Object.keys(termMap).length === 0) return <>{text}</>

  const escaped = Object.keys(termMap).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, i) => {
        const termId = termMap[part.toLowerCase()]
        if (termId) {
          return (
            <span
              key={i}
              className="text-amber-400 underline decoration-dotted cursor-pointer hover:text-amber-300 transition-colors"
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

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/utils/glossary.tsx
git commit -m "feat: add GlossaryText utility component"
```

---

## Task 5: Layout component (persistent top bar)

**Files:**
- Create: `src/components/Layout.tsx`

**Step 1: Create the file**

```tsx
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'

export function Layout({ children }: { children: React.ReactNode }) {
  const { state, dispatch, t } = useGame()
  const eraId = state.eraOrder[state.currentEraIndex]
  const era = GAME_DATA.timeline.eras[eraId]
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-ink-700 bg-ink-900 px-4 py-2 flex items-center gap-4 flex-shrink-0">
        {/* Left: title + era */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="font-mono text-amber-500 text-xs font-bold tracking-widest hidden sm:block">
            ◈ PATCHWORK KINGDOM
          </span>
          <span className="font-mono text-ink-500 text-xs hidden sm:block">|</span>
          <span className="font-mono text-ink-300 text-xs truncate">{era.name}</span>
          <span className="font-mono text-ink-600 text-xs">{era.years}</span>
        </div>

        {/* Center: player scores */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {state.players.map(p => (
            <div key={p.id} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
              <span className="font-mono text-xs text-ink-400 hidden md:block">{p.name}</span>
              <span className="font-mono text-xs font-bold" style={{ color: p.color }}>
                {p.score}
              </span>
            </div>
          ))}
        </div>

        {/* Right: language toggle */}
        <button
          onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
          className="font-mono text-xs text-ink-400 border border-ink-700 px-2 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors flex-shrink-0"
        >
          {t('lang_toggle')}
        </button>
      </header>

      {/* Page content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/Layout.tsx
git commit -m "feat: add Layout top bar component"
```

---

## Task 6: MetricsPanel component

**Files:**
- Create: `src/components/MetricsPanel.tsx`

**Step 1: Create the file**

```tsx
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'

const METRIC_CONFIG = [
  { key: 'royal_treasury_or_federal_power' as const,   labelKey: 'federal_power' as const,    color: '#3b82f6', goodHigh: true  },
  { key: 'social_cohesion_or_labor_protection' as const, labelKey: 'labor_protection' as const, color: '#10b981', goodHigh: true  },
  { key: 'market_capitalization_private' as const,       labelKey: 'market_cap' as const,       color: '#f59e0b', goodHigh: false },
  { key: 'institutional_debt_index' as const,            labelKey: 'debt_index' as const,       color: '#f43f5e', goodHigh: false },
]

export function MetricsPanel() {
  const { state, t } = useGame()
  const { macroMetrics, activePatchIds } = state

  return (
    <div className="bg-ink-900 border border-ink-700 p-4">
      <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
        {t('metrics_title')}
      </div>

      <div className="space-y-3 mb-4">
        {METRIC_CONFIG.map(({ key, labelKey, color, goodHigh }) => {
          const value = macroMetrics[key]
          const isBad = goodHigh ? value < 30 : value > 70
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-xs text-ink-300">{t(labelKey)}</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: isBad ? '#f43f5e' : color }}
                >
                  {value}
                </span>
              </div>
              <div className="h-1.5 bg-ink-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${value}%`, backgroundColor: color }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {activePatchIds.length > 0 && (
        <div>
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
            {t('active_patches')}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activePatchIds.map(pid => {
              // Find patch name from game data dilemmas
              let patchName = pid
              for (const era of Object.values(GAME_DATA.timeline.eras)) {
                for (const dilemma of Object.values(era.dilemmas)) {
                  const debt = dilemma.historical_truth_node.structural_debt_generated
                  if (debt.patch_id === pid) {
                    patchName = debt.patch_name
                    break
                  }
                }
              }
              return (
                <span
                  key={pid}
                  className="font-mono text-xs bg-rose-950 border border-rose-800 text-rose-400 px-2 py-0.5"
                  title={patchName}
                >
                  {pid}
                </span>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/MetricsPanel.tsx
git commit -m "feat: add MetricsPanel with 4 macro metrics and patch badges"
```

---

## Task 7: InteractiveMap component (SVG tilegram)

**Files:**
- Create: `src/components/InteractiveMap.tsx`

**Step 1: Create the file**

```tsx
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'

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

const CELL = 42
const GAP = 2

export function InteractiveMap() {
  const { state, dispatch, t } = useGame()
  const eraId = state.eraOrder[state.currentEraIndex]
  const era = GAME_DATA.timeline.eras[eraId]
  const geoData = era.era_dashboard.geo_distribution
  const stateGeo = geoData.state_political_geography

  const svgW = 13 * CELL
  const svgH = 9 * CELL

  const selectedInfo = state.selectedStateCode
    ? stateGeo[state.selectedStateCode]
    : null

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* SVG map */}
      <div className="flex-1 min-w-0">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full"
          style={{ maxHeight: 380 }}
        >
          {Object.entries(STATE_GRID).map(([code, [col, row]]) => {
            const info = stateGeo[code]
            const fill = info?.fill_color_hex ?? '#1e293b'
            const isSelected = state.selectedStateCode === code
            const x = col * CELL + GAP
            const y = row * CELL + GAP
            const size = CELL - GAP * 2

            return (
              <g key={code} onClick={() => dispatch({ type: 'SELECT_STATE', code: isSelected ? null : code })}>
                <rect
                  x={x} y={y}
                  width={size} height={size}
                  fill={fill}
                  stroke={isSelected ? '#fbbf24' : '#334e68'}
                  strokeWidth={isSelected ? 2 : 1}
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                />
                <text
                  x={x + size / 2}
                  y={y + size / 2 + 4}
                  textAnchor="middle"
                  fill="white"
                  fontSize="8"
                  fontFamily="IBM Plex Mono, monospace"
                  className="pointer-events-none select-none"
                >
                  {code}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* State sidebar */}
      <div className="lg:w-64 flex-shrink-0">
        {selectedInfo ? (
          <div className="bg-ink-900 border border-ink-700 p-4">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
              {t('state_info_title')}
            </div>
            <h3 className="font-mono text-white font-bold text-lg mb-1">
              {selectedInfo.state_name}
            </h3>
            <div className="font-mono text-xs text-ink-400 mb-3">
              {t('political_control')}: <span className="text-amber-400">{selectedInfo.political_control}</span>
            </div>
            {selectedInfo.active_local_regulations.length > 0 && (
              <div>
                <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
                  {t('local_regulations')}
                </div>
                <div className="space-y-2">
                  {selectedInfo.active_local_regulations.map(reg => (
                    <div key={reg.reg_id} className="border-l-2 border-amber-600 pl-2">
                      <div className="font-mono text-xs text-amber-400">{reg.title}</div>
                      <div className="font-mono text-xs text-ink-400 mt-0.5">{reg.impact_description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-ink-900 border border-ink-700 p-4 text-ink-500 font-mono text-xs">
            {t('no_state_selected')}
          </div>
        )}

        {/* Map markers */}
        {geoData.map_markers.length > 0 && (
          <div className="mt-3 bg-ink-900 border border-ink-700 p-4">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
              {t('map_markers_label')}
            </div>
            <div className="space-y-2">
              {geoData.map_markers.map(m => (
                <div key={m.marker_id}>
                  <div className="font-mono text-xs text-amber-400">{m.title}</div>
                  <div className="font-mono text-xs text-ink-500">{m.location_name}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/InteractiveMap.tsx
git commit -m "feat: add InteractiveMap SVG tilegram with state sidebar"
```

---

## Task 8: GlossaryQuiz modal

**Files:**
- Create: `src/components/GlossaryQuiz.tsx`

**Step 1: Create the file**

```tsx
import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'

export function GlossaryQuiz() {
  const { state, dispatch, t } = useGame()
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>(state.players[0]?.id ?? '')
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null)

  const termId = state.activeGlossaryTerm
  if (!termId) return null
  const term = GAME_DATA.glossary.clickable_terms[termId]
  if (!term) return null

  const handleSubmit = () => {
    if (selectedOption === null) return
    const option = term.quiz.options[selectedOption]
    const correct = option.is_correct
    setResult(correct ? 'correct' : 'wrong')
    setTimeout(() => {
      dispatch({ type: 'CLOSE_GLOSSARY', playerId: selectedPlayerId, correct })
      setSelectedOption(null)
      setResult(null)
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
      <div className="w-full max-w-md bg-ink-900 border border-amber-700 p-6">
        <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
          📖 {t('glossary_quiz_title')}
        </div>
        <div className="h-px bg-ink-700 mb-4" />

        <div className="font-mono text-white font-bold text-lg mb-1">
          &ldquo;{term.term}&rdquo;
        </div>
        <p className="font-mono text-sm text-ink-300 mb-5">{term.quiz.question}</p>

        <div className="space-y-2 mb-5">
          {term.quiz.options.map((opt, i) => (
            <label
              key={i}
              className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                selectedOption === i
                  ? 'border-amber-500 bg-amber-950'
                  : 'border-ink-700 hover:border-ink-500'
              }`}
            >
              <input
                type="radio"
                name="glossary-option"
                checked={selectedOption === i}
                onChange={() => setSelectedOption(i)}
                className="mt-0.5 flex-shrink-0 accent-amber-500"
              />
              <span className="font-mono text-sm text-ink-200">{opt.text}</span>
            </label>
          ))}
        </div>

        <div className="mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            Who's answering?
          </div>
          <select
            value={selectedPlayerId}
            onChange={e => setSelectedPlayerId(e.target.value)}
            className="w-full bg-ink-800 border border-ink-600 px-3 py-2 font-mono text-sm text-white focus:outline-none focus:border-amber-500"
          >
            {state.players.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        {result && (
          <div className={`font-mono text-sm font-bold text-center py-2 mb-3 ${
            result === 'correct' ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {result === 'correct' ? t('glossary_correct') : t('glossary_wrong')}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={selectedOption === null || result !== null}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-2 tracking-wider uppercase transition-colors"
        >
          Submit Answer
        </button>
      </div>
    </div>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/GlossaryQuiz.tsx
git commit -m "feat: add GlossaryQuiz modal with player selector and scoring"
```

---

## Task 9: CatalystGate component

**Files:**
- Create: `src/components/CatalystGate.tsx`

**Step 1: Create the file**

```tsx
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'
import { GlossaryText } from '../utils/glossary'

export function CatalystGate() {
  const { state, dispatch, t } = useGame()
  const eraId = state.eraOrder[state.currentEraIndex]
  const era = GAME_DATA.timeline.eras[eraId]
  const catalystKey = state.currentCatalystKeys[state.currentCatalystIndex]
  const catalyst = era.catalyst_events[catalystKey]
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!catalyst) return null

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl border border-rose-800 bg-ink-900 p-8 relative overflow-hidden">
        {/* Pulsing border effect */}
        <div className="absolute inset-0 border-2 border-rose-700 animate-pulse pointer-events-none" />

        {/* Breaking news badge */}
        <div className="flex items-center gap-3 mb-6">
          <span className="animate-pulse text-2xl">⚡</span>
          <span className="font-mono text-xs text-rose-400 uppercase tracking-widest">
            {t('breaking_news')}
          </span>
          <span className="font-mono text-xs text-rose-600 border border-rose-800 px-2 py-0.5">
            {t('catalyst_year')}: {catalyst.year}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-mono text-3xl font-bold text-white mb-6 leading-tight">
          {catalyst.title}
        </h1>

        {/* Narrative */}
        <p className="text-ink-300 leading-relaxed mb-6 font-mono text-sm">
          <GlossaryText text={catalyst.narrative_context} />
        </p>

        {/* Widget unlock box */}
        <div className="bg-emerald-950 border border-emerald-700 p-4 mb-8">
          <div className="font-mono text-xs text-emerald-500 uppercase tracking-widest mb-2">
            🔓 {t('new_widget_unlocked')}
          </div>
          <div className="font-mono text-sm font-bold text-emerald-300 mb-1">
            {catalyst.widget_unlock.title}
          </div>
          <div className="font-mono text-xs text-emerald-600">
            {catalyst.widget_unlock.description}
          </div>
        </div>

        <button
          onClick={() => dispatch({ type: 'DISMISS_CATALYST' })}
          className="w-full bg-rose-800 hover:bg-rose-700 text-white font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('dismiss_catalyst')} →
        </button>
      </div>
    </div>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/CatalystGate.tsx
git commit -m "feat: add CatalystGate dramatic overlay with glossary parsing"
```

---

## Task 10: Dashboard component (4-tab hub)

**Files:**
- Create: `src/components/Dashboard.tsx`

**Step 1: Create the file**

```tsx
import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'
import { Layout } from './Layout'
import { MetricsPanel } from './MetricsPanel'
import { InteractiveMap } from './InteractiveMap'
import { GlossaryText } from '../utils/glossary'

type Tab = 'overview' | 'charts' | 'map' | 'widgets'

export function Dashboard() {
  const { state, dispatch, t } = useGame()
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  const eraId = state.eraOrder[state.currentEraIndex]
  const era = GAME_DATA.timeline.eras[eraId]
  const demographics = era.era_dashboard.demographics

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview', label: t('demographics_tab') },
    { key: 'charts',   label: t('charts_tab') },
    { key: 'map',      label: t('map_tab') },
    { key: 'widgets',  label: t('widgets_tab') },
  ]

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="mb-4">
          <MetricsPanel />
        </div>

        {/* Tab bar */}
        <div className="flex gap-0 border-b border-ink-700 mb-6">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`font-mono text-xs px-4 py-2 uppercase tracking-widest transition-colors border-b-2 -mb-px ${
                activeTab === tab.key
                  ? 'border-amber-500 text-amber-400'
                  : 'border-transparent text-ink-500 hover:text-ink-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-ink-900 border border-ink-700 p-5">
              <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
                {t('infant_mortality')}
              </div>
              <div className="font-mono text-3xl font-bold text-white">
                {demographics.infant_mortality_rate}
              </div>
            </div>
            <div className="bg-ink-900 border border-ink-700 p-5">
              <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
                {t('life_expectancy')}
              </div>
              <div className="font-mono text-3xl font-bold text-white">
                {demographics.life_expectancy_us}
              </div>
            </div>
            <div className="md:col-span-2 bg-ink-900 border border-ink-700 p-5">
              <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
                {t('theme_label')}
              </div>
              <p className="font-mono text-sm text-ink-300 leading-relaxed">
                <GlossaryText text={era.theme_description} />
              </p>
              <div className="mt-3 font-mono text-xs text-amber-600 italic">
                {t('clickable_hint')}
              </div>
            </div>
          </div>
        )}

        {/* Charts tab */}
        {activeTab === 'charts' && (
          <div className="space-y-8">
            {Object.entries(state.chartData).map(([chartId, data]) => {
              const chartMeta = era.era_dashboard.historical_charts[chartId]
              const title = chartMeta?.chart_title ?? chartId
              const xLabel = chartMeta?.axis_x_label ?? 'Year'
              const yLabel = chartMeta?.axis_y_label ?? 'Value'
              const sorted = [...data].sort((a, b) => a.year - b.year)

              return (
                <div key={chartId} className="bg-ink-900 border border-ink-700 p-5">
                  <div className="font-mono text-sm font-bold text-white mb-1">{title}</div>
                  <div className="font-mono text-xs text-ink-500 mb-4">
                    {xLabel} × {yLabel}
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={sorted} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <XAxis dataKey="year" stroke="#475569" tick={{ fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
                      <YAxis stroke="#475569" tick={{ fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f2137', border: '1px solid #334e68', fontFamily: 'IBM Plex Mono', fontSize: 11 }}
                      />
                      <Legend wrapperStyle={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} />
                      <Line type="monotone" dataKey="us_value" name={t('us_data')} stroke="#f59e0b" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="global_value" name={t('global_avg')} stroke="#64748b" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )
            })}
            {Object.keys(state.chartData).length === 0 && (
              <div className="text-ink-500 font-mono text-sm text-center py-10">
                No charts unlocked yet. Catalyst events unlock charts.
              </div>
            )}
          </div>
        )}

        {/* Map tab */}
        {activeTab === 'map' && <InteractiveMap />}

        {/* Widgets tab */}
        {activeTab === 'widgets' && (
          <div>
            {state.unlockedWidgets.length === 0 ? (
              <div className="text-ink-500 font-mono text-sm text-center py-10">
                No widgets unlocked yet. Catalyst events unlock widgets.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.unlockedWidgets.map(w => (
                  <div key={w.widget_id} className="bg-emerald-950 border border-emerald-800 p-5">
                    <div className="font-mono text-xs text-emerald-500 uppercase tracking-widest mb-2">
                      🔓 {w.type}
                    </div>
                    <div className="font-mono text-sm font-bold text-emerald-300 mb-2">
                      {w.title}
                    </div>
                    <div className="font-mono text-xs text-emerald-600">{w.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CTA */}
        <div className="mt-8 pt-6 border-t border-ink-700">
          <button
            onClick={() => dispatch({ type: 'GO_TO_CHARACTERS' })}
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            {t('proceed_to_characters')} →
          </button>
        </div>
      </div>
    </Layout>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/Dashboard.tsx
git commit -m "feat: add Dashboard with 4 tabs (overview, charts, map, widgets)"
```

---

## Task 11: Fix Era 0 deduction correctness

**Context:** In Era 0 (E_GILDED), the character deduction challenges use `is_correct_if_patch_present` to mark correctness. But Era 0 starts with no active patches, so no deduction can ever be correct. Fix: treat any deduction option where `is_correct_if_patch_present` is `undefined` as always-correct, OR add a fallback so the first era's deductions are always answerable.

**Files:**
- Modify: `src/store/gameReducer.ts:195-198` — update the correctness check

**Step 1: Update the SUBMIT_CHARACTER_ANSWER case**

Find this block in `gameReducer.ts` (around line 195):
```typescript
const isCorrect =
  selected?.is_correct_if_patch_present != null &&
  state.activePatchIds.includes(selected.is_correct_if_patch_present);
```

Replace with:
```typescript
const isCorrect = selected != null && (
  selected.is_correct_if_patch_present == null ||
  state.activePatchIds.includes(selected.is_correct_if_patch_present)
);
```

This makes options with no patch requirement always-correct (good for Era 0 and tutorial), while still requiring the patch for options that list one.

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/store/gameReducer.ts
git commit -m "fix: allow Era 0 deductions to be correct when no patch requirement set"
```

---

## Task 12: CharacterRegistry component

**Files:**
- Create: `src/components/CharacterRegistry.tsx`

**Step 1: Create the file**

```tsx
import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'
import { Layout } from './Layout'

export function CharacterRegistry() {
  const { state, dispatch, t } = useGame()
  const [submitted, setSubmitted] = useState<Record<string, string>>({})
  const [results, setResults]   = useState<Record<string, boolean>>({})
  const [selected, setSelected] = useState<Record<string, string>>({})

  const eraId = state.eraOrder[state.currentEraIndex]
  const era   = GAME_DATA.timeline.eras[eraId]

  const involvedCharacterIds = [...new Set(
    Object.values(era.dilemmas).flatMap(d => d.characters_involved)
  )]

  const handleSubmit = (charId: string) => {
    const optionId = selected[charId]
    if (!optionId || submitted[charId]) return

    const char      = GAME_DATA.registry.characters[charId]
    const evolution = char?.evolution_history[eraId]
    if (!evolution) return

    const opt = evolution.deduction_challenge.options.find(o => o.thesis_id === optionId)
    const isCorrect = opt != null && (
      opt.is_correct_if_patch_present == null ||
      state.activePatchIds.includes(opt.is_correct_if_patch_present)
    )

    dispatch({ type: 'SUBMIT_CHARACTER_ANSWER', characterId: charId, optionId })
    setSubmitted(prev => ({ ...prev, [charId]: optionId }))
    setResults(prev => ({ ...prev, [charId]: isCorrect }))
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
            {t('character_title')}
          </div>
          <p className="font-mono text-sm text-ink-400">{t('character_subtitle')}</p>
        </div>

        <div className="space-y-6">
          {involvedCharacterIds.map(charId => {
            const char      = GAME_DATA.registry.characters[charId]
            const evolution = char?.evolution_history[eraId]
            if (!char || !evolution) return null

            const challenge     = evolution.deduction_challenge
            const isSubmitted   = !!submitted[charId]
            const isCorrect     = results[charId]
            const selectedOpt   = selected[charId]

            return (
              <div key={charId} className="bg-ink-900 border border-ink-700 p-6">
                {/* Character header */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl flex-shrink-0">{evolution.avatar_emoji}</span>
                  <div>
                    <div className="font-mono text-white font-bold text-lg">{evolution.displayed_name}</div>
                    <div className="font-mono text-xs text-ink-500 mt-0.5">
                      Archetype: {evolution.meta_vibe}
                    </div>
                  </div>
                </div>

                {/* Analyst note */}
                <div className="bg-ink-800 border-l-2 border-amber-600 pl-3 py-2 mb-5">
                  <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
                    {t('symptom_hint_label')}
                  </div>
                  <p className="font-mono text-sm text-ink-300">{evolution.symptom_hint}</p>
                </div>

                {/* Deduction */}
                <div className="border-t border-ink-700 pt-4">
                  <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
                    {t('deduction_label')} (+{challenge.points_value} pts)
                  </div>
                  <p className="font-mono text-sm text-ink-200 mb-4">{challenge.question}</p>

                  <div className="space-y-2 mb-4">
                    {challenge.options.map(opt => (
                      <label
                        key={opt.thesis_id}
                        className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                          isSubmitted ? 'cursor-default' : ''
                        } ${
                          selectedOpt === opt.thesis_id
                            ? 'border-amber-500 bg-amber-950'
                            : 'border-ink-700 hover:border-ink-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`deduction-${charId}`}
                          checked={selectedOpt === opt.thesis_id}
                          onChange={() => !isSubmitted && setSelected(prev => ({ ...prev, [charId]: opt.thesis_id }))}
                          disabled={isSubmitted}
                          className="mt-0.5 flex-shrink-0 accent-amber-500"
                        />
                        <span className="font-mono text-sm text-ink-200">{opt.text}</span>
                      </label>
                    ))}
                  </div>

                  {isSubmitted ? (
                    <div className={`font-mono text-sm font-bold py-2 ${
                      isCorrect ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {isCorrect
                        ? t('correct_deduction', { pts: challenge.points_value })
                        : t('wrong_deduction')}
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSubmit(charId)}
                      disabled={!selectedOpt}
                      className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono text-sm font-bold px-5 py-2 tracking-wider uppercase transition-colors"
                    >
                      {t('submit_deduction')}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-ink-700">
          <button
            onClick={() => dispatch({ type: 'START_DILEMMA' })}
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            {t('proceed_to_dilemma')} →
          </button>
        </div>
      </div>
    </Layout>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/CharacterRegistry.tsx
git commit -m "feat: add CharacterRegistry with deduction challenge cards"
```

---

## Task 13: DilemmaModal component (VOTE + REVEAL)

**Files:**
- Create: `src/components/DilemmaModal.tsx`

**Critical design note:** `NEXT_DILEMMA` applies the patch AND scores players simultaneously. The REVEAL screen must read `state` BEFORE `NEXT_DILEMMA` is dispatched (i.e., reveal what WILL be applied, not what was). The correct flow is: DILEMMA_REVEAL renders, shows what patch will be created, then user clicks "Next" which dispatches NEXT_DILEMMA.

**Step 1: Create the file**

```tsx
import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'
import { GlossaryText } from '../utils/glossary'
import { Layout } from './Layout'

function PassScreen() {
  const { state, dispatch, t } = useGame()
  const nextPlayer = state.players[state.votingPlayerIndex]
  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-ink-900 border border-emerald-700 p-8 text-center">
        <div className="text-4xl mb-4">✅</div>
        <div className="font-mono text-emerald-400 text-sm mb-6">{t('your_vote_cast')}</div>
        <div className="font-mono text-ink-400 text-xs uppercase tracking-widest mb-3">
          {t('pass_device')}
        </div>
        {nextPlayer && (
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: nextPlayer.color }} />
            <span className="font-mono text-white font-bold text-lg">{nextPlayer.name}</span>
          </div>
        )}
        <button
          onClick={() => dispatch({ type: 'PASS_CONFIRMED' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          I'm Ready →
        </button>
      </div>
    </div>
  )
}

function VoteScreen() {
  const { state, dispatch, t } = useGame()
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)

  const eraId      = state.eraOrder[state.currentEraIndex]
  const dilemmaKey = state.currentDilemmaKeys[state.currentDilemmaIndex]
  const dilemma    = GAME_DATA.timeline.eras[eraId].dilemmas[dilemmaKey]
  const player     = state.players[state.votingPlayerIndex]

  if (!dilemma || !player) return null

  const handleCast = () => {
    if (!selectedChoice) return
    dispatch({ type: 'CAST_VOTE', playerId: player.id, choiceId: selectedChoice })
    dispatch({ type: 'CONFIRM_VOTE' })
    setSelectedChoice(null)
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
          {t('dilemma_title')}
        </div>
        <div className="font-mono text-xs text-amber-600 mb-6">
          {t('dilemma_topic')}: {dilemma.topic}
        </div>

        <div className="bg-ink-900 border border-ink-700 p-6 mb-6">
          <p className="font-mono text-sm text-ink-200 leading-relaxed">
            <GlossaryText text={dilemma.the_historical_dilemma} />
          </p>
        </div>

        <div className="bg-ink-900 border border-amber-700 p-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: player.color }} />
            <span className="font-mono text-amber-400 font-bold">{player.name}</span>
          </div>
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-5">
            {t('secret_vote_title')} — {t('secret_vote_subtitle')}
          </div>

          <div className="space-y-3 mb-6">
            {Object.entries(dilemma.options).map(([optId, opt]) => (
              <label
                key={optId}
                className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                  selectedChoice === optId
                    ? 'border-amber-500 bg-amber-950'
                    : 'border-ink-700 hover:border-ink-500'
                }`}
              >
                <input
                  type="radio"
                  name="dilemma-choice"
                  checked={selectedChoice === optId}
                  onChange={() => setSelectedChoice(optId)}
                  className="mt-0.5 flex-shrink-0 accent-amber-500"
                />
                <div>
                  <div className="font-mono text-sm font-bold text-white">{opt.title}</div>
                  <div className="font-mono text-xs text-ink-400 mt-0.5">{opt.represented_interest}</div>
                </div>
              </label>
            ))}
          </div>

          <button
            onClick={handleCast}
            disabled={!selectedChoice}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            Cast My Vote →
          </button>
        </div>
      </div>
    </Layout>
  )
}

function RevealScreen() {
  const { state, dispatch, t } = useGame()

  const eraId      = state.eraOrder[state.currentEraIndex]
  const dilemmaKey = state.currentDilemmaKeys[state.currentDilemmaIndex]
  const dilemma    = GAME_DATA.timeline.eras[eraId].dilemmas[dilemmaKey]
  const truth      = dilemma?.historical_truth_node
  const debt       = truth?.structural_debt_generated

  if (!dilemma || !truth || !debt) return null

  const isLastDilemma = state.currentDilemmaIndex + 1 >= state.currentDilemmaKeys.length

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-6">
          {t('reveal_title')}
        </div>

        {/* What happened */}
        <div className="bg-ink-900 border border-ink-700 p-6 mb-4">
          <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-3">
            ✦ {t('what_happened')}
          </div>
          <p className="font-mono text-sm text-ink-200 leading-relaxed">
            <GlossaryText text={truth.narrative_reveal} />
          </p>
        </div>

        {/* Structural debt */}
        <div className="bg-rose-950 border border-rose-800 p-5 mb-6">
          <div className="font-mono text-xs text-rose-400 uppercase tracking-widest mb-2">
            ⚠ {t('structural_debt_label')}
          </div>
          <div className="font-mono text-sm font-bold text-rose-300 mb-1">
            {t('patch_applied')}: {debt.patch_name}
          </div>
          <div className="font-mono text-xs text-rose-500 space-y-0.5">
            {Object.entries(debt.metrics_modifiers).map(([k, v]) => (
              <div key={k}>
                {k.replace(/_/g, ' ')}: {v > 0 ? '+' : ''}{v}
              </div>
            ))}
          </div>
        </div>

        {/* Player judgments */}
        <div className="bg-ink-900 border border-ink-700 p-5 mb-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
            Player Judgments
          </div>
          <div className="space-y-2">
            {state.players.map(player => {
              const vote    = state.currentVotes.find(v => v.playerId === player.id)
              const correct = vote?.choiceId === truth.historical_choice_id
              return (
                <div key={player.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: player.color }} />
                    <span className="font-mono text-sm text-ink-200">{player.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-xs font-bold ${correct ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {correct ? t('correct_guess') : t('wrong_guess')}
                    </span>
                    <span className={`font-mono text-xs ${correct ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {correct
                        ? t('points_earned', { pts: 20 })
                        : t('points_lost', { pts: debt.penalty_points })}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <button
          onClick={() => dispatch({ type: 'NEXT_DILEMMA' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {isLastDilemma ? t('end_era') : t('next_dilemma')} →
        </button>
      </div>
    </Layout>
  )
}

export function DilemmaModal() {
  const { state } = useGame()

  if (state.phase === 'DILEMMA_REVEAL') return <RevealScreen />
  if (state.showPassScreen) return <PassScreen />
  return <VoteScreen />
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/DilemmaModal.tsx
git commit -m "feat: add DilemmaModal with hot-seat VOTE, pass screen, and REVEAL"
```

---

## Task 14: ScoreBoard component

**Files:**
- Create: `src/components/ScoreBoard.tsx`

**Step 1: Create the file**

```tsx
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'
import { Layout } from './Layout'
import { MetricsPanel } from './MetricsPanel'

export function ScoreBoard() {
  const { state, dispatch, t } = useGame()

  const eraId = state.eraOrder[state.currentEraIndex]
  const era   = GAME_DATA.timeline.eras[eraId]
  const isLastEra = state.currentEraIndex + 1 >= state.eraOrder.length

  const sorted = [...state.players].sort((a, b) => b.score - a.score)
  const maxScore = sorted[0]?.score ?? 1

  const RANK_LABELS = ['1st', '2nd', '3rd', '4th']

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            {t('era_complete')}
          </div>
          <h1 className="font-mono text-3xl font-bold text-white">{era.name}</h1>
          <div className="font-mono text-amber-600 text-sm mt-1">{era.years}</div>
        </div>

        {/* Scores */}
        <div className="bg-ink-900 border border-ink-700 p-6 mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-5">
            {t('scoreboard_title')}
          </div>
          <div className="space-y-4">
            {sorted.map((player, i) => (
              <div key={player.id} className="flex items-center gap-4">
                <span className="font-mono text-xs text-ink-500 w-6">{RANK_LABELS[i]}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm text-ink-200 flex-1">{player.name}</span>
                <div className="flex-1 bg-ink-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${maxScore > 0 ? (player.score / maxScore) * 100 : 0}%`,
                      backgroundColor: player.color,
                    }}
                  />
                </div>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics */}
        <div className="mb-4">
          <MetricsPanel />
        </div>

        <button
          onClick={() => dispatch({ type: 'NEXT_ERA' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {isLastEra ? t('game_over_title') : t('next_era')} →
        </button>
      </div>
    </Layout>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/ScoreBoard.tsx
git commit -m "feat: add ScoreBoard with ranked players and metrics"
```

---

## Task 15: GameOver component

**Files:**
- Create: `src/components/GameOver.tsx`

**Step 1: Create the file**

```tsx
import { useGame } from '../store/GameContext'
import { GAME_DATA } from '../data/gameData'
import { Layout } from './Layout'
import { MetricsPanel } from './MetricsPanel'

export function GameOver() {
  const { state, dispatch, t } = useGame()

  const sorted  = [...state.players].sort((a, b) => b.score - a.score)
  const winner  = sorted[0]
  const MEDALS  = ['🥇', '🥈', '🥉', '']

  // Collect all applied patch details
  const allPatches: Array<{ id: string; name: string; era: string; mods: Record<string, number> }> = []
  for (const patchId of state.activePatchIds) {
    for (const [eraId, era] of Object.entries(GAME_DATA.timeline.eras)) {
      for (const dilemma of Object.values(era.dilemmas)) {
        const debt = dilemma.historical_truth_node.structural_debt_generated
        if (debt.patch_id === patchId) {
          allPatches.push({ id: patchId, name: debt.patch_name, era: eraId, mods: debt.metrics_modifiers as Record<string, number> })
        }
      }
    }
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-2">
            ◈ THE FINAL LEDGER ◈
          </div>
          <h1 className="font-mono text-3xl font-bold text-white mb-3">{t('game_over_title')}</h1>
          <p className="font-mono text-sm text-ink-400 max-w-lg mx-auto">{t('game_over_subtitle')}</p>
        </div>

        {/* Winner */}
        {winner && (
          <div className="bg-amber-950 border border-amber-700 p-5 text-center mb-6">
            <div className="text-3xl mb-2">🏆</div>
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
              {t('winner_label')}
            </div>
            <div className="font-mono text-2xl font-bold text-white">{winner.name}</div>
            <div className="font-mono text-amber-400 text-sm mt-1">{winner.score} pts</div>
          </div>
        )}

        {/* Rankings */}
        <div className="bg-ink-900 border border-ink-700 p-6 mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">Final Rankings</div>
          <div className="space-y-3">
            {sorted.map((player, i) => (
              <div key={player.id} className="flex items-center gap-3">
                <span className="text-lg w-6">{MEDALS[i] ?? ''}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm text-ink-200 flex-1">{player.name}</span>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Final metrics */}
        <div className="mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            {t('final_metrics')}
          </div>
          <MetricsPanel />
        </div>

        {/* All patches */}
        {allPatches.length > 0 && (
          <div className="bg-ink-900 border border-ink-700 p-5 mb-6">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
              All Structural Patches Applied
            </div>
            <div className="space-y-3">
              {allPatches.map(p => (
                <div key={p.id} className="border-l-2 border-rose-800 pl-3">
                  <div className="font-mono text-xs font-bold text-rose-400">{p.id}</div>
                  <div className="font-mono text-xs text-ink-300">{p.name}</div>
                  <div className="font-mono text-xs text-ink-600">
                    {Object.entries(p.mods).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v > 0 ? '+' : ''}${v}`).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => dispatch({ type: 'RESTART_GAME' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('play_again')} →
        </button>
      </div>
    </Layout>
  )
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/GameOver.tsx
git commit -m "feat: add GameOver with rankings, final metrics, and patch history"
```

---

## Task 16: Wire up App.tsx with all components + fade transition

**Files:**
- Modify: `src/App.tsx` — replace stub with full router + 300ms fade

**Step 1: Rewrite App.tsx**

```tsx
import { useEffect, useState } from 'react'
import { GameProvider, useGame } from './store/GameContext'
import { PlayerSetup }        from './components/PlayerSetup'
import { EraIntro }           from './components/EraIntro'
import { CatalystGate }       from './components/CatalystGate'
import { Dashboard }          from './components/Dashboard'
import { CharacterRegistry }  from './components/CharacterRegistry'
import { DilemmaModal }       from './components/DilemmaModal'
import { ScoreBoard }         from './components/ScoreBoard'
import { GameOver }           from './components/GameOver'
import { GlossaryQuiz }       from './components/GlossaryQuiz'
import type { GamePhase }     from './types'

function GameRouter() {
  const { state } = useGame()
  const [visible, setVisible] = useState(true)
  const [renderedPhase, setRenderedPhase] = useState<GamePhase>(state.phase)

  useEffect(() => {
    if (state.phase !== renderedPhase) {
      setVisible(false)
      const t = setTimeout(() => {
        setRenderedPhase(state.phase)
        setVisible(true)
      }, 150)
      return () => clearTimeout(t)
    }
  }, [state.phase, renderedPhase])

  const phase = renderedPhase

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 150ms ease-in-out',
      }}
    >
      {state.activeGlossaryTerm && <GlossaryQuiz />}
      {phase === 'SETUP'               && <PlayerSetup />}
      {phase === 'ERA_INTRO'           && <EraIntro />}
      {phase === 'CATALYST_GATE'       && <CatalystGate />}
      {phase === 'DASHBOARD'           && <Dashboard />}
      {phase === 'CHARACTER_DETECTIVE' && <CharacterRegistry />}
      {(phase === 'DILEMMA_VOTE' || phase === 'DILEMMA_REVEAL') && <DilemmaModal />}
      {phase === 'ERA_SCORE_BOARD'     && <ScoreBoard />}
      {phase === 'GAME_OVER'           && <GameOver />}
    </div>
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

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "feat: wire full component router with 150ms fade transition"
```

---

## Task 17: Full integration verification (20-step game loop)

**Step 1: Start dev server**

```bash
npm run dev
```

Open browser. Work through this checklist in order:

- [ ] 1. Setup screen renders. Enter 2 player names. Click "Begin the Era".
- [ ] 2. Era 0 intro (The Gilded Age, 1875–1891) shows. Player scores strip visible.
- [ ] 3. "Begin Investigation" → DASHBOARD phase (Era 0 has no catalysts — skip CATALYST_GATE).
- [ ] 4. Demographics tab shows infant mortality rate and life expectancy values.
- [ ] 5. Charts tab — Era 0 has charts in `historical_data_up_to_now`; two lines render.
- [ ] 6. Map tab — US tilegram renders. States with data show colored fills. Click a state → sidebar shows name + regulations.
- [ ] 7. Widgets tab — "No widgets unlocked yet" message (Era 0 has none).
- [ ] 8. Click an amber-highlighted glossary term in Overview → GlossaryQuiz modal opens.
- [ ] 9. Select a player, pick an answer, Submit → result shown for 1.5s, modal closes, score changes.
- [ ] 10. Click "Proceed to Character Registry" → CHARACTER_DETECTIVE phase.
- [ ] 11. Three character cards visible. Submit all deductions (Era 0 deductions should accept any option with no patch requirement).
- [ ] 12. "Proceed to The Dilemma" → DILEMMA_VOTE. Player 1's voting card shows.
- [ ] 13. Player 1 picks an option, clicks "Cast My Vote" → Pass Screen shows "Pass to Player 2".
- [ ] 14. "I'm Ready" → Player 2 votes → DILEMMA_REVEAL.
- [ ] 15. Reveal shows historical narrative + patch (e.g., P_VAX_MANDATE) + player scores.
- [ ] 16. "Next Dilemma" → Dilemma 2 voting.
- [ ] 17. After Dilemma 3, clicking "End of Era" → ERA_SCORE_BOARD.
- [ ] 18. Score board shows ranked players + active patches in MetricsPanel.
- [ ] 19. "Proceed to Next Era" → ERA_INTRO for Era 1 (The Progressive Era).
- [ ] 20. Era 1 intro → "Begin Investigation" → CATALYST_GATE (Flexner Report).
- [ ] 21. CatalystGate shows Flexner content + widget unlock badge. "Continue" → DASHBOARD.
- [ ] 22. Dashboard Widgets tab now shows Flexner widget card.
- [ ] 23. Era 1 plays through 2 dilemmas correctly.
- [ ] 24. ScoreBoard → "Proceed to Next Era" → GAME_OVER.
- [ ] 25. GameOver shows winner, rankings, final metrics, all patches. "Start New Game" → SETUP.

**Step 2: Build check**

```bash
npm run build
```

Expected: Builds without errors. Output in `dist/`.

**Step 3: Final commit**

```bash
git add -A
git commit -m "feat: Track A complete — full game loop verified for Era 0 + Era 1"
```

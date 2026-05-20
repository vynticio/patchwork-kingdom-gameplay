# Plan 09 — Dashboard Redefined as Live Widget Board

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the tabbed Dashboard with a single living widget board. Every game entity that emerges — a resolved dilemma (patch), a character encounter, a catalyst event, a historical chart — grants a new floating widget on the board. The board accumulates across the full game, becoming a visual record of what the player has discovered.

**Architecture:**
- Remove the 4-tab layout (Demographics, Charts, Map, Widgets). The `DASHBOARD` phase shows one scrollable, masonry-arranged widget board.
- `unlockedWidgets: WidgetUnlock[]` in state is replaced by `dashboardWidgets: DashboardWidget[]`, a richer type that covers all widget sources.
- Widgets are spawned from four triggers: `APPLY_DILEMMA_OUTCOME` (patch widget), `DISMISS_CATALYST` (catalyst widget), `CHARACTER_DETECTIVE` phase entry (character widgets), and era start (core metric widget — always pinned).
- Map and charts become optional widget types that the board can include, not mandatory tabs.

**Widget types defined in this plan:**
| Type | Source | Spawned when |
|------|--------|-------------|
| `metric_panel` | `macroMetrics` | Pinned at game start, always visible |
| `patch_card` | `StructuralDebt` | Each dilemma resolved |
| `character_card` | `Character` + `CharacterEvolution` | CHARACTER_DETECTIVE phase entered |
| `catalyst_card` | `CatalystEvent` | Catalyst dismissed |
| `stat_chart` | `HistoricalChart` | Era start (one per chart in era_dashboard) |

Widget types for future plans (stubbed, not implemented here):
- `entity_graph` → Plan 11
- `world_compare` → Plan 12

**Dependency:** None. This plan does not depend on Plans 04–08 but later plans (11, 12) depend on the widget type system defined here.

---

## Task DB-1: Define the DashboardWidget type system

**File:** `src/types/index.ts`

**Step 1:** Add `DashboardWidgetType` and `DashboardWidget` types after the `WidgetUnlock` block:

```typescript
export type DashboardWidgetType =
  | 'metric_panel'
  | 'patch_card'
  | 'character_card'
  | 'catalyst_card'
  | 'stat_chart'
  | 'entity_graph'    // reserved for Plan 11
  | 'world_compare'   // reserved for Plan 12

export type DashboardWidgetSize = 'small' | 'medium' | 'large'

export interface DashboardWidget {
  id: string
  type: DashboardWidgetType
  title: LS
  description: LS
  sourceId: string              // patchId, characterId, catalystId, chartId
  sourceType: 'patch' | 'character' | 'catalyst' | 'chart' | 'system'
  unlockedAtEraIndex: number
  size: DashboardWidgetSize
  // Payload union — only the relevant field is set per widget type
  patchData?: {
    patch_id: string
    metrics_modifiers: MetricModifiers
    penalty_points: number
  }
  characterData?: {
    characterId: string
    eraId: string
    entity_type: Character['entity_type']
    avatar_emoji: string
  }
  catalystData?: {
    year: number
  }
  chartData?: {
    chartId: string
    eraId: string
  }
}
```

**Step 2:** In `GameState`, replace:
```typescript
unlockedWidgets: WidgetUnlock[];
```
with:
```typescript
dashboardWidgets: DashboardWidget[];
```

**Step 3:** Remove the old `WidgetUnlock` type — it is now superseded by `DashboardWidget`. Check for any remaining references:
```bash
grep -r "WidgetUnlock\|unlockedWidgets" src/
```
Fix every hit — the only remaining legitimate uses of the old type should be `CatalystEvent.widget_unlock` (which is now deprecated; catalysts spawn widgets via `DISMISS_CATALYST`, not via the `widget_unlock` field directly).

**Step 4:** Type-check:
```bash
bun run build
```

**Step 5:** Commit:
```bash
git add src/types/index.ts
git commit -m "feat(dashboard): define DashboardWidget type system — replaces WidgetUnlock"
```

---

## Task DB-2: Update state machine to spawn widgets

**File:** `src/store/gameReducer.ts`

**Step 1:** Update `initialState` — replace `unlockedWidgets: []` with:

```typescript
dashboardWidgets: [
  // The metric panel is always pinned from game start
  {
    id: 'widget_metric_panel',
    type: 'metric_panel',
    title: { en: 'National Health System Metrics', he: 'מדדי מערכת הבריאות הלאומית' },
    description: { en: 'Live macro-level indicators tracking the structural state of the system.', he: 'מדדי מאקרו חיים שעוקבים אחר המצב המבני של המערכת.' },
    sourceId: 'system',
    sourceType: 'system',
    unlockedAtEraIndex: 0,
    size: 'medium',
  }
],
```

**Step 2:** In `APPLY_DILEMMA_OUTCOME` case, after the patch is applied, spawn a `patch_card` widget:

```typescript
// After activePatchIds push:
const debt = truth.structural_debt_generated
const patchWidget: DashboardWidget = {
  id: `widget_patch_${debt.patch_id}`,
  type: 'patch_card',
  title: debt.patch_name,
  description: truth.narrative_reveal,
  sourceId: debt.patch_id,
  sourceType: 'patch',
  unlockedAtEraIndex: state.currentEraIndex,
  size: 'medium',
  patchData: {
    patch_id: debt.patch_id,
    metrics_modifiers: debt.metrics_modifiers,
    penalty_points: debt.penalty_points,
  },
}
const dashboardWidgets = state.dashboardWidgets.some(w => w.id === patchWidget.id)
  ? state.dashboardWidgets
  : [...state.dashboardWidgets, patchWidget]
```

Include `dashboardWidgets` in the returned state.

**Step 3:** In `DISMISS_CATALYST` case, spawn a `catalyst_card` widget from the current catalyst:

```typescript
const catalyst = era.catalyst_events[state.currentCatalystKeys[state.currentCatalystIndex]]
if (catalyst) {
  const catalystWidget: DashboardWidget = {
    id: `widget_catalyst_${catalyst.id}`,
    type: 'catalyst_card',
    title: catalyst.title,
    description: catalyst.narrative_context,
    sourceId: catalyst.id,
    sourceType: 'catalyst',
    unlockedAtEraIndex: state.currentEraIndex,
    size: 'small',
    catalystData: { year: catalyst.year },
  }
  // append if not already present
}
```

**Step 4:** In `ADVANCE_FROM_ERA_INTRO` case, spawn `stat_chart` widgets for each chart in the era's `era_dashboard.historical_charts`, and `character_card` widgets for each character referenced in the era's dilemmas:

```typescript
// Spawn chart widgets
const chartWidgets: DashboardWidget[] = Object.entries(era.era_dashboard.historical_charts)
  .map(([chartId, chart]) => ({
    id: `widget_chart_${eraId}_${chartId}`,
    type: 'stat_chart' as const,
    title: chart.chart_title,
    description: chart.axis_y_label,
    sourceId: chartId,
    sourceType: 'chart' as const,
    unlockedAtEraIndex: state.currentEraIndex,
    size: 'large' as const,
    chartData: { chartId, eraId },
  }))
  .filter(w => !state.dashboardWidgets.some(existing => existing.id === w.id))

// Spawn character widgets for all characters involved in this era's dilemmas
const characterIds = [...new Set(
  Object.values(era.dilemmas).flatMap(d => d.characters_involved)
)]
const characterWidgets: DashboardWidget[] = characterIds.flatMap(charId => {
  const character = gameData.registry.characters[charId]
  const evolution = character?.evolution_history[eraId]
  if (!character || !evolution) return []
  const widgetId = `widget_char_${charId}_${eraId}`
  if (state.dashboardWidgets.some(w => w.id === widgetId)) return []
  return [{
    id: widgetId,
    type: 'character_card' as const,
    title: evolution.displayed_name,
    description: evolution.meta_vibe,
    sourceId: charId,
    sourceType: 'character' as const,
    unlockedAtEraIndex: state.currentEraIndex,
    size: 'small' as const,
    characterData: {
      characterId: charId,
      eraId,
      entity_type: character.entity_type,
      avatar_emoji: evolution.avatar_emoji,
    },
  }]
})

return {
  ...state,
  dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets, ...characterWidgets],
  phase: hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD',
}
```

**Step 5:** Type-check:
```bash
bun run build
```

**Step 6:** Commit:
```bash
git add src/store/gameReducer.ts
git commit -m "feat(dashboard): spawn widgets on patch apply, catalyst dismiss, era advance"
```

---

## Task DB-3: Build individual widget components

**Files:** Create `src/components/widgets/` directory with one file per type.

### DB-3a: `src/components/widgets/MetricPanelWidget.tsx`

Renders the existing `MetricsPanel` content. No change to the metrics logic — just moves it into a widget card shell:

```typescript
import { useGame } from '../../store/GameContext'
import { metricConfig } from '../../data/metrics'
import type { DashboardWidget } from '../../types'

export function MetricPanelWidget({ widget }: { widget: DashboardWidget }) {
  const { state, t } = useGame()
  const { macroMetrics } = state

  return (
    <div className="h-full flex flex-col">
      <div className="space-y-3">
        {metricConfig.map(({ key, labelKey, color, goodHigh }) => {
          const value = macroMetrics[key]
          const isBad = goodHigh ? value < 30 : value > 70
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-xs text-ink-300">{t(labelKey)}</span>
                <span className="font-mono text-xs font-bold" style={{ color: isBad ? '#f43f5e' : color }}>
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
    </div>
  )
}
```

### DB-3b: `src/components/widgets/PatchCardWidget.tsx`

Shows the patch name, which metrics it modified (with direction arrows), and penalty points:

```typescript
import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { metricConfig } from '../../data/metrics'
import { GlossaryText } from '../../utils/glossary'

export function PatchCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const { patchData } = widget
  if (!patchData) return null

  return (
    <div className="h-full flex flex-col gap-3">
      <p className="font-mono text-xs text-ink-300 leading-relaxed">
        <GlossaryText text={loc(widget.description)} />
      </p>
      {/* Metric impact */}
      <div className="border-t border-ink-700 pt-2 space-y-1">
        {metricConfig.map(cfg => {
          const delta = patchData.metrics_modifiers[cfg.key]
          if (!delta) return null
          return (
            <div key={cfg.key} className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-500">{cfg.key.replace(/_/g, ' ')}</span>
              <span
                className="font-mono text-xs font-bold"
                style={{ color: delta > 0 ? '#10b981' : '#f43f5e' }}
              >
                {delta > 0 ? `+${delta}` : delta}
              </span>
            </div>
          )
        })}
      </div>
      <div className="font-mono text-xs text-rose-500 border border-rose-900 bg-rose-950 px-2 py-1">
        −{patchData.penalty_points} pts if wrong
      </div>
    </div>
  )
}
```

### DB-3c: `src/components/widgets/CharacterCardWidget.tsx`

Shows the character's avatar, name, vibe, and a link to their deduction challenge:

```typescript
import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { gameData } from '../../data/gameData'

export function CharacterCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const { characterData } = widget
  if (!characterData) return null

  const character = gameData.registry.characters[characterData.characterId]
  const evolution = character?.evolution_history[characterData.eraId]
  if (!character || !evolution) return null

  const entityTypeLabel: Record<string, string> = {
    individual: 'Individual',
    organization: 'Organization',
    political_party: 'Political Party',
  }

  return (
    <div className="h-full flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{evolution.avatar_emoji}</span>
        <div>
          <div className="font-mono text-xs font-bold text-white">{loc(evolution.displayed_name)}</div>
          <div className="font-mono text-xs text-ink-500">{entityTypeLabel[character.entity_type]}</div>
        </div>
      </div>
      <div className="font-mono text-xs text-amber-400 italic">{loc(evolution.meta_vibe)}</div>
      <p className="font-mono text-xs text-ink-400 leading-relaxed">{loc(evolution.symptom_hint)}</p>
    </div>
  )
}
```

### DB-3d: `src/components/widgets/CatalystCardWidget.tsx`

```typescript
import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { GlossaryText } from '../../utils/glossary'

export function CatalystCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc, t } = useGame()
  const { catalystData } = widget
  return (
    <div className="h-full flex flex-col gap-2">
      <div className="font-mono text-xs text-amber-500 uppercase tracking-widest">
        {t('catalyst_year')}: {catalystData?.year}
      </div>
      <p className="font-mono text-xs text-ink-300 leading-relaxed">
        <GlossaryText text={loc(widget.description)} />
      </p>
    </div>
  )
}
```

### DB-3e: `src/components/widgets/StatChartWidget.tsx`

Renders a Recharts `LineChart` for a single historical chart, reading from `state.chartData`:

```typescript
import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { gameData } from '../../data/gameData'

export function StatChartWidget({ widget }: { widget: DashboardWidget }) {
  const { state, loc, t } = useGame()
  const { chartData } = widget
  if (!chartData) return null

  const eraCharts = gameData.timeline.eras[chartData.eraId]?.era_dashboard.historical_charts
  const chartMeta = eraCharts?.[chartData.chartId]
  const points = state.chartData[chartData.chartId] ?? []

  if (!chartMeta || points.length === 0) return (
    <div className="font-mono text-xs text-ink-600 flex items-center justify-center h-full">
      No data yet
    </div>
  )

  return (
    <div className="h-full flex flex-col gap-1">
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={points}>
          <XAxis dataKey="year" tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ background: '#0c0a09', border: '1px solid #374151', fontFamily: 'monospace', fontSize: 11 }}
          />
          <Line type="monotone" dataKey="us_value" stroke="#f59e0b" dot={false} strokeWidth={1.5} name={t('us_data')} />
          <Line type="monotone" dataKey="global_value" stroke="#6b7280" dot={false} strokeWidth={1} name={t('global_avg')} />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-3 justify-end">
        <span className="font-mono text-xs text-amber-500">— {t('us_data')}</span>
        <span className="font-mono text-xs text-ink-500">— {t('global_avg')}</span>
      </div>
    </div>
  )
}
```

**Step after all widget files:** Type-check:
```bash
bun run build
```

**Commit:**
```bash
git add src/components/widgets/
git commit -m "feat(dashboard): individual widget components for all 5 initial widget types"
```

---

## Task DB-4: Build the WidgetCard shell and widget router

**File:** Create `src/components/widgets/WidgetCard.tsx`

The card shell wraps every widget type with a consistent header (title, era badge, size-appropriate padding) and routes to the correct inner component:

```typescript
import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'
import { MetricPanelWidget } from './MetricPanelWidget'
import { PatchCardWidget } from './PatchCardWidget'
import { CharacterCardWidget } from './CharacterCardWidget'
import { CatalystCardWidget } from './CatalystCardWidget'
import { StatChartWidget } from './StatChartWidget'

const sizeClasses: Record<string, string> = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-1 row-span-2',
  large: 'col-span-2 row-span-2',
}

const sourceColors: Record<string, string> = {
  patch: '#f43f5e',
  character: '#f59e0b',
  catalyst: '#8b5cf6',
  chart: '#3b82f6',
  system: '#10b981',
}

export function WidgetCard({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const accentColor = sourceColors[widget.sourceType] ?? '#6b7280'

  return (
    <div
      className={`${sizeClasses[widget.size]} bg-ink-900 border flex flex-col overflow-hidden`}
      style={{ borderColor: accentColor + '40' }}  // 25% opacity border
    >
      {/* Widget header */}
      <div
        className="px-3 py-2 flex items-center gap-2 border-b flex-shrink-0"
        style={{ borderColor: accentColor + '30', backgroundColor: accentColor + '10' }}
      >
        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
        <span className="font-mono text-xs font-bold text-white truncate flex-1">
          {loc(widget.title)}
        </span>
        <span className="font-mono text-xs text-ink-600 flex-shrink-0 uppercase tracking-widest">
          {widget.type.replace('_', ' ')}
        </span>
      </div>

      {/* Widget body */}
      <div className="p-3 flex-1 min-h-0 overflow-hidden">
        {widget.type === 'metric_panel' && <MetricPanelWidget widget={widget} />}
        {widget.type === 'patch_card' && <PatchCardWidget widget={widget} />}
        {widget.type === 'character_card' && <CharacterCardWidget widget={widget} />}
        {widget.type === 'catalyst_card' && <CatalystCardWidget widget={widget} />}
        {widget.type === 'stat_chart' && <StatChartWidget widget={widget} />}
        {(widget.type === 'entity_graph' || widget.type === 'world_compare') && (
          <div className="font-mono text-xs text-ink-600 flex items-center justify-center h-full">
            Coming soon
          </div>
        )}
      </div>
    </div>
  )
}
```

**Commit:**
```bash
git add src/components/widgets/WidgetCard.tsx
git commit -m "feat(dashboard): WidgetCard shell with type router and accent color coding"
```

---

## Task DB-5: Rebuild the Dashboard component

**File:** `src/components/Dashboard.tsx`

Replace the tabbed layout with a CSS grid-based masonry board that renders all `state.dashboardWidgets`.

**Step 1:** Remove all tab state and tab-gated content blocks.

**Step 2:** New Dashboard renders a responsive auto-fill grid:

```typescript
import { useGame } from '../store/GameContext'
import { WidgetCard } from './widgets/WidgetCard'
import { Layout } from './Layout'

export function Dashboard() {
  const { state, actions, t } = useGame()
  const { dashboardWidgets } = state

  return (
    <Layout>
      <div className="px-4 py-4">
        {/* Era context bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            {t('dashboard_title')} — {dashboardWidgets.length} {t('widgets_active')}
          </div>
          <button
            onClick={() => actions.proceedToDilemma()}
            className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-colors"
          >
            {t('proceed_to_characters')} →
          </button>
        </div>

        {/* Widget grid */}
        <div
          className="grid gap-3 auto-rows-[160px]"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
        >
          {dashboardWidgets.map(widget => (
            <WidgetCard key={widget.id} widget={widget} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
```

**Step 3:** Remove tab-related i18n keys that are no longer needed:
- `demographics_tab`, `charts_tab`, `map_tab`, `widgets_tab`

Add new key:
```typescript
// en
widgets_active: 'widgets active',
// he
widgets_active: 'ווידג\'טים פעילים',
```

**Step 4:** Remove the old `MetricsPanel` import from Dashboard (it now lives in `MetricPanelWidget`). The standalone `MetricsPanel` component can be kept for the mini-Dashboard (Plan 07) but is no longer used directly by Dashboard.

**Step 5:** Add `proceedToDilemma` to context actions:
```typescript
proceedToDilemma() {
  dispatch({ type: 'GO_TO_DILEMMA_SETUP' })
},
```

**Step 6:** Type-check:
```bash
bun run build
```

**Step 7:** Commit:
```bash
git add src/components/Dashboard.tsx src/i18n/index.ts src/store/GameContext.tsx
git commit -m "feat(dashboard): replace tab layout with widget board grid"
```

---

## Task DB-6: Browser verification

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** Start a new game. Verify the metric panel widget is present on the dashboard from the very first era.

**Step 3:** Verify chart widgets appear for Era 1's historical charts.

**Step 4:** Verify character widgets appear for Era 1's characters (one card per character involved in era dilemmas).

**Step 5:** Dismiss a catalyst event. Verify a new catalyst_card widget appears on the dashboard.

**Step 6:** Complete a dilemma. Go to the dashboard again. Verify a new patch_card widget has appeared with the correct patch name and metric delta indicators.

**Step 7:** Verify the grid is responsive — at narrow width, large widgets stack to full width.

**Step 8:** Toggle to Hebrew. Verify all widget titles and descriptions render in Hebrew.

**Step 9:** Advance to Era 2. Verify new widgets are added to the board (era 2 charts, era 2 characters) alongside the accumulated Era 1 widgets.

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(dashboard): browser test corrections"
```

# Timeline Graph + Dashboard Org-Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the era-button footer with an actuarial timeline graph and refactor the Dashboard so the entity graph shows only institutions/organizations while individual characters become a legend and events live in the timeline.

**Architecture:** Four new pure selectors feed two new context values and two rewritten components. No reducer, type, or data-file changes — all display-layer work. The timeline normalises every `state.chartData` series to 0–100 so they share one Y-axis; era bands are Recharts `ReferenceArea` elements that double as click targets for era navigation; revealed events appear as `ReferenceDot` markers near the top of the chart.

**Tech Stack:** React 18 + TypeScript 5.3 + Recharts 2.10 + Tailwind CSS 3.4 + Vite 5 (`bun run build` for type-checking)

---

## Reference: key source files

| File | Role |
|------|------|
| `src/engine/selectors.ts` | All pure state derivation — add 4 new selectors here |
| `src/store/GameContext.tsx` | Exposes derived values to components — add 4 new entries |
| `src/components/TimelineFooter.tsx` | Full rewrite |
| `src/components/CharacterLegend.tsx` | New component |
| `src/components/widgets/EntityGraphWidget.tsx` | Switch to org-only graph |
| `src/components/Dashboard.tsx` | Add CharacterLegend, update bottom padding |
| `src/utils/eraYears.ts` | `parseEraYears(str)` — already exists, parses "1875 – 1891" → `{ start, end }` |
| `src/data/eraMeta.ts` | `eraMeta[eraId].accentColor` — era accent colours |

---

## GL-8 Rule (do not violate)

Components must **never** import `gameData` directly. All derived values flow through `useGame()`. Add new derived values to `selectors.ts` first, then expose through `GameContext.tsx`.

The one allowed exception: `EntityGraphWidget` already imports `gameData` — leave that import but switch the graph source to `orgEntityGraph` from context.

---

## Task 1: Add four new selectors to `selectors.ts`

**Files:**
- Modify: `src/engine/selectors.ts` (append at bottom)

**Step 1: Understand the existing file end**

Read `src/engine/selectors.ts` lines 148–165 (the existing `CatalystRef` block and `selectEntityGraph` start) so you know the exact append point.

**Step 2: Append the four new selector blocks**

Add the following code at the **bottom** of `src/engine/selectors.ts`, after the closing `}` of `selectEntityGraph`:

```typescript
// ─── Timeline Events ──────────────────────────────────────────────────────────

export interface TimelineEvent {
  id: string
  year: number
  title: LS
  type: 'catalyst' | 'dilemma'
  eraId: string
}

/**
 * Returns every catalyst and resolved dilemma that has been revealed
 * during this play session (derived from dashboardWidgets).
 * Used by TimelineFooter to draw event dots.
 */
export function selectRevealedTimelineEvents(state: GameState): TimelineEvent[] {
  const events: TimelineEvent[] = []

  for (const widget of state.dashboardWidgets) {
    if (widget.type === 'catalyst_card' && widget.catalystData) {
      // eraId: find which era owns this catalyst
      const eraId = state.eraOrder[widget.unlockedAtEraIndex] ?? ''
      events.push({
        id: widget.sourceId,
        year: widget.catalystData.year,
        title: widget.title,
        type: 'catalyst',
        eraId,
      })
    }

    if (widget.type === 'patch_card' && widget.patchData) {
      // Year comes from the dilemma that generated this patch
      const patchId = widget.patchData.patch_id
      outer: for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
        for (const dilemma of Object.values(era.dilemmas)) {
          if (dilemma.historical_truth_node.structural_debt_generated.patch_id === patchId) {
            events.push({
              id: widget.sourceId,
              year: dilemma.year,
              title: widget.title,
              type: 'dilemma',
              eraId,
            })
            break outer
          }
        }
      }
    }
  }

  return events.sort((a, b) => a.year - b.year)
}

// ─── Timeline Chart Series ─────────────────────────────────────────────────────

export interface TimelineChartSeries {
  chartId: string
  label: LS
  /** Normalised data points (value already scaled 0–100). */
  points: Array<{ year: number; value: number }>
  color: string
  /** 'us' | 'global' — which column of the underlying DataPoint is used */
  column: 'us_value' | 'global_value'
}

/**
 * Returns every chart series currently in state.chartData, normalised to
 * a shared 0–100 Y scale so they all render on one axis in the timeline.
 *
 * Infant mortality is INVERTED before normalisation so that the
 * "healthier = higher" visual convention holds for every series.
 *
 * Only series that have ≥ 2 data points are included.
 */
export function selectTimelineChartSeries(state: GameState): TimelineChartSeries[] {
  const SERIES_CONFIG: Array<{
    chartId: string
    column: 'us_value' | 'global_value'
    color: string
    labelSuffix: string
    invert?: boolean
  }> = [
    { chartId: 'CHART_LIFE_EXP',    column: 'us_value',     color: '#f59e0b', labelSuffix: ' (US)' },
    { chartId: 'CHART_LIFE_EXP',    column: 'global_value', color: '#6b7280', labelSuffix: ' (Global)' },
    { chartId: 'CHART_INFANT_MORT', column: 'us_value',     color: '#f43f5e', labelSuffix: ' (US)', invert: true },
  ]

  const results: TimelineChartSeries[] = []

  for (const cfg of SERIES_CONFIG) {
    const raw = state.chartData[cfg.chartId]
    if (!raw || raw.length < 2) continue

    const values = raw.map(p => p[cfg.column])
    const min = Math.min(...values)
    const max = Math.max(...values)
    const range = max - min || 1

    const points = raw.map(p => {
      const raw_val = p[cfg.column]
      const norm = ((raw_val - min) / range) * 80 + 10   // 10–90 band
      return { year: p.year, value: cfg.invert ? 100 - norm : norm }
    }).sort((a, b) => a.year - b.year)

    // Get label from game data
    let label: LS = { en: cfg.chartId + cfg.labelSuffix, he: cfg.chartId + cfg.labelSuffix }
    for (const era of Object.values(gameData.timeline.eras)) {
      const chart = era.era_dashboard.historical_charts[cfg.chartId]
      if (chart) {
        label = {
          en: chart.axis_y_label.en + cfg.labelSuffix,
          he: chart.axis_y_label.he + cfg.labelSuffix,
        }
        break
      }
    }

    results.push({ chartId: cfg.chartId, label, points, color: cfg.color, column: cfg.column })
  }

  // Additional unlocked charts (anything in chartData not in the SERIES_CONFIG defaults)
  const defaultChartIds = new Set(SERIES_CONFIG.map(c => c.chartId))
  const extraColors = ['#8b5cf6', '#06b6d4', '#10b981', '#a3e635']
  let colorIdx = 0

  for (const [chartId, rawPoints] of Object.entries(state.chartData)) {
    if (defaultChartIds.has(chartId) || !rawPoints || rawPoints.length < 2) continue

    const values = rawPoints.map(p => p.us_value)
    const min = Math.min(...values)
    const max = Math.max(...values)
    const range = max - min || 1

    const points = rawPoints.map(p => ({
      year: p.year,
      value: ((p.us_value - min) / range) * 80 + 10,
    })).sort((a, b) => a.year - b.year)

    let label: LS = { en: chartId, he: chartId }
    for (const era of Object.values(gameData.timeline.eras)) {
      const chart = era.era_dashboard.historical_charts[chartId]
      if (chart) { label = chart.chart_title; break }
    }

    results.push({
      chartId,
      label,
      points,
      color: extraColors[colorIdx++ % extraColors.length],
      column: 'us_value',
    })
  }

  return results
}

// ─── Org-Only Entity Graph ─────────────────────────────────────────────────────

/**
 * Like selectEntityGraph but restricted to organisation-type nodes only
 * (entity_type === 'organization' | 'political_party').
 *
 * Edges connect organisations that co-appear in the same revealed dilemma
 * using the 'character_involved_in_dilemma' edge type.
 *
 * Patches, individual actors, catalysts, and era nodes are excluded.
 */
export function selectOrgEntityGraph(state: GameState): { nodes: EntityNode[]; edges: EntityEdge[] } {
  const nodes: EntityNode[] = []
  const edges: EntityEdge[] = []
  const nodeSet = new Set<string>()

  const addNode = (node: EntityNode) => {
    if (!nodeSet.has(node.id)) {
      nodes.push(node)
      nodeSet.add(node.id)
    }
  }

  // Collect org nodes from character_card widgets
  for (const widget of state.dashboardWidgets) {
    if (widget.type !== 'character_card' || !widget.characterData) continue
    const { characterId, eraId, entity_type, avatar_emoji } = widget.characterData
    if (entity_type !== 'organization' && entity_type !== 'political_party') continue

    addNode({
      id: `char_${characterId}`,
      type: 'organization',
      label: widget.title,
      emoji: avatar_emoji,
      color: '#3b82f6',
      eraIndex: widget.unlockedAtEraIndex,
    })
  }

  // Edges: connect orgs that co-appear in the same dilemma (revealed eras only)
  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    for (const dilemma of Object.values(era.dilemmas)) {
      const orgIds = dilemma.characters_involved.filter(charId => {
        const char = gameData.registry.characters[charId]
        return (
          char?.entity_type === 'organization' ||
          char?.entity_type === 'political_party'
        )
      }).filter(charId => nodeSet.has(`char_${charId}`))

      for (let a = 0; a < orgIds.length; a++) {
        for (let b = a + 1; b < orgIds.length; b++) {
          const edgeId = `edge_codilemma_${orgIds[a]}_${orgIds[b]}`
          if (!edges.some(e => e.id === edgeId)) {
            edges.push({
              id: edgeId,
              source: `char_${orgIds[a]}`,
              target: `char_${orgIds[b]}`,
              type: 'character_involved_in_dilemma',
              weight: 1,
            })
          }
        }
      }
    }
  }

  return { nodes, edges }
}

// ─── Revealed Individual Characters ───────────────────────────────────────────

export interface RevealedCharacter {
  characterId: string
  displayedName: LS
  avatarEmoji: string
  metaVibe: LS
  eraId: string
}

/**
 * Individual (non-org) characters that have been unlocked via dashboardWidgets.
 * Used by CharacterLegend to render the character pill row in the Dashboard.
 */
export function selectRevealedIndividualCharacters(state: GameState): RevealedCharacter[] {
  const seen = new Set<string>()
  const result: RevealedCharacter[] = []

  for (const widget of state.dashboardWidgets) {
    if (widget.type !== 'character_card' || !widget.characterData) continue
    const { characterId, eraId, entity_type, avatar_emoji } = widget.characterData
    if (entity_type !== 'individual') continue
    if (seen.has(characterId)) continue
    seen.add(characterId)

    result.push({
      characterId,
      displayedName: widget.title,
      avatarEmoji: avatar_emoji,
      metaVibe: widget.description,
      eraId,
    })
  }

  return result
}
```

**Step 3: Verify types compile**

```bash
cd "/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom" && bun run build 2>&1 | tail -30
```

Expected: no TypeScript errors related to the new selectors (other existing errors are OK).

**Step 4: Commit**

```bash
git add src/engine/selectors.ts
git commit -m "feat(selectors): add timeline, org-graph, and character legend selectors"
```

---

## Task 2: Expose the four new selectors in `GameContext.tsx`

**Files:**
- Modify: `src/store/GameContext.tsx`

**Step 1: Update imports**

In the import block from `'../engine/selectors'`, add the four new selectors and their types:

```typescript
import {
  // ... existing imports ...
  selectRevealedTimelineEvents,
  selectTimelineChartSeries,
  selectOrgEntityGraph,
  selectRevealedIndividualCharacters,
  type TimelineEvent,
  type TimelineChartSeries,
  type RevealedCharacter,
} from '../engine/selectors';
```

**Step 2: Add to `GameContextValue` interface**

After the `eraList` line in the interface, add:

```typescript
  revealedTimelineEvents: TimelineEvent[];
  timelineChartSeries: TimelineChartSeries[];
  orgEntityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  revealedIndividualCharacters: RevealedCharacter[];
```

**Step 3: Compute in the `value` object**

After `eraList: selectEraList(state),` in the `value` constant, add:

```typescript
    revealedTimelineEvents: selectRevealedTimelineEvents(state),
    timelineChartSeries: selectTimelineChartSeries(state),
    orgEntityGraph: selectOrgEntityGraph(state),
    revealedIndividualCharacters: selectRevealedIndividualCharacters(state),
```

**Step 4: Type-check**

```bash
cd "/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom" && bun run build 2>&1 | grep -E "error|Error" | head -20
```

Expected: zero new errors introduced.

**Step 5: Commit**

```bash
git add src/store/GameContext.tsx
git commit -m "feat(context): expose timeline and org-graph selectors via useGame()"
```

---

## Task 3: Rebuild `TimelineFooter.tsx` as an actuarial timeline graph

**Files:**
- Modify (full rewrite): `src/components/TimelineFooter.tsx`

**Context values used:**

```typescript
const {
  state, dispatch, loc,
  eraList,
  revealedTimelineEvents,
  timelineChartSeries,
} = useGame()
```

**Step 1: Plan the visual structure**

```
┌─ fixed bottom-0 inset-x-0, h-[180px], border-t border-ink-700 bg-ink-900/95 ─┐
│  ComposedChart (height=140px)                                                  │
│    Era bands (ReferenceArea, semi-transparent, coloured)                       │
│    Lines: life_exp US (amber), life_exp global (gray), infant_mort US (rose)   │
│    Event dots (ReferenceDot at y=93): ◆ catalyst, ● dilemma                   │
│    Current-era band: higher fillOpacity than others                            │
│    X axis: year numbers, minimal ticks                                         │
│    Y axis: hidden (0–100 normalised)                                           │
│    onClick: year → era → JUMP_TO_ERA_REVIEW or EXIT_ERA_REVIEW                 │
│─────────────────────────────────────────────────────────────────────────────── │
│  Legend row (h-[32px]): series dots + labels (unlocked only)                   │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Step 2: Write the component**

Replace all content of `src/components/TimelineFooter.tsx` with:

```typescript
import {
  ComposedChart, Line, XAxis, YAxis, ReferenceDot,
  ReferenceArea, ResponsiveContainer, Tooltip,
} from 'recharts'
import { useGame } from '../store/GameContext'
import { eraMeta } from '../data/eraMeta'
import { parseEraYears } from '../utils/eraYears'

const DOT_Y_CATALYST = 93
const DOT_Y_DILEMMA  = 86

export function TimelineFooter() {
  const {
    state, dispatch, loc,
    eraList,
    revealedTimelineEvents,
    timelineChartSeries,
  } = useGame()

  const hidden =
    state.phase === 'ERA_INTRO' ||
    state.phase === 'PARTY_VOTE'
  if (hidden) return null

  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex

  // Build era year ranges for bands + click handling
  const eraRanges = eraList.map((era, idx) => {
    const { start, end } = parseEraYears(era.years)
    return { eraId: era.id, idx, start: start ?? 0, end: end ?? 0 }
  })

  // Merge all series points into one unified year-keyed dataset for Recharts
  const yearSet = new Set<number>()
  for (const s of timelineChartSeries) s.points.forEach(p => yearSet.add(p.year))
  const years = Array.from(yearSet).sort((a, b) => a - b)

  const chartData = years.map(year => {
    const row: Record<string, number | null> = { year }
    for (const s of timelineChartSeries) {
      const pt = s.points.find(p => p.year === year)
      row[s.chartId + '_' + s.column] = pt?.value ?? null
    }
    return row
  })

  const handleChartClick = (data: { activeLabel?: string | number } | null) => {
    if (!data?.activeLabel) return
    const clickedYear = Number(data.activeLabel)
    const era = eraRanges.find(e => clickedYear >= e.start && clickedYear <= e.end)
    if (!era || era.idx > state.currentEraIndex) return
    if (era.idx === state.currentEraIndex && state.viewingEraIndex === null) return
    if (era.idx === state.currentEraIndex) {
      dispatch({ type: 'EXIT_ERA_REVIEW' })
    } else {
      dispatch({ type: 'JUMP_TO_ERA_REVIEW', eraIndex: era.idx })
    }
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-20 border-t border-ink-700 bg-ink-900/95 backdrop-blur">
      {/* Main timeline chart */}
      <div style={{ height: 148 }} className="px-2 pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 4, right: 8, bottom: 4, left: 0 }}
            onClick={handleChartClick}
            style={{ cursor: 'crosshair' }}
          >
            <XAxis
              dataKey="year"
              type="number"
              domain={['dataMin', 'dataMax']}
              tick={{ fontSize: 8, fontFamily: 'monospace', fill: '#4b5563' }}
              tickCount={12}
              tickFormatter={(y: number) => String(y)}
              axisLine={{ stroke: '#374151' }}
              tickLine={false}
            />
            <YAxis domain={[0, 100]} hide />
            <Tooltip
              contentStyle={{
                background: '#0c0a09',
                border: '1px solid #374151',
                fontFamily: 'monospace',
                fontSize: 10,
              }}
              labelFormatter={(y: number) => `Year: ${y}`}
              formatter={(val: number, name: string) => [val.toFixed(1), name]}
            />

            {/* Era bands — one per era, clickable via ComposedChart onClick */}
            {eraRanges.map(({ eraId, idx, start, end }) => {
              const meta = eraMeta[eraId]
              const isViewing = idx === viewingIdx
              const isLocked = idx > state.currentEraIndex
              if (!start || !end) return null
              return (
                <ReferenceArea
                  key={eraId}
                  x1={start}
                  x2={end}
                  fill={meta?.accentColor ?? '#fbbf24'}
                  fillOpacity={isLocked ? 0.03 : isViewing ? 0.18 : 0.07}
                  strokeOpacity={0}
                  ifOverflow="visible"
                />
              )
            })}

            {/* Data lines — one per series */}
            {timelineChartSeries.map(s => (
              <Line
                key={s.chartId + '_' + s.column}
                type="monotone"
                dataKey={s.chartId + '_' + s.column}
                stroke={s.color}
                strokeWidth={s.column === 'global_value' ? 1 : 1.5}
                dot={false}
                connectNulls
                name={loc(s.label)}
                strokeDasharray={s.column === 'global_value' ? '3 3' : undefined}
              />
            ))}

            {/* Event dots for revealed catalysts and dilemmas */}
            {revealedTimelineEvents.map(evt => {
              const meta = eraMeta[evt.eraId]
              const dotColor = meta?.accentColor ?? '#fbbf24'
              const y = evt.type === 'catalyst' ? DOT_Y_CATALYST : DOT_Y_DILEMMA
              return (
                <ReferenceDot
                  key={evt.id}
                  x={evt.year}
                  y={y}
                  r={3}
                  fill={dotColor}
                  stroke={evt.type === 'catalyst' ? '#fff' : dotColor}
                  strokeWidth={1}
                  ifOverflow="visible"
                  isFront
                >
                  <title>{loc(evt.title)} ({evt.year})</title>
                </ReferenceDot>
              )
            })}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend row: series colours + event dot key + return button */}
      <div className="flex items-center gap-3 px-3 pb-1.5 overflow-x-auto">
        {timelineChartSeries.map(s => (
          <div key={s.chartId + '_' + s.column} className="flex items-center gap-1 flex-shrink-0">
            <div className="w-3 h-0.5" style={{ backgroundColor: s.color }} />
            <span className="font-mono text-[9px] text-ink-600">{loc(s.label)}</span>
          </div>
        ))}
        <div className="flex items-center gap-1 flex-shrink-0">
          <div className="w-2 h-2 rounded-full bg-amber-500 opacity-70" />
          <span className="font-mono text-[9px] text-ink-600">catalyst</span>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <div className="w-2 h-2 rounded-full bg-rose-500 opacity-70" />
          <span className="font-mono text-[9px] text-ink-600">dilemma</span>
        </div>
        {state.viewingEraIndex !== null && (
          <button
            onClick={() => dispatch({ type: 'EXIT_ERA_REVIEW' })}
            className="ms-auto font-mono text-[9px] px-2 py-0.5 border border-amber-600 text-amber-400 hover:bg-amber-950 flex-shrink-0"
          >
            {`→ return to current`}
          </button>
        )}
      </div>
    </div>
  )
}
```

**Step 3: Update bottom padding in `Dashboard.tsx`**

The old footer was ~44px (`py-2` + content). The new footer is 180px. Find this line in `Dashboard.tsx`:

```typescript
<div className="px-4 py-4 pb-20">
```

Replace with:

```typescript
<div className="px-4 py-4 pb-[200px]">
```

**Step 4: Verify build**

```bash
cd "/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom" && bun run build 2>&1 | grep -E "error|Error" | head -20
```

Expected: zero errors.

**Step 5: Commit**

```bash
git add src/components/TimelineFooter.tsx src/components/Dashboard.tsx
git commit -m "feat(timeline): replace era buttons with actuarial Recharts timeline graph"
```

---

## Task 4: Create `CharacterLegend.tsx`

**Files:**
- Create: `src/components/CharacterLegend.tsx`

**Step 1: Write the component**

```typescript
import { useState } from 'react'
import { useGame } from '../store/GameContext'

export function CharacterLegend() {
  const { revealedIndividualCharacters, loc } = useGame()
  const [expanded, setExpanded] = useState<string | null>(null)

  if (revealedIndividualCharacters.length === 0) return null

  return (
    <div className="mb-4">
      <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
        Actors
      </div>
      <div className="flex flex-wrap gap-2">
        {revealedIndividualCharacters.map(char => {
          const isOpen = expanded === char.characterId
          return (
            <button
              key={char.characterId}
              onClick={() => setExpanded(isOpen ? null : char.characterId)}
              className={`flex items-center gap-1.5 border font-mono text-xs px-2 py-1 transition-colors ${
                isOpen
                  ? 'border-amber-500 bg-amber-950 text-amber-300'
                  : 'border-ink-700 text-ink-300 hover:border-amber-600 hover:text-amber-400'
              }`}
            >
              <span>{char.avatarEmoji}</span>
              <span>{loc(char.displayedName)}</span>
            </button>
          )
        })}
      </div>
      {expanded && (() => {
        const char = revealedIndividualCharacters.find(c => c.characterId === expanded)
        if (!char) return null
        return (
          <div className="mt-2 border border-ink-700 bg-ink-900 px-3 py-2">
            <div className="font-mono text-xs text-amber-400 mb-0.5">
              {char.avatarEmoji} {loc(char.displayedName)}
            </div>
            <div className="font-mono text-xs text-ink-400 italic">
              {loc(char.metaVibe)}
            </div>
          </div>
        )
      })()}
    </div>
  )
}
```

**Step 2: Type-check**

```bash
cd "/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom" && bun run build 2>&1 | grep -E "error|Error" | head -20
```

Expected: zero errors.

**Step 3: Commit**

```bash
git add src/components/CharacterLegend.tsx
git commit -m "feat(dashboard): add CharacterLegend pill row for individual actors"
```

---

## Task 5: Update `EntityGraphWidget` to use org-only graph

**Files:**
- Modify: `src/components/widgets/EntityGraphWidget.tsx`

**Step 1: Switch graph source**

Find the line:

```typescript
  const { entityGraph, loc } = useGame()
  const { nodes, edges } = entityGraph
```

Replace with:

```typescript
  const { orgEntityGraph, loc } = useGame()
  const { nodes, edges } = orgEntityGraph
```

**Step 2: Update the legend**

Find the `LEGEND_ITEMS` array at the top of the file:

```typescript
const LEGEND_ITEMS = [
  { type: 'era',          color: '#374151', label: 'Era' },
  { type: 'patch',        color: '#f43f5e', label: 'Patch' },
  { type: 'character',    color: '#f59e0b', label: 'Actor' },
  { type: 'organization', color: '#3b82f6', label: 'Org' },
  { type: 'catalyst',     color: '#8b5cf6', label: 'Event' },
]
```

Replace with:

```typescript
const LEGEND_ITEMS = [
  { type: 'organization', color: '#3b82f6', label: 'Institution / Org' },
]
```

**Step 3: Update the empty state message**

Find:

```typescript
          No entities yet — complete a dilemma to populate the graph.
```

Replace with:

```typescript
          No institutions yet — complete a dilemma to populate the graph.
```

**Step 4: Verify build**

```bash
cd "/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom" && bun run build 2>&1 | grep -E "error|Error" | head -20
```

Expected: zero errors.

**Step 5: Commit**

```bash
git add src/components/widgets/EntityGraphWidget.tsx
git commit -m "feat(entity-graph): filter to organisations only, remove patches/actors/eras/events"
```

---

## Task 6: Add `CharacterLegend` to Dashboard

**Files:**
- Modify: `src/components/Dashboard.tsx`

**Step 1: Add import**

After the existing imports, add:

```typescript
import { CharacterLegend } from './CharacterLegend'
```

**Step 2: Place CharacterLegend before the widget grid**

Find the comment `{/* Widget grid */}` in `Dashboard.tsx`. Insert `<CharacterLegend />` directly above it:

```typescript
        {/* Individual actor legend */}
        <CharacterLegend />

        {/* Widget grid */}
```

**Step 3: Verify full build**

```bash
cd "/Users/amitrahav/Documents/Claude/Projects/American Health Insurance archicture/patchwork-kingdom" && bun run build 2>&1 | tail -20
```

Expected: `✓ built in ...` with zero type errors.

**Step 4: Commit**

```bash
git add src/components/Dashboard.tsx
git commit -m "feat(dashboard): integrate CharacterLegend into dashboard layout"
```

---

## Visual verification checklist (do manually after all tasks)

Run `bun run dev` and walk through:

- [ ] **Timeline footer visible** on DASHBOARD phase — shows a line chart not era buttons
- [ ] **Life expectancy line** (amber) rises from left to right across history
- [ ] **Infant mortality line** (rose) rises too (because it is inverted — meaning mortality is falling)
- [ ] **Era bands** are coloured and semi-transparent; active era is brighter
- [ ] **Clicking a past era band** navigates dashboard to that era (reviewing mode activates)
- [ ] **"Return to current" button** appears while reviewing; clicking it exits review mode
- [ ] **Event dots** appear as small circles at the top of the chart once a catalyst/dilemma is revealed
- [ ] **Footer is hidden** during ERA_INTRO and PARTY_VOTE phases
- [ ] **Dashboard entity graph** shows only org nodes (blue), no red patch nodes, no amber actor nodes
- [ ] **Character legend** appears above the widget grid, showing emoji pills for individual actors
- [ ] **Clicking a character pill** expands a small tooltip showing their `meta_vibe`
- [ ] **Dashboard bottom padding** is sufficient — no content hidden behind the taller footer

---

## Known edge cases

1. **No data yet at game start** — `timelineChartSeries` returns empty until `state.chartData` has entries. `initFullChartData()` in `initialState.ts` pre-populates all chart data at startup, so the timeline is populated from the first render. No empty-state guard needed.

2. **Era years with open end** — `parseEraYears("2010 – present")` may return `end: null`. Guard with `if (!start || !end) return null` on each ReferenceArea (already included in Task 3 code).

3. **Orgs with no co-dilemma partners** — in `selectOrgEntityGraph`, isolated org nodes (no edges) render correctly as orphan nodes in the force simulation. The `useForceSimulation` hook already handles this gracefully.

4. **`i18n` key for "return to current"** — Task 3 uses an inline string instead of `t('timeline_return_current')` to avoid touching `i18n/index.ts`. If localisation is needed later, add the key to both language objects.

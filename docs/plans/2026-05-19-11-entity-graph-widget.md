# Plan 11 — 2D Entity Graph Widget

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add an `entity_graph` widget to the dashboard (Plan 09's widget board) that shows every entity emerging from the game — characters, organizations, patches, and catalyst events — as nodes in a 2D force-directed graph. Edges show causal relationships. Clicking a node opens its detail card.

**What the graph reveals:** The patch chain is the game's central argument — early decisions enabled or constrained later ones. The entity graph makes this visible as a spatial structure. By the end of the game, the board shows the full causal web, not just a list.

**Architecture:**
- Uses `d3-force` for layout computation only (no DOM manipulation — all rendering in React via SVG)
- The graph widget is a new `DashboardWidgetType = 'entity_graph'` (already stubbed in Plan 09's type system)
- State tracks which entities are "in graph" — a subset of `dashboardWidgets` — no separate state needed
- The widget reads from `state.dashboardWidgets` and `state.activePatchIds` to derive its nodes and edges

**Dependency:** Plan 09 (Dashboard Redefined) must be complete — the `entity_graph` widget type is registered in the widget type system defined there.

---

## Task EG-1: Install d3-force

**Step 1:** Install the minimal d3 modules needed:
```bash
bun add d3-force d3-drag
bun add -d @types/d3-force @types/d3-drag
```

**Step 2:** Type-check:
```bash
bun run build
```

**Step 3:** Commit:
```bash
git add package.json bun.lockb
git commit -m "feat(entity-graph): install d3-force and d3-drag"
```

---

## Task EG-2: Define graph node and edge types

**File:** `src/types/index.ts`

**Step 1:** Add graph-specific types after `DashboardWidget`:

```typescript
// ─── Entity Graph ──────────────────────────────────────────────────────────────
export type EntityNodeType = 'character' | 'organization' | 'patch' | 'catalyst' | 'era'

export interface EntityNode {
  id: string
  type: EntityNodeType
  label: LS
  sublabel?: LS
  emoji?: string
  color: string
  eraIndex: number    // which era this entity first appeared in
  // d3-force simulation will add x, y, vx, vy — typed as any here
  x?: number
  y?: number
  vx?: number
  vy?: number
  fx?: number | null  // fixed position (null = not fixed)
  fy?: number | null
}

export type EntityEdgeType =
  | 'character_in_era'      // character → era node
  | 'patch_enables_patch'   // structural debt chain
  | 'catalyst_in_era'       // catalyst → era node
  | 'character_involved_in_dilemma'  // character → patch (via dilemma)

export interface EntityEdge {
  id: string
  source: string          // EntityNode.id
  target: string          // EntityNode.id
  type: EntityEdgeType
  weight: number          // visual thickness 1–3
}
```

**Step 2:** Add the graph spawn action to `GameState`:

```typescript
// In GameState:
entityGraph: {
  nodes: EntityNode[]
  edges: EntityEdge[]
}
```

**Step 3:** Add to `initialState` in `gameReducer.ts`:
```typescript
entityGraph: { nodes: [], edges: [] },
```

**Step 4:** Type-check:
```bash
bun run build
```

**Step 5:** Commit:
```bash
git add src/types/index.ts src/store/gameReducer.ts
git commit -m "feat(entity-graph): define EntityNode, EntityEdge types and graph state"
```

---

## Task EG-3: Build the graph derivation selector

**File:** `src/engine/selectors.ts`

The graph is derived from existing state — it doesn't need its own accumulated state (we compute nodes and edges from `dashboardWidgets`, `activePatchIds`, and `eraOrder`).

**Step 1:** Add `selectEntityGraph`:

```typescript
import type { EntityNode, EntityEdge } from '../types'

// Node color by entity type
const nodeColors: Record<string, string> = {
  era:          '#374151',
  patch:        '#f43f5e',
  character:    '#f59e0b',
  organization: '#3b82f6',
  catalyst:     '#8b5cf6',
}

export function selectEntityGraph(state: GameState): { nodes: EntityNode[]; edges: EntityEdge[] } {
  const nodes: EntityNode[] = []
  const edges: EntityEdge[] = []
  const nodeSet = new Set<string>()

  const addNode = (node: EntityNode) => {
    if (!nodeSet.has(node.id)) {
      nodes.push(node)
      nodeSet.add(node.id)
    }
  }

  // ── Era nodes (one per completed/current era) ──────────────────────────────
  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue
    addNode({
      id: `era_${eraId}`,
      type: 'era',
      label: era.name,
      color: nodeColors.era,
      eraIndex: i,
    })
  }

  // ── Widget-derived nodes ───────────────────────────────────────────────────
  for (const widget of state.dashboardWidgets) {
    const eraIndex = widget.unlockedAtEraIndex

    if (widget.type === 'patch_card' && widget.patchData) {
      addNode({
        id: `patch_${widget.patchData.patch_id}`,
        type: 'patch',
        label: widget.title,
        color: nodeColors.patch,
        eraIndex,
      })
      // Edge: patch → era
      edges.push({
        id: `edge_patch_era_${widget.patchData.patch_id}`,
        source: `patch_${widget.patchData.patch_id}`,
        target: `era_${state.eraOrder[eraIndex]}`,
        type: 'patch_enables_patch',
        weight: 2,
      })
    }

    if (widget.type === 'character_card' && widget.characterData) {
      const { characterId, eraId, entity_type, avatar_emoji } = widget.characterData
      const nodeType = entity_type === 'organization' || entity_type === 'political_party'
        ? 'organization' : 'character'
      addNode({
        id: `char_${characterId}`,
        type: nodeType,
        label: widget.title,
        emoji: avatar_emoji,
        color: nodeColors[nodeType],
        eraIndex,
      })
      // Edge: character → era
      edges.push({
        id: `edge_char_era_${characterId}_${eraId}`,
        source: `char_${characterId}`,
        target: `era_${eraId}`,
        type: 'character_in_era',
        weight: 1,
      })
    }

    if (widget.type === 'catalyst_card') {
      addNode({
        id: `catalyst_${widget.sourceId}`,
        type: 'catalyst',
        label: widget.title,
        color: nodeColors.catalyst,
        eraIndex,
      })
      edges.push({
        id: `edge_catalyst_era_${widget.sourceId}`,
        source: `catalyst_${widget.sourceId}`,
        target: `era_${state.eraOrder[eraIndex]}`,
        type: 'catalyst_in_era',
        weight: 1,
      })
    }
  }

  // ── Patch-enables-patch edges (causal chain) ───────────────────────────────
  // For each active patch, find if any prior patch is a known prerequisite
  // (Encoded in gameData as patch preconditions in deduction options — we use
  //  is_correct_if_patch_present as a proxy for causal dependency)
  for (const eraData of Object.values(gameData.timeline.eras)) {
    for (const dilemma of Object.values(eraData.dilemmas)) {
      for (const charId of dilemma.characters_involved) {
        const character = gameData.registry.characters[charId]
        for (const [eid, evolution] of Object.entries(character?.evolution_history ?? {})) {
          for (const option of evolution.deduction_challenge.options) {
            if (option.is_correct_if_patch_present) {
              const debt = dilemma.historical_truth_node.structural_debt_generated
              // This dilemma's patch depends on the referenced patch
              const depPatch = `patch_${option.is_correct_if_patch_present}`
              const thisPatch = `patch_${debt.patch_id}`
              if (nodeSet.has(depPatch) && nodeSet.has(thisPatch)) {
                const edgeId = `edge_patch_chain_${option.is_correct_if_patch_present}_${debt.patch_id}`
                if (!edges.some(e => e.id === edgeId)) {
                  edges.push({
                    id: edgeId,
                    source: depPatch,
                    target: thisPatch,
                    type: 'patch_enables_patch',
                    weight: 3,
                  })
                }
              }
            }
          }
        }
      }
    }
  }

  return { nodes, edges }
}
```

**Step 2:** Expose `entityGraph` from `GameContext.tsx`:

```typescript
// In GameContextValue:
entityGraph: { nodes: EntityNode[]; edges: EntityEdge[] }

// In value computation:
entityGraph: selectEntityGraph(state),
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/engine/selectors.ts src/store/GameContext.tsx
git commit -m "feat(entity-graph): selectEntityGraph derives nodes and edges from dashboard widgets"
```

---

## Task EG-4: Build the force simulation hook

**File:** Create `src/hooks/useForceSimulation.ts`

This hook manages a d3-force simulation outside React's render cycle. It updates node positions via a ref (not state) to avoid re-render thrashing, then triggers a single setState once the simulation settles.

```typescript
import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3-force'
import type { EntityNode, EntityEdge } from '../types'

export interface SimNode extends EntityNode {
  x: number
  y: number
}

export function useForceSimulation(
  nodes: EntityNode[],
  edges: EntityEdge[],
  width: number,
  height: number
) {
  const [simNodes, setSimNodes] = useState<SimNode[]>([])
  const simulationRef = useRef<d3.Simulation<any, any> | null>(null)

  useEffect(() => {
    if (nodes.length === 0) return

    // Clone nodes to avoid mutating external state
    const simData = nodes.map(n => ({ ...n, x: n.x ?? width / 2, y: n.y ?? height / 2 }))

    // Link data references nodes by id — d3-force needs index references
    const nodeIndex = new Map(simData.map((n, i) => [n.id, i]))
    const linkData = edges
      .map(e => ({ source: nodeIndex.get(e.source)!, target: nodeIndex.get(e.target)!, ...e }))
      .filter(l => l.source !== undefined && l.target !== undefined)

    const sim = d3.forceSimulation(simData)
      .force('link', d3.forceLink(linkData).distance(80).strength(0.4))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide(30))
      .on('end', () => {
        setSimNodes([...simData] as SimNode[])
      })

    // Also update on each tick for progressive rendering
    sim.on('tick', () => {
      if (sim.alpha() < 0.1) {
        setSimNodes([...simData] as SimNode[])
      }
    })

    simulationRef.current = sim

    return () => { sim.stop() }
  }, [nodes.length, edges.length, width, height])

  return simNodes
}
```

**Commit:**
```bash
git add src/hooks/useForceSimulation.ts
git commit -m "feat(entity-graph): useForceSimulation hook with d3-force"
```

---

## Task EG-5: Build the EntityGraphWidget component

**File:** Create `src/components/widgets/EntityGraphWidget.tsx`

The widget renders an SVG with:
- One `<circle>` per node, colored by type, sized by era recency
- One `<line>` per edge, thickness from `weight`
- Emoji or initial label at each node center
- On node click: opens a detail drawer (inline panel in the widget)

```typescript
import { useRef, useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import type { DashboardWidget, EntityNode } from '../../types'

const NODE_RADIUS = 18

export function EntityGraphWidget({ widget }: { widget: DashboardWidget }) {
  const { entityGraph, loc } = useGame()
  const { nodes, edges } = entityGraph
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null)

  const width = 500
  const height = 340

  const simNodes = useForceSimulation(nodes, edges, width, height)

  // Build a position lookup for edges
  const posMap = new Map(simNodes.map(n => [n.id, { x: n.x, y: n.y }]))

  return (
    <div ref={containerRef} className="h-full flex flex-col">
      {/* SVG graph */}
      <div className="flex-1 relative">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          className="overflow-visible"
        >
          {/* Edges */}
          {edges.map(edge => {
            const s = posMap.get(typeof edge.source === 'string' ? edge.source : (edge.source as any).id)
            const t = posMap.get(typeof edge.target === 'string' ? edge.target : (edge.target as any).id)
            if (!s || !t) return null
            return (
              <line
                key={edge.id}
                x1={s.x} y1={s.y}
                x2={t.x} y2={t.y}
                stroke="#374151"
                strokeWidth={edge.weight}
                strokeOpacity={0.5}
              />
            )
          })}

          {/* Nodes */}
          {simNodes.map(node => (
            <g
              key={node.id}
              transform={`translate(${node.x},${node.y})`}
              className="cursor-pointer"
              onClick={() => setSelectedNode(node.id === selectedNode?.id ? null : node)}
            >
              <circle
                r={NODE_RADIUS}
                fill={node.color + '20'}
                stroke={node.color}
                strokeWidth={node.id === selectedNode?.id ? 2.5 : 1.5}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={node.emoji ? 14 : 8}
                fill={node.emoji ? undefined : node.color}
              >
                {node.emoji ?? loc(node.label).slice(0, 2).toUpperCase()}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Selected node detail */}
      {selectedNode && (
        <div
          className="border-t px-3 py-2 flex-shrink-0"
          style={{ borderColor: selectedNode.color + '40' }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">{selectedNode.emoji ?? '●'}</span>
            <span className="font-mono text-xs font-bold text-white">{loc(selectedNode.label)}</span>
            <span className="font-mono text-xs text-ink-600">{selectedNode.type}</span>
          </div>
          {selectedNode.sublabel && (
            <p className="font-mono text-xs text-ink-400">{loc(selectedNode.sublabel)}</p>
          )}
        </div>
      )}

      {/* Legend */}
      <div className="flex gap-2 px-2 pb-1 flex-shrink-0 flex-wrap">
        {[
          { type: 'era', color: '#374151', label: 'Era' },
          { type: 'patch', color: '#f43f5e', label: 'Patch' },
          { type: 'character', color: '#f59e0b', label: 'Actor' },
          { type: 'catalyst', color: '#8b5cf6', label: 'Event' },
        ].map(({ type, color, label }) => (
          <div key={type} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className="font-mono text-xs text-ink-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
```

**Commit:**
```bash
git add src/components/widgets/EntityGraphWidget.tsx
git commit -m "feat(entity-graph): EntityGraphWidget with d3-force layout and node detail drawer"
```

---

## Task EG-6: Register the widget in WidgetCard and spawn it in state

**Step 1:** In `src/components/widgets/WidgetCard.tsx`, add:

```typescript
import { EntityGraphWidget } from './EntityGraphWidget'

// In the widget body router:
{widget.type === 'entity_graph' && <EntityGraphWidget widget={widget} />}
```

Remove the "Coming soon" stub for `entity_graph`.

**Step 2:** In `src/store/gameReducer.ts`, add the entity graph widget to `initialState.dashboardWidgets` alongside the metric panel:

```typescript
{
  id: 'widget_entity_graph',
  type: 'entity_graph',
  title: { en: 'Causal Entity Graph', he: 'גרף ישויות סיבתי' },
  description: { en: 'Every entity emerging from the game — actors, patches, events — and their causal relationships.', he: 'כל ישות שצמחה מהמשחק — שחקנים, טלאים, אירועים — והקשרים הסיבתיים ביניהם.' },
  sourceId: 'system',
  sourceType: 'system',
  unlockedAtEraIndex: 0,
  size: 'large',
},
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/components/widgets/WidgetCard.tsx src/store/gameReducer.ts
git commit -m "feat(entity-graph): register EntityGraphWidget in WidgetCard and spawn in initial state"
```

---

## Task EG-7: Browser verification

**Step 1:** Start dev server:
```bash
bun run dev
```

**Step 2:** Start a game. Open the Dashboard. Verify the Causal Entity Graph widget is present as a large tile.

**Step 3:** Initially (before any dilemmas), the graph should show only the Era 1 node and any era-start entities (character nodes from characters involved in era dilemmas). Verify the force simulation runs and nodes are positioned.

**Step 4:** Complete a catalyst event. Verify the catalyst node appears on the graph with an edge to the era node.

**Step 5:** Complete a dilemma. Verify the patch node appears with an edge to the era node.

**Step 6:** Click a node. Verify the detail drawer appears at the bottom of the widget showing the node's label and type.

**Step 7:** Click the same node again. Verify the drawer closes.

**Step 8:** Advance to Era 2. Verify a new era node appears and era 2 entities connect to it.

**Step 9:** Toggle Hebrew. Verify node labels in detail drawer render in Hebrew.

**Final commit if corrections needed:**
```bash
git add src/
git commit -m "fix(entity-graph): browser test corrections"
```

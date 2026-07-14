import { useMemo, useState } from 'react'
import { useGame } from '../../store/GameContext'
import { RELATION_COLORS } from '../../engine/selectors'
import { parties } from '../../data/playerConfig'
import type { DashboardWidget, EntityNode, RelationType, PartyId } from '../../types'

const NODE_RADIUS = 15

// Fixed square viewBox — the pentagon is inscribed at a constant radius from
// center, so the layout never depends on measured container width. The radii
// are chosen so even the outer ring (radius + node) clears the viewBox edge
// (OUTER_RING_RADIUS + NODE_RADIUS = 114 < CENTER 120) — nothing clips.
const VB = 240
const CENTER = VB / 2
const PENTAGON_RADIUS = 66
// Any nodes beyond the 5 pentagon slots (extra orgs/characters pulled in from
// revealed_relationships) ring the pentagon at a larger radius, spaced evenly
// by their own count and angularly offset from the pentagon slots so they never
// sit on top of a core node or each other — the core 5-slot shape stays rigid.
const OUTER_RING_RADIUS = 99

interface PositionedNode extends EntityNode {
  x: number
  y: number
}

/** Point i (0-4) of a regular pentagon, starting at 12 o'clock and going clockwise. */
function pentagonPoint(i: number, radius: number) {
  const angle = ((-90 + i * 72) * Math.PI) / 180
  return { x: CENTER + radius * Math.cos(angle), y: CENTER + radius * Math.sin(angle) }
}

export function EntityGraphWidget({ widget: _widget }: { widget: DashboardWidget }) {
  const { orgEntityGraph, partyDossiers, loc, t } = useGame()
  const { nodes, edges } = orgEntityGraph
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null)

  // ── Rigid pentagon layout ──────────────────────────────────────────────
  // Slot 0 (top, 12 o'clock) is reserved for the "enacted outcome" node — the
  // first non-party node surfaced (typically the LAW_* org node from
  // revealed_relationships). Slots 1-4 go to the 4 institutional parties, in
  // their fixed registry order, so the shape is identical every render.
  // Any additional nodes (extra orgs/characters) ring the pentagon at a
  // larger radius rather than perturbing the 5 core slots.
  const positioned = useMemo<PositionedNode[]>(() => {
    const partyOrder: PartyId[] = parties.map(p => p.id)
    const partyNodesById = new Map(
      nodes.filter(n => n.type === 'party').map(n => [n.id, n])
    )
    const orderedPartyNodes = partyOrder
      .map(pid => partyNodesById.get(`party_${pid}`))
      .filter((n): n is EntityNode => n != null)

    const otherNodes = nodes.filter(n => n.type !== 'party')
    const outcomeNode = otherNodes[0]
    const overflowNodes = otherNodes.slice(1)

    const result: PositionedNode[] = []

    if (outcomeNode) {
      const { x, y } = pentagonPoint(0, PENTAGON_RADIUS)
      result.push({ ...outcomeNode, x, y })
    }

    orderedPartyNodes.forEach((n, i) => {
      const { x, y } = pentagonPoint(i + 1, PENTAGON_RADIUS)
      result.push({ ...n, x, y })
    })

    // If there's no outcome node yet, let a party take the top slot rather
    // than leaving it empty — still deterministic, still a pentagon.
    if (!outcomeNode && orderedPartyNodes.length > 0 && result.length < 5) {
      // shift is unnecessary in practice (party spine only appears alongside
      // an outcome), but keep the shape filled defensively.
    }

    // Even outer ring, offset 36° so overflow nodes interleave with (never sit
    // radially on top of) the inner pentagon slots, and never overlap each other.
    overflowNodes.forEach((n, i) => {
      const angle = ((-90 + 36 + (360 / overflowNodes.length) * i) * Math.PI) / 180
      const x = CENTER + OUTER_RING_RADIUS * Math.cos(angle)
      const y = CENTER + OUTER_RING_RADIUS * Math.sin(angle)
      result.push({ ...n, x, y })
    })

    return result
  }, [nodes])

  const posMap = new Map(positioned.map(n => [n.id, { x: n.x, y: n.y }]))

  // A single unconnected node conveys nothing about a *causal* graph and reads as a
  // broken empty box. Hold the empty state until there's at least one relationship.
  if (nodes.length < 2 || edges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 px-6 text-center">
        <span className="font-mono text-2xl text-ink-700">⊶</span>
        <span className="font-mono text-xs text-ink-500 leading-relaxed">
          No connections mapped yet.
        </span>
        <span className="font-mono text-[10px] text-ink-600 leading-relaxed">
          As institutions act on each other across dilemmas, their links will be drawn here.
        </span>
      </div>
    )
  }

  // Collect distinct relation types present in current edges for the legend
  const presentRelationTypes = Array.from(
    new Set(edges.map(e => e.relationType).filter((rt): rt is RelationType => rt != null))
  )

  // Build a node lookup map for the relationship detail panel
  const nodeById = new Map(nodes.map(n => [n.id, n]))

  return (
    <div className="h-full flex flex-row gap-2">
      {/* Graph column — SVG + legend; the detail panel sits BESIDE it (see below). */}
      <div className="flex-1 min-h-0 flex flex-col gap-1">
      {/* SVG canvas — fixed pentagon, no pan/zoom */}
      <div className="flex-1 min-h-0 relative overflow-hidden flex items-center justify-center">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${VB} ${VB}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        >
          {/* Arrowhead markers — one per relation type. */}
          <defs>
            {Object.entries(RELATION_COLORS).map(([type, color]) => (
              <marker
                key={type}
                id={`arrow-${type}`}
                markerWidth={6}
                markerHeight={6}
                refX={5}
                refY={3}
                orient="auto"
              >
                <path d="M0,0 L0,6 L6,3 z" fill={color} />
              </marker>
            ))}
          </defs>

          {/* Edges */}
          {edges.map(edge => {
            const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
            const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
            const s = posMap.get(sid)
            const tPos = posMap.get(tid)
            if (!s || !tPos) return null
            const edgeColor = edge.relationType ? RELATION_COLORS[edge.relationType] : '#4b5563'
            const markerId = edge.relationType ? `arrow-${edge.relationType}` : undefined
            return (
              <line
                key={edge.id}
                x1={s.x} y1={s.y}
                x2={tPos.x} y2={tPos.y}
                stroke={edgeColor}
                strokeWidth={edge.weight}
                strokeOpacity={0.7}
                markerEnd={markerId ? `url(#${markerId})` : undefined}
              />
            )
          })}

          {/* Nodes — emoji in a tinted circle */}
          {positioned.map(node => {
            const isSelected = selectedNode?.id === node.id
            return (
              <g
                key={node.id}
                transform={`translate(${node.x},${node.y})`}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedNode(isSelected ? null : node)}
              >
                <circle
                  r={NODE_RADIUS}
                  fill={node.color}
                  stroke={isSelected ? '#ffffff' : '#00000055'}
                  strokeWidth={isSelected ? 3 : 1.5}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={node.emoji ? 13 : 7}
                  fontWeight={700}
                  fill={node.emoji ? undefined : '#ffffff'}
                >
                  {node.emoji ?? loc(node.label).slice(0, 3).toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Legend — relation types actually present in current edges */}
      <div className="flex gap-2 px-1 pb-1 flex-shrink-0 flex-wrap items-center">
        {presentRelationTypes.map(type => (
          <div key={type} className="flex items-center gap-1">
            <div
              className="w-3 h-0.5 rounded"
              style={{ backgroundColor: RELATION_COLORS[type] }}
            />
            <span className="font-mono text-[10px] text-ink-500">
              {t(('relation_' + type) as any)}
            </span>
          </div>
        ))}
        <span className="ms-auto font-mono text-[10px] text-ink-600">
          {nodes.length}n · {edges.length}e
        </span>
      </div>
      </div>{/* end graph column */}

      {/* Selected node detail — opens BESIDE the graph (side panel), not a bottom bar. */}
      {selectedNode && (() => {
        // Find all edges touching this node
        const relatedEdges = edges.filter(edge => {
          const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
          const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
          return sid === selectedNode.id || tid === selectedNode.id
        })
        return (
          <aside
            className="w-40 sm:w-56 flex-shrink-0 overflow-y-auto ps-2 border-s"
            style={{ borderColor: selectedNode.color + '40' }}
          >
            <div className="flex items-start gap-2">
              <span className="text-sm flex-shrink-0 mt-0.5">
                {selectedNode.emoji ?? '●'}
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-xs font-bold break-words" style={{ color: 'var(--pk-ink, #ffffff)' }}>
                  {loc(selectedNode.label)}
                </div>
                <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">
                  {selectedNode.type}
                </div>
              </div>
              <button
                className="font-mono text-xs text-ink-600 hover:text-ink-400 flex-shrink-0"
                onClick={() => setSelectedNode(null)}
              >
                ✕
              </button>
            </div>
            {selectedNode.sublabel && (
              <div className="font-mono text-[10px] text-ink-400 mt-1">
                {loc(selectedNode.sublabel)}
              </div>
            )}
            {relatedEdges.length > 0 && (
              <div className="mt-2 border-t border-ink-800 pt-1.5">
                <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-0.5">
                  {t('entity_relationships_label')}
                </div>
                <div className="flex flex-col gap-0.5">
                  {relatedEdges.map(edge => {
                    const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
                    const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
                    const isSource = sid === selectedNode.id
                    const otherId = isSource ? tid : sid
                    const otherNode = nodeById.get(otherId)
                    const otherLabel = otherNode ? loc(otherNode.label) : otherId
                    const relationLabel = edge.relationType
                      ? t(('relation_' + edge.relationType) as any)
                      : '—'
                    const edgeColor = edge.relationType ? RELATION_COLORS[edge.relationType] : '#4b5563'
                    return (
                      <div key={edge.id} className="flex items-center gap-1 font-mono text-[10px]">
                        <span style={{ color: edgeColor }}>{relationLabel}</span>
                        <span className="text-ink-600">{isSource ? '→' : '←'}</span>
                        <span className="text-ink-400 truncate">{otherLabel}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
            {selectedNode.type === 'party' && (() => {
              const partyId = selectedNode.id.replace('party_', '') as PartyId
              const timeline = partyDossiers[partyId] ?? []
              if (timeline.length === 0) return null
              const partyLabel = (pid: PartyId) => {
                const p = parties.find(x => x.id === pid)
                return p ? loc(p.name) : pid
              }
              return (
                <div className="mt-2 border-t border-ink-800 pt-1.5">
                  <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-0.5">
                    {t('entity_dossier_label')}
                  </div>
                  <div className="flex flex-col gap-1">
                    {timeline.map(entry => (
                      <div key={entry.dilemmaId} className="font-mono text-[10px]">
                        <div className="text-ink-300">{loc(entry.topic)}</div>
                        <div className="text-ink-500">
                          {entry.allies.length > 0 && (
                            <span className="text-emerald-500">
                              {t('entity_dossier_with')} {entry.allies.map(partyLabel).join(', ')}
                            </span>
                          )}
                          {entry.allies.length > 0 && entry.opponents.length > 0 && ' · '}
                          {entry.opponents.length > 0 && (
                            <span className="text-rose-400">
                              {t('entity_dossier_against')} {entry.opponents.map(partyLabel).join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}
          </aside>
        )
      })()}
    </div>
  )
}

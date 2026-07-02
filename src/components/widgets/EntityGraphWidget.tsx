import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import { useElementWidth } from '../../hooks/useElementWidth'
import { clamp } from '../../utils/responsive'
import { RELATION_COLORS } from '../../engine/selectors'
import { parties } from '../../data/playerConfig'
import type { DashboardWidget, EntityNode, RelationType, PartyId } from '../../types'

const NODE_RADIUS = 18

export function EntityGraphWidget({ widget: _widget }: { widget: DashboardWidget }) {
  const { orgEntityGraph, partyDossiers, loc, t } = useGame()
  const { nodes, edges } = orgEntityGraph
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null)

  // Size the graph to its container: full width, with a taller aspect on narrow
  // phones so nodes aren't cramped. Falls back to 500×320 before first measure.
  const [canvasRef, canvasW] = useElementWidth<HTMLDivElement>()
  const W = canvasW > 0 ? Math.round(canvasW) : 500
  const H = clamp(Math.round(W * 0.7), 240, 340)

  const simNodes = useForceSimulation(nodes, edges, W, H)
  const posMap = new Map(simNodes.map(n => [n.id, { x: n.x, y: n.y }]))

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
    <div className="h-full flex flex-col gap-1">
      {/* SVG canvas */}
      <div ref={canvasRef} className="flex-1 min-h-0 relative overflow-hidden">
        <svg
          width="100%"
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ maxWidth: '100%' }}
        >
          {/* Arrowhead markers — one per relation type */}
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

          {/* Nodes */}
          {simNodes.map(node => {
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
                  fill={node.color + '18'}
                  stroke={node.color}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={node.emoji ? 13 : 7}
                  fill={node.emoji ? undefined : node.color}
                >
                  {node.emoji ?? loc(node.label).slice(0, 3).toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Selected node detail */}
      {selectedNode && (() => {
        // Find all edges touching this node
        const relatedEdges = edges.filter(edge => {
          const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
          const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
          return sid === selectedNode.id || tid === selectedNode.id
        })
        return (
          <div
            className="border-t px-2 py-1.5 flex items-start gap-2 flex-shrink-0"
            style={{ borderColor: selectedNode.color + '40' }}
          >
            <span className="text-sm flex-shrink-0 mt-0.5">
              {selectedNode.emoji ?? '●'}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-xs font-bold text-white truncate">
                {loc(selectedNode.label)}
              </div>
              <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">
                {selectedNode.type}
              </div>
              {selectedNode.sublabel && (
                <div className="font-mono text-[10px] text-ink-400 mt-0.5">
                  {loc(selectedNode.sublabel)}
                </div>
              )}
              {relatedEdges.length > 0 && (
                <div className="mt-1 border-t border-ink-800 pt-1">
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
                  <div className="mt-1 border-t border-ink-800 pt-1">
                    <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-0.5">
                      {t('entity_dossier_label')}
                    </div>
                    <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
                      {timeline.map(entry => (
                        <div key={entry.dilemmaId} className="font-mono text-[10px]">
                          <div className="text-ink-300 truncate">{loc(entry.topic)}</div>
                          <div className="text-ink-500 truncate">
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
            </div>
            <button
              className="ms-auto font-mono text-xs text-ink-600 hover:text-ink-400 flex-shrink-0"
              onClick={() => setSelectedNode(null)}
            >
              ✕
            </button>
          </div>
        )
      })()}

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
    </div>
  )
}

import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import type { DashboardWidget, EntityNode } from '../../types'

const NODE_RADIUS = 18

const LEGEND_ITEMS = [
  { type: 'character', color: '#f59e0b', label: 'Actor' },
  { type: 'organization', color: '#3b82f6', label: 'Institution / Org' },
]

const W = 500
const H = 320

export function EntityGraphWidget({ widget: _widget }: { widget: DashboardWidget }) {
  const { orgEntityGraph, loc } = useGame()
  const { nodes, edges } = orgEntityGraph
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null)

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

  return (
    <div className="h-full flex flex-col gap-1">
      {/* SVG canvas */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Edges */}
          {edges.map(edge => {
            const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
            const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
            const s = posMap.get(sid)
            const t = posMap.get(tid)
            if (!s || !t) return null
            return (
              <line
                key={edge.id}
                x1={s.x} y1={s.y}
                x2={t.x} y2={t.y}
                stroke="#4b5563"
                strokeWidth={edge.weight}
                strokeOpacity={0.45}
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
      {selectedNode && (
        <div
          className="border-t px-2 py-1.5 flex items-start gap-2 flex-shrink-0"
          style={{ borderColor: selectedNode.color + '40' }}
        >
          <span className="text-sm flex-shrink-0 mt-0.5">
            {selectedNode.emoji ?? '●'}
          </span>
          <div className="min-w-0">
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
          </div>
          <button
            className="ms-auto font-mono text-xs text-ink-600 hover:text-ink-400 flex-shrink-0"
            onClick={() => setSelectedNode(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="flex gap-2 px-1 pb-1 flex-shrink-0 flex-wrap">
        {LEGEND_ITEMS.map(({ type, color, label }) => (
          <div key={type} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className="font-mono text-[10px] text-ink-500">{label}</span>
          </div>
        ))}
        <span className="ms-auto font-mono text-[10px] text-ink-600">
          {nodes.length}n · {edges.length}e
        </span>
      </div>
    </div>
  )
}

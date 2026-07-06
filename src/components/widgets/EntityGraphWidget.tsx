import { useCallback, useEffect, useRef, useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import { useElementWidth } from '../../hooks/useElementWidth'
import { clamp } from '../../utils/responsive'
import { RELATION_COLORS } from '../../engine/selectors'
import { parties } from '../../data/playerConfig'
import type { DashboardWidget, EntityNode, RelationType, PartyId } from '../../types'

const NODE_RADIUS = 18

// Zoom clamp range and fit margin (in canvas coordinate units).
const MIN_SCALE = 0.3
const MAX_SCALE = 3
const FIT_MARGIN = 32
// A pointer that moves more than this (screen px) between down and up is a
// drag/pan, not a click — used to prevent panning from selecting a node.
const DRAG_THRESHOLD = 4

interface Transform {
  k: number
  tx: number
  ty: number
}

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

  // ── Pan / zoom state ─────────────────────────────────────────────────────
  // The transform group renders as translate(tx,ty) scale(k). All handlers
  // operate in the SVG viewBox coordinate space (0..W, 0..H).
  const svgRef = useRef<SVGSVGElement>(null)
  const [transform, setTransform] = useState<Transform>({ k: 1, tx: 0, ty: 0 })
  // Tracks an in-progress background drag (pan).
  const panRef = useRef<{ startX: number; startY: number; tx: number; ty: number } | null>(null)
  // True once the pointer has moved past DRAG_THRESHOLD during a background
  // press — consumed to suppress the node-select click that a stationary tap
  // would otherwise fire.
  const draggedRef = useRef(false)
  // Auto-fit runs once positions first appear and again whenever node count
  // changes. This ref remembers the last-fitted count so we don't clobber a
  // user's manual pan/zoom on unrelated re-renders.
  const fittedCountRef = useRef<number>(-1)

  // Convert a client (screen) coordinate to the SVG viewBox coordinate space,
  // accounting for the rendered size vs. viewBox scaling.
  const clientToCanvas = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    // width="100%"/height=H → the viewBox (W×H) is scaled to fill rect. With
    // preserveAspectRatio xMidYMid meet, a uniform scale + centering applies.
    const scale = Math.min(rect.width / W, rect.height / H)
    const drawnW = W * scale
    const drawnH = H * scale
    const offsetX = (rect.width - drawnW) / 2
    const offsetY = (rect.height - drawnH) / 2
    return {
      x: (clientX - rect.left - offsetX) / scale,
      y: (clientY - rect.top - offsetY) / scale,
    }
  }, [W, H])

  // Fit the bounding box of all node positions into the visible canvas.
  const fitToView = useCallback(() => {
    if (simNodes.length === 0) return
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    for (const n of simNodes) {
      minX = Math.min(minX, n.x - NODE_RADIUS)
      minY = Math.min(minY, n.y - NODE_RADIUS)
      maxX = Math.max(maxX, n.x + NODE_RADIUS)
      maxY = Math.max(maxY, n.y + NODE_RADIUS)
    }
    if (!isFinite(minX)) return
    const bw = Math.max(maxX - minX, 1)
    const bh = Math.max(maxY - minY, 1)
    const k = clamp(
      Math.min((W - FIT_MARGIN * 2) / bw, (H - FIT_MARGIN * 2) / bh),
      MIN_SCALE,
      MAX_SCALE
    )
    // Center the bounding box in the canvas at scale k.
    const cx = (minX + maxX) / 2
    const cy = (minY + maxY) / 2
    setTransform({ k, tx: W / 2 - cx * k, ty: H / 2 - cy * k })
  }, [simNodes, W, H])

  // Auto-fit when positions first arrive or the node count changes.
  useEffect(() => {
    if (simNodes.length === 0) return
    if (fittedCountRef.current !== simNodes.length) {
      fittedCountRef.current = simNodes.length
      fitToView()
    }
  }, [simNodes.length, fitToView])

  // Zoom around a fixed canvas point (keeps that point under the cursor).
  const zoomAt = useCallback((canvasX: number, canvasY: number, factor: number) => {
    setTransform(prev => {
      const k = clamp(prev.k * factor, MIN_SCALE, MAX_SCALE)
      // Solve so the canvas point maps to the same screen position:
      //   screen = canvasPt * k + t  ⇒  t = screen - canvasPt * k
      // screen (in canvas space) under cursor is unchanged: canvasX*prev.k+prev.tx
      const screenX = canvasX * prev.k + prev.tx
      const screenY = canvasY * prev.k + prev.ty
      return { k, tx: screenX - canvasX * k, ty: screenY - canvasY * k }
    })
  }, [])

  // Wheel zoom — attached as a non-passive listener so preventDefault works
  // and the page doesn't scroll while wheeling over the graph.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const { x, y } = clientToCanvas(e.clientX, e.clientY)
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15
      zoomAt(x, y, factor)
    }
    svg.addEventListener('wheel', onWheel, { passive: false })
    return () => svg.removeEventListener('wheel', onWheel)
  }, [clientToCanvas, zoomAt])

  // Zoom in/out buttons — centered on the canvas center.
  const zoomByButton = useCallback((factor: number) => {
    zoomAt(W / 2, H / 2, factor)
  }, [zoomAt, W, H])

  // ── Background pan (pointer drag) ────────────────────────────────────────
  const onBackgroundPointerDown = useCallback((e: React.PointerEvent) => {
    // Only start a pan from the background; node handlers stopPropagation.
    panRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      tx: transform.tx,
      ty: transform.ty,
    }
    draggedRef.current = false
    ;(e.currentTarget as Element).setPointerCapture?.(e.pointerId)
  }, [transform.tx, transform.ty])

  const onBackgroundPointerMove = useCallback((e: React.PointerEvent) => {
    const pan = panRef.current
    if (!pan) return
    const dxScreen = e.clientX - pan.startX
    const dyScreen = e.clientY - pan.startY
    if (Math.abs(dxScreen) > DRAG_THRESHOLD || Math.abs(dyScreen) > DRAG_THRESHOLD) {
      draggedRef.current = true
    }
    // Translate the screen delta into canvas units (divide by the render scale).
    const svg = svgRef.current
    const rect = svg?.getBoundingClientRect()
    const renderScale = rect ? Math.min(rect.width / W, rect.height / H) : 1
    setTransform({
      k: transform.k,
      tx: pan.tx + dxScreen / renderScale,
      ty: pan.ty + dyScreen / renderScale,
    })
  }, [transform.k, W, H])

  const onBackgroundPointerUp = useCallback((e: React.PointerEvent) => {
    panRef.current = null
    ;(e.currentTarget as Element).releasePointerCapture?.(e.pointerId)
    // If this press didn't move, treat it as a click on empty space:
    // deselect any selected node.
    if (!draggedRef.current) {
      setSelectedNode(null)
    }
  }, [])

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
          ref={svgRef}
          width="100%"
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ maxWidth: '100%', touchAction: 'none' }}
          onPointerDown={onBackgroundPointerDown}
          onPointerMove={onBackgroundPointerMove}
          onPointerUp={onBackgroundPointerUp}
        >
          {/* Arrowhead markers — one per relation type. Kept OUTSIDE the
              transformed group so markers render at a constant size. */}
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

          {/* Transparent background rect — the drag target for panning. It
              fills the viewBox so a press anywhere but on a node starts a pan. */}
          <rect
            x={0}
            y={0}
            width={W}
            height={H}
            fill="transparent"
            style={{ cursor: panRef.current ? 'grabbing' : 'grab' }}
          />

          {/* Pan/zoom group — everything drawable lives here. */}
          <g transform={`translate(${transform.tx},${transform.ty}) scale(${transform.k})`}>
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
                  // Stop propagation so a press on a node doesn't start a pan.
                  onPointerDown={e => e.stopPropagation()}
                  // Select only on a stationary release (a drag that ended over
                  // a node sets draggedRef and is ignored here).
                  onPointerUp={e => {
                    e.stopPropagation()
                    if (draggedRef.current) return
                    setSelectedNode(isSelected ? null : node)
                  }}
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
          </g>
        </svg>

        {/* On-canvas zoom / fit controls (top-right corner) */}
        <div className="absolute top-1 end-1 flex flex-col gap-0.5">
          {[
            { label: '+', title: 'Zoom in', onClick: () => zoomByButton(1.3) },
            { label: '−', title: 'Zoom out', onClick: () => zoomByButton(1 / 1.3) },
            { label: '⤢', title: 'Fit to view', onClick: fitToView },
          ].map(btn => (
            <button
              key={btn.label}
              title={btn.title}
              aria-label={btn.title}
              onClick={btn.onClick}
              className="w-6 h-6 flex items-center justify-center font-mono text-sm leading-none text-ink-400 bg-ink-900/80 border border-ink-700 rounded hover:text-amber-400 hover:border-amber-500/60"
            >
              {btn.label}
            </button>
          ))}
        </div>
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
              <div className="font-mono text-xs font-bold truncate" style={{ color: 'var(--pk-ink, #ffffff)' }}>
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

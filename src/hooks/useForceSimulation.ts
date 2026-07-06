import { useMemo } from 'react'
import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
} from 'd3-force'
import type { EntityNode, EntityEdge } from '../types'

export interface SimNode extends EntityNode {
  x: number
  y: number
}

// Run the layout to convergence in one synchronous pass. alpha decays by ALPHA_DECAY
// each tick from 1 down to ALPHA_MIN; this many ticks reaches that floor.
const ALPHA_MIN = 0.001
const ALPHA_DECAY = 0.0228
const TICKS = Math.ceil(Math.log(ALPHA_MIN) / Math.log(1 - ALPHA_DECAY))

/**
 * Computes force-directed node positions **synchronously**.
 *
 * The graph is tiny (a few dozen nodes), so we run the whole simulation to
 * convergence inside a `useMemo` and return positioned nodes immediately —
 * rather than the old async `forceSimulation().on('tick', setState)` approach.
 * That async version could silently leave `simNodes` empty (the graph rendered
 * nothing) whenever the effect's restart cadence and the canvas ResizeObserver
 * fought each other — e.g. inside a CSS-columns masonry, where the observed
 * width jitters every frame. Synchronous layout can't have that failure mode:
 * if there are nodes, there are positions.
 *
 * Deps are a stable structure key (the set of node/edge ids), NOT the raw
 * arrays (new refs each render) and NOT width/height (which jitter under a
 * ResizeObserver). The layout centers at the current size; the widget's
 * fit-to-view re-centers, so a slightly stale center is harmless.
 */
export function useForceSimulation(
  nodes: EntityNode[],
  edges: EntityEdge[],
  width: number,
  height: number
): SimNode[] {
  const structureKey =
    nodes.map(n => n.id).join('|') + '::' + edges.map(e => e.id).join('|')

  return useMemo<SimNode[]>(() => {
    if (nodes.length === 0) return []

    const cx = width / 2
    const cy = height / 2

    // Deterministic ring seed (not Math.random) so repeated computes for the
    // same structure are identical — no flicker if width jitter forces a recompute.
    const simData: SimNode[] = nodes.map((n, i) => {
      const a = (i / nodes.length) * Math.PI * 2
      return {
        ...n,
        x: n.x ?? cx + Math.cos(a) * 70,
        y: n.y ?? cy + Math.sin(a) * 70,
      }
    })

    const nodeIndex = new Map(simData.map((n, i) => [n.id, i]))
    const linkData = edges
      .map(e => ({
        source: nodeIndex.get(e.source) ?? -1,
        target: nodeIndex.get(e.target) ?? -1,
      }))
      .filter(l => l.source >= 0 && l.target >= 0)

    const sim = forceSimulation(simData as any)
      .force('link', forceLink(linkData).distance(90).strength(0.4))
      .force('charge', forceManyBody().strength(-220))
      .force('center', forceCenter(cx, cy))
      .force('collision', forceCollide(28))
      .stop() // we drive ticks ourselves — no async timer

    for (let i = 0; i < TICKS; i++) sim.tick()

    return simData
    // width/height intentionally excluded — see doc comment.
  }, [structureKey]) // eslint-disable-line react-hooks/exhaustive-deps
}

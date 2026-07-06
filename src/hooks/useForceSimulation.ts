import { useEffect, useRef, useState } from 'react'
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

export function useForceSimulation(
  nodes: EntityNode[],
  edges: EntityEdge[],
  width: number,
  height: number
) {
  const [simNodes, setSimNodes] = useState<SimNode[]>([])
  const simulationRef = useRef<ReturnType<typeof forceSimulation> | null>(null)

  useEffect(() => {
    if (nodes.length === 0) {
      setSimNodes([])
      return
    }

    // Stop any previous simulation
    simulationRef.current?.stop()

    // Clone nodes to avoid mutating external state
    const simData: SimNode[] = nodes.map(n => ({
      ...n,
      x: n.x ?? width / 2 + (Math.random() - 0.5) * 40,
      y: n.y ?? height / 2 + (Math.random() - 0.5) * 40,
    }))

    // Map node ids to their array index for d3-force link resolution
    const nodeIndex = new Map(simData.map((n, i) => [n.id, i]))
    const linkData = edges
      .map(e => ({
        source: nodeIndex.get(e.source) ?? -1,
        target: nodeIndex.get(e.target) ?? -1,
        weight: e.weight,
      }))
      .filter(l => l.source >= 0 && l.target >= 0)

    const sim = forceSimulation(simData as any)
      .force('link', forceLink(linkData).distance(90).strength(0.4))
      .force('charge', forceManyBody().strength(-220))
      .force('center', forceCenter(width / 2, height / 2))
      .force('collision', forceCollide(28))
      .alphaDecay(0.025)
      .on('tick', () => {
        if (sim.alpha() < 0.15) {
          setSimNodes([...simData] as SimNode[])
        }
      })
      .on('end', () => {
        setSimNodes([...simData] as SimNode[])
      })

    simulationRef.current = sim

    return () => {
      sim.stop()
    }
    // Re-run ONLY when the graph structure changes — NOT on width/height.
    // The canvas size is measured via a ResizeObserver, which can jitter every
    // frame inside a CSS-columns masonry; restarting the sim on each jitter would
    // reset alpha before it ever converges, so `simNodes` would stay empty and the
    // graph would render nothing (while pinning the main thread). width/height are
    // still read at creation for initial centering; the widget's fit-to-view
    // re-centers the result, so a slightly stale center is harmless.
  }, [nodes.length, edges.length])  // eslint-disable-line react-hooks/exhaustive-deps

  return simNodes
}

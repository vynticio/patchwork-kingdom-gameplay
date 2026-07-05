import React, { useEffect, useRef, useState } from 'react'
import { SceneElement } from './SceneElement'
import { SpriteWalker } from './SpriteWalker'
import { SCENE_DATA } from './sceneData'

const FPS               = 30
const TOTAL_FRAMES      = 1200
const INTRO_FRAMES      = 125
const AMBIENT_LOOP_FRAMES = 1075
const MAX_PAN_RATIO     = 0.2   // design spec: 240px of drift at a 1200px-wide canvas → 240/1200

const BG_COLORS: Record<string, string> = {
  E_GILDED:        '#0d0600',
  E_PROGRESSIVE:   '#06090f',
  E_NEW_DEAL:      '#060a06',
  E_GREAT_SOCIETY: '#06060f',
  E_MANAGED_CARE:  '#03030a',
  E_ACA_ERA:       '#000508',
}

interface Props {
  eraId: string
  introMode?: boolean
}

export function computeCameraX(loopedFrame: number, loopFrames: number, sceneWidth: number): number {
  return (loopedFrame / loopFrames) * sceneWidth * MAX_PAN_RATIO
}

export function ParallaxScene({ eraId, introMode = false }: Props) {
  const [frame, setFrame] = useState(0)
  const [dims, setDims] = useState({ w: 800, h: 600 })
  const startTimeRef = useRef<number>()
  const containerRef = useRef<HTMLDivElement>(null)

  // Track actual container dimensions so pixel offsets are correct
  useEffect(() => {
    const obs = new ResizeObserver(entries => {
      const r = entries[0].contentRect
      if (r.width > 0 && r.height > 0) setDims({ w: r.width, h: r.height })
    })
    if (containerRef.current) obs.observe(containerRef.current)
    return () => obs.disconnect()
  }, [])

  // Drive frame counter — setInterval works in all environments (incl. backgrounded tabs)
  useEffect(() => {
    const tick = () => {
      const now = performance.now()
      if (!startTimeRef.current) startTimeRef.current = now
      setFrame(f => Math.floor(((now - startTimeRef.current!) / 1000) * FPS) % TOTAL_FRAMES)
    }
    tick()
    const id = setInterval(tick, 1000 / FPS)
    return () => clearInterval(id)
  }, [])

  const ambientFrame = introMode ? Math.max(0, frame - INTRO_FRAMES) : frame
  const loopedFrame  = ambientFrame % AMBIENT_LOOP_FRAMES
  const cameraX      = computeCameraX(loopedFrame, AMBIENT_LOOP_FRAMES, dims.w)

  const sceneData = SCENE_DATA[eraId]
  if (!sceneData) return null

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: BG_COLORS[eraId] ?? '#080808',
      }}
    >
      {sceneData.elements.map(el => (
        <SceneElement
          key={el.id}
          config={el}
          frame={frame}
          cameraX={cameraX}
          sceneWidth={dims.w}
          sceneHeight={dims.h}
          skipEntrance={!introMode}
        />
      ))}
      {sceneData.sprites.map(sp => (
        <SpriteWalker
          key={sp.id}
          config={sp}
          frame={frame}
          sceneWidth={dims.w}
          sceneHeight={dims.h}
        />
      ))}
    </div>
  )
}

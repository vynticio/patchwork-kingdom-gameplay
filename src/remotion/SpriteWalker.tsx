import React from 'react'
import type { SpriteWalkerConfig } from './SceneElement'

interface Props {
  config: SpriteWalkerConfig
  frame: number
  sceneWidth: number
  sceneHeight: number
}

export function SpriteWalker({ config, frame, sceneWidth, sceneHeight }: Props) {
  const { lane, walk, sheet } = config

  // Rendered dimensions — height is fixed by lane, width follows aspect ratio
  const elH = (lane.h / 100) * sceneHeight
  const aspect = sheet
    ? sheet.frameW / sheet.frameH
    : (config.fallbackAspect ?? 0.5)
  const elW = elH * aspect

  const fadeEdge   = walk.fadeEdgePx ?? 80
  const totalTravel = sceneWidth + elW

  // Deterministic X position from global frame — no internal state
  const startX   = (walk.startXPercent / 100) * sceneWidth
  const rawTravel = ((startX + frame * walk.speedPx) % totalTravel + totalTravel) % totalTravel
  const posX = walk.direction === 'right'
    ? rawTravel - elW
    : totalTravel - rawTravel - elW

  // Fade at both edges so the teleport wrap is invisible
  const fadeLeft  = Math.max(0, Math.min(1, posX / fadeEdge))
  const fadeRight = Math.max(0, Math.min(1, (sceneWidth - posX - elW) / fadeEdge))
  const opacity   = fadeLeft * fadeRight

  if (opacity <= 0.01) return null

  // Flip image to face the walking direction
  const flipX = walk.direction === 'left' ? -1 : 1

  // ── Sprite sheet content ───────────────────────────────────────────────────
  let content: React.ReactNode

  if (sheet) {
    // CSS sprite: full sheet rendered, offset left to show the correct frame
    const spriteFrame = Math.floor((frame * sheet.fps) / 30) % sheet.frames
    content = (
      <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
        <img
          src={sheet.pngPath}
          style={{
            position: 'absolute',
            height: '100%',
            width: `${sheet.frames * 100}%`,
            left: `${-spriteFrame * 100}%`,
            objectFit: 'fill',
            display: 'block',
          }}
          alt=""
        />
      </div>
    )
  } else {
    // SVG fallback — static silhouette, still walks horizontally
    content = (
      <svg
        width={elW}
        height={elH}
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block', overflow: 'visible' }}
      >
        {config.svgFallback(elW, elH)}
      </svg>
    )
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: posX,
        top: (lane.y / 100) * sceneHeight,
        width: elW,
        height: elH,
        zIndex: lane.zIndex,
        opacity,
        // Flip the whole sprite to face the walking direction
        transform: `scaleX(${flipX})`,
        transformOrigin: 'center center',
        pointerEvents: 'none',
      }}
    >
      {content}
    </div>
  )
}

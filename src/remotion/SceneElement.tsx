import React from 'react'

export type EntranceType = 'slide-top' | 'slide-bottom' | 'slide-left' | 'slide-right' | 'fade'
export type IdleType = 'parallax' | 'float' | 'sway' | 'none'

// ─── Sprite walker types ──────────────────────────────────────────────────────

export interface SpriteSheetConfig {
  pngPath: string   // sprite sheet: N frames side-by-side horizontally
  frames: number    // total frames in walk cycle
  fps: number       // animation playback speed (e.g. 8)
  frameW: number    // pixel width of one frame in the source sheet
  frameH: number    // pixel height of the source sheet
}

export interface SpriteWalkerConfig {
  id: string
  label: string
  artPrompt: string
  /** When provided, renders animated sprite sheet. Otherwise falls back to svgFallback (static). */
  sheet?: SpriteSheetConfig
  /** Width ÷ height ratio for the SVG fallback (default 0.5) */
  fallbackAspect?: number
  svgFallback: (w: number, h: number) => React.ReactNode
  lane: {
    y: number       // % of scene height — top of rendered sprite
    h: number       // % of scene height — rendered height (controls depth scale)
    zIndex: number
  }
  walk: {
    direction: 'left' | 'right'
    speedPx: number          // px/frame at reference 1920px width
    startXPercent: number    // initial X as % of scene width — staggers sprites
    fadeEdgePx?: number      // px from edge where fade begins (default 80)
  }
}

// ─── Static parallax element types ───────────────────────────────────────────

export interface SceneElementConfig {
  id: string
  label: string
  artPrompt: string
  pngPath?: string
  layout: {
    x: number     // % of scene width — can be negative for wide parallax elements
    y: number     // % of scene height
    w: number     // % of scene width — can exceed 100 for parallax overflow
    h: number     // % of scene height
    zIndex: number
  }
  entrance: {
    type: EntranceType
    startFrame: number
    durationFrames: number
  }
  idle?: {
    type: IdleType
    speed?: number      // parallax multiplier, or oscillation rate
    amplitude?: number  // px — for float/sway
    phase?: number      // 0–1 timing offset so elements don't sync
  }
  svgFallback: (w: number, h: number) => React.ReactNode
  /** Defaults to 'fill' (today's behavior — correct for tiled engraving PNGs).
   *  Use 'cover' for photographic panoramic plates so they crop instead of stretch.
   *  Use 'contain' for standalone static-object layers (e.g. a worker group photo)
   *  so the asset's own aspect ratio is preserved within its layout box. */
  imageFit?: 'fill' | 'cover' | 'contain'
  /** CSS object-position, meaningful when imageFit is 'cover' or 'contain'. Defaults to 'center'. */
  imagePosition?: string
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function entranceT(frame: number, startFrame: number, durationFrames: number): number {
  const raw = (frame - startFrame) / durationFrames
  return easeOutCubic(Math.min(Math.max(raw, 0), 1))
}

interface Props {
  config: SceneElementConfig
  frame: number
  cameraX: number
  sceneWidth: number
  sceneHeight: number
  skipEntrance?: boolean
}

export function SceneElement({ config, frame, cameraX, sceneWidth, sceneHeight, skipEntrance }: Props) {
  const { layout, entrance, idle } = config

  const elW    = (layout.w / 100) * sceneWidth
  const elH    = (layout.h / 100) * sceneHeight
  const elLeft = (layout.x / 100) * sceneWidth
  const elTop  = (layout.y / 100) * sceneHeight

  const t = skipEntrance ? 1 : entranceT(frame, entrance.startFrame, entrance.durationFrames)

  let offsetX = 0
  let offsetY = 0
  let opacity = 1

  switch (entrance.type) {
    case 'slide-top':
      offsetY = (t - 1) * (elTop + elH)
      break
    case 'slide-bottom':
      offsetY = (1 - t) * (sceneHeight - elTop)
      break
    case 'slide-left':
      offsetX = (t - 1) * (elLeft + elW)
      break
    case 'slide-right':
      offsetX = (1 - t) * (sceneWidth - elLeft)
      break
    case 'fade':
      opacity = t
      break
  }

  const entranceEnd = entrance.startFrame + entrance.durationFrames
  const isAssembled = skipEntrance || frame >= entranceEnd
  if (isAssembled && idle && idle.type !== 'none') {
    const ph = (idle.phase ?? 0) * Math.PI * 2
    switch (idle.type) {
      case 'parallax':
        offsetX += -cameraX * (idle.speed ?? 0.3)
        break
      case 'float':
        offsetY += Math.sin(frame * (idle.speed ?? 0.025) + ph) * (idle.amplitude ?? 3)
        break
      case 'sway':
        offsetX += Math.sin(frame * (idle.speed ?? 0.02) + ph) * (idle.amplitude ?? 4)
        break
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: elLeft,
        top: elTop,
        width: elW,
        height: elH,
        zIndex: layout.zIndex,
        transform: `translate(${offsetX}px, ${offsetY}px)`,
        opacity,
        overflow: 'visible',
        pointerEvents: 'none',
      }}
    >
      {config.pngPath ? (
        <img
          src={config.pngPath}
          style={{
            width: '100%',
            height: '100%',
            objectFit: config.imageFit ?? 'fill',
            objectPosition: config.imagePosition ?? 'center',
            display: 'block',
          }}
          alt=""
        />
      ) : (
        <svg
          width={elW}
          height={elH}
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block' }}
        >
          {config.svgFallback(elW, elH)}
        </svg>
      )}
    </div>
  )
}

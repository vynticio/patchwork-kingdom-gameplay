import React from 'react'
import type { SceneElementConfig, SpriteWalkerConfig } from '../SceneElement'

// ─── SVG fallback helpers ────────────────────────────────────────────────────

function Sky(w: number, h: number): React.ReactNode {
  return (
    <>
      <defs>
        <linearGradient id="eg_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#060200" />
          <stop offset="55%"  stopColor="#1a0a02" />
          <stop offset="100%" stopColor="#3a1e08" />
        </linearGradient>
        <radialGradient id="eg_glow" cx="50%" cy="100%" r="55%">
          <stop offset="0%"   stopColor="#7c3a00" stopOpacity={0.75} />
          <stop offset="100%" stopColor="#7c3a00" stopOpacity={0}    />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill="url(#eg_sky)" />
      <rect x={0} y={0} width={w} height={h} fill="url(#eg_glow)" />
      {[
        { rx: 0.08, ry: 0.32, rw: 0.09, rh: 0.11, op: 0.50 },
        { rx: 0.21, ry: 0.22, rw: 0.12, rh: 0.14, op: 0.42 },
        { rx: 0.38, ry: 0.38, rw: 0.10, rh: 0.10, op: 0.48 },
        { rx: 0.55, ry: 0.26, rw: 0.13, rh: 0.12, op: 0.38 },
        { rx: 0.70, ry: 0.34, rw: 0.11, rh: 0.09, op: 0.45 },
        { rx: 0.85, ry: 0.20, rw: 0.09, rh: 0.13, op: 0.40 },
      ].map((s, i) => (
        <ellipse key={i} cx={s.rx * w} cy={s.ry * h}
          rx={s.rw * w} ry={s.rh * h} fill="#2a1508" opacity={s.op} />
      ))}
    </>
  )
}

const FAR_SPECS: [number, number, number][] = [
  [0.010, 0.044, 0.68], [0.062, 0.032, 0.52], [0.102, 0.052, 0.74],
  [0.165, 0.038, 0.60], [0.212, 0.058, 0.80], [0.282, 0.033, 0.55],
  [0.324, 0.048, 0.66], [0.382, 0.038, 0.58], [0.430, 0.054, 0.76],
  [0.496, 0.032, 0.50], [0.538, 0.044, 0.68], [0.592, 0.048, 0.63],
  [0.650, 0.054, 0.77], [0.716, 0.038, 0.56], [0.764, 0.050, 0.71],
  [0.826, 0.033, 0.54], [0.868, 0.052, 0.73], [0.933, 0.040, 0.60],
]
const FAR_COLORS = ['#1a0d06', '#1f1008', '#150b04', '#120903']

function FactoriesFar(w: number, h: number): React.ReactNode {
  const gY = h
  return (
    <>
      {FAR_SPECS.map(([rx, rw, rh], i) => {
        const bx = rx * w, bw = rw * w, bh = rh * h
        const c = FAR_COLORS[i % FAR_COLORS.length]
        const stX = bx + bw * 0.62
        const stH = Math.max(20, h * 0.06)
        return (
          <React.Fragment key={i}>
            <rect x={bx} y={gY - bh} width={bw} height={bh} fill={c} />
            {i % 3 !== 1 && (
              <>
                <rect x={stX} y={gY - bh - stH} width={7} height={stH} fill={c} />
                <ellipse cx={stX + 3.5} cy={gY - bh - stH - h * 0.025}
                  rx={h * 0.022} ry={h * 0.018} fill="#2a1508" opacity={0.45} />
                <ellipse cx={stX + 8} cy={gY - bh - stH - h * 0.052}
                  rx={h * 0.030} ry={h * 0.023} fill="#2a1508" opacity={0.28} />
              </>
            )}
          </React.Fragment>
        )
      })}
    </>
  )
}

const MID_SPECS: [number, number, number][] = [
  [0.010, 0.058, 0.72], [0.078, 0.044, 0.58], [0.132, 0.068, 0.78],
  [0.212, 0.050, 0.64], [0.274, 0.072, 0.82], [0.360, 0.042, 0.60],
  [0.414, 0.062, 0.74], [0.490, 0.048, 0.62], [0.552, 0.070, 0.80],
  [0.636, 0.044, 0.58], [0.692, 0.060, 0.72], [0.766, 0.052, 0.66],
  [0.832, 0.068, 0.78], [0.914, 0.048, 0.60], [0.968, 0.026, 0.52],
]
const MID_COLORS = ['#2a1308', '#301508', '#251005', '#1e0f06']

function FactoriesMid(w: number, h: number): React.ReactNode {
  const gY = h
  return (
    <>
      {MID_SPECS.map(([rx, rw, rh], i) => {
        const bx = rx * w, bw = rw * w, bh = rh * h
        const c = MID_COLORS[i % MID_COLORS.length]
        const stX = bx + bw * 0.6
        const stH = Math.max(24, h * 0.08)
        const winW = Math.max(6, bw * 0.14), winH = Math.max(8, bh * 0.08)
        const winGapX = bw * 0.22, winGapY = bh * 0.14
        const windows: React.ReactNode[] = []
        for (let row = 1; row * winGapY < bh * 0.8; row++) {
          for (let col = 0; (col + 0.5) * winGapX < bw * 0.85; col++) {
            windows.push(
              <rect key={`${row}-${col}`}
                x={bx + bw * 0.08 + col * winGapX} y={gY - bh + row * winGapY}
                width={winW} height={winH} fill="#3a1a08" opacity={0.5} />
            )
          }
        }
        return (
          <React.Fragment key={i}>
            <rect x={bx} y={gY - bh} width={bw} height={bh} fill={c} />
            {windows}
            {i % 2 === 0 && (
              <>
                <rect x={stX} y={gY - bh - stH} width={8} height={stH} fill={c} />
                <ellipse cx={stX + 4} cy={gY - bh - stH - h * 0.035}
                  rx={h * 0.028} ry={h * 0.022} fill="#2a1508" opacity={0.5} />
              </>
            )}
          </React.Fragment>
        )
      })}
    </>
  )
}

// Cobblestone texture — shared by both sidewalks
function Cobblestone(w: number, h: number, baseColor = '#1a0d06'): React.ReactNode {
  const stones: React.ReactNode[] = []
  stones.push(<rect key="base" x={0} y={0} width={w} height={h} fill={baseColor} />)
  const sW = 28, sH = 12, gapX = 4, gapY = 3
  const rows = Math.ceil(h / (sH + gapY)) + 1
  for (let row = 0; row < rows; row++) {
    const offsetX = (row % 2) * ((sW + gapX) / 2)
    const cols = Math.ceil(w / (sW + gapX)) + 2
    for (let col = -1; col < cols; col++) {
      stones.push(
        <rect key={`${row}-${col}`}
          x={col * (sW + gapX) - offsetX} y={row * (sH + gapY) + 4}
          width={sW} height={sH} rx={1.5}
          fill="#1f0f07" stroke="#150a04" strokeWidth={0.5} opacity={0.78} />
      )
    }
  }
  return <>{stones}</>
}

// Road: worn dirt/compacted earth with wheel ruts
function Road(w: number, h: number): React.ReactNode {
  return (
    <>
      <rect x={0} y={0} width={w} height={h} fill="#120a04" />
      {/* Wheel ruts — two parallel tracks */}
      {[0.32, 0.62].map((ry, i) => (
        <React.Fragment key={i}>
          <rect x={0} y={h * ry - 3} width={w} height={6} fill="#0d0702" opacity={0.7} />
          <rect x={0} y={h * ry - 1} width={w} height={2} fill="#090503" opacity={0.5} />
        </React.Fragment>
      ))}
      {/* Scattered pebbles */}
      {[0.08, 0.19, 0.33, 0.47, 0.58, 0.72, 0.85, 0.94].map((rx, i) => (
        <ellipse key={i} cx={rx * w} cy={h * (0.2 + (i % 3) * 0.28)}
          rx={4} ry={2.5} fill="#1a0d05" opacity={0.5} />
      ))}
    </>
  )
}

// Ground: darkest foreground curb strip
function Ground(w: number, h: number): React.ReactNode {
  return (
    <>
      <rect x={0} y={0} width={w} height={h} fill="#0d0702" />
      {/* Curb edge highlight */}
      <rect x={0} y={0} width={w} height={3} fill="#1a0d06" opacity={0.8} />
      {/* Dark gutter shadow at bottom */}
      <rect x={0} y={h - 6} width={w} height={6} fill="#080400" />
      {/* Stone texture */}
      {[0.05, 0.18, 0.32, 0.46, 0.60, 0.74, 0.88].map((rx, i) => (
        <rect key={i} x={rx * w} y={h * 0.25} width={w * 0.10} height={h * 0.5}
          rx={1} fill="#100804" stroke="#090502" strokeWidth={0.5} opacity={0.6} />
      ))}
    </>
  )
}

function HorseCart(w: number, h: number): React.ReactNode {
  const horseBodyX = w * 0.04, horseBodyY = h * 0.28
  const horseBodyW = w * 0.36, horseBodyH = h * 0.30
  const headR = h * 0.12
  const cartX = w * 0.44, cartY = h * 0.26
  const cartW = w * 0.52, cartH = h * 0.34
  const wR = h * 0.20, wY = cartY + cartH + wR * 0.35
  const col = '#1a0a04'
  const spokeAngles = [0, 45, 90, 135].map(d => d * Math.PI / 180)
  const wheelCenters = [cartX + cartW * 0.22, cartX + cartW * 0.78]
  return (
    <>
      <rect x={cartX} y={cartY} width={cartW} height={cartH} rx={2} fill={col} />
      {[0.25, 0.5, 0.75].map((ry, i) => (
        <line key={i} x1={cartX} y1={cartY + cartH * ry} x2={cartX + cartW} y2={cartY + cartH * ry}
          stroke="#0f0602" strokeWidth={1.5} opacity={0.5} />
      ))}
      {wheelCenters.map((cx, wi) => (
        <React.Fragment key={wi}>
          <circle cx={cx} cy={wY} r={wR} fill="none" stroke={col} strokeWidth={3} />
          <circle cx={cx} cy={wY} r={wR * 0.15} fill={col} />
          {spokeAngles.map((a, si) => (
            <line key={si}
              x1={cx - Math.cos(a) * wR * 0.88} y1={wY - Math.sin(a) * wR * 0.88}
              x2={cx + Math.cos(a) * wR * 0.88} y2={wY + Math.sin(a) * wR * 0.88}
              stroke={col} strokeWidth={1.5} />
          ))}
        </React.Fragment>
      ))}
      <ellipse cx={horseBodyX + horseBodyW / 2} cy={horseBodyY + horseBodyH / 2}
        rx={horseBodyW / 2} ry={horseBodyH / 2} fill={col} />
      <rect x={horseBodyX + horseBodyW * 0.04} y={horseBodyY - horseBodyH * 0.3}
        width={horseBodyW * 0.18} height={horseBodyH * 0.42} rx={4} fill={col} />
      <ellipse cx={horseBodyX + horseBodyW * 0.06} cy={horseBodyY - horseBodyH * 0.28}
        rx={headR * 0.7} ry={headR} fill={col} />
      {[0.18, 0.35, 0.62, 0.80].map((lx, i) => (
        <rect key={i} x={horseBodyX + horseBodyW * lx - 3} y={horseBodyY + horseBodyH * 0.82}
          width={5} height={h * 0.28} fill={col} />
      ))}
      <line x1={horseBodyX + horseBodyW * 0.08} y1={horseBodyY - horseBodyH * 0.1}
        x2={cartX} y2={cartY + cartH * 0.4} stroke={col} strokeWidth={2} />
      <line x1={horseBodyX + horseBodyW * 0.08} y1={horseBodyY + horseBodyH * 0.2}
        x2={cartX} y2={cartY + cartH * 0.6} stroke={col} strokeWidth={2} />
    </>
  )
}

// Single worker figure for sprite fallback — fills the given w×h box
function WorkerFigure(w: number, h: number): React.ReactNode {
  const cx = w / 2
  const figH = h * 0.90
  const headR  = figH * 0.11
  const bodyW  = figH * 0.28
  const bodyH  = figH * 0.42
  const legH   = figH * 0.26
  const gY     = h * 0.96
  const bodyY  = gY - legH - bodyH
  const hatBrimW = bodyW * 1.3
  const col = '#1a0a04'
  return (
    <g>
      {/* Legs — slightly apart for mid-stride feel */}
      <rect x={cx - bodyW * 0.30} y={bodyY + bodyH} width={bodyW * 0.28} height={legH} rx={2} fill={col} />
      <rect x={cx + bodyW * 0.04} y={bodyY + bodyH + legH * 0.08} width={bodyW * 0.28} height={legH * 0.92} rx={2} fill={col} />
      {/* Body / coat */}
      <rect x={cx - bodyW / 2} y={bodyY} width={bodyW} height={bodyH} rx={3} fill={col} />
      {/* Head */}
      <circle cx={cx} cy={bodyY - headR * 0.9} r={headR} fill={col} />
      {/* Hat brim */}
      <rect x={cx - hatBrimW / 2} y={bodyY - headR * 1.65} width={hatBrimW} height={headR * 0.4} fill={col} />
      {/* Hat crown */}
      <rect x={cx - bodyW * 0.26} y={bodyY - headR * 1.65 - headR * 1.5}
        width={bodyW * 0.52} height={headR * 1.55} fill={col} />
    </g>
  )
}

// ─── Static scene elements ────────────────────────────────────────────────────

export const E_GILDED_ELEMENTS: SceneElementConfig[] = [
  {
    id: 'sky',
    pngPath: '/assets/cinematic/e_gilded/sky.png',
    label: 'Coal-smoke sky',
    artPrompt: 'Panoramic industrial sky circa 1880 America, heavy coal smoke, dark amber-orange furnace glow at horizon, layered grey-brown smog clouds, near-black at zenith fading to dark amber, steel engraving style, 3840×1080px opaque background',
    layout: { x: 0, y: 0, w: 100, h: 65, zIndex: 0 },
    entrance: { type: 'slide-top', startFrame: 0, durationFrames: 40 },
    svgFallback: Sky,
  },
  {
    id: 'factories_far',
    pngPath: '/assets/cinematic/e_gilded/factories_far.png',
    label: 'Far factory district',
    artPrompt: 'Distant Gilded Age factory silhouettes, dark near-black against smoggy amber sky, steel engraving style, transparent PNG, 3840×702px',
    layout: { x: -50, y: 8, w: 200, h: 65, zIndex: 1 },
    entrance: { type: 'slide-bottom', startFrame: 10, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.2 },
    svgFallback: FactoriesFar,
  },
  {
    id: 'factories_mid',
    pngPath: '/assets/cinematic/e_gilded/factories_mid.png',
    label: 'Mid-ground factory facades',
    artPrompt: 'Mid-ground Gilded Age factory facades, brick detail, arched windows, iron fire escapes, dark brown-black silhouettes, steel engraving style, transparent PNG, 4224×594px',
    layout: { x: -60, y: 28, w: 220, h: 55, zIndex: 2 },
    entrance: { type: 'slide-bottom', startFrame: 20, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.5 },
    svgFallback: FactoriesMid,
  },
  // ── Street zone: sidewalk | road | sidewalk ──────────────────────────────
  {
    id: 'sidewalk_left',
    label: 'Left sidewalk',
    artPrompt: 'Dark cobblestone sidewalk strip, 1880s American city, worn grey-brown stones, steel engraving style, transparent PNG, 288×346px',
    layout: { x: 0, y: 63, w: 15, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => Cobblestone(w, h, '#1a0d06'),
  },
  {
    id: 'road',
    label: 'Road center',
    artPrompt: 'Worn dirt road 1880s American city, compacted earth with wheel ruts, dark tones, steel engraving style, transparent PNG, 1344×346px',
    layout: { x: 15, y: 63, w: 70, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: Road,
  },
  {
    id: 'sidewalk_right',
    label: 'Right sidewalk',
    artPrompt: 'Dark cobblestone sidewalk strip, 1880s American city, worn grey-brown stones, steel engraving style, transparent PNG, 288×346px',
    layout: { x: 85, y: 63, w: 15, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => Cobblestone(w, h, '#1a0d06'),
  },
  {
    id: 'ground',
    label: 'Foreground curb',
    artPrompt: 'Dark foreground curb strip, 1880s American city, darkest stones closest to camera, steel engraving style, transparent PNG, 1920×216px',
    layout: { x: 0, y: 83, w: 100, h: 17, zIndex: 7 },
    entrance: { type: 'slide-bottom', startFrame: 2, durationFrames: 30 },
    svgFallback: Ground,
  },
  // ── Era object: horse cart on the road ───────────────────────────────────
  {
    id: 'horse_cart',
    pngPath: '/assets/cinematic/e_gilded/horse_cart.png',
    label: 'Horse-drawn delivery cart',
    artPrompt: 'Side-view horse-drawn delivery cart 1880s, one horse pulling wooden box cart with spoked wheels, dark silhouette, steel engraving style, transparent PNG, 346×216px',
    layout: { x: 28, y: 60, w: 22, h: 24, zIndex: 5 },
    entrance: { type: 'slide-right', startFrame: 60, durationFrames: 45 },
    idle: { type: 'parallax', speed: 0.8 },
    svgFallback: HorseCart,
  },
]

// ─── Sprite walkers ───────────────────────────────────────────────────────────
// Five independent worker sprites across three depth lanes.
// sheet.pngPath points to the sprite sheet — add it once generated.
// Until then, WorkerFigure SVG renders as a static walking silhouette.

export const E_GILDED_SPRITES: SpriteWalkerConfig[] = [
  // Far lane (y=64, h=9) — small, slow
  {
    id: 'worker_far_1',
    label: 'Far worker A',
    artPrompt: 'Victorian factory worker walk cycle sprite sheet, 8 frames horizontal, dark silhouette top hat and long coat, 512×128px, transparent background, steel engraving style',
    fallbackAspect: 0.45,
    svgFallback: WorkerFigure,
    lane: { y: 64, h: 9, zIndex: 4 },
    walk: { direction: 'right', speedPx: 0.55, startXPercent: 10, fadeEdgePx: 60 },
  },
  {
    id: 'worker_far_2',
    label: 'Far worker B',
    artPrompt: 'Victorian factory worker walk cycle sprite sheet, 8 frames horizontal, dark silhouette top hat and long coat, 512×128px, transparent background, steel engraving style',
    fallbackAspect: 0.45,
    svgFallback: WorkerFigure,
    lane: { y: 64, h: 9, zIndex: 4 },
    walk: { direction: 'left', speedPx: 0.45, startXPercent: 68, fadeEdgePx: 60 },
  },
  // Mid lane (y=68, h=13) — medium size and speed
  {
    id: 'worker_mid_1',
    label: 'Mid worker A',
    artPrompt: 'Victorian factory worker walk cycle sprite sheet, 8 frames horizontal, dark silhouette top hat and long coat, 512×160px, transparent background, steel engraving style',
    fallbackAspect: 0.45,
    svgFallback: WorkerFigure,
    lane: { y: 68, h: 13, zIndex: 5 },
    walk: { direction: 'right', speedPx: 1.1, startXPercent: 38, fadeEdgePx: 70 },
  },
  {
    id: 'worker_mid_2',
    label: 'Mid worker B',
    artPrompt: 'Victorian factory worker walk cycle sprite sheet, 8 frames horizontal, dark silhouette top hat and long coat, 512×160px, transparent background, steel engraving style',
    fallbackAspect: 0.45,
    svgFallback: WorkerFigure,
    lane: { y: 68, h: 13, zIndex: 5 },
    walk: { direction: 'left', speedPx: 0.9, startXPercent: 82, fadeEdgePx: 70 },
  },
  // Near lane (y=73, h=17) — largest, fastest, most prominent
  {
    id: 'worker_near_1',
    label: 'Near worker',
    artPrompt: 'Victorian factory worker walk cycle sprite sheet, 8 frames horizontal, dark silhouette top hat and long coat, 512×192px, transparent background, steel engraving style',
    fallbackAspect: 0.45,
    svgFallback: WorkerFigure,
    lane: { y: 73, h: 17, zIndex: 6 },
    walk: { direction: 'right', speedPx: 1.9, startXPercent: 5, fadeEdgePx: 80 },
  },
]

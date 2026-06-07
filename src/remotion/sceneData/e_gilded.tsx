import React from 'react'
import type { SceneElementConfig } from '../SceneElement'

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
      {/* Smoke cloud layers */}
      {[
        { rx: 0.08, ry: 0.32, rw: 0.09, rh: 0.11, op: 0.50 },
        { rx: 0.21, ry: 0.22, rw: 0.12, rh: 0.14, op: 0.42 },
        { rx: 0.38, ry: 0.38, rw: 0.10, rh: 0.10, op: 0.48 },
        { rx: 0.55, ry: 0.26, rw: 0.13, rh: 0.12, op: 0.38 },
        { rx: 0.70, ry: 0.34, rw: 0.11, rh: 0.09, op: 0.45 },
        { rx: 0.85, ry: 0.20, rw: 0.09, rh: 0.13, op: 0.40 },
      ].map((s, i) => (
        <ellipse
          key={i}
          cx={s.rx * w} cy={s.ry * h}
          rx={s.rw * w} ry={s.rh * h}
          fill="#2a1508" opacity={s.op}
        />
      ))}
    </>
  )
}

// Building spec: [relativeX, relativeWidth, relativeHeight]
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
        const bx = rx * w
        const bw = rw * w
        const bh = rh * h
        const c  = FAR_COLORS[i % FAR_COLORS.length]
        const stX = bx + bw * 0.62
        const stH = Math.max(20, h * 0.06)
        return (
          <React.Fragment key={i}>
            <rect x={bx} y={gY - bh} width={bw} height={bh} fill={c} />
            {i % 3 !== 1 && (
              <>
                {/* Smokestack */}
                <rect x={stX} y={gY - bh - stH} width={7} height={stH} fill={c} />
                {/* Smoke puffs */}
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
        const bx = rx * w
        const bw = rw * w
        const bh = rh * h
        const c  = MID_COLORS[i % MID_COLORS.length]
        const stX = bx + bw * 0.6
        const stH = Math.max(24, h * 0.08)
        // Window grid
        const winW = Math.max(6, bw * 0.14)
        const winH = Math.max(8, bh * 0.08)
        const winGapX = bw * 0.22
        const winGapY = bh * 0.14
        const windows: React.ReactNode[] = []
        for (let row = 1; row * winGapY < bh * 0.8; row++) {
          for (let col = 0; (col + 0.5) * winGapX < bw * 0.85; col++) {
            windows.push(
              <rect
                key={`${row}-${col}`}
                x={bx + bw * 0.08 + col * winGapX}
                y={gY - bh + row * winGapY}
                width={winW} height={winH}
                fill="#3a1a08" opacity={0.5}
              />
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

function Street(w: number, h: number): React.ReactNode {
  const stones: React.ReactNode[] = []
  stones.push(<rect key="base" x={0} y={0} width={w} height={h} fill="#1a0d06" />)
  const sW = 28, sH = 12, gapX = 4, gapY = 3
  const rows = Math.ceil(h / (sH + gapY)) + 1
  for (let row = 0; row < rows; row++) {
    const offsetX = (row % 2) * ((sW + gapX) / 2)
    const cols = Math.ceil(w / (sW + gapX)) + 2
    for (let col = -1; col < cols; col++) {
      stones.push(
        <rect
          key={`${row}-${col}`}
          x={col * (sW + gapX) - offsetX}
          y={row * (sH + gapY) + 4}
          width={sW} height={sH} rx={1.5}
          fill="#1f0f07" stroke="#150a04" strokeWidth={0.5} opacity={0.78}
        />
      )
    }
  }
  return <>{stones}</>
}

function HorseCart(w: number, h: number): React.ReactNode {
  // horse on left, cart on right
  const horseBodyX  = w * 0.04
  const horseBodyY  = h * 0.28
  const horseBodyW  = w * 0.36
  const horseBodyH  = h * 0.30
  const headR       = h * 0.12

  const cartX  = w * 0.44
  const cartY  = h * 0.26
  const cartW  = w * 0.52
  const cartH  = h * 0.34
  const wR     = h * 0.20
  const wY     = cartY + cartH + wR * 0.35

  const col = '#1a0a04'

  // Spoke angles
  const spokeAngles = [0, 45, 90, 135].map(d => d * Math.PI / 180)
  const wheelCenters = [cartX + cartW * 0.22, cartX + cartW * 0.78]

  return (
    <>
      {/* Cart body */}
      <rect x={cartX} y={cartY} width={cartW} height={cartH} rx={2} fill={col} />
      {/* Cart planks */}
      {[0.25, 0.5, 0.75].map((ry, i) => (
        <line key={i}
          x1={cartX} y1={cartY + cartH * ry}
          x2={cartX + cartW} y2={cartY + cartH * ry}
          stroke="#0f0602" strokeWidth={1.5} opacity={0.5}
        />
      ))}
      {/* Wheels */}
      {wheelCenters.map((cx, wi) => (
        <React.Fragment key={wi}>
          <circle cx={cx} cy={wY} r={wR} fill="none" stroke={col} strokeWidth={3} />
          <circle cx={cx} cy={wY} r={wR * 0.15} fill={col} />
          {spokeAngles.map((a, si) => (
            <line key={si}
              x1={cx - Math.cos(a) * wR * 0.88} y1={wY - Math.sin(a) * wR * 0.88}
              x2={cx + Math.cos(a) * wR * 0.88} y2={wY + Math.sin(a) * wR * 0.88}
              stroke={col} strokeWidth={1.5}
            />
          ))}
        </React.Fragment>
      ))}
      {/* Horse body */}
      <ellipse
        cx={horseBodyX + horseBodyW / 2} cy={horseBodyY + horseBodyH / 2}
        rx={horseBodyW / 2} ry={horseBodyH / 2}
        fill={col}
      />
      {/* Neck */}
      <rect x={horseBodyX + horseBodyW * 0.04} y={horseBodyY - horseBodyH * 0.3}
        width={horseBodyW * 0.18} height={horseBodyH * 0.42} rx={4} fill={col} />
      {/* Head */}
      <ellipse
        cx={horseBodyX + horseBodyW * 0.06}
        cy={horseBodyY - horseBodyH * 0.28}
        rx={headR * 0.7} ry={headR}
        fill={col}
      />
      {/* Legs */}
      {[0.18, 0.35, 0.62, 0.80].map((lx, i) => (
        <rect key={i}
          x={horseBodyX + horseBodyW * lx - 3}
          y={horseBodyY + horseBodyH * 0.82}
          width={5} height={h * 0.28}
          fill={col}
        />
      ))}
      {/* Reins */}
      <line
        x1={horseBodyX + horseBodyW * 0.08} y1={horseBodyY - horseBodyH * 0.1}
        x2={cartX} y2={cartY + cartH * 0.4}
        stroke={col} strokeWidth={2}
      />
      <line
        x1={horseBodyX + horseBodyW * 0.08} y1={horseBodyY + horseBodyH * 0.2}
        x2={cartX} y2={cartY + cartH * 0.6}
        stroke={col} strokeWidth={2}
      />
    </>
  )
}

const WORKER_SPECS = [
  { rx: 0.07, scale: 1.00, ph: 0.0 },
  { rx: 0.22, scale: 0.93, ph: 0.3 },
  { rx: 0.40, scale: 1.06, ph: 0.6 },
  { rx: 0.60, scale: 0.96, ph: 0.2 },
  { rx: 0.78, scale: 1.03, ph: 0.8 },
]

function Workers(w: number, h: number): React.ReactNode {
  const gY = h
  return (
    <>
      {WORKER_SPECS.map(({ rx, scale }, i) => {
        const cx   = rx * w
        const figH = h * 0.88 * scale
        const headR  = figH * 0.12
        const bodyW  = figH * 0.26
        const bodyH  = figH * 0.52
        const bodyY  = gY - bodyH - headR * 1.9
        const hatBrimW = bodyW * 1.25

        return (
          <g key={i}>
            {/* Body */}
            <rect x={cx - bodyW / 2} y={bodyY} width={bodyW} height={bodyH} rx={2} fill="#1a0a04" />
            {/* Head */}
            <circle cx={cx} cy={bodyY - headR * 0.8} r={headR} fill="#1a0a04" />
            {/* Top hat brim */}
            <rect
              x={cx - hatBrimW / 2} y={bodyY - headR * 1.6}
              width={hatBrimW} height={headR * 0.45}
              fill="#1a0a04"
            />
            {/* Top hat crown */}
            <rect
              x={cx - bodyW * 0.28} y={bodyY - headR * 1.6 - headR * 1.4}
              width={bodyW * 0.56} height={headR * 1.45}
              fill="#1a0a04"
            />
          </g>
        )
      })}
    </>
  )
}

// ─── Scene element definitions ───────────────────────────────────────────────

export const E_GILDED_ELEMENTS: SceneElementConfig[] = [
  {
    id: 'sky',
    pngPath: '/assets/cinematic/e_gilded/sky.png',
    label: 'Coal-smoke sky',
    artPrompt:
      'Panoramic industrial sky circa 1880 America, heavy coal and factory smoke filling the air, dark amber-orange furnace glow at the horizon, layered grey-brown smog clouds, near-black at zenith fading to dark amber at the horizon line, no ground features visible, steel engraving illustration style with amber and sepia highlights, cinematic widescreen panorama, 5760×1080 pixels, opaque background',
    layout: { x: 0, y: 0, w: 100, h: 65, zIndex: 0 },
    entrance: { type: 'slide-top', startFrame: 0, durationFrames: 40 },
    svgFallback: Sky,
  },
  {
    id: 'factories_far',
    pngPath: '/assets/cinematic/e_gilded/factories_far.png',
    label: 'Far factory district',
    artPrompt:
      'Distant row of Gilded Age brick factory silhouettes at dusk 1880s America, tall buildings with multiple smokestacks, smoke rising from chimneys, dark near-black silhouettes against smoggy amber sky, far background distance creating depth, steel engraving style, dark brown tones with amber smoke highlights, transparent background PNG, 5760×702 pixels',
    layout: { x: -50, y: 8, w: 200, h: 65, zIndex: 1 },
    entrance: { type: 'slide-bottom', startFrame: 10, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.2 },
    svgFallback: FactoriesFar,
  },
  {
    id: 'factories_mid',
    pngPath: '/assets/cinematic/e_gilded/factories_mid.png',
    label: 'Mid-ground factory facades',
    artPrompt:
      'Mid-ground row of Gilded Age factory facades 1880s American industrial street, closer view showing brick detail, arched windows in rows, iron fire escapes, thick smokestacks, dark brown-black silhouettes with amber window glow, steel engraving illustration style, transparent background PNG, 5760×594 pixels',
    layout: { x: -60, y: 28, w: 220, h: 55, zIndex: 2 },
    entrance: { type: 'slide-bottom', startFrame: 20, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.5 },
    svgFallback: FactoriesMid,
  },
  {
    id: 'street',
    pngPath: '/assets/cinematic/e_gilded/street.png',
    label: 'Cobblestone street',
    artPrompt:
      'Dark cobblestone street foreground 1880s American industrial city, worn grey-brown stone cobbles with mortar lines, slight amber reflective sheen from gas lamp glow, ground-level flat view, steel engraving style, monochrome dark tones with amber highlights, transparent background PNG, 1920×346 pixels',
    layout: { x: 0, y: 68, w: 100, h: 32, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: Street,
  },
  {
    id: 'horse_cart',
    pngPath: '/assets/cinematic/e_gilded/horse_cart.png',
    label: 'Horse-drawn delivery cart',
    artPrompt:
      'Side-view silhouette of horse-drawn delivery cart 1880s American city, one horse pulling a wooden box cart with large spoked wheels, dark brown-black silhouette, harness and cart details visible, Victorian era styling, steel engraving style, transparent background PNG, 346×216 pixels',
    layout: { x: 55, y: 62, w: 18, h: 20, zIndex: 5 },
    entrance: { type: 'slide-right', startFrame: 60, durationFrames: 45 },
    idle: { type: 'parallax', speed: 0.8 },
    svgFallback: HorseCart,
  },
  {
    id: 'workers',
    pngPath: '/assets/cinematic/e_gilded/workers.png',
    label: 'Street workers',
    artPrompt:
      'Five factory worker silhouettes on a Gilded Age sidewalk 1880s America, working-class men in Victorian dress including top hats and work coats, varied heights, dark brown-black silhouettes, side-profile and three-quarter view mix, steel engraving style, transparent background PNG, 1056×302 pixels',
    layout: { x: 8, y: 64, w: 55, h: 28, zIndex: 4 },
    entrance: { type: 'fade', startFrame: 90, durationFrames: 30 },
    idle: { type: 'float', amplitude: 2.5, speed: 0.022 },
    svgFallback: Workers,
  },
]

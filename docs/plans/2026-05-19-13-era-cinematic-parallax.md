# Era Cinematic Parallax Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the static gradient backdrop on the EraIntro cinematic splash with a Remotion-powered parallax street-level scene for each era — each with 4–5 SVG depth layers panning at different speeds.

**Architecture:** `@remotion/player` renders inline (no controls, autoPlay, loop, muted) as the full-screen background of the `cinematicDone === false` phase in `EraIntro.tsx`. The era title/tagline/tap-to-continue overlay sits on top via `position: absolute; z-index`. A master `EraComposition.tsx` receives `eraId` as an input prop and routes to a per-era SVG scene. Each scene is composed from reusable layer components (`SkyLayer`, `BuildingLayer`, `CrowdLayer`, `ForegroundLayer`) animated with `useCurrentFrame()` + `interpolate()`.

**Tech Stack:** React 18 + TypeScript + Tailwind + `remotion` + `@remotion/player` (no bundler changes needed — Remotion player renders inside React without a separate bundler)

---

### Task R-1: Install Remotion dependencies

**Files:**
- Modify: `package.json` (via bun add)

**Step 1: Install packages**

```bash
cd /Users/amitrahav/Documents/Claude/Projects/American\ Health\ Insurance\ archicture/patchwork-kingdom
bun add remotion @remotion/player
```

**Step 2: Verify install**

```bash
bun run build 2>&1 | head -20
```

Expected: Build succeeds (or only pre-existing errors). `remotion` and `@remotion/player` appear in `node_modules`.

**Step 3: Commit**

```bash
git add package.json bun.lock
git commit -m "feat: add remotion + @remotion/player dependencies"
```

---

### Task R-2: Create scene configuration

**Files:**
- Create: `src/remotion/sceneConfig.ts`

**Step 1: Write the scene config**

```typescript
// src/remotion/sceneConfig.ts

export interface LayerConfig {
  speed: number        // parallax multiplier (0 = static, 1 = full speed)
  yOffset?: number     // vertical position in SVG viewport (0–600)
}

export interface SceneConfig {
  eraId: string
  skyColor: string       // background gradient top
  groundColor: string    // background gradient bottom
  accentColor: string    // used for active glows
  totalFrames: number    // 1200 = 40s at 30fps
  layers: {
    sky: LayerConfig
    farBg: LayerConfig
    midGround: LayerConfig
    foreground: LayerConfig
  }
}

export const SCENE_CONFIGS: Record<string, SceneConfig> = {
  E_GILDED: {
    eraId: 'E_GILDED',
    skyColor: '#1a0a00',
    groundColor: '#2d1a0a',
    accentColor: '#f97316',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_PROGRESSIVE: {
    eraId: 'E_PROGRESSIVE',
    skyColor: '#0a0f1a',
    groundColor: '#1a2030',
    accentColor: '#60a5fa',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_NEW_DEAL: {
    eraId: 'E_NEW_DEAL',
    skyColor: '#0a0f0a',
    groundColor: '#1a2a1a',
    accentColor: '#4ade80',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_GREAT_SOCIETY: {
    eraId: 'E_GREAT_SOCIETY',
    skyColor: '#0a0a1a',
    groundColor: '#1a1a30',
    accentColor: '#a78bfa',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_MANAGED_CARE: {
    eraId: 'E_MANAGED_CARE',
    skyColor: '#050510',
    groundColor: '#0a0a20',
    accentColor: '#38bdf8',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
  E_ACA_ERA: {
    eraId: 'E_ACA_ERA',
    skyColor: '#00080a',
    groundColor: '#001015',
    accentColor: '#2dd4bf',
    totalFrames: 1200,
    layers: {
      sky:        { speed: 0.08 },
      farBg:      { speed: 0.2  },
      midGround:  { speed: 0.5  },
      foreground: { speed: 0.9  },
    },
  },
}
```

**Step 2: Commit**

```bash
git add src/remotion/sceneConfig.ts
git commit -m "feat(remotion): add per-era scene configuration"
```

---

### Task R-3: Build reusable SVG layer components

**Files:**
- Create: `src/remotion/layers/SkyLayer.tsx`
- Create: `src/remotion/layers/CloudLayer.tsx`
- Create: `src/remotion/layers/BuildingLayer.tsx`
- Create: `src/remotion/layers/CrowdLayer.tsx`
- Create: `src/remotion/layers/ForegroundLayer.tsx`
- Create: `src/remotion/layers/index.ts`

These components accept `translateX` (pixel offset driven by parent) and `eraId`, then render era-appropriate SVG shapes. The `translateX` creates the parallax effect.

**Step 1: SkyLayer — background gradient + stars/smoke**

```tsx
// src/remotion/layers/SkyLayer.tsx
import React from 'react'

interface Props {
  translateX: number
  skyColor: string
  groundColor: string
  width: number
  height: number
}

export function SkyLayer({ translateX, skyColor, groundColor, width, height }: Props) {
  // Sky is 2x canvas width so it can pan without showing edges
  const w = width * 2
  return (
    <g transform={`translate(${translateX}, 0)`}>
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyColor} />
          <stop offset="100%" stopColor={groundColor} />
        </linearGradient>
      </defs>
      <rect x={-width} y={0} width={w * 2} height={height} fill="url(#skyGrad)" />
    </g>
  )
}
```

**Step 2: BuildingLayer — era-appropriate building silhouettes**

```tsx
// src/remotion/layers/BuildingLayer.tsx
import React from 'react'

interface Props {
  translateX: number
  eraId: string
  width: number
  height: number
  layer: 'far' | 'mid'
}

// Building silhouette data per era and layer
function getBuildings(eraId: string, layer: 'far' | 'mid', width: number, height: number) {
  const groundY = height * 0.72
  const buildings: React.ReactNode[] = []

  if (eraId === 'E_GILDED') {
    // Factory district — brick buildings with smokestacks
    const farData = [
      { x: 0,    w: 80,  h: 160, color: '#1a0d06' },
      { x: 90,   w: 60,  h: 120, color: '#1f1008' },
      { x: 160,  w: 100, h: 180, color: '#150b04' },
      { x: 270,  w: 70,  h: 140, color: '#1a0d06' },
      { x: 350,  w: 90,  h: 200, color: '#120903' },
      { x: 450,  w: 65,  h: 130, color: '#1f1008' },
      { x: 520,  w: 80,  h: 170, color: '#150b04' },
      { x: 610,  w: 55,  h: 110, color: '#1a0d06' },
      { x: 680,  w: 100, h: 190, color: '#120903' },
      { x: 790,  w: 70,  h: 150, color: '#1f1008' },
    ]
    const midData = [
      { x: 40,   w: 90,  h: 130, color: '#2a1308' },
      { x: 140,  w: 70,  h: 100, color: '#301508' },
      { x: 220,  w: 110, h: 150, color: '#251005' },
      { x: 340,  w: 80,  h: 120, color: '#2a1308' },
      { x: 430,  w: 95,  h: 160, color: '#1e0f06' },
      { x: 535,  w: 75,  h: 110, color: '#301508' },
      { x: 620,  w: 85,  h: 140, color: '#251005' },
      { x: 715,  w: 100, h: 135, color: '#2a1308' },
    ]
    const data = layer === 'far' ? farData : midData
    data.forEach(({ x, w, h, color }, i) => {
      const bx = x - width * 0.5
      buildings.push(
        <rect key={i} x={bx} y={groundY - h} width={w} height={h} fill={color} />,
      )
      // Smokestack on every other building
      if (i % 2 === 0) {
        buildings.push(
          <rect key={`stack-${i}`} x={bx + w * 0.7} y={groundY - h - 40} width={10} height={40} fill={color} />,
        )
        // Smoke puffs
        buildings.push(
          <circle key={`smoke1-${i}`} cx={bx + w * 0.7 + 5} cy={groundY - h - 55} r={8} fill="#2a1a0a" opacity={0.5} />,
          <circle key={`smoke2-${i}`} cx={bx + w * 0.7 + 12} cy={groundY - h - 68} r={10} fill="#2a1a0a" opacity={0.3} />,
        )
      }
    })
  } else if (eraId === 'E_PROGRESSIVE') {
    // Train station — arched iron-glass roof silhouette, gothic details
    if (layer === 'far') {
      // Big station hall arch
      const archData = [
        { x: 100, w: 300, h: 200, archH: 250 },
        { x: 450, w: 200, h: 160, archH: 190 },
        { x: 680, w: 280, h: 190, archH: 230 },
      ]
      archData.forEach(({ x, w, h, archH }, i) => {
        const bx = x - width * 0.5
        // Building body
        buildings.push(<rect key={`body-${i}`} x={bx} y={groundY - h} width={w} height={h} fill="#060c14" />)
        // Arch roof
        buildings.push(
          <path key={`arch-${i}`} d={`M${bx},${groundY - h} Q${bx + w / 2},${groundY - archH} ${bx + w},${groundY - h}`}
            fill="none" stroke="#0d1f35" strokeWidth={3} />,
        )
        // Vertical iron struts
        for (let s = 1; s < 5; s++) {
          buildings.push(
            <line key={`strut-${i}-${s}`} x1={bx + (w * s) / 5} y1={groundY - h}
              x2={bx + (w * s) / 5} y2={groundY - h * 0.3} stroke="#0d1f35" strokeWidth={2} opacity={0.6} />,
          )
        }
      })
    } else {
      // Platforms and pillars
      const midData = [
        { x: 0, w: 60, h: 120 }, { x: 80, w: 40, h: 90 },
        { x: 160, w: 80, h: 140 }, { x: 280, w: 55, h: 100 },
        { x: 370, w: 70, h: 130 }, { x: 460, w: 50, h: 110 },
        { x: 550, w: 75, h: 120 }, { x: 660, w: 60, h: 100 },
        { x: 750, w: 80, h: 140 },
      ]
      midData.forEach(({ x, w, h }, i) => {
        const bx = x - width * 0.3
        buildings.push(<rect key={i} x={bx} y={groundY - h} width={w} height={h} fill="#0d1f35" opacity={0.8} />)
      })
    }
  } else if (eraId === 'E_NEW_DEAL') {
    // Construction site — WPA-style bold government building + scaffolding
    if (layer === 'far') {
      const farData = [
        { x: 50,  w: 200, h: 180, color: '#081208' },
        { x: 280, w: 160, h: 220, color: '#060e06' },
        { x: 470, w: 240, h: 200, color: '#0a140a' },
        { x: 730, w: 180, h: 190, color: '#081208' },
      ]
      farData.forEach(({ x, w, h, color }, i) => {
        const bx = x - width * 0.5
        buildings.push(<rect key={i} x={bx} y={groundY - h} width={w} height={h} fill={color} />)
        // Columns on facade
        for (let c = 0; c < 4; c++) {
          buildings.push(
            <rect key={`col-${i}-${c}`} x={bx + 10 + c * (w / 4)} y={groundY - h}
              width={8} height={h} fill="#0d1a0d" opacity={0.6} />,
          )
        }
      })
    } else {
      // Scaffolding
      const scaffData = [
        { x: 100, w: 120, h: 160 }, { x: 300, w: 100, h: 140 },
        { x: 500, w: 130, h: 170 }, { x: 680, w: 110, h: 150 },
      ]
      scaffData.forEach(({ x, w, h }, i) => {
        const bx = x - width * 0.4
        // Vertical poles
        buildings.push(
          <line key={`v1-${i}`} x1={bx} y1={groundY - h} x2={bx} y2={groundY} stroke="#1a2a1a" strokeWidth={3} />,
          <line key={`v2-${i}`} x1={bx + w} y1={groundY - h} x2={bx + w} y2={groundY} stroke="#1a2a1a" strokeWidth={3} />,
        )
        // Horizontal rungs
        for (let r = 0; r < 5; r++) {
          buildings.push(
            <line key={`h-${i}-${r}`} x1={bx} y1={groundY - (h * r) / 4} x2={bx + w} y2={groundY - (h * r) / 4}
              stroke="#1a2a1a" strokeWidth={2} />,
          )
        }
      })
    }
  } else if (eraId === 'E_GREAT_SOCIETY') {
    // Capitol steps — classical columns
    if (layer === 'far') {
      // Capitol dome silhouette (center)
      buildings.push(
        <ellipse key="dome" cx={width * 0.5 - width * 0.3} cy={groundY - 250} rx={70} ry={50} fill="#0a0a1a" />,
        <rect key="dome-neck" x={width * 0.5 - width * 0.3 - 15} y={groundY - 250} width={30} height={80} fill="#0a0a1a" />,
        <rect key="dome-base" x={width * 0.5 - width * 0.3 - 100} y={groundY - 200} width={200} height={200} fill="#0d0d20" />,
      )
      // Flanking wings
      buildings.push(
        <rect key="wing-l" x={width * 0.5 - width * 0.3 - 300} y={groundY - 150} width={210} height={150} fill="#080815" />,
        <rect key="wing-r" x={width * 0.5 - width * 0.3 + 90} y={groundY - 150} width={210} height={150} fill="#080815" />,
      )
    } else {
      // Columns row
      const numCols = 10
      for (let c = 0; c < numCols; c++) {
        const cx = c * 70 - width * 0.6
        buildings.push(
          <rect key={`col-${c}`} x={cx} y={groundY - 140} width={18} height={140} fill="#10103a" opacity={0.9} />,
          // Capital top
          <rect key={`cap-${c}`} x={cx - 4} y={groundY - 145} width={26} height={8} fill="#10103a" />,
        )
      }
    }
  } else if (eraId === 'E_MANAGED_CARE') {
    // Corporate lobby 1985 — glass towers, geometric
    if (layer === 'far') {
      const glassData = [
        { x: 0,   w: 80,  h: 300, color: '#03030d' },
        { x: 90,  w: 120, h: 350, color: '#050515' },
        { x: 220, w: 100, h: 280, color: '#03030d' },
        { x: 340, w: 140, h: 380, color: '#06061a' },
        { x: 500, w: 90,  h: 310, color: '#03030d' },
        { x: 600, w: 110, h: 360, color: '#050515' },
        { x: 720, w: 100, h: 290, color: '#03030d' },
        { x: 830, w: 130, h: 340, color: '#06061a' },
      ]
      glassData.forEach(({ x, w, h, color }, i) => {
        const bx = x - width * 0.5
        buildings.push(<rect key={i} x={bx} y={groundY - h} width={w} height={h} fill={color} />)
        // Glass grid pattern
        for (let gy = 0; gy < h; gy += 20) {
          buildings.push(
            <line key={`grid-h-${i}-${gy}`} x1={bx} y1={groundY - h + gy} x2={bx + w} y2={groundY - h + gy}
              stroke="#0a0a25" strokeWidth={1} opacity={0.5} />,
          )
        }
      })
    } else {
      // Lobby interior elements visible through glass facade
      const lobbyData = [
        { x: 50, w: 100, h: 100 }, { x: 200, w: 80, h: 90 },
        { x: 350, w: 120, h: 110 }, { x: 530, w: 90, h: 95 },
        { x: 680, w: 110, h: 105 },
      ]
      lobbyData.forEach(({ x, w, h }, i) => {
        const bx = x - width * 0.4
        buildings.push(<rect key={i} x={bx} y={groundY - h} width={w} height={h} fill="#08082a" opacity={0.7} />)
        // Reception desk shape
        buildings.push(
          <rect key={`desk-${i}`} x={bx + 10} y={groundY - 25} width={w - 20} height={15} fill="#0d0d38" />,
        )
      })
    }
  } else if (eraId === 'E_ACA_ERA') {
    // Clinic corridor — fluorescent light ceiling, clean lines
    if (layer === 'far') {
      const clinicData = [
        { x: 0,   w: 120, h: 120, color: '#001a14' },
        { x: 130, w: 90,  h: 100, color: '#00120e' },
        { x: 230, w: 150, h: 130, color: '#001a14' },
        { x: 390, w: 110, h: 110, color: '#001512' },
        { x: 510, w: 130, h: 125, color: '#001a14' },
        { x: 650, w: 100, h: 105, color: '#00120e' },
        { x: 760, w: 140, h: 115, color: '#001a14' },
      ]
      clinicData.forEach(({ x, w, h, color }, i) => {
        const bx = x - width * 0.5
        buildings.push(<rect key={i} x={bx} y={groundY - h} width={w} height={h} fill={color} />)
      })
    } else {
      // Clinic windows with light inside
      const winData = [
        { x: 40,  w: 70, h: 80 }, { x: 160, w: 55, h: 70 },
        { x: 270, w: 80, h: 85 }, { x: 410, w: 65, h: 75 },
        { x: 540, w: 75, h: 80 }, { x: 680, w: 60, h: 72 },
        { x: 800, w: 70, h: 78 },
      ]
      winData.forEach(({ x, w, h }, i) => {
        const bx = x - width * 0.4
        buildings.push(
          <rect key={i} x={bx} y={groundY - h} width={w} height={h} fill="#002a20" opacity={0.8} />,
          // Fluorescent light bars
          <rect key={`light-${i}`} x={bx + 5} y={groundY - h + 5} width={w - 10} height={4} fill="#2dd4bf" opacity={0.3} />,
        )
      })
    }
  }

  return buildings
}

export function BuildingLayer({ translateX, eraId, width, height, layer }: Props) {
  return (
    <g transform={`translate(${translateX}, 0)`}>
      {getBuildings(eraId, layer, width, height)}
    </g>
  )
}
```

**Step 3: CrowdLayer — era-appropriate figures on the street**

```tsx
// src/remotion/layers/CrowdLayer.tsx
import React from 'react'

interface Props {
  translateX: number
  eraId: string
  width: number
  height: number
}

function getFigures(eraId: string, width: number, height: number) {
  const groundY = height * 0.72
  const figures: React.ReactNode[] = []

  const xPositions = [60, 150, 240, 320, 410, 500, 590, 680, 770, 860, 950, 1040]
  const colors = {
    E_GILDED:       ['#2a1a0a', '#3a2010', '#1e1206'],
    E_PROGRESSIVE:  ['#0d1f35', '#1a3050', '#091525'],
    E_NEW_DEAL:     ['#0d1a0d', '#1a2a1a', '#091409'],
    E_GREAT_SOCIETY:['#10103a', '#1a1a50', '#080825'],
    E_MANAGED_CARE: ['#08082a', '#10103a', '#050518'],
    E_ACA_ERA:      ['#002a20', '#003a2a', '#001a14'],
  }
  const palette = colors[eraId as keyof typeof colors] ?? colors.E_GILDED

  xPositions.forEach((baseX, i) => {
    const x = baseX - width * 0.5
    const col = palette[i % palette.length]
    const scale = 0.8 + (i % 3) * 0.15  // slight size variation
    const figH = 32 * scale
    const figW = 12 * scale
    const figY = groundY - figH

    // Simple stick figure silhouette: head + body
    figures.push(
      <g key={i} transform={`translate(${x}, ${figY})`}>
        {/* Body */}
        <rect x={-figW / 2} y={figH * 0.3} width={figW} height={figH * 0.7} rx={2} fill={col} />
        {/* Head */}
        <circle cx={0} cy={figH * 0.15} r={figH * 0.18} fill={col} />
        {/* Hat (era-specific) */}
        {(eraId === 'E_GILDED' || eraId === 'E_PROGRESSIVE') && (
          <>
            <rect x={-figW * 0.4} y={figH * 0.0} width={figW * 0.8} height={figH * 0.08} fill={col} />
            <rect x={-figW * 0.25} y={-figH * 0.12} width={figW * 0.5} height={figH * 0.14} fill={col} />
          </>
        )}
      </g>,
    )
  })

  return figures
}

export function CrowdLayer({ translateX, eraId, width, height }: Props) {
  return (
    <g transform={`translate(${translateX}, 0)`}>
      {getFigures(eraId, width, height)}
    </g>
  )
}
```

**Step 4: ForegroundLayer — ground, street details, era props**

```tsx
// src/remotion/layers/ForegroundLayer.tsx
import React from 'react'

interface Props {
  translateX: number
  eraId: string
  width: number
  height: number
}

export function ForegroundLayer({ translateX, eraId, width, height }: Props) {
  const groundY = height * 0.72
  const elements: React.ReactNode[] = []

  // Ground strip
  elements.push(
    <rect key="ground" x={-width} y={groundY} width={width * 4} height={height - groundY}
      fill={eraId === 'E_GILDED' ? '#1a0d06' :
            eraId === 'E_PROGRESSIVE' ? '#090f1a' :
            eraId === 'E_NEW_DEAL' ? '#0a120a' :
            eraId === 'E_GREAT_SOCIETY' ? '#080815' :
            eraId === 'E_MANAGED_CARE' ? '#050510' :
            '#001010'} />,
  )

  // Era-specific foreground props
  if (eraId === 'E_GILDED') {
    // Cobblestone pattern + horse cart
    for (let cx = -100; cx < width * 3; cx += 28) {
      elements.push(
        <rect key={`stone-${cx}`} x={cx} y={groundY + 2} width={22} height={10} rx={1}
          fill="#1f0f07" stroke="#150a04" strokeWidth={0.5} opacity={0.7} />,
      )
    }
    // Horse cart silhouette
    elements.push(
      <g key="cart" transform={`translate(${width * 0.3 - width * 0.5}, ${groundY - 28})`}>
        <rect x={0} y={0} width={60} height={22} rx={2} fill="#1a0a04" />
        <circle cx={10} cy={26} r={12} fill="none" stroke="#1a0a04" strokeWidth={3} />
        <circle cx={50} cy={26} r={12} fill="none" stroke="#1a0a04" strokeWidth={3} />
        <line x1={-40} y1={10} x2={0} y2={10} stroke="#1a0a04" strokeWidth={2} />
      </g>,
    )
  } else if (eraId === 'E_PROGRESSIVE') {
    // Railroad tracks
    for (let tx = -100; tx < width * 3; tx += 60) {
      elements.push(
        <rect key={`tie-${tx}`} x={tx} y={groundY + 4} width={45} height={8} rx={1} fill="#0d1f35" opacity={0.7} />,
      )
    }
    elements.push(
      <line key="rail1" x1={-width} y1={groundY + 6} x2={width * 3} y2={groundY + 6} stroke="#0d1f35" strokeWidth={3} />,
      <line key="rail2" x1={-width} y1={groundY + 10} x2={width * 3} y2={groundY + 10} stroke="#0d1f35" strokeWidth={3} />,
    )
    // Steam plume on ground level
    elements.push(
      <ellipse key="steam1" cx={width * 0.2 - width * 0.5} cy={groundY - 5} rx={15} ry={8} fill="#1a3050" opacity={0.4} />,
      <ellipse key="steam2" cx={width * 0.5 - width * 0.5} cy={groundY - 5} rx={20} ry={10} fill="#1a3050" opacity={0.3} />,
    )
  } else if (eraId === 'E_NEW_DEAL') {
    // Dirt/gravel construction ground
    for (let gx = -100; gx < width * 3; gx += 40) {
      elements.push(
        <rect key={`gravel-${gx}`} x={gx} y={groundY + 2} width={35} height={6} rx={1}
          fill="#0f1a0f" opacity={0.8} />,
      )
    }
    // WPA-style sign post
    elements.push(
      <g key="sign">
        <line x1={width * 0.4 - width * 0.5} y1={groundY - 40} x2={width * 0.4 - width * 0.5} y2={groundY}
          stroke="#1a2a1a" strokeWidth={4} />
        <rect x={width * 0.4 - width * 0.5 + 5} y={groundY - 40} width={50} height={22} fill="#1a2a1a" />
      </g>,
    )
  } else if (eraId === 'E_GREAT_SOCIETY') {
    // Marble steps
    for (let s = 0; s < 5; s++) {
      elements.push(
        <rect key={`step-${s}`} x={-width * 0.2 + s * 12 - width * 0.3} y={groundY - s * 8}
          width={width * 1.2 - s * 24} height={8} fill="#0d0d22" opacity={0.8} />,
      )
    }
    // American flag silhouettes
    elements.push(
      <g key="flag1" transform={`translate(${-width * 0.1}, ${groundY - 80})`}>
        <line x1={0} y1={0} x2={0} y2={80} stroke="#10103a" strokeWidth={2} />
        <rect x={0} y={0} width={24} height={16} fill="#10103a" />
      </g>,
      <g key="flag2" transform={`translate(${width * 0.5}, ${groundY - 80})`}>
        <line x1={0} y1={0} x2={0} y2={80} stroke="#10103a" strokeWidth={2} />
        <rect x={0} y={0} width={24} height={16} fill="#10103a" />
      </g>,
    )
  } else if (eraId === 'E_MANAGED_CARE') {
    // Geometric floor tiles
    for (let tx = -100; tx < width * 3; tx += 40) {
      for (let ty = 0; ty < height - groundY; ty += 30) {
        elements.push(
          <rect key={`tile-${tx}-${ty}`} x={tx} y={groundY + ty} width={38} height={28}
            fill="#060620" stroke="#08082a" strokeWidth={0.5} opacity={0.6} />,
        )
      }
    }
    // HMO brochure stand silhouette
    elements.push(
      <g key="stand" transform={`translate(${width * 0.35 - width * 0.5}, ${groundY - 50})`}>
        <rect x={0} y={0} width={14} height={50} fill="#08082a" />
        <rect x={2} y={5} width={10} height={15} fill="#0d0d38" />
        <rect x={2} y={25} width={10} height={15} fill="#0d0d38" />
      </g>,
    )
  } else if (eraId === 'E_ACA_ERA') {
    // Linoleum floor + intake counter
    elements.push(
      <rect key="floor" x={-width} y={groundY} width={width * 4} height={height - groundY} fill="#001a14" />,
    )
    for (let fx = -100; fx < width * 3; fx += 60) {
      elements.push(
        <rect key={`linoleum-${fx}`} x={fx} y={groundY + 2} width={55} height={22}
          fill="#002020" stroke="#002a1a" strokeWidth={0.5} opacity={0.5} />,
      )
    }
    // Intake counter
    elements.push(
      <g key="counter" transform={`translate(${width * 0.25 - width * 0.5}, ${groundY - 35})`}>
        <rect x={0} y={0} width={120} height={35} rx={2} fill="#002a20" />
        <rect x={5} y={5} width={40} height={12} fill="#003a2a" rx={1} />
        {/* Monitor */}
        <rect x={50} y={-15} width={30} height={20} fill="#001a14" stroke="#2dd4bf" strokeWidth={0.5} opacity={0.6} />
      </g>,
    )
    // Healthcare.gov poster on wall
    elements.push(
      <g key="poster" transform={`translate(${width * 0.6 - width * 0.5}, ${groundY - 80})`}>
        <rect x={0} y={0} width={30} height={40} fill="#002a20" stroke="#2dd4bf" strokeWidth={0.5} opacity={0.4} />
        <rect x={3} y={5} width={24} height={5} fill="#2dd4bf" opacity={0.2} />
        <rect x={3} y={14} width={18} height={3} fill="#2dd4bf" opacity={0.15} />
      </g>,
    )
  }

  return (
    <g transform={`translate(${translateX}, 0)`}>
      {elements}
    </g>
  )
}
```

**Step 5: Barrel export**

```typescript
// src/remotion/layers/index.ts
export { SkyLayer } from './SkyLayer'
export { BuildingLayer } from './BuildingLayer'
export { CrowdLayer } from './CrowdLayer'
export { ForegroundLayer } from './ForegroundLayer'
```

**Step 6: Commit**

```bash
git add src/remotion/layers/
git commit -m "feat(remotion): add reusable parallax SVG layer components"
```

---

### Task R-4: Build per-era scene compositions

**Files:**
- Create: `src/remotion/compositions/GildedScene.tsx`
- Create: `src/remotion/compositions/ProgressiveScene.tsx`
- Create: `src/remotion/compositions/NewDealScene.tsx`
- Create: `src/remotion/compositions/GreatSocietyScene.tsx`
- Create: `src/remotion/compositions/ManagedCareScene.tsx`
- Create: `src/remotion/compositions/AcaEraScene.tsx`
- Create: `src/remotion/compositions/index.ts`

Each composition follows this exact pattern, adapting layer content per era:

```tsx
// src/remotion/compositions/GildedScene.tsx
import { useCurrentFrame, interpolate } from 'remotion'
import { SkyLayer, BuildingLayer, CrowdLayer, ForegroundLayer } from '../layers'
import { SCENE_CONFIGS } from '../sceneConfig'

interface Props {
  width: number
  height: number
}

export function GildedScene({ width, height }: Props) {
  const frame = useCurrentFrame()
  const cfg = SCENE_CONFIGS['E_GILDED']
  const totalFrames = cfg.totalFrames

  // How far the "virtual camera" has panned. Pan 800px over totalFrames.
  const cameraX = interpolate(frame % totalFrames, [0, totalFrames], [0, 800])

  const skyTX       = -cameraX * cfg.layers.sky.speed
  const farBgTX     = -cameraX * cfg.layers.farBg.speed
  const midGroundTX = -cameraX * cfg.layers.midGround.speed
  const foregroundTX= -cameraX * cfg.layers.foreground.speed

  return (
    <svg width={width} height={height} xmlns="http://www.w3.org/2000/svg" overflow="hidden">
      {/* Sky */}
      <SkyLayer translateX={skyTX} skyColor={cfg.skyColor} groundColor={cfg.groundColor} width={width} height={height} />
      {/* Far buildings */}
      <BuildingLayer translateX={farBgTX} eraId="E_GILDED" width={width} height={height} layer="far" />
      {/* Mid buildings */}
      <BuildingLayer translateX={midGroundTX} eraId="E_GILDED" width={width} height={height} layer="mid" />
      {/* Crowd */}
      <CrowdLayer translateX={midGroundTX} eraId="E_GILDED" width={width} height={height} />
      {/* Foreground */}
      <ForegroundLayer translateX={foregroundTX} eraId="E_GILDED" width={width} height={height} />
    </svg>
  )
}
```

Create identical files for `ProgressiveScene`, `NewDealScene`, `GreatSocietyScene`, `ManagedCareScene`, `AcaEraScene` — swapping the `eraId` string in each `BuildingLayer`, `CrowdLayer`, and `ForegroundLayer` call, and using the matching `SCENE_CONFIGS` key.

```typescript
// src/remotion/compositions/index.ts
export { GildedScene } from './GildedScene'
export { ProgressiveScene } from './ProgressiveScene'
export { NewDealScene } from './NewDealScene'
export { GreatSocietyScene } from './GreatSocietyScene'
export { ManagedCareScene } from './ManagedCareScene'
export { AcaEraScene } from './AcaEraScene'
```

**Commit:**

```bash
git add src/remotion/compositions/
git commit -m "feat(remotion): add per-era parallax scene compositions"
```

---

### Task R-5: Create master EraComposition

**Files:**
- Create: `src/remotion/EraComposition.tsx`

This is the composition that `@remotion/player` will render. It receives `eraId` as an input prop and routes to the appropriate scene.

```tsx
// src/remotion/EraComposition.tsx
import React from 'react'
import { useVideoConfig } from 'remotion'
import {
  GildedScene, ProgressiveScene, NewDealScene,
  GreatSocietyScene, ManagedCareScene, AcaEraScene
} from './compositions'

interface Props {
  eraId: string
}

export function EraComposition({ eraId }: Props) {
  const { width, height } = useVideoConfig()

  switch (eraId) {
    case 'E_GILDED':       return <GildedScene       width={width} height={height} />
    case 'E_PROGRESSIVE':  return <ProgressiveScene  width={width} height={height} />
    case 'E_NEW_DEAL':     return <NewDealScene       width={width} height={height} />
    case 'E_GREAT_SOCIETY':return <GreatSocietyScene  width={width} height={height} />
    case 'E_MANAGED_CARE': return <ManagedCareScene   width={width} height={height} />
    case 'E_ACA_ERA':      return <AcaEraScene        width={width} height={height} />
    default:               return <GildedScene        width={width} height={height} />
  }
}
```

**Commit:**

```bash
git add src/remotion/EraComposition.tsx
git commit -m "feat(remotion): add master EraComposition routing to per-era scenes"
```

---

### Task R-6: Wire Remotion Player into EraIntro

**Files:**
- Modify: `src/components/EraIntro.tsx`

The `cinematicDone === false` branch currently renders a `.era-themed-bg` div. Replace it with a Remotion `<Player>` as the fullscreen background, with the text overlay on top.

**Step 1: Import Player**

Add to the top of `EraIntro.tsx`:

```tsx
import { Player } from '@remotion/player'
import { EraComposition } from '../remotion/EraComposition'
import { SCENE_CONFIGS } from '../remotion/sceneConfig'
```

**Step 2: Replace cinematic splash branch**

Current code (the `!cinematicDone` branch):
```tsx
if (!cinematicDone) {
  return (
    <div
      dir={dir}
      className="era-themed-bg min-h-screen flex flex-col items-center justify-center px-6 cursor-pointer select-none"
      onClick={() => setCinematicDone(true)}
    >
      ...content...
    </div>
  );
}
```

Replace with:
```tsx
if (!cinematicDone) {
  const sceneCfg = SCENE_CONFIGS[currentEra.id] ?? SCENE_CONFIGS['E_GILDED']
  return (
    <div
      dir={dir}
      className="relative min-h-screen overflow-hidden cursor-pointer select-none"
      onClick={() => setCinematicDone(true)}
      style={{ backgroundColor: sceneCfg.skyColor }}
    >
      {/* Remotion parallax background */}
      <div className="absolute inset-0" style={{ pointerEvents: 'none' }}>
        <Player
          component={EraComposition}
          inputProps={{ eraId: currentEra.id }}
          durationInFrames={sceneCfg.totalFrames}
          fps={30}
          compositionWidth={window.innerWidth || 1280}
          compositionHeight={window.innerHeight || 720}
          style={{ width: '100%', height: '100vh' }}
          autoPlayback
          loop
          controls={false}
          showVolumeControls={false}
          clickToPlay={false}
          spaceKeyToPlayOrPause={false}
          doubleClickToFullscreen={false}
        />
      </div>

      {/* Overlay: era title + tagline */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <div className="pk-animate-fade-in flex flex-col items-center gap-8 max-w-2xl w-full text-center">
          <div className="text-7xl">{meta.icon}</div>

          <div
            className="font-mono text-xs tracking-[0.25em] uppercase opacity-60"
            style={{ color: meta.visualIdentity?.accentColor ?? '#f97316' }}
          >
            {t('era_label')} {state.currentEraIndex + 1} · {currentEra.years}
          </div>

          <h1
            className="font-mono text-4xl sm:text-5xl font-bold leading-tight drop-shadow-lg"
            style={{ color: meta.visualIdentity?.accentColor ?? '#f97316' }}
          >
            {loc(currentEra.name)}
          </h1>

          <p className="font-mono text-lg sm:text-xl text-white/80 leading-relaxed italic drop-shadow-md">
            "{loc(meta.cinematicTagline)}"
          </p>

          <div
            className="font-mono text-xs tracking-widest opacity-40 mt-4"
            style={{ color: meta.visualIdentity?.accentColor ?? '#f97316' }}
          >
            {t('cinematic_tap_to_continue')}
          </div>
        </div>
      </div>
    </div>
  );
}
```

**Step 3: Type-check**

```bash
cd /Users/amitrahav/Documents/Claude/Projects/American\ Health\ Insurance\ archicture/patchwork-kingdom
bun run build 2>&1 | tail -30
```

Expected: zero TypeScript errors.

**Step 4: Commit**

```bash
git add src/components/EraIntro.tsx
git commit -m "feat: replace static cinematic backdrop with Remotion parallax player"
```

---

### Task R-7: Update asset prompt generator for parallax layers

**Files:**
- Modify: `scripts/generate-asset-prompts.ts`

Add a new category to the generator: `parallax_layers` — one entry per era per layer depth. These prompts describe what a real artist/AI would generate to replace the SVG placeholders.

**Step 1: Add parallax layer prompt generation**

After the existing prompt categories, add:

```typescript
// Inside the prompts array building section:
const parallaxLayers: AssetPrompt[] = []
const layerDescs: Record<string, Record<string, string>> = {
  E_GILDED: {
    sky:        'Overcast industrial sky with orange-grey smog, coal smoke drifting, dark amber tones, 1880s',
    farBg:      'Distant brick factory skyline with tall smokestacks, silhouette style, 1880s industrial America',
    midGround:  'Factory street row of 4-5 storey brick tenement facades, workers visible in windows, 1882',
    foreground: 'Cobblestone street foreground with horse-drawn cart, barrel crates, factory gate in Gilded Age style',
  },
  E_PROGRESSIVE: {
    sky:        'Pre-dawn steel-grey sky with mist and steam clouds, train station exterior, 1910s',
    farBg:      'Grand train station iron-and-glass arched roof silhouette, Chicago or New York 1912',
    midGround:  'Train platform crowd — men in top hats and women in long coats, steamer trunks, 1915',
    foreground: 'Railroad tracks foreground with station platform edge, steam wisps at ground level, 1912',
  },
  E_NEW_DEAL: {
    sky:        'Heavy storm clouds breaking with light through, dramatic WPA-poster style sky, 1930s',
    farBg:      'Unfinished government building facade with WPA classical columns, 1935 construction site',
    midGround:  'Steel scaffolding with workers in hard hats, 1930s construction site silhouette',
    foreground: 'Dirt and gravel construction site floor, wooden planks, WPA-era machinery, 1938',
  },
  E_GREAT_SOCIETY: {
    sky:        'Clear deep blue sky with American flag at top of frame, government plaza, 1965',
    farBg:      'US Capitol dome and flanking wings silhouette against blue sky, 1965',
    midGround:  'Classical column row with crowd gathering on steps, 1960s civil rights march aesthetic',
    foreground: 'Wide white marble steps with podium and microphone stand, 1965 rally setting',
  },
  E_MANAGED_CARE: {
    sky:        'Black night sky reflected in glass tower facades, corporate district 1985 at night',
    farBg:      'Glass-and-steel corporate skyscraper silhouettes, 1980s American city at night',
    midGround:  'Corporate lobby interior visible through glass — reception desk, potted ferns, fluorescent lights 1985',
    foreground: 'Polished tile lobby floor in perspective, HMO brochure rack, suited figures, 1985',
  },
  E_ACA_ERA: {
    sky:        'Flat overcast white sky outside clinic, institutional exterior, contemporary',
    farBg:      'Modern medical office building exterior, signage, parking lot, 2012 aesthetic',
    midGround:  'Healthcare clinic corridor with fluorescent ceiling lights, waiting room chairs, 2014',
    foreground: 'Intake counter foreground, healthcare.gov poster on wall, computer monitor, 2014 clinic',
  },
}

for (const [eraId, layers] of Object.entries(layerDescs)) {
  for (const [layerName, desc] of Object.entries(layers)) {
    parallaxLayers.push({
      id:       `parallax_${eraId}_${layerName}`,
      category: 'parallax_layers',
      eraId,
      label:    `${eraId} — ${layerName} layer`,
      prompt:   `${desc}. Panoramic wide banner format (2560×720px), seamlessly tileable horizontally. Silhouette-friendly dark tones suitable for overlaying bright text. Style: flat vector illustration, painterly depth, no photorealism.`,
      dimensions: '2560×720',
      usage:    `Parallax layer ${layerName} for EraIntro cinematic scene, eraId: ${eraId}`,
    })
  }
}

prompts.push(...parallaxLayers)
```

**Step 2: Regenerate prompts**

```bash
bun run generate-prompts
```

Expected: `docs/assets/prompts.json` now includes 24 additional parallax_layers entries (6 eras × 4 layers).

**Step 3: Commit**

```bash
git add scripts/generate-asset-prompts.ts docs/assets/
git commit -m "feat(prompts): add parallax layer asset prompts for all 6 eras"
```

---

## Summary

After all tasks complete, `EraIntro` will render:
1. A fullscreen Remotion `<Player>` showing a continuous looping parallax street scene — unique SVG-drawn art per era
2. Four depth layers panning at 0.08×/0.2×/0.5×/0.9× speed driven by `useCurrentFrame()`
3. Era title + tagline + tap-to-continue overlay above the animation via z-index stacking
4. Asset prompts generated for future replacement of SVG placeholders with real artwork

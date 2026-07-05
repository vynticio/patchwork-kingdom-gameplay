# Cinematic Era Intro & Dilemma Reveal Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fold the design handoff at `/Users/amitrahav/Downloads/design_handoff_era_intro_cinematic/` into the game's real Remotion-flavored parallax system — full cinematic chrome on the Era Intro reel, a new Chapter Plate transition screen, a restyled Dilemma Reveal ("Record"/"Dossier"), and real (not procedural) parallax art wired in for 4 more eras, with a true procedural fallback only where art still doesn't exist.

**Architecture:** The live parallax renderer (`src/remotion/ParallaxScene.tsx` + `SceneElement.tsx` + `SpriteWalker.tsx` + `sceneData/*.tsx`) is **not** Remotion's deterministic player — despite living under `src/remotion/`, it drives its frame counter with `setInterval`, a deliberate prior decision (see project memory `feedback-cinematic-system.md`). This plan extends that existing system with the design's exact geometry/timing/palette tables — it does **not** port the HTML prototype's `React.createElement` engine, and it does **not** touch the real-Remotion-hooks `src/remotion/compositions/*` + `layers/*` code, which is dead/orphaned (confirmed zero importers) and gets deleted as cleanup. Procedural SVG scenery is built as real JSX elements (no `dangerouslySetInnerHTML`), even though the design prototype builds them as SVG markup strings.

**Tech Stack:** React 18 + TypeScript, Tailwind CSS (chrome/typography), plain CSS keyframes (grain/Ken-Burns), `bun:test`.

---

## Ground truth (verified before writing this plan — supersedes the design doc where they conflict)

- **The design doc's "no parallax art" claim is stale.** Checked `public/images/parallax/` directly: **Great Society and Managed Care already have full 4-layer panoramic sets** (`sky`, `farBg`, `midGround`, `foreground`) — same as Progressive. **New Deal also already has all 4 layers** (the doc says it's missing `foreground`; it isn't). **Only E_ACA_ERA genuinely has no layer art** (just `e_aca_era_scene.jpg`, no `sky`/`farBg`/`midGround`/`foreground`). So the procedural-SVG-fallback work from this plan applies to **one era, not three**.
- Real per-era PNG paths on disk (flat naming, `public/images/parallax/`): `e_progressive_{sky,farBg,midGround,foreground}.png`, `e_new_deal_{sky,farBg,midGround,foreground}.png`, `e_great_society_{sky,farBg,midGround,foreground}.png`, `e_managed_care_{sky,farBg,midGround,foreground}.png`. Public URL prefix is `/images/parallax/...` (Vite serves `public/` at root).
- E_GILDED's discrete 6-layer set already exists and is already wired at `/assets/cinematic/e_gilded/{sky,factories_far,factories_mid,horse_cart}.png` (confirmed populated in `src/remotion/sceneData/e_gilded.tsx:265,274,284,328`) — **but `street.png` and `workers.png` exist on disk unused**; the current config still renders those as procedural SVG (`sidewalk_left`/`road`/`sidewalk_right`/`ground` rects and SVG worker sprites) instead of the real images.
- `src/remotion/sceneData/index.ts` currently only registers `E_GILDED` in `SCENE_DATA`. The other 5 eras render **nothing** (`ParallaxScene.tsx:59` returns `null` if `SCENE_DATA[eraId]` is missing) — confirmed by reading `App.tsx:64`, which mounts `<ParallaxScene eraId={currentEra.id} .../>` for whatever era is current.
- `src/remotion/compositions/*.tsx` (6 files) and `src/remotion/layers/*.tsx` (4 files) use real Remotion hooks (`useCurrentFrame`, `useVideoConfig` from the `remotion` package — confirmed in `GildedScene.tsx:2`) and are **never imported anywhere outside their own directories** (`grep -rln` returns nothing). This is dead code from an earlier, abandoned approach — incompatible with the live `setInterval`-driven system. Delete it.
- `src/remotion/SceneElement.tsx` already implements almost exactly the design's entrance/idle engine (`easeOutCubic`, `entranceT`, `slide-top/bottom/left/right/fade`, `idle.speed` parallax) — this plan **extends** it, doesn't replace it. One real gap: `SceneElement.tsx:151` hardcodes `objectFit: 'fill'` for the `<img>` — fine for Gilded's tiled engraving PNGs, but it will visibly stretch/distort the photographic panoramic plates (Progressive/New Deal/Great Society/Managed Care). Needs an opt-in `cover` mode (Task 1).
- `ParallaxScene.tsx:10` hardcodes `MAX_CAMERA_PAN = 380` as an absolute pixel value, regardless of the actual rendered width (`dims.w` from the `ResizeObserver`). The design spec defines pan as a **ratio of scene width** (`MAX_PAN = 240` at a 1200px-wide design canvas → `240/1200 = 0.2`). At non-1200px real container widths this makes the pan distance wrong relative to the design's intent. Fix in Task 1.
- `index.html:8` only loads IBM Plex Mono + IBM Plex Sans. **Playfair Display and Merriweather are not loaded** — required for the title/headline typography this plan adds.
- `src/index.css` has no grain/vignette/Ken-Burns keyframes yet — confirmed by reading the full 80-line file.
- State machine (`src/store/gameReducer.ts` / `CLAUDE.md`): `ERA_SCORE_BOARD` → `NEXT_ERA` → `ERA_INTRO`. `EraIntro.tsx` internally toggles between two views with local `cinematicDone` state: the tap-through cinematic splash, then an "info card" (theme description, player scores, "Begin Investigation" CTA). This plan **reuses that existing two-screen toggle** rather than adding a new reducer phase — see the scope-mapping note below.
- `DilemmaModal.tsx`'s `RevealScreen` already renders (in order): party positions grid → narrative reveal box → structural debt box → per-player results → world comparison → replay-as-another-party → advance CTA. The plain dilemma-image banner we wired in during the previous session (`docs/plans/2026-07-05-wire-visual-assets-dilemmas-eras.md`, Task 5) sits above all of this. This plan restyles that top section and the party-positions section; it does **not** remove any of the functional sections listed above (replay, per-player results, world comparison) — the design doc doesn't show them because it's a static mockup with placeholder data, not because they should be cut.

## Scope-mapping decisions (read before objecting to a "missing" screen)

The design doc presents 5 named screens (`1a`, `1b`, `1c`, `1d`, `2a`) as if they were independent options. Only `2a` is marked "the primary deliverable"; the other four don't each have an obvious 1:1 slot in the real game's state machine. Rather than build 4 more standalone, half-redundant screens, this plan **consolidates** them into the state machine's actual two live moments (Era Intro, Dilemma Reveal):

- **`2a` (Live Parallax Reel)** → `EraIntro.tsx`'s existing cinematic-splash screen (first view). Primary deliverable, built faithfully.
- **`1a` (Full-Bleed Ken-Burns) is folded into `1b`.** `1a` is a second full-screen title treatment with a static Ken-Burns photo instead of the live parallax reel — its content (title, tagline, chrome) is a subset of `1b`'s Chapter Plate. Building a fully separate `1a` screen would mean two near-identical "read the era, hit begin" screens back to back. Instead, `1a`'s Ken-Burns photo technique is grafted onto `1b`'s right-hand photo pane.
- **`1b` (Chapter Plate)** → **replaces** `EraIntro.tsx`'s existing "info card" (second view). Same purpose (theme description, player list, "Begin Investigation" CTA), richer treatment (split panel, giant ghost numeral, Ken-Burns photo pane with sprocket strip). This is a straight reskin of an existing screen, not a new phase — no reducer changes needed.
- **`1c` (The Record Reveals) + `1d` (Verdict Dossier) are combined into one restyled `DilemmaModal.tsx` reveal.** Both mock up the *same* moment (the dilemma reveal) with different visual research questions — `1c` explores a cinematic photo-band-and-seal header, `1d` explores an aged-paper dossier treatment for the positions list. Shipping them as competing alternatives makes no sense in a single linear game flow, and stacking 1c's dark cinematic top band directly above 1d's full light aged-paper page reads as two unrelated screens glued together. This plan uses **`1c`'s photo/seal/headline treatment for the top of the reveal**, and **`1d`'s aged-paper dossier card for the party-positions section beneath it** — one coherent screen, both design explorations represented.

If any of these four consolidation calls don't match what you had in mind, say so before Task 6 — everything up to Task 5 (foundations + the primary `2a` reel) is unaffected by this decision either way.

---

## Task 1: SceneElement image-fit support + proportional camera pan

**Files:**
- Modify: `src/remotion/SceneElement.tsx:40-64` (interface), `:148-153` (render)
- Modify: `src/remotion/ParallaxScene.tsx:10`, `:56`
- Test: `src/remotion/sceneElement.test.ts` (new)

**Step 1: Write the failing test** — pure-logic pieces only (the geometry math, not JSX rendering, since there's no React Testing Library / jsdom set up in this project — see `src/utils/responsive.test.ts` for the house pattern of testing pure functions extracted from components).

First, extract the camera-pan math already inline inside `ParallaxScene`'s component body into a standalone pure function so it's independently testable. Add:

```ts
// src/remotion/sceneElement.test.ts
import { describe, expect, test } from 'bun:test'
import { computeCameraX } from './ParallaxScene'

describe('computeCameraX', () => {
  test('scales pan distance proportionally to scene width, not a fixed pixel value', () => {
    // Design spec: MAX_PAN = 240 at a 1200-wide design canvas → ratio 0.2
    // At loopedFrame === AMBIENT_LOOP_FRAMES (end of one pan loop), cameraX should
    // equal exactly width * 0.2, regardless of what the actual rendered width is.
    expect(computeCameraX(1075, 1075, 1200)).toBeCloseTo(240, 1)
    expect(computeCameraX(1075, 1075, 600)).toBeCloseTo(120, 1)
    expect(computeCameraX(0, 1075, 1200)).toBe(0)
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/remotion/sceneElement.test.ts`
Expected: FAIL — `computeCameraX` is not exported from `ParallaxScene.tsx` yet.

**Step 3: Implement**

In `src/remotion/ParallaxScene.tsx`, replace the fixed-pixel constant and inline math with a proportional, exported helper:

```ts
const MAX_PAN_RATIO = 0.2   // design spec: 240px of drift at a 1200px-wide canvas → 240/1200
```

Remove the old `const MAX_CAMERA_PAN = 380` line. Add (exported, above the component):

```ts
export function computeCameraX(loopedFrame: number, loopFrames: number, sceneWidth: number): number {
  return (loopedFrame / loopFrames) * sceneWidth * MAX_PAN_RATIO
}
```

Update the component body (currently `const cameraX = (loopedFrame / AMBIENT_LOOP_FRAMES) * MAX_CAMERA_PAN`) to:

```ts
const cameraX = computeCameraX(loopedFrame, AMBIENT_LOOP_FRAMES, dims.w)
```

In `src/remotion/SceneElement.tsx`, extend `SceneElementConfig` (around line 40) with two optional fields so existing Gilded configs (which omit them) keep today's exact behavior:

```ts
export interface SceneElementConfig {
  // ...existing fields...
  /** Defaults to 'fill' (today's behavior — correct for tiled engraving PNGs).
   *  Use 'cover' for photographic panoramic plates so they crop instead of stretch. */
  imageFit?: 'fill' | 'cover'
  /** CSS object-position, only meaningful when imageFit is 'cover'. Defaults to 'center'. */
  imagePosition?: string
}
```

Update the `<img>` render (currently hardcoded `objectFit: 'fill'`):

```tsx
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
  // ...unchanged svgFallback branch...
)}
```

**Step 4: Run test to verify it passes**

Run: `bun test src/remotion/sceneElement.test.ts`
Expected: PASS (3 assertions)

**Step 5: Full build check**

Run: `bun run build`
Expected: exits 0. (`SceneElementConfig` additions are optional fields — no existing `sceneData/e_gilded.tsx` config needs changes to keep compiling.)

**Step 6: Commit**

```bash
git add src/remotion/SceneElement.tsx src/remotion/ParallaxScene.tsx src/remotion/sceneElement.test.ts
git commit -m "feat: proportional camera pan + opt-in cover fit for panoramic layers"
```

---

## Task 2: Era parallax palette table + shared procedural scene generators

**Files:**
- Create: `src/data/eraParallaxPalettes.ts`
- Create: `src/remotion/proceduralScene.tsx`
- Test: `src/remotion/proceduralScene.test.ts`

**IMPORTANT — no `dangerouslySetInnerHTML`.** The design prototype builds these shapes as concatenated SVG markup strings. Do not port that approach — build real JSX elements (arrays of `<rect>`/`<ellipse>`/`<line>`/`<circle>` etc., each with a stable `key`) instead. Same visual geometry, no raw-HTML injection, and it's testable by inspecting element props directly.

**Step 1: Write the failing test**

```tsx
// src/remotion/proceduralScene.test.ts
import { describe, expect, test } from 'bun:test'
import { skyLayer } from './proceduralScene'
import { ERA_PARALLAX_PALETTES } from '../data/eraParallaxPalettes'

describe('skyLayer', () => {
  test('renders gradient stops using the given palette colors', () => {
    const nodes = skyLayer(400, 260, ERA_PARALLAX_PALETTES.E_ACA_ERA, 'test')
    // nodes is an array of React elements; find the gradient <stop> children by walking props.
    const stopColors = nodes
      .flatMap(n => (n.props?.children ?? []))
      .flat()
      .filter((c: any) => c?.type === 'stop')
      .map((c: any) => c.props['stop-color'])
    expect(stopColors).toContain('#02080c')  // E_ACA_ERA sky[0]
    expect(stopColors).toContain('#0e3440')  // E_ACA_ERA sky[2]
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/remotion/proceduralScene.test.ts`
Expected: FAIL — modules don't exist yet.

**Step 3: Implement the palette table**

```ts
// src/data/eraParallaxPalettes.ts
export interface EraParallaxPalette {
  bg: string
  sky: [string, string, string]
  glow: string
  smog: string
  far: [string, string, string, string]
  mid: [string, string, string, string]
  win: string
  road: string
  ground: string
}

// Ported verbatim from the design handoff (Cinematic Screens.dc.html, const PAL).
export const ERA_PARALLAX_PALETTES: Record<string, EraParallaxPalette> = {
  E_GILDED:        { bg: '#0d0600', sky: ['#060200', '#1a0a02', '#3a1e08'], glow: '#7c3a00', smog: '#2a1508', far: ['#1a0d06', '#1f1008', '#150b04', '#120903'], mid: ['#2a1308', '#301508', '#251005', '#1e0f06'], win: '#3a1a08', road: '#120a04', ground: '#1a0d06' },
  E_PROGRESSIVE:   { bg: '#06090f', sky: ['#04060c', '#0a1020', '#16233a'], glow: '#1a3a6e', smog: '#16233a', far: ['#0a1018', '#0e1626', '#080f1c', '#0a1220'], mid: ['#12203a', '#182a48', '#101c30', '#0e1828'], win: '#2a4a7a', road: '#0a1220', ground: '#0e1626' },
  E_NEW_DEAL:      { bg: '#060a06', sky: ['#030805', '#08160e', '#123a26'], glow: '#1a5a3a', smog: '#123a26', far: ['#08140d', '#0c1e14', '#06120c', '#0a1810'], mid: ['#123a26', '#164a30', '#0e2e1e', '#0c281a'], win: '#2a6a48', road: '#08160e', ground: '#0c1e14' },
  E_GREAT_SOCIETY: { bg: '#06060f', sky: ['#06040c', '#100a22', '#241640'], glow: '#3a1a6e', smog: '#241640', far: ['#0e0a18', '#140e26', '#0a081c', '#100c20'], mid: ['#241640', '#2e1c50', '#1a1030', '#180e2a'], win: '#4a2a7a', road: '#100c20', ground: '#140e26' },
  E_MANAGED_CARE:  { bg: '#0a0305', sky: ['#0a0305', '#1c080f', '#3a1420'], glow: '#7c2030', smog: '#3a1420', far: ['#180a10', '#1f0d14', '#12070c', '#1a090f'], mid: ['#3a1420', '#4a1a2a', '#2e1018', '#280e16'], win: '#7a2a3a', road: '#160609', ground: '#1c080f' },
  E_ACA_ERA:       { bg: '#000508', sky: ['#02080c', '#06161c', '#0e3440'], glow: '#1a5566', smog: '#0e3440', far: ['#08161a', '#0c2026', '#06121a', '#0a1c22'], mid: ['#0e3440', '#164450', '#0a2830', '#0a2028'], win: '#2a6678', road: '#010a0d', ground: '#06161c' },
}
```

**Step 4: Implement the procedural generators as real JSX**

Ported from the design handoff's `skySVG`/`farSVG`/`midSVG`/`cobbleSVG`/`roadSVG`/`groundSVG`/`horseSVG`/`workerSVG` (`Cinematic Screens.dc.html:520-612`), same geometry/formulas, rewritten to build JSX element arrays instead of markup strings. Each function's return type matches `SceneElementConfig['svgFallback']`'s signature: `(w: number, h: number) => React.ReactNode`.

```tsx
// src/remotion/proceduralScene.tsx
import React from 'react'
import type { EraParallaxPalette } from '../data/eraParallaxPalettes'

const rn = (n: number) => Math.round(n * 100) / 100

const FAR_SPECS: [number, number, number][] = [
  [0.010, 0.044, 0.68], [0.062, 0.032, 0.52], [0.102, 0.052, 0.74], [0.165, 0.038, 0.60],
  [0.212, 0.058, 0.80], [0.282, 0.033, 0.55], [0.324, 0.048, 0.66], [0.382, 0.038, 0.58],
  [0.430, 0.054, 0.76], [0.496, 0.032, 0.50], [0.538, 0.044, 0.68], [0.592, 0.048, 0.63],
  [0.650, 0.054, 0.77], [0.716, 0.038, 0.56], [0.764, 0.050, 0.71], [0.826, 0.033, 0.54],
  [0.868, 0.052, 0.73], [0.933, 0.040, 0.60],
]
const MID_SPECS: [number, number, number][] = [
  [0.010, 0.058, 0.72], [0.078, 0.044, 0.58], [0.132, 0.068, 0.78], [0.212, 0.050, 0.64],
  [0.274, 0.072, 0.82], [0.360, 0.042, 0.60], [0.414, 0.062, 0.74], [0.490, 0.048, 0.62],
  [0.552, 0.070, 0.80], [0.636, 0.044, 0.58], [0.692, 0.060, 0.72], [0.766, 0.052, 0.66],
  [0.832, 0.068, 0.78], [0.914, 0.048, 0.60], [0.968, 0.026, 0.52],
]

/** Returns the sky gradient/glow rects + smog ellipses as an array of JSX elements. */
export function skyLayer(w: number, h: number, p: EraParallaxPalette, uid: string): React.ReactElement[] {
  const nodes: React.ReactElement[] = [
    <defs key="defs">
      <linearGradient id={`sk${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color={p.sky[0]} />
        <stop offset="55%" stop-color={p.sky[1]} />
        <stop offset="100%" stop-color={p.sky[2]} />
      </linearGradient>
      <radialGradient id={`gl${uid}`} cx="50%" cy="100%" r="55%">
        <stop offset="0%" stop-color={p.glow} stop-opacity="0.75" />
        <stop offset="100%" stop-color={p.glow} stop-opacity="0" />
      </radialGradient>
    </defs>,
    <rect key="sky-fill" width={w} height={h} fill={`url(#sk${uid})`} />,
    <rect key="glow-fill" width={w} height={h} fill={`url(#gl${uid})`} />,
  ]
  const smog: [number, number, number, number, number][] = [
    [0.08, 0.32, 0.09, 0.11, 0.5], [0.21, 0.22, 0.12, 0.14, 0.42], [0.38, 0.38, 0.10, 0.10, 0.48],
    [0.55, 0.26, 0.13, 0.12, 0.38], [0.70, 0.34, 0.11, 0.09, 0.45], [0.85, 0.20, 0.09, 0.13, 0.40],
  ]
  smog.forEach((e, i) => {
    nodes.push(<ellipse key={`smog-${i}`} cx={rn(e[0] * w)} cy={rn(e[1] * h)} rx={rn(e[2] * w)} ry={rn(e[3] * h)} fill={p.smog} opacity={e[4]} />)
  })
  return nodes
}

export function farLayer(w: number, h: number, p: EraParallaxPalette): React.ReactElement[] {
  const nodes: React.ReactElement[] = []
  FAR_SPECS.forEach((sp, i) => {
    const bx = sp[0] * w, bw = sp[1] * w, bh = sp[2] * h, c = p.far[i % p.far.length]
    const stX = bx + bw * 0.62, stH = Math.max(20, h * 0.06)
    nodes.push(<rect key={`bldg-${i}`} x={rn(bx)} y={rn(h - bh)} width={rn(bw)} height={rn(bh)} fill={c} />)
    if (i % 3 !== 1) {
      nodes.push(<rect key={`stack-${i}`} x={rn(stX)} y={rn(h - bh - stH)} width={7} height={rn(stH)} fill={c} />)
      nodes.push(<ellipse key={`smoke-a-${i}`} cx={rn(stX + 3.5)} cy={rn(h - bh - stH - h * 0.025)} rx={rn(h * 0.022)} ry={rn(h * 0.018)} fill={p.smog} opacity={0.45} />)
      nodes.push(<ellipse key={`smoke-b-${i}`} cx={rn(stX + 8)} cy={rn(h - bh - stH - h * 0.052)} rx={rn(h * 0.030)} ry={rn(h * 0.023)} fill={p.smog} opacity={0.28} />)
    }
  })
  return nodes
}

export function midLayer(w: number, h: number, p: EraParallaxPalette): React.ReactElement[] {
  const nodes: React.ReactElement[] = []
  MID_SPECS.forEach((sp, i) => {
    const bx = sp[0] * w, bw = sp[1] * w, bh = sp[2] * h, c = p.mid[i % p.mid.length]
    const stX = bx + bw * 0.6, stH = Math.max(24, h * 0.08)
    const winW = Math.max(6, bw * 0.14), winH = Math.max(8, bh * 0.08), gX = bw * 0.22, gY = bh * 0.14
    nodes.push(<rect key={`bldg-${i}`} x={rn(bx)} y={rn(h - bh)} width={rn(bw)} height={rn(bh)} fill={c} />)
    for (let row = 1; row * gY < bh * 0.8; row++) {
      for (let col = 0; (col + 0.5) * gX < bw * 0.85; col++) {
        nodes.push(<rect key={`win-${i}-${row}-${col}`} x={rn(bx + bw * 0.08 + col * gX)} y={rn(h - bh + row * gY)} width={rn(winW)} height={rn(winH)} fill={p.win} opacity={0.5} />)
      }
    }
    if (i % 2 === 0) {
      nodes.push(<rect key={`stack-${i}`} x={rn(stX)} y={rn(h - bh - stH)} width={8} height={rn(stH)} fill={c} />)
      nodes.push(<ellipse key={`smoke-${i}`} cx={rn(stX + 4)} cy={rn(h - bh - stH - h * 0.035)} rx={rn(h * 0.028)} ry={rn(h * 0.022)} fill={p.smog} opacity={0.5} />)
    }
  })
  return nodes
}

export function cobbleLayer(w: number, h: number, p: EraParallaxPalette): React.ReactElement[] {
  const nodes: React.ReactElement[] = [<rect key="base" width={w} height={h} fill={p.ground} />]
  const sW = 28, sH = 12, gX = 4, gY = 3, rows = Math.ceil(h / (sH + gY)) + 1
  for (let row = 0; row < rows; row++) {
    const off = (row % 2) * ((sW + gX) / 2), cols = Math.ceil(w / (sW + gX)) + 2
    for (let col = -1; col < cols; col++) {
      nodes.push(<rect key={`stone-${row}-${col}`} x={rn(col * (sW + gX) - off)} y={rn(row * (sH + gY) + 4)} width={sW} height={sH} rx={1.5} fill={p.far[2]} stroke={p.bg} strokeWidth={0.5} opacity={0.78} />)
    }
  }
  return nodes
}

export function roadLayer(w: number, h: number, p: EraParallaxPalette): React.ReactElement[] {
  const nodes: React.ReactElement[] = [<rect key="base" width={w} height={h} fill={p.road} />]
  ;[0.32, 0.62].forEach((ry, i) => {
    nodes.push(<rect key={`rut-a-${i}`} x={0} y={rn(h * ry - 3)} width={w} height={6} fill={p.bg} opacity={0.7} />)
    nodes.push(<rect key={`rut-b-${i}`} x={0} y={rn(h * ry - 1)} width={w} height={2} fill={p.bg} opacity={0.5} />)
  })
  ;[0.08, 0.19, 0.33, 0.47, 0.58, 0.72, 0.85, 0.94].forEach((rx, i) => {
    nodes.push(<ellipse key={`pebble-${i}`} cx={rn(rx * w)} cy={rn(h * (0.2 + (i % 3) * 0.28))} rx={4} ry={2.5} fill={p.far[0]} opacity={0.5} />)
  })
  return nodes
}

export function groundLayer(w: number, h: number, p: EraParallaxPalette): React.ReactElement[] {
  const nodes: React.ReactElement[] = [
    <rect key="base" width={w} height={h} fill={p.bg} />,
    <rect key="top-edge" width={w} height={3} fill={p.ground} opacity={0.8} />,
    <rect key="bottom-edge" x={0} y={rn(h - 6)} width={w} height={6} fill={p.bg} />,
  ]
  ;[0.05, 0.18, 0.32, 0.46, 0.60, 0.74, 0.88].forEach((rx, i) => {
    nodes.push(<rect key={`curbstone-${i}`} x={rn(rx * w)} y={rn(h * 0.25)} width={rn(w * 0.10)} height={rn(h * 0.5)} rx={1} fill={p.far[3]} stroke={p.bg} strokeWidth={0.5} opacity={0.6} />)
  })
  return nodes
}

export function horseCartLayer(w: number, h: number, p: EraParallaxPalette): React.ReactElement[] {
  const c = p.far[0]
  const hbx = w * 0.04, hby = h * 0.28, hbw = w * 0.36, hbh = h * 0.30, hr = h * 0.12
  const cx = w * 0.44, cy = h * 0.26, cw = w * 0.52, ch = h * 0.34, wR = h * 0.20, wY = cy + ch + wR * 0.35
  const nodes: React.ReactElement[] = [
    <rect key="cart-body" x={rn(cx)} y={rn(cy)} width={rn(cw)} height={rn(ch)} rx={2} fill={c} />,
  ]
  ;[0.25, 0.5, 0.75].forEach((ry, i) => {
    nodes.push(<line key={`plank-${i}`} x1={rn(cx)} y1={rn(cy + ch * ry)} x2={rn(cx + cw)} y2={rn(cy + ch * ry)} stroke={p.bg} strokeWidth={1.5} opacity={0.5} />)
  })
  ;[cx + cw * 0.22, cx + cw * 0.78].forEach((wcx, wi) => {
    nodes.push(<circle key={`wheel-rim-${wi}`} cx={rn(wcx)} cy={rn(wY)} r={rn(wR)} fill="none" stroke={c} strokeWidth={3} />)
    nodes.push(<circle key={`wheel-hub-${wi}`} cx={rn(wcx)} cy={rn(wY)} r={rn(wR * 0.15)} fill={c} />)
    ;[0, 45, 90, 135].forEach((d, si) => {
      const a = (d * Math.PI) / 180
      nodes.push(<line key={`spoke-${wi}-${si}`} x1={rn(wcx - Math.cos(a) * wR * 0.88)} y1={rn(wY - Math.sin(a) * wR * 0.88)} x2={rn(wcx + Math.cos(a) * wR * 0.88)} y2={rn(wY + Math.sin(a) * wR * 0.88)} stroke={c} strokeWidth={1.5} />)
    })
  })
  nodes.push(<ellipse key="horse-body" cx={rn(hbx + hbw / 2)} cy={rn(hby + hbh / 2)} rx={rn(hbw / 2)} ry={rn(hbh / 2)} fill={c} />)
  nodes.push(<rect key="horse-neck" x={rn(hbx + hbw * 0.04)} y={rn(hby - hbh * 0.3)} width={rn(hbw * 0.18)} height={rn(hbh * 0.42)} rx={4} fill={c} />)
  nodes.push(<ellipse key="horse-head" cx={rn(hbx + hbw * 0.06)} cy={rn(hby - hbh * 0.28)} rx={rn(hr * 0.7)} ry={rn(hr)} fill={c} />)
  ;[0.18, 0.35, 0.62, 0.80].forEach((lx, li) => {
    nodes.push(<rect key={`leg-${li}`} x={rn(hbx + hbw * lx - 3)} y={rn(hby + hbh * 0.82)} width={5} height={rn(h * 0.28)} fill={c} />)
  })
  nodes.push(<line key="harness-a" x1={rn(hbx + hbw * 0.08)} y1={rn(hby - hbh * 0.1)} x2={rn(cx)} y2={rn(cy + ch * 0.4)} stroke={c} strokeWidth={2} />)
  nodes.push(<line key="harness-b" x1={rn(hbx + hbw * 0.08)} y1={rn(hby + hbh * 0.2)} x2={rn(cx)} y2={rn(cy + ch * 0.6)} stroke={c} strokeWidth={2} />)
  return nodes
}

export function workerFigure(w: number, h: number, color: string): React.ReactElement[] {
  const cx = w / 2, figH = h * 0.90, hr = figH * 0.11, bw = figH * 0.28, bh = figH * 0.42, lh = figH * 0.26
  const gY = h * 0.96, by = gY - lh - bh, brim = bw * 1.3
  return [
    <rect key="leg-l" x={rn(cx - bw * 0.30)} y={rn(by + bh)} width={rn(bw * 0.28)} height={rn(lh)} rx={2} fill={color} />,
    <rect key="leg-r" x={rn(cx + bw * 0.04)} y={rn(by + bh + lh * 0.08)} width={rn(bw * 0.28)} height={rn(lh * 0.92)} rx={2} fill={color} />,
    <rect key="torso" x={rn(cx - bw / 2)} y={rn(by)} width={rn(bw)} height={rn(bh)} rx={3} fill={color} />,
    <circle key="head" cx={rn(cx)} cy={rn(by - hr * 0.9)} r={rn(hr)} fill={color} />,
    <rect key="brim" x={rn(cx - brim / 2)} y={rn(by - hr * 1.65)} width={rn(brim)} height={rn(hr * 0.4)} fill={color} />,
    <rect key="crown" x={rn(cx - bw * 0.26)} y={rn(by - hr * 1.65 - hr * 1.5)} width={rn(bw * 0.52)} height={rn(hr * 1.55)} fill={color} />,
  ]
}
```

**Step 5: Run test to verify it passes**

Run: `bun test src/remotion/proceduralScene.test.ts`
Expected: PASS

**Step 6: Full build + commit**

Run: `bun run build` — expect success. (Note: this file must be `.tsx`, not `.ts`, since it contains JSX — `bun run build`'s `tsc` step will fail loudly with a clear syntax error if the extension is wrong; if you hit that, rename the file, don't change the syntax.)

```bash
git add src/data/eraParallaxPalettes.ts src/remotion/proceduralScene.tsx src/remotion/proceduralScene.test.ts
git commit -m "feat: era parallax palette table + shared procedural scene generators"
```

---

## Task 3: Wire real panoramic PNGs for Progressive, New Deal, Great Society, Managed Care

**Files:**
- Create: `src/remotion/sceneData/e_progressive.tsx`
- Create: `src/remotion/sceneData/e_new_deal.tsx`
- Create: `src/remotion/sceneData/e_great_society.tsx`
- Create: `src/remotion/sceneData/e_managed_care.tsx`
- Modify: `src/remotion/sceneData/index.ts`

**Step 1: Author the panoramic layer configs**

All 4 eras use the same 4-layer panoramic geometry (design doc's "Layer layout — panoramic scheme"), differing only in `pngPath` prefix. Each layer needs a trivial flat-color `svgFallback` (to satisfy the required `SceneElementConfig` field — it's never actually reached since `pngPath` is always set for these eras, real files confirmed on disk) using that era's palette from Task 2.

Create `src/remotion/sceneData/e_progressive.tsx` (repeat this exact structure for the other 3 eras, swapping the era id / path prefix / palette):

```tsx
import type { SceneElementConfig } from '../SceneElement'
import { ERA_PARALLAX_PALETTES } from '../../data/eraParallaxPalettes'

const PAL = ERA_PARALLAX_PALETTES.E_PROGRESSIVE
const PREFIX = '/images/parallax/e_progressive'

const flatFallback = (color: string) => (w: number, h: number) =>
  <rect width={w} height={h} fill={color} />

export const E_PROGRESSIVE_ELEMENTS: SceneElementConfig[] = [
  {
    id: 'sky', label: 'Sky', artPrompt: 'panoramic sky plate',
    pngPath: `${PREFIX}_sky.png`,
    layout: { x: 0, y: 0, w: 100, h: 100, zIndex: 0 },
    entrance: { type: 'slide-top', startFrame: 0, durationFrames: 40 },
    idle: { type: 'parallax', speed: 0.05 },
    imageFit: 'cover', imagePosition: 'center top',
    svgFallback: flatFallback(PAL.sky[1]),
  },
  {
    id: 'farBg', label: 'Far background', artPrompt: 'panoramic far background plate',
    pngPath: `${PREFIX}_farBg.png`,
    layout: { x: -15, y: 4, w: 130, h: 96, zIndex: 1 },
    entrance: { type: 'slide-bottom', startFrame: 10, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.15 },
    imageFit: 'cover', imagePosition: 'center bottom',
    svgFallback: flatFallback(PAL.far[0]),
  },
  {
    id: 'midGround', label: 'Mid ground', artPrompt: 'panoramic mid-ground plate',
    pngPath: `${PREFIX}_midGround.png`,
    layout: { x: -18, y: 8, w: 136, h: 92, zIndex: 2 },
    entrance: { type: 'slide-bottom', startFrame: 20, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.35 },
    imageFit: 'cover', imagePosition: 'center bottom',
    svgFallback: flatFallback(PAL.mid[0]),
  },
  {
    id: 'foreground', label: 'Foreground', artPrompt: 'panoramic foreground plate',
    pngPath: `${PREFIX}_foreground.png`,
    layout: { x: -20, y: 14, w: 140, h: 86, zIndex: 4 },
    entrance: { type: 'slide-bottom', startFrame: 34, durationFrames: 48 },
    idle: { type: 'parallax', speed: 0.6 },
    imageFit: 'cover', imagePosition: 'center bottom',
    svgFallback: flatFallback(PAL.mid[1]),
  },
]

export const E_PROGRESSIVE_SPRITES = []
```

Repeat for:
- `e_new_deal.tsx` — `PAL = ERA_PARALLAX_PALETTES.E_NEW_DEAL`, `PREFIX = '/images/parallax/e_new_deal'`, export names `E_NEW_DEAL_ELEMENTS` / `E_NEW_DEAL_SPRITES`.
- `e_great_society.tsx` — `PAL = ERA_PARALLAX_PALETTES.E_GREAT_SOCIETY`, `PREFIX = '/images/parallax/e_great_society'`, export names `E_GREAT_SOCIETY_ELEMENTS` / `E_GREAT_SOCIETY_SPRITES`.
- `e_managed_care.tsx` — `PAL = ERA_PARALLAX_PALETTES.E_MANAGED_CARE`, `PREFIX = '/images/parallax/e_managed_care'`, export names `E_MANAGED_CARE_ELEMENTS` / `E_MANAGED_CARE_SPRITES`.

No sprite walkers for these 4 (design doc: sprite walk-cycles are "suppressed when an era has photographic layers" — matches the prototype's `this.sprites = png ? [] : ...`).

**Step 2: Register in SCENE_DATA**

Modify `src/remotion/sceneData/index.ts`:

```ts
import { E_GILDED_ELEMENTS, E_GILDED_SPRITES } from './e_gilded'
import { E_PROGRESSIVE_ELEMENTS, E_PROGRESSIVE_SPRITES } from './e_progressive'
import { E_NEW_DEAL_ELEMENTS, E_NEW_DEAL_SPRITES } from './e_new_deal'
import { E_GREAT_SOCIETY_ELEMENTS, E_GREAT_SOCIETY_SPRITES } from './e_great_society'
import { E_MANAGED_CARE_ELEMENTS, E_MANAGED_CARE_SPRITES } from './e_managed_care'
import type { SceneElementConfig, SpriteWalkerConfig } from '../SceneElement'

export type SceneData = {
  elements: SceneElementConfig[]
  sprites: SpriteWalkerConfig[]
}

export const SCENE_DATA: Record<string, SceneData> = {
  E_GILDED:        { elements: E_GILDED_ELEMENTS,        sprites: E_GILDED_SPRITES },
  E_PROGRESSIVE:   { elements: E_PROGRESSIVE_ELEMENTS,   sprites: E_PROGRESSIVE_SPRITES },
  E_NEW_DEAL:      { elements: E_NEW_DEAL_ELEMENTS,      sprites: E_NEW_DEAL_SPRITES },
  E_GREAT_SOCIETY: { elements: E_GREAT_SOCIETY_ELEMENTS, sprites: E_GREAT_SOCIETY_SPRITES },
  E_MANAGED_CARE:  { elements: E_MANAGED_CARE_ELEMENTS,  sprites: E_MANAGED_CARE_SPRITES },
}
```

(`E_ACA_ERA` is added in Task 4, since it needs the procedural branch instead.)

**Step 3: Type-check**

Run: `bun run build`
Expected: exits 0.

**Step 4: Manual verification**

Run the dev server from this worktree on an unused port (`bun run dev -- --port <port>`), play through to each of these 4 eras' `ERA_INTRO` phase, confirm the panoramic photo layers render (not blank, not stretched — `object-fit: cover` should crop cleanly), confirm parallax pan works on idle. Kill the background server when done. If reaching all 4 eras via full play-through is impractical, it's acceptable to verify the first 1-2 live and confirm the others via curling each `/images/parallax/e_x_*.png` path for a 200 plus reading the resulting component tree statically.

**Step 5: Commit**

```bash
git add src/remotion/sceneData/e_progressive.tsx src/remotion/sceneData/e_new_deal.tsx src/remotion/sceneData/e_great_society.tsx src/remotion/sceneData/e_managed_care.tsx src/remotion/sceneData/index.ts
git commit -m "feat: wire real panoramic parallax art for 4 eras"
```

---

## Task 4: Procedural fallback scene for E_ACA_ERA (the one era with no art)

**Files:**
- Create: `src/remotion/sceneData/e_aca_era.tsx`
- Modify: `src/remotion/sceneData/index.ts`

**Step 1: Author the procedural element + sprite configs**

This is the one era that needs the Gilded-style procedural scheme (design doc's "Layer layout — procedural / Gilded scheme" + `SPRITES` table), using `E_ACA_ERA`'s palette and the generators from Task 2. Each `svgFallback` wraps its generator's returned element array in a `<>` fragment:

```tsx
import type { SceneElementConfig, SpriteWalkerConfig } from '../SceneElement'
import { ERA_PARALLAX_PALETTES } from '../../data/eraParallaxPalettes'
import { skyLayer, farLayer, midLayer, cobbleLayer, roadLayer, groundLayer, horseCartLayer, workerFigure } from '../proceduralScene'

const PAL = ERA_PARALLAX_PALETTES.E_ACA_ERA

export const E_ACA_ERA_ELEMENTS: SceneElementConfig[] = [
  {
    id: 'sky', label: 'Sky', artPrompt: 'procedural sky gradient with smog',
    layout: { x: 0, y: 0, w: 100, h: 65, zIndex: 0 },
    entrance: { type: 'slide-top', startFrame: 0, durationFrames: 40 },
    svgFallback: (w, h) => <>{skyLayer(w, h, PAL, 'aca')}</>,
  },
  {
    id: 'far', label: 'Far buildings', artPrompt: 'distant building silhouettes',
    layout: { x: -50, y: 8, w: 200, h: 65, zIndex: 1 },
    entrance: { type: 'slide-bottom', startFrame: 10, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.2 },
    svgFallback: (w, h) => <>{farLayer(w, h, PAL)}</>,
  },
  {
    id: 'mid', label: 'Mid buildings', artPrompt: 'mid-ground buildings with lit windows',
    layout: { x: -60, y: 28, w: 220, h: 55, zIndex: 2 },
    entrance: { type: 'slide-bottom', startFrame: 20, durationFrames: 50 },
    idle: { type: 'parallax', speed: 0.5 },
    svgFallback: (w, h) => <>{midLayer(w, h, PAL)}</>,
  },
  {
    id: 'cobbleL', label: 'Left sidewalk', artPrompt: 'cobblestone sidewalk',
    layout: { x: 0, y: 63, w: 15, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => <>{cobbleLayer(w, h, PAL)}</>,
  },
  {
    id: 'road', label: 'Road', artPrompt: 'street with wheel ruts',
    layout: { x: 15, y: 63, w: 70, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => <>{roadLayer(w, h, PAL)}</>,
  },
  {
    id: 'cobbleR', label: 'Right sidewalk', artPrompt: 'cobblestone sidewalk',
    layout: { x: 85, y: 63, w: 15, h: 22, zIndex: 3 },
    entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
    svgFallback: (w, h) => <>{cobbleLayer(w, h, PAL)}</>,
  },
  {
    id: 'ground', label: 'Ground', artPrompt: 'curb strip',
    layout: { x: 0, y: 83, w: 100, h: 17, zIndex: 7 },
    entrance: { type: 'slide-bottom', startFrame: 2, durationFrames: 30 },
    svgFallback: (w, h) => <>{groundLayer(w, h, PAL)}</>,
  },
  {
    id: 'horse', label: 'Vehicle silhouette', artPrompt: 'period-appropriate vehicle silhouette',
    layout: { x: 28, y: 60, w: 22, h: 24, zIndex: 5 },
    entrance: { type: 'slide-right', startFrame: 60, durationFrames: 45 },
    idle: { type: 'parallax', speed: 0.8 },
    svgFallback: (w, h) => <>{horseCartLayer(w, h, PAL)}</>,
  },
]

export const E_ACA_ERA_SPRITES: SpriteWalkerConfig[] = [
  { id: 'w1', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 64, h: 9, zIndex: 4 }, walk: { direction: 'right', speedPx: 0.55, startXPercent: 10 } },
  { id: 'w2', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 64, h: 9, zIndex: 4 }, walk: { direction: 'left', speedPx: 0.45, startXPercent: 68 } },
  { id: 'w3', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 68, h: 13, zIndex: 5 }, walk: { direction: 'right', speedPx: 1.1, startXPercent: 38 } },
  { id: 'w4', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 68, h: 13, zIndex: 5 }, walk: { direction: 'left', speedPx: 0.9, startXPercent: 82 } },
  { id: 'w5', label: 'Pedestrian', artPrompt: 'pedestrian silhouette', fallbackAspect: 0.45, svgFallback: (w, h) => <>{workerFigure(w, h, PAL.far[0])}</>, lane: { y: 73, h: 17, zIndex: 6 }, walk: { direction: 'right', speedPx: 1.9, startXPercent: 5 } },
]
```

Before writing this, **read `src/remotion/sceneData/e_gilded.tsx`'s sprite config block (lines ~343-392) and `SpriteWalkerConfig`'s exact field names in `src/remotion/SceneElement.tsx:16-36`** to confirm the shape above matches exactly (field names like `fadeEdgePx` may be required/optional — match whatever Gilded's existing sprites use, since that's the config this exact component already consumes correctly).

**Step 2: Register in SCENE_DATA**

Add to `src/remotion/sceneData/index.ts`:
```ts
import { E_ACA_ERA_ELEMENTS, E_ACA_ERA_SPRITES } from './e_aca_era'
// ...
E_ACA_ERA: { elements: E_ACA_ERA_ELEMENTS, sprites: E_ACA_ERA_SPRITES },
```

**Step 3: Type-check + manual verification**

Run: `bun run build` — expect success.

Play through to `E_ACA_ERA`'s `ERA_INTRO` (it's the last era — either play through all 6 eras, or temporarily verify by reading the component tree / confirming `SCENE_DATA.E_ACA_ERA` resolves correctly in a quick scratch check; do not leave any temporary debug edits in the codebase). Confirm the procedural teal-toned scene renders (matches `E_ACA_ERA`'s palette: sky gradient `#02080c → #0e3440`, buildings, sidewalk, pedestrian silhouettes walking).

**Step 4: Commit**

```bash
git add src/remotion/sceneData/e_aca_era.tsx src/remotion/sceneData/index.ts
git commit -m "feat: procedural parallax fallback scene for E_ACA_ERA"
```

---

## Task 5: Wire remaining real Gilded assets (street.png, workers.png) + delete dead Remotion code

**Files:**
- Modify: `src/remotion/sceneData/e_gilded.tsx`
- Delete: `src/remotion/compositions/` (entire directory, 6 files)
- Delete: `src/remotion/layers/` (entire directory, 4 files)

**Step 1: Replace the 4 procedural street-level elements with the real street.png**

In `E_GILDED_ELEMENTS`, replace the `sidewalk_left` / `road` / `sidewalk_right` entries (three separate elements) with a single `street` element using the real asset, matching the design doc's Gilded PNG branch (`L.push(mk('street', 0, 63, 100, 24, 3, 'slide-bottom', 5, 35, 0, 'street', 'fill', 'center top'))`):

```tsx
{
  id: 'street', label: 'Street', artPrompt: 'cobblestone street with road',
  pngPath: '/assets/cinematic/e_gilded/street.png',
  layout: { x: 0, y: 63, w: 100, h: 24, zIndex: 3 },
  entrance: { type: 'slide-bottom', startFrame: 5, durationFrames: 35 },
  svgFallback: (w, h) => <>{cobbleLayer(w, h, PAL)}</>,  // keep existing Cobblestone as the fallback if pngPath 404s; reuse whatever this file already imports from proceduralScene, or its own local equivalent
},
```

Keep the existing `ground` element as-is (design doc keeps `ground` separate from `street` in the Gilded PNG branch too).

**Step 2: Replace the procedural worker sprites with the real workers.png sprite sheet, if it is one**

First inspect the actual file: check `public/assets/cinematic/e_gilded/workers.png`'s dimensions (e.g. via `file` or opening it) to determine whether it's a single horizontal sprite sheet (multiple walk-cycle frames side by side, matching `SpriteSheetConfig`'s `frames`/`frameW`/`frameH` fields in `SceneElement.tsx:8-14`) or a single static image of a worker group. If it's a sprite sheet, wire it via each sprite's `sheet: { pngPath: '/assets/cinematic/e_gilded/workers.png', frames: <N>, fps: 8, frameW: <w>, frameH: <h> } }`. **If you can't determine the frame count/dimensions confidently, leave the existing SVG-fallback worker sprites as-is and note this in your task report — don't guess sprite-sheet geometry, a wrong guess renders garbled frames.**

**Step 3: Delete the dead Remotion code**

```bash
git rm -r src/remotion/compositions src/remotion/layers
```

**Step 4: Type-check**

Run: `bun run build`
Expected: exits 0 (confirms nothing outside those directories imported them, matching the ground-truth grep already done — if the build fails here, STOP and report, don't blindly fix imports; it would mean the earlier dead-code determination was wrong).

**Step 5: Manual verification**

Play through `E_GILDED`'s `ERA_INTRO`, confirm the street now renders as the real photographic/engraving PNG instead of the procedural cobblestone+road rects, confirm nothing else regressed.

**Step 6: Commit**

```bash
git add src/remotion/sceneData/e_gilded.tsx
git commit -m "feat: wire real Gilded street asset; remove dead Remotion composition code"
```

---

## Task 6: Load cinematic fonts + shared grade/grain/Ken-Burns CSS

**Files:**
- Modify: `index.html:8`
- Modify: `src/index.css`

**Step 1: Add font loading**

Replace the existing Google Fonts `<link>` in `index.html` (currently line 8, IBM Plex Mono + IBM Plex Sans only) to also load Playfair Display and Merriweather (the two the design doc actually uses for titles/headlines — skip the other four serif families it lists as merely "loaded options" unless a later task needs one):

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,400;1,500&family=Merriweather:ital,wght@0,700;0,900;1,400&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
```

**Step 2: Add shared cinematic CSS**

Append to `src/index.css` (ported from the design doc's `<style>` block, `Cinematic Screens.dc.html:19-24`):

```css
@keyframes pkKen {
  0%   { transform: scale(1.06) translate(1.5%, 1%); }
  100% { transform: scale(1.16) translate(-1.5%, -1.5%); }
}
@keyframes pkKen2 {
  0%   { transform: scale(1.1) translate(-1%, 0); }
  100% { transform: scale(1.02) translate(1%, -1%); }
}
@keyframes pkGrain {
  0%   { transform: translate(0, 0); }
  20%  { transform: translate(-6%, 4%); }
  40%  { transform: translate(3%, -5%); }
  60%  { transform: translate(-4%, 2%); }
  80%  { transform: translate(5%, 3%); }
  100% { transform: translate(0, 0); }
}
@keyframes pkFlick {
  0%, 100% { opacity: .85; }
  45%      { opacity: .35; }
  55%      { opacity: .9; }
}

.pk-grain {
  position: absolute;
  inset: -40%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
  opacity: .10;
  pointer-events: none;
  animation: pkGrain 1.2s steps(4) infinite;
}

.pk-scene-frame {
  box-shadow: 0 40px 90px -30px rgba(0, 0, 0, .9), 0 0 0 1px #201c15;
}

.pk-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, rgba(6, 4, 3, 0) 30%, rgba(4, 3, 2, .55) 78%, rgba(2, 1, 1, .9) 100%);
  pointer-events: none;
}

.pk-letterbox {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(4, 3, 2, .72) 0%, transparent 24%, transparent 54%, rgba(4, 3, 2, .94) 100%);
  pointer-events: none;
}
```

**Step 3: Manual verification**

Run the dev server, open any era's cinematic screen, confirm (via browser devtools computed font, or `preview_inspect`) that an element styled `font-family: 'Playfair Display', serif` actually resolves to the loaded webfont, not a system fallback.

**Step 4: Commit**

```bash
git add index.html src/index.css
git commit -m "feat: load Playfair Display/Merriweather + shared cinematic grade CSS"
```

---

## Task 7: Era Intro live parallax reel — full chrome (the primary deliverable)

**Files:**
- Modify: `src/components/EraIntro.tsx:19-79` (cinematic splash block only — do not touch the info-card block, that's Task 8)
- Create: `src/utils/roman.ts`
- Test: `src/utils/roman.test.ts`

**Step 1: Write the failing test for the roman-numeral helper**

The design doc's chrome reads "REEL {{roman}}" and "Chapter {{roman}}" — needs a numeral for era index 1-6.

```ts
// src/utils/roman.test.ts
import { describe, expect, test } from 'bun:test'
import { toRoman } from './roman'

describe('toRoman', () => {
  test('converts era chapter numbers 1-6 to roman numerals', () => {
    expect(toRoman(1)).toBe('I')
    expect(toRoman(4)).toBe('IV')
    expect(toRoman(6)).toBe('VI')
  })
})
```

**Step 2: Run test to verify it fails, then implement**

```ts
// src/utils/roman.ts
const ROMAN_TABLE: [number, string][] = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
]

export function toRoman(n: number): string {
  let remaining = n
  let result = ''
  for (const [value, symbol] of ROMAN_TABLE) {
    while (remaining >= value) {
      result += symbol
      remaining -= value
    }
  }
  return result
}
```

Run: `bun test src/utils/roman.test.ts` — expect PASS.

**Step 3: Rewrite the cinematic splash block**

Read `src/components/EraIntro.tsx:19-79` fully first (already summarized in Ground Truth above — early return, transparent backdrop over the mounted `<ParallaxScene>`, radial vignette, centered text column with icon/label/title/tagline/tap-hint).

Replace it with the full chrome stack from the design doc (`Cinematic Screens.dc.html:87-118`), keeping the existing `onClick={() => setCinematicDone(true)}` advance behavior and the existing `hasScene` transparent-background logic:

- Wrap everything in a `.pk-scene-frame` bordered box (`border-radius: 0`, matches existing square aesthetic — don't add rounding the design doc doesn't call for elsewhere in this codebase).
- Layer order (back to front, all `position: absolute; inset: 0`): (1) the existing transparent div hosting `<ParallaxScene>` (already mounted by `App.tsx`, unchanged), (2) era color wash — `background: var(--era-accent)` translated to an actual hex via `meta.visualIdentity.accentColor`, `mixBlendMode: 'overlay', opacity: 0.22`, (3) `.pk-vignette`, (4) `.pk-letterbox`, (5) `.pk-grain`.
- Top chrome bar (52px, gradient `linear-gradient(180deg,#050403,transparent)`): left `◈ PATCHWORK KINGDOM — REEL {toRoman(state.currentEraIndex + 1)}`, right `{filmYear} / 24fps · LIVE` — derive `filmYear` from the first 4-digit year in `currentEra.years` (e.g. `currentEra.years.match(/\d{4}/)?.[0]`).
- 4 corner-tick divs (16×16px, 1px border on two adjacent sides, `opacity: .5`, color `meta.visualIdentity.accentColor`) — copy the 4-corner pattern from `Cinematic Screens.dc.html:100-103` verbatim (top-left border-top+border-left, top-right border-top+border-right, bottom-left border-bottom+border-left, bottom-right border-bottom+border-right).
- Title block, centered, `z-index: 5`: era-number label (12px, letter-spacing .5em, uppercase, `meta.visualIdentity.accentColor`) → ornament rule (two 60px lines flanking a `◆`) → `<h1>` era name (`font-family: 'Playfair Display', serif`, `font-weight: 900`, `font-size: 84px`, `line-height: .98`, color `#f7f0e2`, heavy text-shadow `0 3px 18px rgba(0,0,0,.95), 0 0 60px rgba(0,0,0,.6)`) → tagline (`font-family: 'Playfair Display', serif`, italic, `font-size: 22px`, color `#eadcc0`) → tap-hint (`animation: pkFlick 2.4s ease-in-out .8s infinite`, replacing the current `animate-pulse` Tailwind class).

Keep the click-to-advance behavior on the outer container exactly as today.

**Step 4: Type-check + manual verification**

Run: `bun run build` — expect success.

Play through the cinematic splash for at least 2 eras (one with real parallax art like `E_GILDED`, one procedural-fallback like `E_ACA_ERA` once Task 4 lands — if executing tasks in order this task runs before Task 4 exists for ACA, so verify against `E_GILDED` and `E_PROGRESSIVE` here instead). Confirm: chrome renders, roman numeral is correct for the era index, film grain animates subtly, color wash tints the scene without obscuring it, corner ticks are visible, title uses Playfair Display, tap-to-continue still advances to the info-card screen.

**Step 5: Commit**

```bash
git add src/components/EraIntro.tsx src/utils/roman.ts src/utils/roman.test.ts
git commit -m "feat: full cinematic chrome on the Era Intro parallax reel"
```

---

## Task 8: Chapter Plate — replace the Era Intro info-card screen

**Files:**
- Create: `src/components/ChapterPlate.tsx`
- Modify: `src/components/EraIntro.tsx:81-137` (info-card block — replace its render, keep the same trigger: rendered when `cinematicDone` is true)

**Step 1: Build the ChapterPlate component**

Port `Cinematic Screens.dc.html:169-211` (`1b`), with `1a`'s Ken-Burns technique (`Cinematic Screens.dc.html:136`) applied to its photo pane. Extract all the functional pieces the current info-card already has — theme description, player score list, "Begin Investigation" CTA (dispatching `ADVANCE_FROM_ERA_INTRO`, exactly as today) — into the new split-panel layout:

```tsx
import { useGame } from '../store/GameContext'
import { eraMeta } from '../data/eraMeta'
import { toRoman } from '../utils/roman'

export function ChapterPlate() {
  const { state, dispatch, t, loc, currentEra } = useGame()
  const meta = eraMeta[currentEra.id] ?? eraMeta['E_GILDED']
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const roman = toRoman(state.currentEraIndex + 1)

  return (
    <div dir={dir} className="min-h-screen flex items-center justify-center px-4">
      <button
        onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
        className="fixed top-4 end-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors z-10"
      >
        {t('lang_toggle')}
      </button>

      <div
        className="pk-scene-frame relative w-full max-w-4xl overflow-hidden flex flex-col md:flex-row"
        style={{ background: meta.visualIdentity.gradientTo }}
      >
        {/* Left: gradient panel with ghost numeral + info + CTA */}
        <div
          className="relative flex-1 p-8 md:p-12 flex flex-col"
          style={{ background: `linear-gradient(155deg, ${meta.visualIdentity.gradientFrom} 0%, ${meta.visualIdentity.gradientTo} 100%)` }}
        >
          <div
            className="absolute -top-10 right-4 font-bold pointer-events-none select-none"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 220, lineHeight: 1, color: meta.visualIdentity.accentColor, opacity: 0.05 }}
          >
            {roman}
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="font-mono text-xs uppercase tracking-[0.42em]" style={{ color: meta.visualIdentity.accentColor }}>
              {t('era_label')} {roman}
            </div>
            <div className="flex items-center gap-3 my-4">
              <span className="h-px w-11" style={{ backgroundColor: meta.visualIdentity.accentColor, opacity: 0.6 }} />
              <span className="font-mono text-xs tracking-[0.28em]" style={{ color: meta.visualIdentity.accentColor }}>{currentEra.years}</span>
            </div>
            <h1 className="font-bold leading-tight text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: 44 }}>
              {loc(currentEra.name)}
            </h1>
            <div className="font-mono text-xs uppercase tracking-[0.28em] text-ink-500 mt-6 mb-2">{t('theme_label')}</div>
            <p className="text-sm leading-relaxed text-ink-300">{loc(currentEra.theme_description)}</p>
            <div className="flex-1" />
            <div className="flex gap-5 border-t border-ink-700 pt-4 mt-6 flex-wrap">
              {state.players.map(p => (
                <span key={p.id} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="font-mono text-xs text-ink-400">{p.name}</span>
                </span>
              ))}
            </div>
            <button
              onClick={() => dispatch({ type: 'ADVANCE_FROM_ERA_INTRO' })}
              className="w-full mt-5 font-mono font-bold py-3 tracking-wider uppercase text-ink-950"
              style={{ backgroundColor: meta.visualIdentity.accentColor }}
            >
              {t('begin_investigation')}
            </button>
          </div>
        </div>

        {/* Sprocket strip */}
        <div className="hidden md:flex w-6 bg-black flex-col items-center justify-around py-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="w-2.5 h-4 bg-ink-800 rounded-sm" />
          ))}
        </div>

        {/* Right: Ken-Burns photo pane */}
        <div className="relative flex-1 min-h-[280px] overflow-hidden" style={{ backgroundColor: meta.visualIdentity.gradientFrom }}>
          {meta.media.heroImagePath && (
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${meta.media.heroImagePath})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'saturate(.4) contrast(1.05) brightness(.72)',
                animation: 'pkKen2 24s ease-in-out infinite alternate',
              }}
            />
          )}
          <div className="absolute inset-0 pk-grain" />
          <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 120px 30px rgba(4,3,1,.8)' }} />
        </div>
      </div>
    </div>
  )
}
```

**Step 2: Swap it into EraIntro.tsx**

Replace the info-card `return (...)` block (lines 81-137) with:

```tsx
if (!cinematicDone) {
  // ...unchanged cinematic splash from Task 7...
}

return <ChapterPlate />
```

Add `import { ChapterPlate } from './ChapterPlate'` at the top. Delete the now-unused info-card JSX and the language-toggle button duplicated inside it (kept once, inside `ChapterPlate`).

**Step 3: Type-check + manual verification**

Run: `bun run build` — expect success.

Play through: cinematic splash → tap → Chapter Plate renders with correct roman numeral, era name, theme description, player list, and the "Begin Investigation" button still dispatches `ADVANCE_FROM_ERA_INTRO` and proceeds into the era. Toggle EN/HE and confirm RTL doesn't break the split layout (the `flex-row` should visually mirror via `dir="rtl"` — if it looks wrong, add `md:flex-row-reverse` conditionally, or note the issue in your report rather than silently leaving it broken).

**Step 4: Commit**

```bash
git add src/components/ChapterPlate.tsx src/components/EraIntro.tsx
git commit -m "feat: replace Era Intro info-card with Chapter Plate design"
```

---

## Task 9: Dilemma Reveal restyle — photo band, seal, headline (top of `1c`)

**Files:**
- Modify: `src/components/DilemmaModal.tsx` (the banner added in the previous session's plan — replace it; keep everything below it, i.e. the party-positions section this task does NOT touch — that's Task 10)

**Step 1: Read current state first**

Re-read `src/components/DilemmaModal.tsx` in full before editing — a prior session (this plan's Ground Truth section) already added a plain bordered `<img>` banner using `getDilemmaImagePath`/`hideImageContainerOnError` from `src/utils/assetPaths.ts`. This task replaces that banner only.

**Step 2: Build the photo band + seal + headline**

Port `Cinematic Screens.dc.html:227-243` (top of `1c`):

```tsx
import { getDilemmaImagePath } from '../utils/assetPaths'
import { eraMeta } from '../data/eraMeta'
// ...

// inside RevealScreen, before the existing party-positions section:
const meta = eraMeta[currentEra.id] ?? eraMeta['E_GILDED']  // confirm currentEra is available via useGame() — it is, per selectors.ts
const winningOption = currentDilemma.options[truth.historical_choice_id]

<div className="relative h-[240px] sm:h-[310px] overflow-hidden mb-6">
  <div
    className="absolute inset-0"
    style={{
      backgroundImage: `url(${getDilemmaImagePath(currentDilemma.id)})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center 28%',
      filter: 'saturate(.4) contrast(1.06) brightness(.58)',
      animation: 'pkKen 26s ease-in-out infinite alternate',
    }}
  />
  <div className="absolute inset-0" style={{ background: meta.visualIdentity.accentColor, mixBlendMode: 'color', opacity: 0.4 }} />
  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,3,1,.5) 0%, rgba(5,3,1,.15) 34%, rgba(6,4,2,.8) 78%, #0c0a09 100%)' }} />
  <div className="absolute inset-0 pk-grain" />

  {/* HISTORICAL / RECORD seal */}
  <div
    className="absolute top-4 right-4 sm:top-6 sm:right-8 w-20 h-20 sm:w-[100px] sm:h-[100px] rounded-full flex flex-col items-center justify-center text-center"
    style={{ border: `2px solid ${meta.visualIdentity.accentColor}88`, color: meta.visualIdentity.accentColor, boxShadow: 'inset 0 0 24px rgba(0,0,0,.5)' }}
  >
    <div className="absolute inset-1.5 rounded-full" style={{ border: `1px solid ${meta.visualIdentity.accentColor}88` }} />
    <div className="font-mono text-[8px] tracking-[0.24em]">HISTORICAL</div>
    <div className="font-bold text-sm my-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>RECORD</div>
    <div className="font-mono text-[8px] tracking-[0.24em]">{currentDilemma.year}</div>
  </div>

  {/* Headline */}
  <div className="absolute left-4 right-4 sm:left-8 sm:right-8 bottom-4">
    <div className="font-mono text-[10px] sm:text-[11px] tracking-[0.34em] uppercase" style={{ color: meta.visualIdentity.accentColor }}>
      ✦ {hasPartyPositions ? t('reveal_what_won') : t('what_happened')}
    </div>
    <h2 className="font-bold leading-tight text-white mt-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, textShadow: '0 2px 16px rgba(0,0,0,.9)' }}>
      {loc(winningOption.title)}
    </h2>
  </div>
</div>
```

`currentEra` and `currentDilemma.year` — confirm both are already exposed by `useGame()` (per `CLAUDE.md`'s documented context surface: `currentEra`, `currentDilemma` both listed). `winningOption` — confirm `truth.historical_choice_id` always maps to a valid key in `currentDilemma.options` (per the `Dilemma` type contract, it must — no defensive fallback needed).

**Step 3: Type-check + manual verification**

Run: `bun run build` — expect success.

Play through to a `DILEMMA_REVEAL` screen, confirm the photo band renders with Ken-Burns pan, the seal shows the correct year, the headline shows the historical winning option's title in Playfair Display.

**Step 4: Commit**

```bash
git add src/components/DilemmaModal.tsx
git commit -m "feat: restyle dilemma reveal top band with photo/seal/headline"
```

---

## Task 10: Dilemma Reveal restyle — aged-paper dossier for party positions (`1d`, grafted under `1c`)

**Files:**
- Modify: `src/components/DilemmaModal.tsx` (party-positions section only — currently a 2-column grid of colored cards; everything else — narrative reveal, structural debt, per-player results, world comparison, replay, advance CTA — stays exactly as-is, just visually nested under/after the new dossier card rather than removed)

**Step 1: Build the dossier card**

Port the aged-paper treatment from `Cinematic Screens.dc.html:291` (background) and `:311` (section header, `"Positions Entered Into The Record"`) as a wrapping card around the existing party-positions grid (do not change the grid's underlying data logic — `parties.map(...)`, `isWinner` check, etc. — only its visual container):

```tsx
<div
  className="p-6 sm:p-8 mb-6"
  style={{
    backgroundColor: '#130f09',
    backgroundImage: 'radial-gradient(ellipse at 20% 12%, rgba(120,90,50,.16), transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(80,40,30,.14), transparent 50%)',
    boxShadow: 'inset 0 0 90px rgba(0,0,0,.6)',
  }}
>
  <div
    className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] pb-2.5 mb-4"
    style={{ color: '#8a6a3a', borderBottom: '1px solid #b7a67e' }}
  >
    {t('reveal_party_positions')}
  </div>
  {/* existing parties.map(...) grid goes here, unchanged in logic — just re-skin each
      card's colors to sit on the aged-paper background instead of the dark ink-900 card:
      isWinner ? 'border-emerald-700 bg-[#ece1c6]/90 text-[#2a2016]' : 'border-[#8a734a]/40 bg-[#1d160c]/60 text-[#ddceac]'
      (exact Tailwind arbitrary-value classes — adjust only if these don't read cleanly
      against the dossier background in your manual check) */}
</div>
```

**Step 2: Type-check + manual verification**

Run: `bun run build` — expect success.

Play through to a `DILEMMA_REVEAL` screen with `party_positions` defined (e.g. `D_E0_VAX`), confirm the aged-paper dossier card renders beneath the photo band, party position cards are legible against the parchment background, winner/non-winner styling is still visually distinguishable, and nothing below it (narrative reveal, structural debt, player results, replay, CTA) regressed.

**Step 3: Commit**

```bash
git add src/components/DilemmaModal.tsx
git commit -m "feat: restyle party-positions section as aged-paper dossier card"
```

---

## Task 11: Full regression pass

**Step 1: Type-check + test suite**

Run: `bun run build` — expect exit 0.
Run: `bun test` — expect all tests pass, including `sceneElement.test.ts`, `proceduralScene.test.ts`, `roman.test.ts`, and the pre-existing suites (`responsive.test.ts`, `assetPaths.test.ts`).

**Step 2: Manual pass through the dev server**

For each of the 6 eras, play through `ERA_INTRO` (cinematic reel → Chapter Plate) and at least one `DILEMMA_REVEAL`:
- Confirm parallax renders correctly per era: `E_GILDED` (discrete engraving layers, now including real `street.png`), `E_PROGRESSIVE`/`E_NEW_DEAL`/`E_GREAT_SOCIETY`/`E_MANAGED_CARE` (real panoramic photo plates, `cover`-fit, not stretched), `E_ACA_ERA` (procedural teal-toned fallback scene with walking pedestrian silhouettes).
- Confirm cinematic chrome (REEL header, corner ticks, grain, vignette, color wash) renders per-era with the correct accent color.
- Confirm Chapter Plate's ghost numeral matches the era index, theme description and player list are present, CTA advances correctly.
- Confirm Dilemma Reveal's photo band + seal + headline + aged-paper dossier all render together as one coherent screen, and that replay/per-player-results/world-comparison/advance-CTA (pre-existing functionality) still work.
- Toggle EN/HE on both screens, confirm RTL doesn't visually break the Chapter Plate split layout or the dossier card.
- Confirm the deleted `src/remotion/compositions`/`layers` removal didn't break the build (already checked in Task 5, re-confirm here as part of the full pass).

**Step 3: Fix any regressions found, or report none needed**

If issues are found, fix them and commit:
```bash
git add -A
git commit -m "fix: address regressions from cinematic redesign pass"
```
Skip this commit if nothing needed fixing.

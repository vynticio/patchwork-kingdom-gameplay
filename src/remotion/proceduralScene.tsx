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
    <linearGradient key="lg" id={`sk${uid}`} x1="0" y1="0" x2="0" y2="1">
      <stop key="s0" offset="0%" stop-color={p.sky[0]} />
      <stop key="s1" offset="55%" stop-color={p.sky[1]} />
      <stop key="s2" offset="100%" stop-color={p.sky[2]} />
    </linearGradient>,
    <radialGradient key="rg" id={`gl${uid}`} cx="50%" cy="100%" r="55%">
      <stop key="g0" offset="0%" stop-color={p.glow} stop-opacity="0.75" />
      <stop key="g1" offset="100%" stop-color={p.glow} stop-opacity="0" />
    </radialGradient>,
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

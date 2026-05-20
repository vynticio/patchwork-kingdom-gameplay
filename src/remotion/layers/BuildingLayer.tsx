import React from 'react'

interface Props {
  translateX: number
  eraId: string
  width: number
  height: number
  layer: 'far' | 'mid'
}

function getBuildings(
  eraId: string,
  layer: 'far' | 'mid',
  width: number,
  height: number,
): React.ReactNode[] {
  const groundY = height * 0.72
  const buildings: React.ReactNode[] = []
  const offsetX = -width * 0.5

  // ── E_GILDED — brick factory district ────────────────────────────────────
  if (eraId === 'E_GILDED') {
    const farData = [
      { x: 0,   w: 80,  h: 160, c: '#1a0d06' },
      { x: 90,  w: 60,  h: 120, c: '#1f1008' },
      { x: 160, w: 100, h: 180, c: '#150b04' },
      { x: 270, w: 70,  h: 140, c: '#1a0d06' },
      { x: 350, w: 90,  h: 200, c: '#120903' },
      { x: 450, w: 65,  h: 130, c: '#1f1008' },
      { x: 520, w: 80,  h: 170, c: '#150b04' },
      { x: 610, w: 55,  h: 110, c: '#1a0d06' },
      { x: 680, w: 100, h: 190, c: '#120903' },
      { x: 790, w: 70,  h: 150, c: '#1f1008' },
      { x: 870, w: 90,  h: 160, c: '#150b04' },
      { x: 970, w: 80,  h: 175, c: '#1a0d06' },
    ]
    const midData = [
      { x: 40,  w: 90,  h: 130, c: '#2a1308' },
      { x: 140, w: 70,  h: 100, c: '#301508' },
      { x: 220, w: 110, h: 150, c: '#251005' },
      { x: 340, w: 80,  h: 120, c: '#2a1308' },
      { x: 430, w: 95,  h: 160, c: '#1e0f06' },
      { x: 535, w: 75,  h: 110, c: '#301508' },
      { x: 620, w: 85,  h: 140, c: '#251005' },
      { x: 715, w: 100, h: 135, c: '#2a1308' },
      { x: 825, w: 90,  h: 120, c: '#1e0f06' },
    ]
    const data = layer === 'far' ? farData : midData
    data.forEach(({ x, w, h, c }, i) => {
      const bx = x + offsetX
      buildings.push(<rect key={`b${i}`} x={bx} y={groundY - h} width={w} height={h} fill={c} />)
      if (i % 2 === 0) {
        // Smokestack
        buildings.push(
          <rect key={`st${i}`} x={bx + w * 0.65} y={groundY - h - 36} width={10} height={36} fill={c} />,
        )
        // Smoke puffs
        buildings.push(
          <circle key={`s1${i}`} cx={bx + w * 0.65 + 5} cy={groundY - h - 48} r={8} fill="#2a1a0a" opacity={0.5} />,
          <circle key={`s2${i}`} cx={bx + w * 0.65 + 11} cy={groundY - h - 60} r={10} fill="#2a1a0a" opacity={0.3} />,
        )
      }
    })
  }

  // ── E_PROGRESSIVE — train station ────────────────────────────────────────
  else if (eraId === 'E_PROGRESSIVE') {
    if (layer === 'far') {
      const archData = [
        { x: 0,   w: 320, h: 200, archH: 260 },
        { x: 370, w: 220, h: 170, archH: 210 },
        { x: 630, w: 290, h: 190, archH: 240 },
        { x: 960, w: 260, h: 180, archH: 230 },
      ]
      archData.forEach(({ x, w, h, archH }, i) => {
        const bx = x + offsetX
        buildings.push(<rect key={`body${i}`} x={bx} y={groundY - h} width={w} height={h} fill="#060c14" />)
        buildings.push(
          <path key={`arch${i}`}
            d={`M${bx},${groundY - h} Q${bx + w / 2},${groundY - archH} ${bx + w},${groundY - h}`}
            fill="none" stroke="#0d1f35" strokeWidth={3} />,
        )
        for (let s = 1; s < 5; s++) {
          buildings.push(
            <line key={`strut${i}${s}`}
              x1={bx + (w * s) / 5} y1={groundY - h}
              x2={bx + (w * s) / 5} y2={groundY - h * 0.4}
              stroke="#0d1f35" strokeWidth={2} opacity={0.6} />,
          )
        }
      })
    } else {
      const pillars = [0, 80, 160, 260, 360, 450, 550, 650, 750, 870]
      pillars.forEach((x, i) => {
        const bx = x + offsetX * 0.6
        buildings.push(
          <rect key={`p${i}`} x={bx} y={groundY - 120} width={50} height={120} fill="#0d1f35" opacity={0.8} />,
        )
      })
    }
  }

  // ── E_NEW_DEAL — construction site ────────────────────────────────────────
  else if (eraId === 'E_NEW_DEAL') {
    if (layer === 'far') {
      const farData = [
        { x: 0,   w: 220, h: 180, c: '#081208' },
        { x: 240, w: 170, h: 220, c: '#060e06' },
        { x: 430, w: 250, h: 200, c: '#0a140a' },
        { x: 700, w: 190, h: 190, c: '#081208' },
        { x: 910, w: 160, h: 210, c: '#060e06' },
      ]
      farData.forEach(({ x, w, h, c }, i) => {
        const bx = x + offsetX
        buildings.push(<rect key={`b${i}`} x={bx} y={groundY - h} width={w} height={h} fill={c} />)
        for (let col = 0; col < 4; col++) {
          buildings.push(
            <rect key={`col${i}${col}`}
              x={bx + 10 + col * (w / 4)} y={groundY - h}
              width={8} height={h} fill="#0d1a0d" opacity={0.5} />,
          )
        }
      })
    } else {
      // Scaffolding frames
      const scaff = [{ x: 80, w: 130, h: 160 }, { x: 280, w: 110, h: 140 }, { x: 490, w: 140, h: 170 }, { x: 690, w: 120, h: 155 }, { x: 870, w: 110, h: 145 }]
      scaff.forEach(({ x, w, h }, i) => {
        const bx = x + offsetX * 0.4
        buildings.push(
          <line key={`sv1${i}`} x1={bx} y1={groundY - h} x2={bx} y2={groundY} stroke="#1a2a1a" strokeWidth={3} />,
          <line key={`sv2${i}`} x1={bx + w} y1={groundY - h} x2={bx + w} y2={groundY} stroke="#1a2a1a" strokeWidth={3} />,
        )
        for (let r = 0; r <= 4; r++) {
          buildings.push(
            <line key={`sh${i}${r}`} x1={bx} y1={groundY - (h * r) / 4} x2={bx + w} y2={groundY - (h * r) / 4}
              stroke="#1a2a1a" strokeWidth={2} />,
          )
        }
        // Diagonal braces
        buildings.push(
          <line key={`sd${i}`} x1={bx} y1={groundY - h} x2={bx + w} y2={groundY}
            stroke="#1a2a1a" strokeWidth={1} opacity={0.5} />,
        )
      })
    }
  }

  // ── E_GREAT_SOCIETY — Capitol steps ──────────────────────────────────────
  else if (eraId === 'E_GREAT_SOCIETY') {
    if (layer === 'far') {
      const cx = width * 0.5 + offsetX
      buildings.push(
        <rect key="base" x={cx - 100} y={groundY - 200} width={200} height={200} fill="#0d0d20" />,
        <rect key="wing-l" x={cx - 310} y={groundY - 155} width={215} height={155} fill="#080815" />,
        <rect key="wing-r" x={cx + 95}  y={groundY - 155} width={215} height={155} fill="#080815" />,
        // Dome
        <ellipse key="dome" cx={cx} cy={groundY - 255} rx={70} ry={55} fill="#0a0a1a" />,
        <rect key="drum"   x={cx - 16} y={groundY - 255} width={32} height={60} fill="#0a0a1a" />,
        // Lantern top
        <rect key="lantern" x={cx - 6} y={groundY - 320} width={12} height={25} fill="#0a0a1a" />,
        // Entablature
        <rect key="entab" x={cx - 130} y={groundY - 215} width={260} height={18} fill="#0f0f28" />,
      )
    } else {
      // Column row
      const startX = -width * 0.7
      for (let c = 0; c < 12; c++) {
        const bx = startX + c * 68
        buildings.push(
          <rect key={`col${c}`} x={bx} y={groundY - 145} width={20} height={145} fill="#10103a" opacity={0.9} />,
          <rect key={`cap${c}`} x={bx - 4} y={groundY - 150} width={28} height={8} fill="#10103a" />,
        )
      }
    }
  }

  // ── E_MANAGED_CARE — corporate glass towers ───────────────────────────────
  else if (eraId === 'E_MANAGED_CARE') {
    if (layer === 'far') {
      const towerData = [
        { x: 0,   w: 80,  h: 300, c: '#03030d' },
        { x: 90,  w: 120, h: 350, c: '#050515' },
        { x: 220, w: 100, h: 280, c: '#03030d' },
        { x: 340, w: 140, h: 380, c: '#06061a' },
        { x: 500, w: 90,  h: 310, c: '#03030d' },
        { x: 600, w: 110, h: 360, c: '#050515' },
        { x: 720, w: 100, h: 290, c: '#03030d' },
        { x: 830, w: 130, h: 340, c: '#06061a' },
        { x: 970, w: 95,  h: 300, c: '#03030d' },
      ]
      towerData.forEach(({ x, w, h, c }, i) => {
        const bx = x + offsetX
        buildings.push(<rect key={`t${i}`} x={bx} y={groundY - h} width={w} height={h} fill={c} />)
        for (let gy = 0; gy < h; gy += 18) {
          buildings.push(
            <line key={`g${i}-${gy}`} x1={bx} y1={groundY - h + gy} x2={bx + w} y2={groundY - h + gy}
              stroke="#0a0a25" strokeWidth={1} opacity={0.4} />,
          )
        }
        for (let gx = 0; gx < w; gx += 16) {
          buildings.push(
            <line key={`gv${i}-${gx}`} x1={bx + gx} y1={groundY - h} x2={bx + gx} y2={groundY}
              stroke="#0a0a25" strokeWidth={1} opacity={0.3} />,
          )
        }
      })
    } else {
      const lobbyData = [
        { x: 30,  w: 110, h: 110 }, { x: 190, w: 90,  h: 95 },
        { x: 330, w: 130, h: 115 }, { x: 520, w: 100, h: 100 },
        { x: 680, w: 120, h: 108 }, { x: 860, w: 105, h: 102 },
      ]
      lobbyData.forEach(({ x, w, h }, i) => {
        const bx = x + offsetX * 0.4
        buildings.push(
          <rect key={`l${i}`} x={bx} y={groundY - h} width={w} height={h} fill="#08082a" opacity={0.75} />,
          <rect key={`d${i}`} x={bx + 10} y={groundY - 24} width={w - 20} height={16} fill="#0d0d38" />,
        )
      })
    }
  }

  // ── E_ACA_ERA — clinic corridor ───────────────────────────────────────────
  else if (eraId === 'E_ACA_ERA') {
    if (layer === 'far') {
      const clinicData = [
        { x: 0,   w: 130, h: 120, c: '#001a14' },
        { x: 140, w: 100, h: 100, c: '#00120e' },
        { x: 250, w: 160, h: 130, c: '#001a14' },
        { x: 420, w: 120, h: 110, c: '#001512' },
        { x: 550, w: 140, h: 125, c: '#001a14' },
        { x: 700, w: 110, h: 105, c: '#00120e' },
        { x: 820, w: 150, h: 115, c: '#001a14' },
        { x: 980, w: 120, h: 120, c: '#001512' },
      ]
      clinicData.forEach(({ x, w, h, c }, i) => {
        const bx = x + offsetX
        buildings.push(<rect key={`c${i}`} x={bx} y={groundY - h} width={w} height={h} fill={c} />)
        // Window grid
        for (let wy = 15; wy < h - 15; wy += 25) {
          for (let wx = 10; wx < w - 15; wx += 22) {
            buildings.push(
              <rect key={`w${i}-${wy}-${wx}`} x={bx + wx} y={groundY - h + wy} width={16} height={14}
                fill="#002a20" opacity={0.6} />,
            )
          }
        }
      })
    } else {
      const winData = [
        { x: 30,  w: 80,  h: 85 }, { x: 160, w: 65,  h: 72 },
        { x: 280, w: 90,  h: 88 }, { x: 430, w: 75,  h: 78 },
        { x: 570, w: 85,  h: 82 }, { x: 720, w: 70,  h: 75 },
        { x: 860, w: 80,  h: 80 },
      ]
      winData.forEach(({ x, w, h }, i) => {
        const bx = x + offsetX * 0.4
        buildings.push(
          <rect key={`w${i}`} x={bx} y={groundY - h} width={w} height={h} fill="#002a20" opacity={0.8} />,
          <rect key={`fl${i}`} x={bx + 5} y={groundY - h + 5} width={w - 10} height={5}
            fill="#2dd4bf" opacity={0.25} />,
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

import React from 'react'

interface Props {
  translateX: number
  eraId: string
  width: number
  height: number
}

const GROUND_COLORS: Record<string, string> = {
  E_GILDED:        '#1a0d06',
  E_PROGRESSIVE:   '#090f1a',
  E_NEW_DEAL:      '#0a120a',
  E_GREAT_SOCIETY: '#080815',
  E_MANAGED_CARE:  '#050510',
  E_ACA_ERA:       '#001010',
}

export function ForegroundLayer({ translateX, eraId, width, height }: Props) {
  const groundY = height * 0.72
  const gColor = GROUND_COLORS[eraId] ?? '#0a0a0a'
  const elements: React.ReactNode[] = []

  // Ground strip (3x wide to cover panning)
  elements.push(
    <rect key="ground" x={-width} y={groundY} width={width * 4} height={height - groundY} fill={gColor} />,
  )

  if (eraId === 'E_GILDED') {
    // Cobblestone pattern
    for (let cx = -120; cx < width * 3; cx += 30) {
      elements.push(
        <rect key={`cs${cx}`} x={cx} y={groundY + 3} width={24} height={11} rx={1}
          fill="#1f0f07" stroke="#150a04" strokeWidth={0.5} opacity={0.7} />,
      )
    }
    // Horse-drawn cart silhouette
    elements.push(
      <g key="cart" transform={`translate(${width * 0.3 - width * 0.5}, ${groundY - 30})`}>
        <rect x={0}   y={0}  width={65} height={24} rx={2} fill="#1a0a04" />
        <circle cx={12}  cy={28} r={13} fill="none" stroke="#1a0a04" strokeWidth={3} />
        <circle cx={53}  cy={28} r={13} fill="none" stroke="#1a0a04" strokeWidth={3} />
        <line x1={-45} y1={11} x2={0}  y2={11} stroke="#1a0a04" strokeWidth={2} />
      </g>,
      // Another cart further right
      <g key="cart2" transform={`translate(${width * 0.75 - width * 0.5}, ${groundY - 28})`}>
        <rect x={0} y={0} width={50} height={20} rx={2} fill="#1a0a04" />
        <circle cx={10} cy={24} r={11} fill="none" stroke="#1a0a04" strokeWidth={3} />
        <circle cx={40} cy={24} r={11} fill="none" stroke="#1a0a04" strokeWidth={3} />
        <line x1={-35} y1={9} x2={0} y2={9} stroke="#1a0a04" strokeWidth={2} />
      </g>,
    )
  }

  else if (eraId === 'E_PROGRESSIVE') {
    // Railroad ties
    for (let tx = -120; tx < width * 3; tx += 62) {
      elements.push(
        <rect key={`tie${tx}`} x={tx} y={groundY + 5} width={46} height={9} rx={1} fill="#0d1f35" opacity={0.7} />,
      )
    }
    // Rails
    elements.push(
      <line key="rail1" x1={-width} y1={groundY + 7}  x2={width * 3} y2={groundY + 7}  stroke="#152840" strokeWidth={3} />,
      <line key="rail2" x1={-width} y1={groundY + 12} x2={width * 3} y2={groundY + 12} stroke="#152840" strokeWidth={3} />,
    )
    // Ground steam wisps
    elements.push(
      <ellipse key="st1" cx={width * 0.15 - width * 0.5} cy={groundY - 4} rx={18} ry={9} fill="#1a3050" opacity={0.35} />,
      <ellipse key="st2" cx={width * 0.55 - width * 0.5} cy={groundY - 4} rx={22} ry={11} fill="#1a3050" opacity={0.25} />,
      <ellipse key="st3" cx={width * 0.85 - width * 0.5} cy={groundY - 4} rx={15} ry={7}  fill="#1a3050" opacity={0.3}  />,
    )
  }

  else if (eraId === 'E_NEW_DEAL') {
    // Gravel / dirt pattern
    for (let gx = -120; gx < width * 3; gx += 42) {
      elements.push(
        <rect key={`gr${gx}`} x={gx} y={groundY + 3} width={36} height={7} rx={1} fill="#0f1a0f" opacity={0.8} />,
      )
    }
    // WPA sign posts
    elements.push(
      <g key="sign1">
        <line x1={width * 0.35 - width * 0.5} y1={groundY - 42} x2={width * 0.35 - width * 0.5} y2={groundY}
          stroke="#1a2a1a" strokeWidth={4} />
        <rect x={width * 0.35 - width * 0.5 + 5} y={groundY - 42} width={52} height={24} fill="#1a2a1a" />
      </g>,
      <g key="sign2">
        <line x1={width * 0.72 - width * 0.5} y1={groundY - 38} x2={width * 0.72 - width * 0.5} y2={groundY}
          stroke="#1a2a1a" strokeWidth={4} />
        <rect x={width * 0.72 - width * 0.5 + 5} y={groundY - 38} width={48} height={22} fill="#1a2a1a" />
      </g>,
    )
  }

  else if (eraId === 'E_GREAT_SOCIETY') {
    // Marble steps (5 tiers)
    for (let s = 0; s < 5; s++) {
      elements.push(
        <rect key={`step${s}`}
          x={-width * 0.1 + s * 14 - width * 0.2} y={groundY - s * 9}
          width={width * 1.2 - s * 28} height={9} fill="#0d0d22" opacity={0.8} />,
      )
    }
    // Flag poles
    elements.push(
      <g key="flag1">
        <line x1={-width * 0.05} y1={groundY - 85} x2={-width * 0.05} y2={groundY} stroke="#10103a" strokeWidth={2} />
        <rect x={-width * 0.05 + 1} y={groundY - 85} width={26} height={18} fill="#10103a" />
      </g>,
      <g key="flag2">
        <line x1={width * 0.55} y1={groundY - 85} x2={width * 0.55} y2={groundY} stroke="#10103a" strokeWidth={2} />
        <rect x={width * 0.55 + 1} y={groundY - 85} width={26} height={18} fill="#10103a" />
      </g>,
    )
  }

  else if (eraId === 'E_MANAGED_CARE') {
    // Geometric lobby tiles
    for (let tx = -120; tx < width * 3; tx += 42) {
      for (let ty = 0; ty < height - groundY; ty += 32) {
        elements.push(
          <rect key={`tile${tx}-${ty}`} x={tx} y={groundY + ty} width={40} height={30}
            fill="#060620" stroke="#08082a" strokeWidth={0.5} opacity={0.55} />,
        )
      }
    }
    // HMO brochure stand + reception counter
    elements.push(
      <g key="stand">
        <line x1={width * 0.38 - width * 0.5} y1={groundY - 52} x2={width * 0.38 - width * 0.5} y2={groundY}
          stroke="#08082a" strokeWidth={4} />
        <rect x={width * 0.38 - width * 0.5 + 5} y={groundY - 52} width={14} height={52} fill="#08082a" />
        <rect x={width * 0.38 - width * 0.5 + 7} y={groundY - 48} width={10} height={16} fill="#0d0d38" />
        <rect x={width * 0.38 - width * 0.5 + 7} y={groundY - 28} width={10} height={14} fill="#0d0d38" />
      </g>,
      <g key="counter">
        <rect x={width * 0.6 - width * 0.5} y={groundY - 38} width={130} height={38} rx={2} fill="#08082a" />
        <rect x={width * 0.6 - width * 0.5 + 6} y={groundY - 34} width={42} height={14} fill="#0d0d38" rx={1} />
      </g>,
    )
  }

  else if (eraId === 'E_ACA_ERA') {
    // Linoleum floor tiles
    for (let fx = -120; fx < width * 3; fx += 62) {
      elements.push(
        <rect key={`lin${fx}`} x={fx} y={groundY + 3} width={57} height={24}
          fill="#002020" stroke="#002a1a" strokeWidth={0.5} opacity={0.5} />,
      )
    }
    // Intake counter
    elements.push(
      <g key="counter">
        <rect x={width * 0.22 - width * 0.5} y={groundY - 38} width={130} height={38} rx={2} fill="#002a20" />
        <rect x={width * 0.22 - width * 0.5 + 6} y={groundY - 32} width={44} height={14} fill="#003a2a" rx={1} />
        {/* Monitor */}
        <rect x={width * 0.22 - width * 0.5 + 56} y={groundY - 54} width={32} height={22}
          fill="#001a14" stroke="#2dd4bf" strokeWidth={0.5} opacity={0.6} />
      </g>,
    )
    // Healthcare.gov poster
    elements.push(
      <g key="poster">
        <rect x={width * 0.62 - width * 0.5} y={groundY - 82} width={32} height={44}
          fill="#002a20" stroke="#2dd4bf" strokeWidth={0.5} opacity={0.4} />
        <rect x={width * 0.62 - width * 0.5 + 3} y={groundY - 78} width={26} height={6} fill="#2dd4bf" opacity={0.2} />
        <rect x={width * 0.62 - width * 0.5 + 3} y={groundY - 68} width={18} height={3} fill="#2dd4bf" opacity={0.15} />
        <rect x={width * 0.62 - width * 0.5 + 3} y={groundY - 62} width={22} height={3} fill="#2dd4bf" opacity={0.15} />
      </g>,
    )
    // Waiting room chairs row
    const chairXs = [0.1, 0.3, 0.45, 0.75, 0.9].map(r => r * width - width * 0.5)
    chairXs.forEach((cx, i) => {
      elements.push(
        <g key={`chair${i}`}>
          <rect x={cx} y={groundY - 22} width={22} height={22} fill="#001a14" />
          <rect x={cx - 2} y={groundY - 38} width={4} height={18} fill="#001a14" />
          <rect x={cx + 20} y={groundY - 38} width={4} height={18} fill="#001a14" />
        </g>,
      )
    })
  }

  return (
    <g transform={`translate(${translateX}, 0)`}>
      {elements}
    </g>
  )
}

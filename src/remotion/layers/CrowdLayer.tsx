import React from 'react'

interface Props {
  translateX: number
  eraId: string
  width: number
  height: number
}

const ERA_PALETTE: Record<string, string[]> = {
  E_GILDED:        ['#2a1a0a', '#3a2010', '#1e1206'],
  E_PROGRESSIVE:   ['#0d1f35', '#1a3050', '#091525'],
  E_NEW_DEAL:      ['#0d1a0d', '#1a2a1a', '#091409'],
  E_GREAT_SOCIETY: ['#10103a', '#1a1a50', '#080825'],
  E_MANAGED_CARE:  ['#08082a', '#10103a', '#050518'],
  E_ACA_ERA:       ['#002a20', '#003a2a', '#001a14'],
}

export function CrowdLayer({ translateX, eraId, width, height }: Props) {
  const groundY = height * 0.72
  const palette = ERA_PALETTE[eraId] ?? ERA_PALETTE['E_GILDED']

  // Spread figures across 2× viewport width so pan never shows gaps
  const xPositions = Array.from({ length: 18 }, (_, i) => i * 90 - width * 0.5)

  const figures = xPositions.map((x, i) => {
    const col = palette[i % palette.length]
    const scale = 0.75 + (i % 4) * 0.12
    const figH = 34 * scale
    const figW = 12 * scale
    const figY = groundY - figH
    const hasHat = ['E_GILDED', 'E_PROGRESSIVE'].includes(eraId)
    const hasBriefcase = eraId === 'E_MANAGED_CARE'

    return (
      <g key={i} transform={`translate(${x}, ${figY})`}>
        {/* Body */}
        <rect x={-figW / 2} y={figH * 0.28} width={figW} height={figH * 0.72} rx={2} fill={col} />
        {/* Head */}
        <circle cx={0} cy={figH * 0.15} r={figH * 0.17} fill={col} />
        {/* Top hat */}
        {hasHat && (
          <>
            <rect x={-figW * 0.55} y={figH * 0.01} width={figW * 1.1} height={figH * 0.07} fill={col} />
            <rect x={-figW * 0.3}  y={-figH * 0.13} width={figW * 0.6} height={figH * 0.16} fill={col} />
          </>
        )}
        {/* Briefcase */}
        {hasBriefcase && (
          <rect x={figW * 0.55} y={figH * 0.55} width={figW * 0.7} height={figH * 0.3} rx={1} fill={col} />
        )}
      </g>
    )
  })

  return (
    <g transform={`translate(${translateX}, 0)`}>
      {figures}
    </g>
  )
}

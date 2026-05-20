import React from 'react'

interface Props {
  translateX: number
  skyColor: string
  groundColor: string
  width: number
  height: number
}

export function SkyLayer({ translateX, skyColor, groundColor, width, height }: Props) {
  return (
    <g transform={`translate(${translateX}, 0)`}>
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyColor} />
          <stop offset="100%" stopColor={groundColor} />
        </linearGradient>
      </defs>
      {/* 3x wide so panning never shows empty space */}
      <rect x={-width} y={0} width={width * 4} height={height} fill="url(#skyGrad)" />
    </g>
  )
}

import { useGame } from '../store/GameContext'
import { PATCH_DEPENDENCIES, ERA_ORDER_ALL } from '../data/patches'

const ERA_LABELS: Record<string, string> = {
  E_GILDED:       '1875–1891',
  E_PROGRESSIVE:  '1910–1920',
  E_NEW_DEAL:     '1929–1945',
  E_GREAT_SOCIETY:'1960–1968',
  E_MANAGED_CARE: '1973–1993',
  E_ACA_ERA:      '2009–2020',
}

const COL_W = 220
const ROW_H  = 84
const PAD    = 28
const BOX_W  = 196
const BOX_H  = 64

// Split a label into up to 2 lines of <= ~24 chars on word boundaries.
function wrapLabel(label: string, max = 24): string[] {
  const words = label.split(' ')
  const lines: string[] = ['']
  for (const w of words) {
    const i = lines.length - 1
    if ((lines[i] + ' ' + w).trim().length <= max) lines[i] = (lines[i] + ' ' + w).trim()
    else lines.push(w)
  }
  return lines.slice(0, 2)
}

export function PatchChain() {
  const { state } = useGame()
  const activePatchIds = new Set(state.activePatchIds)

  // Group patches by era in display order
  const byEra: Record<string, string[]> = {}
  for (const [patchId, node] of Object.entries(PATCH_DEPENDENCIES)) {
    if (!byEra[node.era]) byEra[node.era] = []
    byEra[node.era].push(patchId)
  }

  // Assign x/y positions per patch
  const positions: Record<string, { x: number; y: number }> = {}
  ERA_ORDER_ALL.forEach((eraId, col) => {
    const patches = byEra[eraId] ?? []
    patches.forEach((pid, row) => {
      positions[pid] = {
        x: PAD + col * COL_W,
        y: PAD + 44 + row * ROW_H,
      }
    })
  })

  const maxRows = Math.max(...ERA_ORDER_ALL.map(e => (byEra[e] ?? []).length), 1)
  const svgH = PAD * 2 + 44 + maxRows * ROW_H
  const svgW = PAD * 2 + ERA_ORDER_ALL.length * COL_W

  return (
    <div className="overflow-x-auto">
      <svg
        width={svgW}
        height={svgH}
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
        aria-label="Structural patch dependency chain"
      >
        {/* Era column headers */}
        {ERA_ORDER_ALL.map((eraId, col) => (
          <text
            key={eraId}
            x={PAD + col * COL_W + BOX_W / 2}
            y={PAD + 14}
            textAnchor="middle"
            fontSize="11"
            fill="#64748b"
          >
            {ERA_LABELS[eraId] ?? eraId}
          </text>
        ))}

        {/* Column separator lines */}
        {ERA_ORDER_ALL.map((_, col) => col > 0 && (
          <line
            key={`sep-${col}`}
            x1={PAD + col * COL_W - 8}
            y1={PAD + 20}
            x2={PAD + col * COL_W - 8}
            y2={svgH - PAD}
            stroke="#1f2937"
            strokeWidth={1}
          />
        ))}

        {/* Dependency arrows */}
        {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
          if (!node.enables) return null
          const from = positions[patchId]
          if (!from) return null
          return node.enables.map(targetId => {
            const to = positions[targetId]
            if (!to) return null
            const x1 = from.x + BOX_W
            const y1 = from.y + BOX_H / 2
            const x2 = to.x
            const y2 = to.y + BOX_H / 2
            const isActive = activePatchIds.has(patchId) && activePatchIds.has(targetId)
            return (
              <path
                key={`${patchId}-${targetId}`}
                d={`M${x1},${y1} C${x1 + 20},${y1} ${x2 - 20},${y2} ${x2},${y2}`}
                fill="none"
                stroke={isActive ? '#f43f5e' : '#1e3a5f'}
                strokeWidth={isActive ? 1.5 : 1}
                strokeDasharray={isActive ? undefined : '4 3'}
                markerEnd="url(#arrow)"
              />
            )
          })
        })}

        {/* Arrow marker definition */}
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#1e3a5f" />
          </marker>
        </defs>

        {/* Patch boxes */}
        {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
          const pos = positions[patchId]
          if (!pos) return null
          const isActive = activePatchIds.has(patchId)
          return (
            <g key={patchId} transform={`translate(${pos.x},${pos.y})`}>
              <rect
                width={BOX_W}
                height={BOX_H}
                rx={2}
                fill={isActive ? '#1c0a0a' : '#0a1929'}
                stroke={isActive ? '#f43f5e' : '#1e3a5f'}
                strokeWidth={isActive ? 1.5 : 1}
                opacity={isActive ? 1 : 0.65}
              />
              {/* patch ID */}
              <text x={8} y={16} fontSize="9" fill={isActive ? '#f43f5e80' : '#475569'}>{patchId}</text>
              {/* wrapped label */}
              {wrapLabel(node.label).map((line, i) => (
                <text key={i} x={8} y={34 + i * 15} fontSize="12" fontWeight="bold"
                      fill={isActive ? '#e2e8f0' : '#64748b'}>{line}</text>
              ))}
              {/* active indicator */}
              {isActive && (
                <circle cx={BOX_W - 8} cy={8} r={3} fill="#f43f5e" />
              )}
            </g>
          )
        })}
      </svg>

      {/* Legend */}
      <div className="flex gap-4 mt-2 px-1">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm border border-rose-500 bg-rose-950/40" />
          <span className="font-mono text-[10px] text-ink-500">Active patch</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm border border-slate-700 bg-slate-900/40 opacity-60" />
          <span className="font-mono text-[10px] text-ink-500">Pending patch</span>
        </div>
        <div className="flex items-center gap-4 ms-4">
          <div className="w-6 border-t border-rose-500" />
          <span className="font-mono text-[10px] text-ink-500">Active chain</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-6 border-t border-dashed border-slate-600" />
          <span className="font-mono text-[10px] text-ink-500">Potential chain</span>
        </div>
      </div>
    </div>
  )
}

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

// Catalyst pill dimensions
const CAT_W = 180
const CAT_H = 44
// Height of the catalyst band above patch rows.
// Must fit the tallest era's stacked pills: maxCats × (CAT_H + 6px gap) + 8px bottom pad.
// Eras currently top out at 2 catalysts → 2 × 50 + 8 = 108.
const CAT_BAND_H = 108

// Wrap a label into at most 2 lines. Line 1 fills to `max` on word boundaries; ALL remaining
// words go on line 2 (so trailing tokens like a year are never silently dropped). Line 2 may
// run slightly wider than line 1 to fit them, and only ellipsizes if it still overflows.
function wrapLabel(label: string, max = 24): string[] {
  const words = label.split(' ')
  const line1: string[] = []
  let i = 0
  while (i < words.length && [...line1, words[i]].join(' ').length <= max) {
    line1.push(words[i]); i++
  }
  if (line1.length === 0) { line1.push(words[0]); i = 1 }   // first word alone exceeds max
  const rest = words.slice(i).join(' ')
  if (!rest) return [line1.join(' ')]
  const cap = max + 4   // a little extra room on line 2 to preserve trailing tokens (e.g. years)
  const line2 = rest.length > cap ? rest.slice(0, cap - 1).trimEnd() + '…' : rest
  return [line1.join(' '), line2]
}

// Strip leading "BULLETIN: " prefix from catalyst titles
function shortCatalystLabel(title: string): string {
  return title.replace(/^BULLETIN:\s*/i, '').trim()
}

export function PatchChain() {
  const { state, catalystChainNodes } = useGame()
  const activePatchIds = new Set(state.activePatchIds)

  // Group patches by era in display order
  const byEra: Record<string, string[]> = {}
  for (const [patchId, node] of Object.entries(PATCH_DEPENDENCIES)) {
    if (!byEra[node.era]) byEra[node.era] = []
    byEra[node.era].push(patchId)
  }

  // Group catalysts by era
  const catalystsByEra: Record<string, typeof catalystChainNodes> = {}
  for (const cat of catalystChainNodes) {
    if (!catalystsByEra[cat.eraId]) catalystsByEra[cat.eraId] = []
    catalystsByEra[cat.eraId].push(cat)
  }

  // Assign x/y positions for patches (offset down by catalyst band height)
  const patchPositions: Record<string, { x: number; y: number }> = {}
  ERA_ORDER_ALL.forEach((eraId, col) => {
    const patches = byEra[eraId] ?? []
    patches.forEach((pid, row) => {
      patchPositions[pid] = {
        x: PAD + col * COL_W,
        y: PAD + 44 + CAT_BAND_H + row * ROW_H,
      }
    })
  })

  // Assign x/y positions for catalyst nodes
  const catPositions: Record<string, { x: number; y: number }> = {}
  ERA_ORDER_ALL.forEach((eraId, col) => {
    const cats = catalystsByEra[eraId] ?? []
    cats.forEach((cat, idx) => {
      // Stack multiple catalysts vertically within the band (each takes ~CAT_H + 4px gap)
      catPositions[cat.id] = {
        x: PAD + col * COL_W + (BOX_W - CAT_W) / 2,
        y: PAD + 44 + idx * (CAT_H + 6),
      }
    })
  })

  const maxPatchRows = Math.max(...ERA_ORDER_ALL.map(e => (byEra[e] ?? []).length), 1)
  const svgH = PAD * 2 + 44 + CAT_BAND_H + maxPatchRows * ROW_H
  const svgW = PAD * 2 + ERA_ORDER_ALL.length * COL_W

  return (
    <div className="overflow-x-auto">
      <svg
        width={svgW}
        height={svgH}
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
        aria-label="Structural patch dependency chain"
      >
        <defs>
          {/* Arrow marker for patch→patch edges */}
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#1e3a5f" />
          </marker>
          {/* Active (rose) arrow marker — matches active patch-chain stroke */}
          <marker id="arrow-active" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#f43f5e" />
          </marker>
          {/* Violet arrow marker for catalyst→patch edges */}
          <marker id="arrow-catalyst" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#8b5cf6" />
          </marker>
          {/* Active violet arrow */}
          <marker id="arrow-catalyst-active" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#a78bfa" />
          </marker>
        </defs>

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

        {/* Horizontal divider between catalyst band and patch rows */}
        <line
          x1={PAD}
          y1={PAD + 44 + CAT_BAND_H - 8}
          x2={svgW - PAD}
          y2={PAD + 44 + CAT_BAND_H - 8}
          stroke="#312e81"
          strokeWidth={1}
          strokeDasharray="3 4"
          opacity={0.5}
        />

        {/* Catalyst→patch bezier edges */}
        {catalystChainNodes.map(cat => {
          const catPos = catPositions[cat.id]
          if (!catPos) return null
          return cat.connectedPatchIds.map(patchId => {
            const patchPos = patchPositions[patchId]
            if (!patchPos) return null
            const isActive = activePatchIds.has(patchId)
            // Connector from bottom-center of catalyst pill to top-center of patch box
            const x1 = catPos.x + CAT_W / 2
            const y1 = catPos.y + CAT_H
            const x2 = patchPos.x + BOX_W / 2
            const y2 = patchPos.y
            const cy = (y1 + y2) / 2
            return (
              <path
                key={`cat-${cat.id}-${patchId}`}
                d={`M${x1},${y1} C${x1},${cy} ${x2},${cy} ${x2},${y2}`}
                fill="none"
                stroke={isActive ? '#a78bfa' : '#6d28d9'}
                strokeWidth={isActive ? 1.5 : 1.25}
                strokeDasharray={isActive ? undefined : '4 3'}
                markerEnd={isActive ? 'url(#arrow-catalyst-active)' : 'url(#arrow-catalyst)'}
                opacity={isActive ? 1 : 0.85}
              />
            )
          })
        })}

        {/* Patch dependency arrows */}
        {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
          if (!node.enables) return null
          const from = patchPositions[patchId]
          if (!from) return null
          return node.enables.map(targetId => {
            const to = patchPositions[targetId]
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
                markerEnd={isActive ? 'url(#arrow-active)' : 'url(#arrow)'}
              />
            )
          })
        })}

        {/* Catalyst nodes */}
        {catalystChainNodes.map(cat => {
          const pos = catPositions[cat.id]
          if (!pos) return null
          const isActive = cat.connectedPatchIds.some(pid => activePatchIds.has(pid))
          const label = wrapLabel(shortCatalystLabel(cat.titleEn), 22)
          return (
            <g key={cat.id} transform={`translate(${pos.x},${pos.y})`}>
              <rect
                width={CAT_W}
                height={CAT_H}
                rx={CAT_H / 2}
                fill={isActive ? '#1e0a3c' : '#0d0618'}
                stroke={isActive ? '#a78bfa' : '#4c1d95'}
                strokeWidth={isActive ? 1.5 : 1}
                opacity={isActive ? 1 : 0.7}
              />
              {/* ⚡ glyph */}
              <text x={10} y={CAT_H / 2 + 4} fontSize="12" fill={isActive ? '#c4b5fd' : '#6d28d9'}>⚡</text>
              {/* year */}
              <text x={CAT_W - 6} y={14} fontSize="9" fill={isActive ? '#a78bfa80' : '#4c1d95'} textAnchor="end">{cat.year}</text>
              {/* label lines */}
              {label.map((line, i) => (
                <text
                  key={i}
                  x={26}
                  y={label.length === 1 ? CAT_H / 2 + 5 : 18 + i * 14}
                  fontSize="10"
                  fontWeight="bold"
                  fill={isActive ? '#ddd6fe' : '#7c3aed'}
                >{line}</text>
              ))}
            </g>
          )
        })}

        {/* Patch boxes */}
        {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
          const pos = patchPositions[patchId]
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
      <div className="flex flex-wrap gap-4 mt-2 px-1">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full border border-violet-500 bg-violet-950/40" />
          <span className="font-mono text-[10px] text-ink-500">Catalyst</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm border border-rose-500 bg-rose-950/40" />
          <span className="font-mono text-[10px] text-ink-500">Active patch</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm border border-slate-700 bg-slate-900/40 opacity-60" />
          <span className="font-mono text-[10px] text-ink-500">Pending patch</span>
        </div>
        <div className="flex items-center gap-4 ms-4">
          <div className="w-6 border-t border-violet-500" />
          <span className="font-mono text-[10px] text-ink-500">Catalyst → debt</span>
        </div>
        <div className="flex items-center gap-4">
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

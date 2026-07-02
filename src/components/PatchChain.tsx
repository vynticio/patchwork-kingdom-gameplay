import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { PATCH_DEPENDENCIES, ERA_ORDER_ALL } from '../data/patches'
import { eraMeta } from '../data/eraMeta'
import { CatalystCardWidget } from './widgets/CatalystCardWidget'

const ERA_LABELS: Record<string, string> = {
  E_GILDED:       '1875–1891',
  E_PROGRESSIVE:  '1910–1920',
  E_NEW_DEAL:     '1929–1945',
  E_GREAT_SOCIETY:'1960–1968',
  E_MANAGED_CARE: '1973–1993',
  E_ACA_ERA:      '2009–2020',
}

const CORKBOARD_BG = '#17110a'

const COL_W = 238
const ROW_H  = 84
const PAD    = 28
const BOX_W  = 218
const BOX_H  = 72

// Catalyst pill dimensions
const CAT_W = 196
const CAT_H = 50
// Vertical gap between a stacked catalyst pill and the patch box (or pill) below it.
const CAT_GAP = 8
// Gap between a patch box and the next patch row below it.
const ROW_GAP = 22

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

// Small deterministic hash so the same id always gets the same "hand-placed" jitter —
// re-renders must not reshuffle the board.
function hashStr(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}
function microRot(id: string, maxDeg: number): number {
  return ((hashStr(id) % 200) / 100 - 1) * maxDeg
}
function stringJitter(id: string, amount: number): number {
  return ((hashStr(id + '~') % 200) / 100 - 1) * amount
}

// A torn/deckle top edge for the patch "index cards" — the rest of the rect is straight.
function tornCardPath(w: number, h: number): string {
  const teeth = 8
  const amp = 2.4
  const step = w / teeth
  let d = `M0,${h} L0,${amp} `
  for (let i = 1; i <= teeth; i++) {
    const x = +(step * i).toFixed(1)
    const y = i % 2 === 0 ? 0 : amp
    d += `L${x},${y} `
  }
  d += `L${w},${h} Z`
  return d
}
const CARD_PATH = tornCardPath(BOX_W, BOX_H)

export function PatchChain() {
  const { state, catalystChainNodes, loc } = useGame()
  const activePatchIds = new Set(state.activePatchIds)
  const [selectedCatalystId, setSelectedCatalystId] = useState<string | null>(null)

  // Group patches by era in display order
  const byEra: Record<string, string[]> = {}
  for (const [patchId, node] of Object.entries(PATCH_DEPENDENCIES)) {
    if (!byEra[node.era]) byEra[node.era] = []
    byEra[node.era].push(patchId)
  }

  // Anchor each catalyst to the first patch it connects to — it renders directly
  // above that patch's box instead of in a shared top-of-column band.
  const catalystsByAnchorPatch: Record<string, typeof catalystChainNodes> = {}
  for (const cat of catalystChainNodes) {
    const anchorPatchId = cat.connectedPatchIds[0]
    if (!anchorPatchId) continue
    if (!catalystsByAnchorPatch[anchorPatchId]) catalystsByAnchorPatch[anchorPatchId] = []
    catalystsByAnchorPatch[anchorPatchId].push(cat)
  }

  // Assign x/y positions for patches and their anchored catalyst pills together, top-down
  // per column, so each column only reserves vertical space where a catalyst actually sits.
  const patchPositions: Record<string, { x: number; y: number }> = {}
  const catPositions: Record<string, { x: number; y: number }> = {}
  const colHeights: number[] = []
  ERA_ORDER_ALL.forEach((eraId, col) => {
    const patches = byEra[eraId] ?? []
    const x = PAD + col * COL_W
    let yCursor = PAD + 44
    patches.forEach(pid => {
      const anchoredCats = catalystsByAnchorPatch[pid] ?? []
      anchoredCats.forEach(cat => {
        catPositions[cat.id] = { x: x + (BOX_W - CAT_W) / 2, y: yCursor }
        yCursor += CAT_H + CAT_GAP
      })
      patchPositions[pid] = { x, y: yCursor }
      yCursor += BOX_H + ROW_GAP
    })
    colHeights.push(yCursor)
  })

  const svgH = Math.max(...colHeights, PAD * 2 + 44 + BOX_H)
  const svgW = PAD * 2 + ERA_ORDER_ALL.length * COL_W

  // patchId → human label, for the mobile "leads to" chips
  const patchLabel = (id: string): string => PATCH_DEPENDENCIES[id]?.label ?? id

  return (
    <div>
      {/* Desktop / tablet: the evidence-board SVG (unchanged), hidden on phones */}
      <div className="hidden md:block pk-corkboard overflow-x-auto p-3">
        <svg
          width={svgW}
          height={svgH}
          style={{ fontFamily: 'IBM Plex Mono, monospace', display: 'block' }}
          aria-label="Structural patch dependency chain"
        >
          <defs>
            <filter id="cardShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="2" dy="3" stdDeviation="2.1" floodColor="#000000" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Era column headers — washi-tape labels, angled like they were hand-placed */}
          {ERA_ORDER_ALL.map((eraId, col) => {
            const meta = eraMeta[eraId]
            const accent = meta?.visualIdentity.accentColor ?? '#94a3b8'
            const rot = col % 2 === 0 ? -2 : 2
            const cx = PAD + col * COL_W + BOX_W / 2
            const cy = PAD + 6
            return (
              <g key={eraId} transform={`translate(${cx},${cy}) rotate(${rot})`}>
                <rect x={-62} y={-12} width={124} height={23} fill={accent + '2b'} stroke={accent + 'cc'} strokeWidth={1.2} />
                <rect x={-62} y={-12} width={124} height={3} fill={accent + '70'} />
                <text x={0} y={5} textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="0.5" fill={accent}>
                  {meta?.icon ? `${meta.icon} ` : ''}{ERA_LABELS[eraId] ?? eraId}
                </text>
              </g>
            )
          })}

          {/* Faint seams between columns — board panel joints, not flowchart gridlines */}
          {ERA_ORDER_ALL.map((_, col) => col > 0 && (
            <line
              key={`sep-${col}`}
              x1={PAD + col * COL_W - 8}
              y1={PAD + 20}
              x2={PAD + col * COL_W - 8}
              y2={svgH - PAD}
              stroke="#000000"
              strokeOpacity={0.3}
              strokeDasharray="1 5"
              strokeWidth={1}
            />
          ))}

          {/* Catalyst → patch string (violet twine) — anchors at the patch's own pushpin */}
          {catalystChainNodes.map(cat => {
            const catPos = catPositions[cat.id]
            if (!catPos) return null
            return cat.connectedPatchIds.map(patchId => {
              const patchPos = patchPositions[patchId]
              if (!patchPos) return null
              const isActive = activePatchIds.has(patchId)
              const x1 = catPos.x + CAT_W / 2
              const y1 = catPos.y + CAT_H
              const x2 = patchPos.x + BOX_W / 2
              const y2 = patchPos.y
              const mx = (x1 + x2) / 2 + stringJitter(cat.id + patchId, 8)
              const my = (y1 + y2) / 2
              return (
                <path
                  key={`cat-${cat.id}-${patchId}`}
                  d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`}
                  fill="none"
                  stroke={isActive ? '#a78bfa' : '#8b5cf6'}
                  strokeWidth={isActive ? 1.8 : 1.2}
                  strokeDasharray={isActive ? undefined : '1 4'}
                  strokeLinecap="round"
                  opacity={isActive ? 0.95 : 0.75}
                />
              )
            })
          })}

          {/* Patch → patch string (red yarn when confirmed, faint pencil-thread when only potential) */}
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
              const mx = (x1 + x2) / 2
              const my = (y1 + y2) / 2 + stringJitter(patchId + targetId, 10)
              const color = isActive ? '#f43f5e' : '#9c8266'
              return (
                <g key={`${patchId}-${targetId}`}>
                  <path
                    d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`}
                    fill="none"
                    stroke={color}
                    strokeWidth={isActive ? 2 : 1.3}
                    strokeDasharray={isActive ? undefined : '1 5'}
                    strokeLinecap="round"
                    opacity={isActive ? 0.9 : 0.75}
                  />
                  <circle cx={x1} cy={y1} r={2} fill={color} opacity={isActive ? 1 : 0.7} />
                  <circle cx={x2} cy={y2} r={2} fill={color} opacity={isActive ? 1 : 0.7} />
                </g>
              )
            })
          })}

          {/* Catalyst nodes — torn ticket stubs, clickable once the player has actually reached them */}
          {catalystChainNodes.map(cat => {
            const pos = catPositions[cat.id]
            if (!pos) return null
            const isActive = cat.connectedPatchIds.some(pid => activePatchIds.has(pid))
            const isEncountered = state.dashboardWidgets.some(w => w.id === `widget_catalyst_${cat.id}`)
            const isSelected = selectedCatalystId === cat.id
            const label = wrapLabel(shortCatalystLabel(cat.titleEn), 22)
            const rot = microRot(cat.id, 2.2)
            const cx = pos.x + CAT_W / 2
            const cy = pos.y + CAT_H / 2
            return (
              <g
                key={cat.id}
                transform={`translate(${cx},${cy}) rotate(${rot}) translate(${-CAT_W / 2},${-CAT_H / 2})`}
                className={`pk-catalyst-group${isEncountered ? ' pk-clickable' : ''}`}
                style={{ cursor: isEncountered ? 'pointer' : 'default' }}
                tabIndex={isEncountered ? 0 : undefined}
                role={isEncountered ? 'button' : undefined}
                aria-label={isEncountered ? `Open catalyst dossier: ${shortCatalystLabel(cat.titleEn)}` : undefined}
                onClick={() => isEncountered && setSelectedCatalystId(isSelected ? null : cat.id)}
                onKeyDown={e => {
                  if (isEncountered && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault()
                    setSelectedCatalystId(isSelected ? null : cat.id)
                  }
                }}
              >
                <rect
                  width={CAT_W}
                  height={CAT_H}
                  fill={isActive ? '#241247' : '#1c1030'}
                  stroke={isSelected ? '#c4b5fd' : isActive ? '#a78bfa' : '#7c5ce0'}
                  strokeWidth={isSelected ? 2.2 : isActive ? 1.6 : 1.2}
                  opacity={isActive ? 1 : 0.9}
                />
                {/* tear-off perforation */}
                <line x1={19} y1={2} x2={19} y2={CAT_H - 2} stroke={isActive ? '#a78bfa77' : '#8b5cf666'} strokeDasharray="2 3" strokeWidth={1} />
                <circle cx={19} cy={0} r={3} fill={CORKBOARD_BG} />
                <circle cx={19} cy={CAT_H} r={3} fill={CORKBOARD_BG} />
                {/* wax-seal glyph */}
                <circle cx={10} cy={CAT_H / 2} r={7.5} fill="none" stroke={isActive ? '#c4b5fd' : '#a78bfa'} strokeWidth={1.2} opacity={0.95} />
                <text x={10} y={CAT_H / 2 + 3.5} fontSize="10" textAnchor="middle" fill={isActive ? '#c4b5fd' : '#c4b5fd'}>⚡</text>
                {/* postmark year */}
                <text x={CAT_W - 8} y={14} fontSize="9.5" textAnchor="end" letterSpacing="0.5" fill={isActive ? '#c4b5fd' : '#c4b5fdcc'}>{cat.year}</text>
                {/* label */}
                {label.map((line, i) => (
                  <text
                    key={i}
                    x={31}
                    y={label.length === 1 ? CAT_H / 2 + 5 : 20 + i * 15}
                    fontSize="11"
                    fontWeight="700"
                    fill={isActive ? '#f3f0ff' : '#e5deffe6'}
                  >{line}</text>
                ))}
                {/* pushpin */}
                <g className="pk-pin">
                  <circle cx={CAT_W / 2} cy={0} r={5.5} fill={isSelected ? '#f59e0b' : isActive ? '#a78bfa' : '#8b5cf6'} stroke="#00000055" strokeWidth={0.5} />
                  <circle cx={CAT_W / 2 - 1.5} cy={-1.5} r={1.5} fill="#ffffff" opacity={0.7} />
                </g>
              </g>
            )
          })}

          {/* Patch boxes — pinned case-file cards, torn along the top edge */}
          {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
            const pos = patchPositions[patchId]
            if (!pos) return null
            const isActive = activePatchIds.has(patchId)
            const accent = eraMeta[node.era]?.visualIdentity.accentColor ?? '#94a3b8'
            const rot = microRot(patchId, 1.1)
            const cx = pos.x + BOX_W / 2
            const cy = pos.y + BOX_H / 2
            return (
              <g
                key={patchId}
                transform={`translate(${cx},${cy}) rotate(${rot}) translate(${-BOX_W / 2},${-BOX_H / 2})`}
                className="pk-card-group"
                filter="url(#cardShadow)"
              >
                <path
                  d={CARD_PATH}
                  fill={isActive ? '#1f120b' : '#1c1712'}
                  stroke={isActive ? '#f43f5e' : accent}
                  strokeWidth={isActive ? 1.8 : 1.3}
                  opacity={isActive ? 1 : 0.9}
                />
                {/* era accent spine */}
                <rect x={0} y={2.4} width={5} height={BOX_H - 2.4} fill={isActive ? '#f43f5e' : accent} opacity={isActive ? 1 : 0.85} />
                {/* file code */}
                <text x={15} y={19} fontSize="9.5" letterSpacing="0.5" fill={isActive ? '#fda4af' : '#c2c8d1'}>{patchId}</text>
                {/* wrapped label */}
                {wrapLabel(node.label, 23).map((line, i) => (
                  <text key={i} x={15} y={38 + i * 16} fontSize="13.5" fontWeight="700"
                        fill={isActive ? '#fffaf5' : '#eef1f4'}>{line}</text>
                ))}
                {/* pushpin */}
                <g className="pk-pin">
                  <circle cx={BOX_W / 2} cy={0} r={6} fill={isActive ? '#f43f5e' : accent} stroke="#00000055" strokeWidth={0.5} />
                  <circle cx={BOX_W / 2 - 1.6} cy={-1.6} r={1.6} fill="#ffffff" opacity={0.7} />
                </g>
                {/* quiet pulse ring on the pin of an active (confirmed) file */}
                {isActive && (
                  <circle cx={BOX_W / 2} cy={0} r={6} fill="none" stroke="#f43f5e">
                    <animate attributeName="r" values="6;11;6" dur="2.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0;0.8" dur="2.6s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {/* Phones: vertical stacked chain — eras top-to-bottom */}
      <div className="md:hidden pk-corkboard p-3 space-y-5">
        {ERA_ORDER_ALL.map(eraId => {
          const patches = byEra[eraId] ?? []
          if (patches.length === 0) return null
          const meta = eraMeta[eraId]
          const accent = meta?.visualIdentity.accentColor ?? '#94a3b8'
          return (
            <section key={eraId}>
              {/* Era header — washi-tape style */}
              <div
                className="inline-flex items-center gap-1.5 px-2 py-1 mb-2 font-mono text-[11px] font-bold tracking-wide"
                style={{ backgroundColor: accent + '2b', border: `1px solid ${accent}cc`, color: accent }}
              >
                {meta?.icon ? <span>{meta.icon}</span> : null}
                <span>{ERA_LABELS[eraId] ?? eraId}</span>
              </div>

              <div className="space-y-2">
                {patches.map(pid => {
                  const node = PATCH_DEPENDENCIES[pid]
                  const isActive = activePatchIds.has(pid)
                  const anchoredCats = catalystsByAnchorPatch[pid] ?? []
                  return (
                    <div key={pid} className="space-y-2">
                      {/* Catalyst pills anchored above this patch */}
                      {anchoredCats.map(cat => {
                        const isEncountered = state.dashboardWidgets.some(
                          w => w.id === `widget_catalyst_${cat.id}`,
                        )
                        const catActive = cat.connectedPatchIds.some(p => activePatchIds.has(p))
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            aria-label={`Open catalyst dossier: ${shortCatalystLabel(cat.titleEn)}`}
                            disabled={!isEncountered}
                            onClick={() =>
                              isEncountered &&
                              setSelectedCatalystId(selectedCatalystId === cat.id ? null : cat.id)
                            }
                            className={`w-full text-start flex items-center gap-2 px-2.5 py-1.5 border transition-colors ${
                              catActive
                                ? 'border-violet-400 bg-violet-950/40'
                                : 'border-violet-700/60 bg-violet-950/20'
                            } ${isEncountered ? 'hover:border-violet-300 cursor-pointer' : 'opacity-70 cursor-default'}`}
                          >
                            <span className="text-violet-300" aria-hidden="true">⚡</span>
                            <span className="font-mono text-[10px] text-violet-300 flex-shrink-0">{cat.year}</span>
                            <span className="font-mono text-[11px] font-bold text-violet-100 leading-tight">
                              {shortCatalystLabel(cat.titleEn)}
                            </span>
                          </button>
                        )
                      })}

                      {/* Patch card */}
                      <div
                        className={`flex border ${
                          isActive
                            ? 'border-rose-700 bg-rose-950/20'
                            : 'border-dashed border-ink-700 bg-ink-900'
                        }`}
                      >
                        <div
                          className="w-1 flex-shrink-0"
                          style={{ backgroundColor: isActive ? '#f43f5e' : accent }}
                        />
                        <div className="flex-1 min-w-0 p-2.5">
                          <div className={`font-mono text-[9px] tracking-wide ${isActive ? 'text-rose-300' : 'text-ink-500'}`}>
                            {pid}
                          </div>
                          <div className={`font-mono text-xs font-bold leading-tight ${isActive ? 'text-white' : 'text-ink-200'}`}>
                            {node?.label}
                          </div>
                          {node?.enables && node.enables.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {node.enables.map(targetId => {
                                const chainActive = isActive && activePatchIds.has(targetId)
                                return (
                                  <span
                                    key={targetId}
                                    className={`font-mono text-[9px] px-1.5 py-0.5 border ${
                                      chainActive
                                        ? 'border-rose-700 text-rose-300'
                                        : 'border-ink-700 text-ink-500'
                                    }`}
                                  >
                                    → {patchLabel(targetId)}
                                  </span>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-3 px-1">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-violet-500" style={{ boxShadow: '0 0 4px rgba(167,139,250,0.8)' }} />
          <span className="font-mono text-[11px] text-ink-300 uppercase tracking-wide">Catalyst pin</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 border border-rose-500 bg-rose-950/40" />
          <span className="font-mono text-[11px] text-ink-300 uppercase tracking-wide">Active file</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 border border-dashed border-[#7a5f47] opacity-80" />
          <span className="font-mono text-[11px] text-ink-300 uppercase tracking-wide">Pending file</span>
        </div>
        <div className="flex items-center gap-2 ms-4">
          <div className="w-6 border-t-2 border-rose-500" />
          <span className="font-mono text-[11px] text-ink-300 uppercase tracking-wide">Confirmed chain</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 border-t border-dotted border-[#7a5f47]" />
          <span className="font-mono text-[11px] text-ink-300 uppercase tracking-wide">Potential chain</span>
        </div>
      </div>

      {/* Catalyst detail card — pulled off the board by clicking its pin above */}
      {selectedCatalystId && (() => {
        const widget = state.dashboardWidgets.find(w => w.id === `widget_catalyst_${selectedCatalystId}`)
        if (!widget) return null
        return (
          <div className="pk-dossier mt-4 max-w-md border border-violet-700/40 bg-ink-900 shadow-lg">
            <div className="px-3 py-2 flex items-center justify-between gap-2 border-b border-violet-700/30 bg-violet-950/10">
              <span className="font-mono text-xs font-bold text-white truncate">{loc(widget.title)}</span>
              <button
                onClick={() => setSelectedCatalystId(null)}
                className="font-mono text-xs text-ink-400 hover:text-white px-1 flex-shrink-0"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="p-3">
              <CatalystCardWidget widget={widget} />
            </div>
          </div>
        )
      })()}
    </div>
  )
}

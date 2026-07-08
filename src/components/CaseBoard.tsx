import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { PATCH_DEPENDENCIES, ERA_ORDER_ALL } from '../data/patches'
import { FilmGrain } from './cinematic'

/**
 * CaseBoard — fullscreen detective cork-board overlay of the structural-debt
 * patch chain (design handoff "Cinematic Screens v2", section #board).
 *
 * Togglable from any phase via the 📌 dock tab (state.caseBoardOpen /
 * TOGGLE_CASE_BOARD — mirrors the MiniDashboard overlay pattern). One aged-paper
 * card per patch in PATCH_DEPENDENCIES, laid out in six era columns; a red-string
 * SVG layer traces every `enables` edge with endpoints derived from the computed
 * card positions (never hardcoded). Card state comes from state.activePatchIds:
 * the last applied patch is CURRENT, earlier ones are ON RECORD, the rest SEALED.
 *
 * RTL: era columns mirror via colXOf (same idea as PatchChain.tsx) so eras read
 * right-to-left in Hebrew; string endpoints derive from positions so the yarn
 * follows automatically.
 */

// ── Reference geometry from the design spec (board field 2400×840) ──────────
const FIELD_W = 2400
const FIELD_PAD = 30          // felt margin around the field
const FIELD_H_MIN = 520       // keep the felt from collapsing when every column is short
const COL_X0 = 40             // first column x
const COL_STEP = 390          // column pitch (40, 430, 820, 1210, 1600, 1990)
const CARD_W = 300
const CARD_H = 112            // nominal patch-card height, used for string anchors
const ROW_Y0 = 140            // first row top
const ROW_GAP = 68            // gap below a patch card (CARD_H + ROW_GAP ≈ the old 180 pitch)
const CAT_W = 260             // catalyst signal card width (narrower than a patch card)
const CAT_H = 66              // nominal catalyst-card height, used for string anchors
const CAT_GAP = 16            // gap below a catalyst card, before the patch it triggered
const HEADER_H = 58

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']

type PatchStatus = 'on_record' | 'current' | 'sealed'

// Deterministic hash → stable "hand-placed" jitter (same idea as PatchChain.tsx).
function hashStr(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}
function microRot(id: string, maxDeg: number): number {
  return ((hashStr(id) % 200) / 100 - 1) * maxDeg
}

/** Pull the trailing parenthetical year(s) out of the EN patch label, e.g.
 *  "WWII Tax Exclusion for Benefits (1942)" → "1942". */
function yearOfLabel(label: string): string | null {
  const m = label.match(/\(([^()]*\d{4}[^()]*)\)\s*$/)
  return m ? m[1] : null
}

/** Strip a trailing parenthetical from a display title (year lives in the footer). */
function stripTrailingParen(title: string): string {
  return title.replace(/\s*\([^()]*\)\s*$/, '').trim()
}

/** Drop the "BULLETIN: " prefix catalyst titles carry, so the signal card shows only
 *  the headline (the ⚡ tag already says it's a signal). */
function stripBulletin(title: string): string {
  return title.replace(/^BULLETIN:\s*/i, '').trim()
}

export function CaseBoard() {
  const { state, actions, t, loc, eraList, patchNameById, catalystChainNodes } = useGame()

  useScrollLock(state.caseBoardOpen)   // freeze the page behind the fullscreen board

  if (!state.caseBoardOpen) return null

  const isRtl = state.language === 'he'

  // ── Status derivation ──────────────────────────────────────────────────────
  const active = state.activePatchIds
  const currentPatchId = active.length > 0 ? active[active.length - 1] : null
  const activeSet = new Set(active)
  const statusOf = (pid: string): PatchStatus =>
    pid === currentPatchId ? 'current' : activeSet.has(pid) ? 'on_record' : 'sealed'

  // ── Column mirroring (RTL reads eras right-to-left) ───────────────────────
  const colXOf = (col: number) => (isRtl ? ERA_ORDER_ALL.length - 1 - col : col)
  const colLeft = (col: number) => COL_X0 + colXOf(col) * COL_STEP

  // ── Catalyst anchoring: each catalyst pins directly above the FIRST patch it
  //    connects to (same rule as the dashboard chain), so it reads as the event that
  //    triggered that file. Catalysts with no connected patch never surface here.
  const catalystsByAnchor: Record<string, typeof catalystChainNodes> = {}
  for (const cat of catalystChainNodes) {
    const anchor = cat.connectedPatchIds[0]
    if (!anchor) continue
    ;(catalystsByAnchor[anchor] ??= []).push(cat)
  }

  // ── Positions: walk each era column top-down, inserting any anchored catalyst
  //    card immediately above its patch so a column only reserves vertical space where
  //    a catalyst actually sits. The field height grows to the tallest column.
  const byEra: Record<string, string[]> = {}
  for (const [pid, node] of Object.entries(PATCH_DEPENDENCIES)) {
    ;(byEra[node.era] ??= []).push(pid)
  }
  const cardPos: Record<string, { x: number; y: number }> = {}
  const catPos: Record<string, { x: number; y: number }> = {}
  const colBottoms: number[] = []
  ERA_ORDER_ALL.forEach((eraId, col) => {
    const x = colLeft(col)
    let y = ROW_Y0
    ;(byEra[eraId] ?? []).forEach(pid => {
      for (const cat of catalystsByAnchor[pid] ?? []) {
        catPos[cat.id] = { x: x + (CARD_W - CAT_W) / 2, y }
        y += CAT_H + CAT_GAP
      }
      cardPos[pid] = { x, y }
      y += CARD_H + ROW_GAP
    })
    colBottoms.push(y)
  })
  const fieldH = Math.max(FIELD_H_MIN, ...colBottoms) + FIELD_PAD

  // ── Red string edges: one line per `enables` edge, endpoints derived ──────
  const edges: Array<{ key: string; x1: number; y1: number; x2: number; y2: number }> = []
  for (const [pid, node] of Object.entries(PATCH_DEPENDENCIES)) {
    if (!node.enables) continue
    const from = cardPos[pid]
    if (!from) continue
    for (const targetId of node.enables) {
      const to = cardPos[targetId]
      if (!to) continue
      if (from.x === to.x) {
        // Same column — bottom-center of source down/up to the target's pin.
        edges.push({
          key: `${pid}-${targetId}`,
          x1: from.x + CARD_W / 2, y1: from.y + CARD_H,
          x2: to.x + CARD_W / 2, y2: to.y,
        })
      } else {
        // Cross-column — connect the facing edges at card mid-height.
        const fromFirst = from.x < to.x
        edges.push({
          key: `${pid}-${targetId}`,
          x1: fromFirst ? from.x + CARD_W : from.x, y1: from.y + CARD_H / 2,
          x2: fromFirst ? to.x : to.x + CARD_W, y2: to.y + CARD_H / 2,
        })
      }
    }
  }

  const currentEraId = state.eraOrder[state.currentEraIndex]
  const currentEraCol = ERA_ORDER_ALL.indexOf(currentEraId as (typeof ERA_ORDER_ALL)[number])

  const eraById = new Map(eraList.map(e => [e.id, e]))
  const currentCard = currentPatchId ? cardPos[currentPatchId] : null

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden"
      style={{
        backgroundColor: '#15100a',
        backgroundImage: 'radial-gradient(ellipse at 30% -10%, #241809, #120c06 60%)',
      }}
      role="dialog"
      aria-label={t('case_board_title')}
    >
      <FilmGrain />

      {/* ── Header bar ── */}
      <div
        className="relative z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 sm:px-7 py-3.5 border-b"
        style={{ borderColor: '#3a2c18', background: 'linear-gradient(180deg,rgba(30,18,6,.7),transparent)' }}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="font-mono text-[11px] uppercase whitespace-nowrap" style={{ letterSpacing: '.3em', color: '#c9a45f' }}>
            📌 {t('case_board_eyebrow')}
          </span>
          <span className="font-display font-extrabold text-[16px] sm:text-[22px] truncate" style={{ color: '#f5efe0' }}>
            {t('case_board_title')}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden md:flex items-center gap-3.5 font-mono text-[10px] uppercase" style={{ letterSpacing: '.14em', color: '#9c855a' }}>
            <span className="flex items-center gap-1.5">
              <span className="w-[11px] h-[11px] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%,#ff6b5a,#a3202c)' }} />
              {t('case_board_legend_on_record')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-[11px] h-[11px] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%,#ffd479,#c07a10)' }} />
              {t('case_board_legend_current')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-[11px] h-[11px] rounded-full" style={{ background: '#4a3a22' }} />
              {t('case_board_legend_sealed')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-[11px] h-[11px] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%,#c4b5fd,#7c3aed)' }} />
              {t('case_board_legend_catalyst')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-[18px] h-[2px]" style={{ background: '#b5341f' }} />
              {t('case_board_legend_string')}
            </span>
          </span>
          <button
            onClick={() => actions.toggleCaseBoard()}
            className="font-mono text-[11px] uppercase px-3.5 py-1.5 border transition-colors hover:bg-[#2a1d0c]"
            style={{ letterSpacing: '.18em', borderColor: '#7a5a1f', color: '#e9cf96' }}
          >
            ✕ {t('case_board_collapse')}
          </button>
        </div>
      </div>

      {/* ── Horizontally scrollable board ── */}
      <div className="relative z-10 flex-1 min-h-0">
        {/* Scroll affordance — fixed edge fade hinting there's more board off-screen */}
        <div
          className="absolute inset-y-0 right-0 w-10 pointer-events-none z-20"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(10,7,3,.65))' }}
          aria-hidden
        />
        <div
          className="relative h-full overflow-auto overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch' } as React.CSSProperties}
        >
        <div className="relative" style={{ width: FIELD_W + FIELD_PAD * 2 }}>

          {/* Era column headers */}
          <div className="relative" style={{ height: HEADER_H, margin: `0 ${FIELD_PAD}px`, width: FIELD_W }}>
            {ERA_ORDER_ALL.map((eraId, col) => {
              const era = eraById.get(eraId)
              const isCurrent = col === currentEraCol
              return (
                <div
                  key={eraId}
                  className="absolute text-center"
                  style={{ left: colLeft(col), top: 16, width: CARD_W }}
                >
                  <div className="font-display font-bold text-[14px]" style={{ color: isCurrent ? '#f0b23c' : '#e8dcc4' }}>
                    {ROMAN[col]} · {era ? loc(era.name) : eraId}
                    {isCurrent && <span> {t('case_board_now_marker')}</span>}
                  </div>
                  <div className="font-mono text-[9.5px]" style={{ letterSpacing: '.14em', color: isCurrent ? '#a07d3e' : '#7c6746' }}>
                    {era?.years ?? ''}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Board field: dividers + strings + cards */}
          <div className="relative" style={{ width: FIELD_W, height: fieldH, margin: `0 ${FIELD_PAD}px ${FIELD_PAD}px` }}>

            {/* Column dividers — the current era's start divider is brighter */}
            {ERA_ORDER_ALL.map((_, col) => {
              const d = colXOf(col)
              if (d === 0) return null
              const x = COL_X0 + d * COL_STEP - 30
              const brighter = d === colXOf(currentEraCol) || d === colXOf(currentEraCol) + 1
              return (
                <div
                  key={`div-${d}`}
                  className="absolute top-0 bottom-0 w-px"
                  style={{ left: x, background: brighter ? 'rgba(240,178,60,.14)' : 'rgba(201,164,95,.07)' }}
                />
              )
            })}

            {/* Faint amber wash over the current era column */}
            {currentEraCol >= 0 && (
              <div
                className="absolute top-0 bottom-0"
                style={{ left: colLeft(currentEraCol) - 30, width: COL_STEP, background: 'rgba(240,178,60,.03)' }}
              />
            )}

            {/* Strings — endpoints derived from computed card positions */}
            <svg
              viewBox={`0 0 ${FIELD_W} ${fieldH}`}
              className="absolute inset-0"
              style={{ width: FIELD_W, height: fieldH, zIndex: 2, pointerEvents: 'none' }}
              aria-hidden
            >
              {/* Red twine — patch requires/enables patch */}
              <g stroke="#b5341f" strokeWidth="2" opacity="0.7" fill="none">
                {edges.map(e => (
                  <line key={e.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
                ))}
              </g>
              {/* Violet twine — the catalyst that triggered a file, pinned above it */}
              <g stroke="#8b5cf6" strokeWidth="2" opacity="0.6" fill="none">
                {catalystChainNodes.map(cat => {
                  const from = catPos[cat.id]
                  if (!from) return null
                  return cat.connectedPatchIds.map(pid => {
                    const to = cardPos[pid]
                    if (!to) return null
                    return (
                      <line
                        key={`${cat.id}-${pid}`}
                        x1={from.x + CAT_W / 2} y1={from.y + CAT_H}
                        x2={to.x + CARD_W / 2} y2={to.y}
                      />
                    )
                  })
                })}
              </g>
            </svg>

            {/* "You are here" flag beside the current patch card */}
            {currentCard && (
              <div
                className="absolute flex items-center gap-2"
                style={{
                  left: isRtl ? currentCard.x + CARD_W + 10 : currentCard.x - 290,
                  top: currentCard.y - 48,
                  width: 280,
                  zIndex: 4,
                }}
              >
                <span
                  className="font-display italic font-extrabold text-[16px] whitespace-nowrap"
                  style={{
                    color: '#1a1206',
                    background: '#f0b23c',
                    padding: '5px 12px',
                    boxShadow: '0 8px 20px -6px rgba(240,178,60,.7)',
                    transform: 'rotate(-3deg)',
                  }}
                >
                  {t('case_board_you_are_here')}
                </span>
                <span style={{ width: 60, height: 2, background: '#f0b23c' }} />
              </div>
            )}

            {/* Catalyst signal cards — violet bulletins pinned above the file they set
                off. "Logged" once any file they trigger is on record; otherwise a dim
                dashed stub, like a sealed patch. */}
            {catalystChainNodes.map(cat => {
              const pos = catPos[cat.id]
              if (!pos) return null
              const isLogged = cat.connectedPatchIds.some(pid => activeSet.has(pid))
              const title = stripBulletin(loc(cat.title))
              const rot = microRot(cat.id, 1.6)
              return (
                <div
                  key={cat.id}
                  className="absolute"
                  style={{ left: pos.x, top: pos.y, width: CAT_W, zIndex: 4, transform: `rotate(${rot.toFixed(2)}deg)` }}
                >
                  {/* Push-pin */}
                  <div
                    className="absolute rounded-full"
                    style={{
                      top: -8, left: '50%', transform: 'translateX(-50%)',
                      width: 13, height: 13,
                      background: isLogged ? 'radial-gradient(circle at 35% 30%,#c4b5fd,#7c3aed)' : '#4a3a6a',
                      boxShadow: isLogged ? '0 0 12px 1px rgba(167,139,250,.6)' : '0 3px 6px rgba(0,0,0,.6)',
                      zIndex: 1,
                    }}
                  />
                  {/* Card body */}
                  <div
                    style={{
                      padding: '9px 12px',
                      background: isLogged ? 'linear-gradient(160deg,#2a1c4a,#1a1030)' : 'linear-gradient(160deg,#1a1526,#120d1c)',
                      border: isLogged ? '1px solid #a78bfa' : '1px dashed #4a3a6a',
                      boxShadow: '0 10px 22px -10px rgba(0,0,0,.7)',
                    }}
                  >
                    <div className="flex justify-between gap-2 items-center">
                      <span
                        className="font-mono font-bold text-[8.5px] whitespace-nowrap"
                        style={{ letterSpacing: '.1em', color: isLogged ? '#c4b5fd' : '#8a7aae' }}
                      >
                        {t('case_board_tag_catalyst')}
                      </span>
                      <span dir="ltr" className="font-mono text-[8.5px]" style={{ color: isLogged ? '#a78bfa' : '#6a5a8a' }}>
                        {cat.year}
                      </span>
                    </div>
                    <div
                      className="font-display font-bold text-[13px] leading-[1.15]"
                      style={{ margin: '5px 0 4px', color: isLogged ? '#f3f0ff' : '#8a7aae' }}
                    >
                      {title}
                    </div>
                    <div className="font-mono text-[8.5px] uppercase" style={{ letterSpacing: '.1em', color: isLogged ? '#9a86c8' : '#6a5a8a' }}>
                      {t('case_board_catalyst_note')}
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Cards — one per patch */}
            {ERA_ORDER_ALL.map(eraId =>
              (byEra[eraId] ?? []).map(pid => {
                const pos = cardPos[pid]
                const node = PATCH_DEPENDENCIES[pid]
                const status = statusOf(pid)
                const era = eraById.get(node.era)
                const eraLabel = era ? loc(era.name) : node.era
                const year = yearOfLabel(node.label) ?? era?.years ?? ''
                const title = stripTrailingParen(loc(patchNameById[pid] ?? { en: node.label, he: node.label_he ?? node.label }))
                const rot = microRot(pid, 1.3)

                const isCurrent = status === 'current'
                const isSealed = status === 'sealed'

                const footer = isCurrent
                  ? `${eraLabel} · ${year} — ${t('case_board_current_note')}`
                  : isSealed
                    ? `${eraLabel} · ${year} — ${t('case_board_sealed_note')}`
                    : `${eraLabel} · ${year}`

                return (
                  <div
                    key={pid}
                    className="absolute"
                    style={{
                      left: pos.x,
                      top: pos.y,
                      width: CARD_W,
                      zIndex: isCurrent ? 5 : 3,
                      transform: `rotate(${rot.toFixed(2)}deg)`,
                    }}
                  >
                    {/* Push-pin */}
                    <div
                      className="absolute rounded-full"
                      style={{
                        top: isCurrent ? -10 : -9,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: isCurrent ? 17 : 15,
                        height: isCurrent ? 17 : 15,
                        background: isCurrent
                          ? 'radial-gradient(circle at 35% 30%,#ffe08a,#c07a10)'
                          : isSealed
                            ? '#4a3a22'
                            : 'radial-gradient(circle at 35% 30%,#ff6b5a,#a3202c)',
                        boxShadow: isCurrent
                          ? '0 0 14px 2px rgba(240,178,60,.7)'
                          : '0 3px 6px rgba(0,0,0,.6)',
                        zIndex: 1,
                      }}
                    />
                    {/* Card body */}
                    <div
                      style={{
                        padding: '11px 14px',
                        background: isCurrent
                          ? 'linear-gradient(160deg,#f6eccf,#e7d5a6)'
                          : isSealed
                            ? 'linear-gradient(160deg,#1c160e,#120d07)'
                            : 'linear-gradient(160deg,#ece1c6,#dcceac)',
                        color: isSealed ? '#6a5a3e' : '#2a2016',
                        border: isCurrent ? '2px solid #f0b23c' : isSealed ? '1px dashed #4a3a22' : undefined,
                        boxShadow: isCurrent
                          ? '0 0 34px -2px rgba(240,178,60,.75), 0 12px 26px -10px rgba(0,0,0,.7)'
                          : '0 12px 26px -10px rgba(0,0,0,.7)',
                      }}
                    >
                      <div className="flex justify-between gap-2">
                        <span dir="ltr" className="font-mono text-[8.5px]" style={{ letterSpacing: '.1em', color: isSealed ? '#5a4a2e' : '#8a6a3a' }}>
                          {pid}
                        </span>
                        <span
                          className="font-mono font-bold text-[8.5px] whitespace-nowrap"
                          style={{
                            letterSpacing: '.08em',
                            color: isCurrent ? '#c07a10' : isSealed ? '#8a734a' : '#1b6b3a',
                          }}
                        >
                          {isCurrent
                            ? t('case_board_tag_current')
                            : isSealed
                              ? t('case_board_tag_sealed')
                              : t('case_board_tag_on_record')}
                        </span>
                      </div>
                      <div
                        className={`font-display leading-[1.14] ${isCurrent ? 'font-extrabold text-[15px]' : 'font-bold text-[14.5px]'}`}
                        style={{ margin: '6px 0 5px', color: isSealed ? '#8a7550' : undefined }}
                      >
                        {title}
                      </div>
                      <div className="font-mono text-[9px] uppercase" style={{ letterSpacing: '.1em', color: isSealed ? '#5a4a2e' : '#8a6a3a' }}>
                        {footer}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

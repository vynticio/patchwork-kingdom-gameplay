import type { CSSProperties } from 'react'
import { useGame } from '../store/GameContext'
import { WidgetCard } from './widgets/WidgetCard'
import { MetricPanelWithPatches } from './widgets/MetricPanelWithPatches'
import { listMetrics } from '../data/metrics'
import { MetricTrajectoryWidget } from './widgets/MetricTrajectoryWidget'
import { Layout } from './Layout'
import { ReelFrame, MediumChrome } from './cinematic'
import { DesktopFieldset } from './cinematic/mediums'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useMediumChromeInfo } from '../hooks/useMediumChromeInfo'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'
import type { DocketEntry } from '../engine/selectors'

/** Section header in the era's accent, prototype "◈ SECTION" treatment. */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="pk-section-head font-mono text-[11px] uppercase mb-3"
      style={{ letterSpacing: '.28em', color: 'var(--pk-accent2, var(--pk-accent))' }}
    >
      ◈ {children}
    </div>
  )
}

/**
 * A single Case Docket entry card — file-number badge, NEXT UP / SEALED / ON
 * RECORD status chip, and topic title. Shared verbatim between the desktop
 * (wrapped in `<DesktopFieldset>`) and non-desktop (wrapped in
 * `<SectionHeading>` + plain grid) branches — only the outer wrapper differs.
 */
function DocketCard({
  entry,
  i,
  t,
  loc,
}: {
  entry: DocketEntry
  i: number
  t: ReturnType<typeof useGame>['t']
  loc: ReturnType<typeof useGame>['loc']
}) {
  const isNext = entry.status === 'next'
  const isSealed = entry.status === 'sealed'
  return (
    <div
      className="pk-surface border px-3.5 py-3"
      style={{
        borderRadius: 'var(--pk-radius, 0px)',
        borderColor: isNext ? 'var(--pk-accent)' : 'var(--pk-ink)',
        borderStyle: isSealed ? 'dashed' : 'solid',
        background: 'var(--pk-surface)',
        opacity: isSealed ? 0.6 : 1,
        boxShadow: isNext ? '0 0 18px 0 color-mix(in srgb, var(--pk-accent) 35%, transparent)' : undefined,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono text-[10px]"
          style={{ letterSpacing: '.18em', color: isNext ? 'var(--pk-accent)' : 'var(--pk-accent2, var(--pk-accent))' }}
        >
          {t('docket_file_no', { n: i + 1, year: entry.year })}
        </span>
        {isNext && (
          <span
            className="font-mono text-[9px] px-1.5 py-0.5"
            style={{ background: 'var(--pk-accent)', color: 'var(--pk-bg)' }}
          >
            {t('docket_next_up')}
          </span>
        )}
        {isSealed && (
          <span className="font-mono text-[9px]" style={{ color: 'var(--pk-ink)', opacity: 0.55 }}>
            {t('docket_sealed')}
          </span>
        )}
        {entry.status === 'on_record' && (
          <span
            className="font-mono text-[9px] px-1.5 py-0.5 text-white"
            style={{ background: '#1b6b3a' }}
          >
            {t('docket_on_record')}
          </span>
        )}
      </div>
      <div
        className="font-bold mt-1.5 leading-snug"
        style={{ fontFamily: 'var(--pk-font-display)', fontSize: 15, color: 'var(--pk-ink)' }}
      >
        {loc(entry.topic)}
      </div>
    </div>
  )
}

/**
 * Desktop-only 4-up founder-metric tile grid — replaces `<MetricPanelWithPatches>`
 * inside the System Metrics fieldset on the `desktop` medium (Managed Care). Deliberately
 * drops the stacked structural-debt patch cards that `MetricPanelWithPatches` also renders;
 * patches remain visible elsewhere (e.g. the Case Board), so nothing is lost, just not
 * duplicated here — see handoff, which shows a clean 4-tile grid with no patch drawers.
 */
function DesktopMetricTiles({
  macroMetrics,
  loc,
}: {
  macroMetrics: Record<string, number>
  loc: ReturnType<typeof useGame>['loc']
}) {
  const founders = listMetrics().filter(m => m.founder)
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      {founders.map(metric => {
        const value = macroMetrics[metric.id] ?? 0
        const clamped = Math.max(0, Math.min(100, value))
        return (
          <div
            key={metric.id}
            style={{ background: '#fff', border: '2px solid', borderColor: '#808080 #fff #fff #808080', padding: 9 }}
          >
            <div
              className="font-mono uppercase truncate"
              style={{ fontSize: 10, letterSpacing: '.1em', color: metric.color }}
            >
              {loc(metric.label)}
            </div>
            <div className="font-bold" style={{ fontSize: 29, lineHeight: 1.2, color: '#000' }}>
              {Math.round(value)}
            </div>
            <div style={{ height: 14, border: '1px solid #808080', background: '#fff', marginTop: 4 }}>
              <span style={{ display: 'block', height: '100%', width: `${clamped}%`, background: metric.color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Dashboard() {
  const { state, currentDilemma, dispatch, t, loc, viewingEra, eraDocket, orgEntityGraph } = useGame()
  const { dashboardWidgets } = state
  const metricWidget = dashboardWidgets.find(w => w.type === 'metric_panel')
  const patchWidgets = dashboardWidgets.filter(w => w.type === 'patch_card')
  // The entity graph renders full-width in its own row (below), not in the masonry — but only
  // once there's something to show (≥2 nodes AND ≥1 edge, matching the widget's own "causal
  // graph" threshold). Before then it would just be an empty box, so we omit it entirely.
  const hasEntityGraph = orgEntityGraph.nodes.length >= 2 && orgEntityGraph.edges.length > 0
  const entityWidget = hasEntityGraph ? dashboardWidgets.find(w => w.type === 'entity_graph') : undefined
  // An org that already appears as a node in the entity graph must NOT also show as its
  // own org_card in the masonry (graph node ids for orgs are `org_<entityId>`).
  const graphNodeIds = new Set(orgEntityGraph.nodes.map(n => n.id))
  const isReviewing = state.viewingEraIndex !== null

  // CTA depends on the current event: a catalyst (surveyed at era start) gets a "Continue"
  // button into its gate; a dilemma gets the party-pick / coming-soon CTA.
  const currentEvt = state.currentEraEvents[state.currentEraEventIndex]
  const isDilemmaNext = currentEvt?.kind === 'dilemma'
  const isCatalystNext = currentEvt?.kind === 'catalyst'
  const hasPartyContent = currentDilemma?.party_positions != null

  // Era-medium theming (design handoff "Per-Era Themes") — CSS vars drive every
  // era-varying surface below; widgets read the same vars with dark fallbacks.
  const themeEraId = viewingEra.id
  const themeIdx = state.viewingEraIndex ?? state.currentEraIndex
  const theme = ERA_THEMES[themeEraId as EraId] ?? ERA_THEMES.E_GILDED
  // The four bespoke chrome components (DesktopWindow/NewsprintMasthead/FederalFolder/
  // GreenbarShell) each reserve their own top clearance below the reel bar internally.
  // Only the frameless mediums (engraving/modern), which render this content directly
  // with no chrome wrapper, still need this screen's own padding to clear the reel bar.
  const { kind, isFramelessMedium, rootHeightClass, reelHeightClass } = useMediumChromeInfo(themeEraId)
  const isDesktop = kind === 'desktop'
  const isNewsprint = kind === 'newsprint'

  // On desktop, the GDP-spending chart widget is pulled out of the generic masonry
  // into its own fieldset (see below) — it must not also render in `otherWidgets`.
  const gdpSpendWidget = dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_HEALTH_SPEND_GDP')
  // catalyst_card widgets surface as violet signal cards on the Case Board (opened
  // from the 📌 tab in the bottom bar) — not in this grid.
  const otherWidgets = dashboardWidgets.filter(w => {
    if (w.type === 'metric_panel' || w.type === 'patch_card' || w.type === 'catalyst_card' || w.type === 'entity_graph') return false
    if (w.type === 'org_card' && w.orgData && graphNodeIds.has(`org_${w.orgData.entityId}`)) return false
    if (isDesktop && gdpSpendWidget && w.id === gdpSpendWidget.id) return false
    return true
  })

  // Medium "status as of {year}" line has no more-precise dated source
  // available on the era (no per-dashboard "as of" field exists on `Era`), so we
  // fall back to the midpoint of the era's `years` range string (e.g. "1973 – 1993"
  // → 1983) as a reasonable pragmatic approximation. Shared by the desktop status
  // line and the newsprint dateline's "Situation Report · {year}".
  const statusYear = (() => {
    const nums = viewingEra.years.match(/\d{4}/g)
    if (!nums || nums.length === 0) return viewingEra.years
    if (nums.length === 1) return nums[0]
    const avg = Math.round((Number(nums[0]) + Number(nums[nums.length - 1])) / 2)
    return String(avg)
  })()

  const primaryBtnStyle: CSSProperties = {
    background: 'var(--pk-accent)',
    color: 'var(--pk-bg)',
    borderRadius: 'var(--pk-radius, 0px)',
  }

  // Case-status stat text (label + "N patches on record" value) — identical between
  // the desktop and non-desktop header branches; only the wrapping box's border/
  // background styling differs (90s-OS bevel vs. accent-border card), so only the
  // text content is shared here rather than the whole stat-chip markup.
  const casePatchStatusText =
    state.activePatchIds.length === 0
      ? t('dashboard_gathering')
      : `${state.activePatchIds.length} ${t(state.activePatchIds.length === 1 ? 'dashboard_patch_one' : 'dashboard_patch_many')}`

  return (
    <Layout>
      <div
        style={{
          ...eraThemeVars(themeEraId),
          background: 'var(--pk-bg)',
          color: 'var(--pk-ink)',
          fontFamily: 'var(--pk-font-body)',
        }}
        className={`${rootHeightClass} ${eraMediumClass(themeEraId)}`}
      >
        <ReelFrame
          reelNumeral={toRoman(themeIdx + 1)}
          meta={`${t('dash_meta_situation', { years: viewingEra.years })} / ${theme.medium.toUpperCase()}`}
          accentColor={theme.accent2 ?? theme.accent}
          className={reelHeightClass}
          hideBar={isDesktop}
        >
          <MediumChrome
            kind={kind}
            caption={t('dash_meta_situation', { years: viewingEra.years })}
            title={loc(viewingEra.name)}
            desktop={isDesktop ? { title: t('desktop_dash_title'), showMenu: true, desktopIcon: true, clock: '10:40 AM' } : undefined}
            newsprint={isNewsprint ? { variant: 'nameplate', volume: t('newsprint_dash_volume', { era: loc(viewingEra.name) }), report: t('newsprint_dash_report', { year: statusYear }) } : undefined}
          >
          {/* pt-14 matches the frameless-medium reel-bar clearance used by every
              other MediumChrome-wrapped screen (PartyPick/PartyVote/PartyDeduction/
              DilemmaModal) — unified here, no content-shape reason for a smaller value. */}
          <div className={`relative px-4 ${isFramelessMedium ? 'pt-14' : 'pt-0'} pb-14 sm:px-6`}>
            {/* ── Screen header: eyebrow + era headline + case status ─────────── */}
            {/* Case Docket "Indicators, {year}: ..." line (life exp./NHE/uninsured) is
                deferred — requires new fields on Era/EraDashboard not yet in the type
                (see plan Task 4). */}
            {isDesktop ? (
              <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                <div>
                  <div
                    className="font-bold"
                    style={{
                      fontFamily: 'var(--pk-font-display)',
                      fontSize: 'clamp(22px, 4vw, 32px)',
                      lineHeight: 1,
                      color: 'var(--pk-ink)',
                    }}
                  >
                    {t('desktop_dash_h1')}
                    {isReviewing && (
                      <span
                        className="ms-3 border px-2 py-0.5 text-[11px] tracking-widest align-middle"
                        style={{ borderColor: 'var(--pk-accent)', color: 'var(--pk-accent)' }}
                      >
                        review only
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-mono text-[12px]" style={{ color: 'var(--pk-ink)', opacity: 0.75 }}>
                    {loc(viewingEra.name)} · {viewingEra.years} · {t('desktop_dash_status', { year: statusYear })}
                  </div>
                </div>

                {/* Raised inset bevel — 90s-OS style, replaces the accent-border box used
                    by every other medium. */}
                <div
                  className="px-4 py-2 text-end"
                  style={{ border: '2px solid', borderColor: '#808080 #fff #fff #808080', background: '#c3c3c3' }}
                >
                  <div className="font-mono text-[10px] uppercase" style={{ letterSpacing: '.24em', color: '#000' }}>
                    {t('dash_case_status')}
                  </div>
                  <div className="mt-0.5" style={{ fontFamily: 'var(--pk-font-display)', fontSize: 15, color: '#000' }}>
                    {casePatchStatusText}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                <div>
                  <div
                    className="pk-section-head font-mono text-[11px] uppercase"
                    style={{ letterSpacing: '.42em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                  >
                    {t('dashboard_title')}
                    {isReviewing && (
                      <span
                        className="ms-3 border px-2 py-0.5 tracking-widest"
                        style={{ borderColor: 'var(--pk-accent)', color: 'var(--pk-accent)' }}
                      >
                        review only
                      </span>
                    )}
                  </div>
                  <div
                    className="font-bold mt-2"
                    style={{
                      fontFamily: 'var(--pk-font-display)',
                      fontSize: 'clamp(26px, 5vw, 40px)',
                      lineHeight: 1,
                      color: 'var(--pk-ink)',
                    }}
                  >
                    {loc(viewingEra.name)}
                  </div>
                </div>

                {/* On newsprint the case-status chip relocates to the broadsheet's
                    right "In This Edition" column (see the CASE STATUS box below). */}
                {!isNewsprint && (
                  <div
                    className="border px-4 py-2 text-end"
                    style={{ borderColor: 'var(--pk-accent)', borderRadius: 'var(--pk-radius, 0px)' }}
                  >
                    <div
                      className="font-mono text-[10px] uppercase"
                      style={{ letterSpacing: '.24em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                    >
                      {t('dash_case_status')}
                    </div>
                    <div
                      className="mt-0.5"
                      style={{ fontFamily: 'var(--pk-font-display)', fontSize: 15, color: 'var(--pk-ink)' }}
                    >
                      {casePatchStatusText}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── CTA row ─────────────────────────────────────────────────────── */}
            <div className="flex flex-wrap items-center justify-end gap-3 mb-5">
              {!isReviewing && isCatalystNext && (
                <button
                  onClick={() => dispatch({ type: 'OPEN_CATALYST' })}
                  className="pk-btn-primary font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-opacity hover:opacity-85"
                  style={primaryBtnStyle}
                >
                  {t('proceed_to_catalyst')} →
                </button>
              )}
              {!isReviewing && isDilemmaNext && (
                hasPartyContent ? (
                  <button
                    onClick={() => dispatch({ type: 'START_PARTY_PICK' })}
                    className="pk-btn-primary font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-opacity hover:opacity-85"
                    style={primaryBtnStyle}
                  >
                    {t('start_dilemma_cta')} →
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <div
                      className="border px-4 py-2 text-center"
                      style={{ borderColor: 'var(--pk-accent)', borderRadius: 'var(--pk-radius, 0px)' }}
                    >
                      <div className="font-mono text-xs uppercase" style={{ color: 'var(--pk-accent)' }}>
                        {t('coming_soon')}
                      </div>
                      <div className="font-mono text-xs" style={{ color: 'var(--pk-ink)', opacity: 0.65 }}>
                        {t('era_content_pending')}
                      </div>
                    </div>
                    <button
                      onClick={() => dispatch({ type: 'SKIP_GATED_DILEMMA' })}
                      className="border font-mono text-xs px-3 py-2 uppercase transition-colors hover:border-rose-500 hover:text-rose-400"
                      style={{ borderColor: 'var(--pk-ink)', color: 'var(--pk-ink)', opacity: 0.75, borderRadius: 'var(--pk-radius, 0px)' }}
                    >
                      Skip →
                    </button>
                  </div>
                )
              )}
            </div>

            {isDesktop ? (
              <>
                {/* ── Row 1: System Metrics — full-width tile grid, first per handoff ── */}
                {metricWidget && (
                  <div className="mb-3">
                    <DesktopFieldset legend={t('desktop_dash_legend_metrics')}>
                      <DesktopMetricTiles macroMetrics={state.macroMetrics} loc={loc} />
                    </DesktopFieldset>
                  </div>
                )}

                {/* ── Row 2: National Health Spending (wide) beside Case Docket (narrow) ── */}
                {(gdpSpendWidget || (!isReviewing && eraDocket.length > 0)) && (
                  <div className="flex flex-col lg:flex-row gap-3 mb-3">
                    {gdpSpendWidget && (
                      <div className="lg:flex-[1.4]">
                        <DesktopFieldset legend={t('desktop_dash_legend_spending')}>
                          <WidgetCard widget={gdpSpendWidget} fullWidth />
                        </DesktopFieldset>
                      </div>
                    )}
                    {!isReviewing && eraDocket.length > 0 && (
                      <div className="lg:w-[300px] lg:flex-none">
                        <DesktopFieldset legend={`${t('desktop_dash_legend_docket')} — ${eraDocket.length}`}>
                          <div className="grid gap-2.5 mt-1">
                            {eraDocket.map((entry, i) => (
                              <DocketCard key={entry.key} entry={entry} i={i} t={t} loc={loc} />
                            ))}
                          </div>
                        </DesktopFieldset>
                      </div>
                    )}
                  </div>
                )}

                {/* ── Row 3: Institutional Ties (Entity Graph) beside Structural Metrics
                    (Era Trajectory) — roughly equal width on lg+. ─────────────────── */}
                <div className="flex flex-col lg:flex-row gap-3 mb-3">
                  {entityWidget && (
                    <div className="lg:flex-1">
                      <DesktopFieldset legend={t('desktop_dash_legend_entity')}>
                        <WidgetCard widget={entityWidget} fullWidth />
                      </DesktopFieldset>
                    </div>
                  )}
                  <div className="lg:flex-1">
                    <DesktopFieldset legend={t('desktop_dash_legend_trajectory')}>
                      <MetricTrajectoryWidget />
                    </DesktopFieldset>
                  </div>
                </div>

                {/* ── Leftover widgets — no handoff equivalent, kept in the established
                    masonry convention, placed after the structured rows above. ────── */}
                {otherWidgets.length > 0 && (
                  <div className="columns-1 sm:columns-2 xl:columns-3 gap-3">
                    {otherWidgets.map(widget => (
                      <WidgetCard key={widget.id} widget={widget} />
                    ))}
                  </div>
                )}
              </>
            ) : isNewsprint ? (
              <>
                {/* ── Broadsheet layout (handoff e1-dash, :1005) — a two-column
                    story/edition split, then a full-width graph row below. Left
                    column (headline · Live Figures · chart · indicators) is filled
                    by Task 3; the right "In This Edition" column and the bottom
                    graph row are filled by Task 4. ─────────────────────────────── */}
                <div className="flex flex-col lg:flex-row">
                  {/* Left column — the lead story. */}
                  <div className="lg:flex-[1.5] lg:pe-5 lg:border-e lg:border-[#b7ad93]">
                    {/* Task 3: headline, Live Figures tiles, chart panel, indicators */}
                  </div>
                  {/* Right column — the edition rail. */}
                  <div className="lg:w-[320px] lg:flex-none lg:ps-5 mt-6 lg:mt-0">
                    {/* Task 4: In This Edition · State Of The Union · Case Status */}
                  </div>
                </div>
                {/* Task 4: full-width bottom graph row (entity graph + trajectory) */}
              </>
            ) : (
              <>
                {/* ── Case Docket — the era's dilemma files ───────────────────────── */}
                {!isReviewing && eraDocket.length > 0 && (
                  <div className="mb-6">
                    <SectionHeading>
                      {t('docket_heading')} — {eraDocket.length}
                    </SectionHeading>
                    <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                      {eraDocket.map((entry, i) => (
                        <DocketCard key={entry.key} entry={entry} i={i} t={t} loc={loc} />
                      ))}
                    </div>
                  </div>
                )}

                {/* ── Widget masonry — uniform-width cards, natural heights, packed with no
                    overlap. One column on phones, more as width allows. Each card is
                    break-inside-avoid so it never splits across a column or covers a
                    neighbour as widgets are added. ─────────────────────────────────── */}
                <SectionHeading>{t('dash_live_metrics')}</SectionHeading>
                {/* Entity graph — full-width row (needs horizontal room for its side detail panel). */}
                {entityWidget && (
                  <div className="mb-3">
                    <WidgetCard widget={entityWidget} fullWidth />
                  </div>
                )}
                <div className="columns-1 sm:columns-2 xl:columns-3 gap-3">
                  {metricWidget && (
                    <MetricPanelWithPatches metricWidget={metricWidget} patchWidgets={patchWidgets} />
                  )}
                  <MetricTrajectoryWidget />
                  {otherWidgets.map(widget => (
                    <WidgetCard key={widget.id} widget={widget} />
                  ))}
                </div>
              </>
            )}
          </div>
          </MediumChrome>
        </ReelFrame>
      </div>
    </Layout>
  )
}

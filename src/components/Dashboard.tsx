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

/**
 * Newsprint section label — bare `pk-section-head` so `mediums.css` supplies the
 * red ink + 3px double underline (do NOT set color/border inline here — the
 * `.pk-m-newsprint .pk-section-head` !important rules own those). The mock uses a
 * `◆` / `✦` glyph prefix instead of the frameless `◈`.
 */
function NewsprintSectionHead({ glyph = '◆', children }: { glyph?: string; children: React.ReactNode }) {
  return (
    <div className="pk-section-head font-mono text-[11px] uppercase mt-4 mb-2" style={{ letterSpacing: '.16em' }}>
      {glyph} {children}
    </div>
  )
}

/**
 * Newsprint founder-metric tiles (handoff e1-dash, :1009–1013) — the broadsheet
 * sibling of `DesktopMetricTiles`. Plain divs (NOT `pk-surface`) so the inline
 * ink border / cream track survive — a `pk-surface` element here would be forced
 * transparent + get a competing border by `.pk-m-newsprint .pk-surface`. Metric
 * colour drives the label + bar fill only (data legend, Design Decision 6); the
 * Playfair figure stays ink, `/100` muted, per the mock.
 */
function NewsprintMetricTiles({
  macroMetrics,
  loc,
}: {
  macroMetrics: Record<string, number>
  loc: ReturnType<typeof useGame>['loc']
}) {
  const founders = listMetrics().filter(m => m.founder)
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {founders.map(metric => {
        const value = macroMetrics[metric.id] ?? 0
        const clamped = Math.max(0, Math.min(100, value))
        return (
          <div key={metric.id} style={{ border: '1px solid #221c12', padding: '9px 11px' }}>
            <div
              className="font-mono uppercase truncate"
              style={{ fontSize: 9, letterSpacing: '.1em', color: metric.color }}
            >
              {loc(metric.label)}
            </div>
            <div style={{ fontFamily: `'Playfair Display', serif`, fontWeight: 800, fontSize: 30, lineHeight: 1.15, color: '#221c12' }}>
              {Math.round(value)}
              <span style={{ fontSize: 12, color: '#8a7d63' }}>/100</span>
            </div>
            <div style={{ height: 3, background: '#c9bf9f', marginTop: 4 }}>
              <span style={{ display: 'block', height: '100%', width: `${clamped}%`, background: metric.color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/**
 * Federal founder-metric tiles (handoff e2-dash, :1234–1239) — the stamped-form
 * sibling of `NewsprintMetricTiles`/`DesktopMetricTiles`. Plain divs (NOT
 * `pk-surface`) so the inline ink border / buff track survive — a `pk-surface`
 * element here would be forced transparent + get a competing border by
 * `.pk-m-federal .pk-surface`. Metric colour drives the label + bar fill only
 * (data legend, Design Decision 6); the Structural Debt tile is the mock's one
 * documented exception — its border/label/figure render in the medium's danger
 * ink (`#8f2c22`) instead of the metric's data-legend rose, matching every
 * other debt-ink treatment on this medium (the rec debt box, the ledger sheet).
 * No trend-caption row (Design Decision 2 — the mock's "▲ Wagner Act" lines are
 * omitted, not translated).
 */
function FederalMetricTiles({
  macroMetrics,
  loc,
}: {
  macroMetrics: Record<string, number>
  loc: ReturnType<typeof useGame>['loc']
}) {
  const founders = listMetrics().filter(m => m.founder)
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {founders.map(metric => {
        const value = macroMetrics[metric.id] ?? 0
        const clamped = Math.max(0, Math.min(100, value))
        const isDebt = metric.id === 'institutional_debt_index'
        const inkColor = isDebt ? '#8f2c22' : '#2a241a'
        return (
          <div key={metric.id} style={{ border: '1.5px solid', borderColor: isDebt ? '#8f2c22' : '#2a241a', padding: '11px 12px' }}>
            <div
              className="font-mono uppercase truncate"
              style={{ fontSize: 9, letterSpacing: '.1em', color: isDebt ? '#8f2c22' : metric.color }}
            >
              {loc(metric.label)}
            </div>
            <div style={{ fontFamily: `'Playfair Display', serif`, fontWeight: 800, fontSize: 32, lineHeight: 1.15, color: inkColor }}>
              {Math.round(value)}
            </div>
            <div style={{ height: 4, background: '#b6a983', marginTop: 4 }}>
              <span style={{ display: 'block', height: '100%', width: `${clamped}%`, background: metric.color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/**
 * Greenbar founder-metric tiles (handoff e3-dash, :1462–1465) — the
 * line-printer sibling of `FederalMetricTiles`/`NewsprintMetricTiles`. Unlike
 * those two (plain divs, so their inline border survives), these ARE bare
 * `pk-surface` divs — `.pk-m-greenbar .pk-surface` (mediums.css:370) already
 * supplies the `#edf3e6` background + `#1e2a1c` border `!important` "for
 * free," so no inline background/border here (CSS trap). The Structural Debt
 * tile is the one documented exception every medium makes: since `pk-surface`'s
 * border is `!important`-owned, the red ring rides `outline` instead of
 * `border`/`border-color` — the same escape hatch newsprint/federal already
 * use for a `pk-surface` element that needs a per-instance border override
 * (`PartyPick.tsx:411-418`, selected-card outline). Metric colour drives the
 * label + bar fill only (data legend, Design Decision 16) — the bar fill is
 * never swapped to danger-red, matching `FederalMetricTiles`'s debt tile
 * (label/figure/border go to ink, the fill stays `metric.color`). A
 * continuous 4px fill bar substitutes for the mock's literal `[####....]`
 * ASCII glyphs — the metric colour + numeric figure already carry the same
 * information. No trend-caption row (Design Decision 4 lineage).
 */
function GreenbarMetricTiles({
  macroMetrics,
  loc,
}: {
  macroMetrics: Record<string, number>
  loc: ReturnType<typeof useGame>['loc']
}) {
  const founders = listMetrics().filter(m => m.founder)
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {founders.map(metric => {
        const value = macroMetrics[metric.id] ?? 0
        const clamped = Math.max(0, Math.min(100, value))
        const isDebt = metric.id === 'institutional_debt_index'
        const inkColor = isDebt ? '#a83232' : '#1e2a1c'
        return (
          <div
            key={metric.id}
            className="pk-surface"
            style={{
              padding: '9px 11px',
              ...(isDebt ? { outline: '1.5px solid #a83232', outlineOffset: '-1.5px' } : {}),
            }}
          >
            <div
              className="font-mono uppercase truncate"
              style={{ fontSize: 9, letterSpacing: '.1em', color: isDebt ? '#a83232' : metric.color }}
            >
              {loc(metric.label)}
            </div>
            <div style={{ fontFamily: 'VT323, monospace', fontSize: 34, lineHeight: 1.1, color: inkColor }}>
              {Math.round(value)}
            </div>
            <div style={{ height: 4, background: '#c4d4b8', marginTop: 4 }}>
              <span style={{ display: 'block', height: '100%', width: `${clamped}%`, background: metric.color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Dashboard() {
  const { state, currentDilemma, dispatch, t, loc, viewingEra, eraDocket, orgEntityGraph, relevantDashboardWidgets: dashboardWidgets } = useGame()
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
  const isFederal = kind === 'federal'
  const isGreenbar = kind === 'greenbar'

  // On desktop, the GDP-spending chart widget is pulled out of the generic masonry
  // into its own fieldset (see below) — it must not also render in `otherWidgets`.
  const gdpSpendWidget = dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_HEALTH_SPEND_GDP')
  // On newsprint the life-expectancy chart is pulled out of the masonry into the
  // broadsheet's left-column chart panel (handoff e1-dash, :1015–1026). Only present
  // once a catalyst has surfaced it; the panel omits itself when absent.
  const lifeExpWidget = dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_LIFE_EXP')
  // On federal the §3 "Coverage Trend" panel pulls the insured-rate chart out of
  // the masonry (handoff e2-dash, :1249–1262) — only present once the Blue Cross
  // catalyst (CE_BLUE_CROSS) has surfaced WIDGET_INSURED_RATE; the panel omits
  // itself when absent rather than fabricating a series (Design Decision 8).
  const insuredRateWidget = dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_INSURED_RATE')
  // On greenbar the SEC 3 "Medicare Cost Trend" panel pulls the Medicare-cost chart out of
  // the masonry (handoff e3-dash, :1473–1481) — same `.find()` pattern as `insuredRateWidget`/
  // `lifeExpWidget` above. Both of this era's catalysts (`CE_OPERATION_COFFEE_CUP`,
  // `CE_MEDICARE_SIGNING`) target `CHART_MEDICARE_COST` via `graph_progression_update`
  // (Design Decision 13 — derive-or-omit, never fabricate a "seniors insured" series).
  const medicareCostWidget = dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_MEDICARE_COST')
  // catalyst_card widgets surface as violet signal cards on the Case Board (opened
  // from the 📌 tab in the bottom bar) — not in this grid.
  const otherWidgets = dashboardWidgets.filter(w => {
    if (w.type === 'metric_panel' || w.type === 'patch_card' || w.type === 'catalyst_card' || w.type === 'entity_graph') return false
    if (w.type === 'org_card' && w.orgData && graphNodeIds.has(`org_${w.orgData.entityId}`)) return false
    if (isDesktop && gdpSpendWidget && w.id === gdpSpendWidget.id) return false
    // Newsprint pulls the life-exp chart, entity graph, and trajectory into
    // dedicated broadsheet panels; the entity graph is already excluded above.
    if (isNewsprint && lifeExpWidget && w.id === lifeExpWidget.id) return false
    // Federal pulls the insured-rate chart, entity graph, and trajectory into
    // dedicated §3/§5/§6 panels; the entity graph is already excluded above.
    if (isFederal && insuredRateWidget && w.id === insuredRateWidget.id) return false
    // Greenbar pulls the Medicare-cost chart into SEC 3 (see `medicareCostWidget` above).
    if (isGreenbar && medicareCostWidget && w.id === medicareCostWidget.id) return false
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

  // Newsprint indicators strip (handoff e1-dash, :1027–1031) — derived from the
  // era's demographics only (Design Decision 12: no invented figures). Each LS
  // carries its unit inline ("50.0 years", "95 per 1,000 live births"); we lift
  // the leading numeral as the Playfair figure and pair it with a static unit
  // descriptor label. The third mock tile ("med schools") has no demographics
  // field, so it is omitted rather than fabricated; the grid sizes to the count.
  const newsprintIndicators = (() => {
    const demo = viewingEra.era_dashboard?.demographics
    if (!demo) return [] as { value: string; label: string }[]
    const leadNum = (s: string) => s.match(/[\d.,]+/)?.[0] ?? s
    const out: { value: string; label: string }[] = []
    if (demo.life_expectancy_us) out.push({ value: leadNum(loc(demo.life_expectancy_us)), label: t('newsprint_dash_ind_life_exp') })
    if (demo.infant_mortality_rate) out.push({ value: leadNum(loc(demo.infant_mortality_rate)), label: t('newsprint_dash_ind_infant') })
    return out
  })()

  // Federal §2 "Certified National Indicators" (handoff e2-dash, :1241–1247,
  // Design Decision 7) — same derive-or-omit rule as the newsprint indicators
  // strip above: only the demographics fields that actually exist on this era
  // render; the mock's coverage-% and unemployment-peak tiles have no backing
  // field on `Era['era_dashboard']['demographics']`, so they are never invented.
  const federalIndicators = (() => {
    const demo = viewingEra.era_dashboard?.demographics
    if (!demo) return [] as { value: string; label: string }[]
    const leadNum = (s: string) => s.match(/[\d.,]+/)?.[0] ?? s
    const out: { value: string; label: string }[] = []
    if (demo.life_expectancy_us) out.push({ value: leadNum(loc(demo.life_expectancy_us)), label: t('federal_dash_ind_life_exp') })
    if (demo.infant_mortality_rate) out.push({ value: leadNum(loc(demo.infant_mortality_rate)), label: t('federal_dash_ind_infant') })
    return out
  })()

  // Greenbar SEC 2 "National Indicators" (handoff e3-dash, :1466–1472, Design Decision
  // 14) — same derive-or-omit rule as the newsprint/federal indicator strips above: only
  // the demographics fields that actually exist on this era render. The mock's "19M
  // seniors newly covered" and "$42B national health spending" tiles have no backing
  // field on `Era['era_dashboard']['demographics']`, so they are never invented — this
  // era renders exactly 2 tiles, not 4.
  const greenbarIndicators = (() => {
    const demo = viewingEra.era_dashboard?.demographics
    if (!demo) return [] as { value: string; label: string }[]
    const leadNum = (s: string) => s.match(/[\d.,]+/)?.[0] ?? s
    const out: { value: string; label: string }[] = []
    if (demo.life_expectancy_us) out.push({ value: leadNum(loc(demo.life_expectancy_us)), label: t('greenbar_dash_ind_life_exp') })
    if (demo.infant_mortality_rate) out.push({ value: leadNum(loc(demo.infant_mortality_rate)), label: t('greenbar_dash_ind_infant') })
    return out
  })()

  // Frameless (engraving/modern) "National Indicators" strip (handoff e0-dash,
  // :761–767) — same derive-or-omit rule and field selection as the newsprint/
  // federal/greenbar indicator strips above: only demographics fields that
  // actually exist on this era render, nothing invented. Reuses the greenbar
  // label copy (`greenbar_dash_indicators_label`/`_ind_life_exp`/`_ind_infant`)
  // rather than adding new i18n keys, since the English/Hebrew text is
  // identical across all three existing mediums.
  const engravingIndicators = (() => {
    const demo = viewingEra.era_dashboard?.demographics
    if (!demo) return [] as { value: string; label: string }[]
    const leadNum = (s: string) => s.match(/[\d.,]+/)?.[0] ?? s
    const out: { value: string; label: string }[] = []
    if (demo.life_expectancy_us) out.push({ value: leadNum(loc(demo.life_expectancy_us)), label: t('greenbar_dash_ind_life_exp') })
    if (demo.infant_mortality_rate) out.push({ value: leadNum(loc(demo.infant_mortality_rate)), label: t('greenbar_dash_ind_infant') })
    return out
  })()

  // Newsprint "State Of The Union" rows (handoff e1-dash, :1038–1039) — derived
  // from the era's state political geography (GL-8: read straight off `viewingEra`,
  // no `gameData` import). Each state's shortest one-line status is its first
  // active local regulation's title; states with no regulation are skipped and the
  // whole panel omits itself when empty (Design Decision 12). Capped at 5 rows.
  const newsprintStates = (() => {
    const geo = viewingEra.era_dashboard?.geo_distribution?.state_political_geography
    if (!geo) return [] as { id: string; status: string }[]
    const out: { id: string; status: string }[] = []
    for (const [id, info] of Object.entries(geo)) {
      const reg = info.active_local_regulations?.[0]
      if (reg) out.push({ id, status: loc(reg.title) })
      if (out.length >= 5) break
    }
    return out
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
            federal={isFederal ? { variant: 'seal', title: t('federal_dash_tab'), caption: t('federal_dash_form') } : undefined}
            greenbar={isGreenbar ? {
              variant: 'report',
              title: t('greenbar_dash_title'),
              runLine: t('greenbar_dash_run_line'),
              boxRight: t('greenbar_dash_box_right', { era: loc(viewingEra.name).toUpperCase(), years: viewingEra.years }),
            } : undefined}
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
            ) : isFederal ? (
              <div className="mb-5" style={{ borderBottom: '2px solid var(--pk-ink)', paddingBottom: 10 }}>
                <div className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '.2em', color: 'var(--pk-accent2, var(--pk-accent))' }}>
                  {t('federal_dash_form')}
                </div>
                <div
                  className="font-bold mt-1"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontSize: 'clamp(28px, 5vw, 40px)',
                    lineHeight: 1.05,
                    color: 'var(--pk-ink)',
                  }}
                >
                  {t('federal_dash_h1')}
                  {isReviewing && (
                    <span
                      className="ms-3 border px-2 py-0.5 text-[11px] tracking-widest align-middle"
                      style={{ borderColor: 'var(--pk-accent)', color: 'var(--pk-accent)' }}
                    >
                      review only
                    </span>
                  )}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase" style={{ letterSpacing: '.14em', color: 'var(--pk-ink)', opacity: 0.75 }}>
                  {t('federal_dash_era_line', { years: viewingEra.years })}
                </div>
              </div>
            ) : isGreenbar ? (
              <div className="mb-5">
                <div
                  className="font-mono"
                  style={{ fontSize: 12, color: '#2f7d32' }}
                >
                  {t('greenbar_dash_status_line')}
                  {isReviewing && (
                    <span
                      className="ms-3 border px-2 py-0.5 text-[11px] tracking-widest align-middle"
                      style={{ borderColor: 'var(--pk-accent)', color: 'var(--pk-accent)' }}
                    >
                      review only
                    </span>
                  )}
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
                    right "In This Edition" column (see the CASE STATUS box below).
                    On greenbar it relocates into the SEC4 docket panel (a later task). */}
                {!isNewsprint && !isGreenbar && (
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
                    {/* Lead headline — era-scoped state description, no dilemma
                        outcome leaked (Design Decision 2). */}
                    <div
                      style={{
                        fontFamily: `'Playfair Display', serif`,
                        fontWeight: 800,
                        fontSize: 'clamp(22px, 3vw, 30px)',
                        lineHeight: 1.05,
                        borderBottom: '1px solid #221c12',
                        paddingBottom: 8,
                        color: '#221c12',
                      }}
                    >
                      {t('newsprint_dash_headline')}
                    </div>

                    {/* Live Figures — founder-metric tiles. */}
                    {metricWidget && (
                      <>
                        <NewsprintSectionHead>{t('newsprint_dash_live_figures')}</NewsprintSectionHead>
                        <NewsprintMetricTiles macroMetrics={state.macroMetrics} loc={loc} />
                      </>
                    )}

                    {/* Chart panel — life expectancy, if a catalyst has surfaced it. */}
                    {lifeExpWidget && (
                      <>
                        <NewsprintSectionHead>{t('newsprint_dash_chart_label')}</NewsprintSectionHead>
                        <div style={{ border: '1px solid #221c12', background: 'rgba(255,255,255,.18)', padding: '12px 14px' }}>
                          <WidgetCard widget={lifeExpWidget} fullWidth />
                        </div>
                      </>
                    )}

                    {/* Indicators strip — big demographics figures. */}
                    {newsprintIndicators.length > 0 && (
                      <div
                        className="grid gap-3 mt-3.5"
                        style={{ gridTemplateColumns: `repeat(${newsprintIndicators.length}, minmax(0, 1fr))` }}
                      >
                        {newsprintIndicators.map(ind => (
                          <div key={ind.label} style={{ borderTop: '2px solid #221c12', paddingTop: 5 }}>
                            <div style={{ fontFamily: `'Playfair Display', serif`, fontWeight: 800, fontSize: 24, color: '#221c12' }}>
                              {ind.value}
                            </div>
                            <div className="uppercase" style={{ fontSize: 9, color: '#5c5344', lineHeight: 1.35, letterSpacing: '.04em' }}>
                              {ind.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Right column — the edition rail. */}
                  <div className="lg:w-[320px] lg:flex-none lg:ps-5 mt-6 lg:mt-0">
                    {/* In This Edition — the era's dilemma docket as stacked rows. */}
                    {!isReviewing && eraDocket.length > 0 && (
                      <>
                        <NewsprintSectionHead glyph="✦">{t('newsprint_dash_in_edition')}</NewsprintSectionHead>
                        <div>
                          {eraDocket.map((entry, i) => {
                            const isNext = entry.status === 'next'
                            const isSealed = entry.status === 'sealed'
                            return (
                              <div key={entry.key} style={{ borderBottom: '1px dashed #b7ad93', padding: '11px 0' }}>
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className="font-mono uppercase"
                                    style={{ fontSize: 9, letterSpacing: '.16em', color: isNext ? '#a3202c' : '#5c5344' }}
                                  >
                                    {t('newsprint_docket_file_no', { n: i + 1, year: entry.year })}
                                  </span>
                                  {isNext && (
                                    <span className="font-mono" style={{ fontSize: 8, background: '#221c12', color: '#e4ddca', padding: '2px 6px' }}>
                                      {t('docket_next_up')}
                                    </span>
                                  )}
                                  {isSealed && (
                                    <span className="font-mono" style={{ fontSize: 8, color: '#5c5344' }}>
                                      {t('docket_sealed')}
                                    </span>
                                  )}
                                  {entry.status === 'on_record' && (
                                    <span className="font-mono" style={{ fontSize: 8, background: '#1b6b3a', color: '#fff', padding: '2px 6px' }}>
                                      {t('docket_on_record')}
                                    </span>
                                  )}
                                </div>
                                <div
                                  style={{
                                    fontFamily: `'Playfair Display', serif`,
                                    fontWeight: 700,
                                    fontSize: 16,
                                    marginTop: 5,
                                    lineHeight: 1.15,
                                    color: isNext ? '#221c12' : '#443c2e',
                                  }}
                                >
                                  {loc(entry.topic)}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </>
                    )}

                    {/* State Of The Union — derived state statuses (omits if empty). */}
                    {newsprintStates.length > 0 && (
                      <>
                        <NewsprintSectionHead>{t('newsprint_dash_state_union')}</NewsprintSectionHead>
                        <div style={{ fontSize: 11, lineHeight: 1.9, color: '#332b1e' }}>
                          {newsprintStates.map(s => (
                            <div key={s.id}>
                              <b>{s.id}</b> {s.status}
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {/* CASE STATUS — inverted box; replaces the header chip on newsprint. */}
                    <div style={{ marginTop: 14, border: '1px solid #221c12', background: '#221c12', color: '#e4ddca', textAlign: 'center', padding: 10 }}>
                      <div className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '.16em' }}>
                        {t('dash_case_status')}
                      </div>
                      <div style={{ fontFamily: `'Playfair Display', serif`, fontSize: 15, marginTop: 2 }}>
                        {casePatchStatusText}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Full-width bottom graph row (handoff e1-dash, :1043–1091) — the
                    entity graph beside the era trajectory, each in a bordered panel
                    under a red section head. Both widgets read the era's --pk-* vars
                    and their legends/colours are data legends (untouched). */}
                <div className="flex flex-col lg:flex-row gap-5 mt-6">
                  {entityWidget && (
                    <div className="lg:flex-1">
                      <NewsprintSectionHead>{t('newsprint_dash_entity')}</NewsprintSectionHead>
                      <div style={{ border: '1px solid #221c12', background: 'rgba(255,255,255,.22)', padding: '12px 14px' }}>
                        <WidgetCard widget={entityWidget} fullWidth />
                      </div>
                    </div>
                  )}
                  <div className="lg:flex-[1.15]">
                    <NewsprintSectionHead>{t('newsprint_dash_trajectory')}</NewsprintSectionHead>
                    <div style={{ border: '1px solid #221c12', background: 'rgba(255,255,255,.22)', padding: '14px 16px' }}>
                      <MetricTrajectoryWidget />
                    </div>
                  </div>
                </div>

                {/* Leftover widgets — no handoff analog, kept in the masonry convention. */}
                {otherWidgets.length > 0 && (
                  <div className="columns-1 sm:columns-2 xl:columns-3 gap-3 mt-6">
                    {otherWidgets.map(widget => (
                      <WidgetCard key={widget.id} widget={widget} />
                    ))}
                  </div>
                )}
              </>
            ) : isFederal ? (
              <>
                {/* ── §1 System Metrics — full-width tile grid (handoff e2-dash, :1234–1239) ── */}
                {metricWidget && (
                  <div className="mb-5">
                    <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                      §1 · {t('federal_dash_metrics_label')}
                    </div>
                    <FederalMetricTiles macroMetrics={state.macroMetrics} loc={loc} />
                  </div>
                )}

                {/* ── §2 Certified National Indicators (handoff e2-dash, :1241–1247,
                    Design Decision 7) — omits itself when no demographics exist yet ── */}
                {federalIndicators.length > 0 && (
                  <div className="mb-5">
                    <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                      §2 · {t('federal_dash_indicators_label')}
                    </div>
                    <div
                      className="grid grid-cols-2 sm:grid-cols-4 gap-3"
                    >
                      {federalIndicators.map(ind => (
                        <div key={ind.label} style={{ borderInlineStart: '3px solid #2a241a', paddingInlineStart: 10 }}>
                          <div style={{ fontFamily: `'Playfair Display', serif`, fontWeight: 800, fontSize: 26, color: '#2a241a' }}>
                            {ind.value}
                          </div>
                          <div className="uppercase" style={{ fontSize: 9, color: '#5a5040', lineHeight: 1.35, letterSpacing: '.04em' }}>
                            {ind.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── §3 Coverage Trend chart beside §4 Docket + Case Status (handoff
                    e2-dash, :1249–1270) — single column below `lg`, two-up row at
                    `lg`+ (Design Decisions 8/9). ─────────────────────────────────── */}
                {(insuredRateWidget || (!isReviewing && eraDocket.length > 0)) && (
                  <div className="flex flex-col lg:flex-row gap-[22px] mb-5">
                    {insuredRateWidget && (
                      <div className="lg:flex-[1.4]">
                        <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                          §3 · {t('federal_dash_chart_label')}
                        </div>
                        <div style={{ border: '1.5px solid #2a241a', background: 'rgba(255,255,255,.12)', padding: '12px 14px' }}>
                          <WidgetCard widget={insuredRateWidget} fullWidth />
                        </div>
                      </div>
                    )}
                    {!isReviewing && eraDocket.length > 0 && (
                      <div className="lg:w-[300px] lg:flex-none">
                        <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                          §4 · {t('docket_heading')} — {eraDocket.length}
                        </div>
                        <div className="grid gap-2.5">
                          {eraDocket.map((entry, i) => (
                            <div key={entry.key} style={{ border: '1.5px solid #2a241a', padding: '9px 11px' }}>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '.16em', color: entry.status === 'next' ? '#8f2c22' : '#5a5040' }}>
                                  {t('docket_file_no', { n: i + 1, year: entry.year })}
                                </span>
                                {entry.status === 'next' && (
                                  <span className="font-mono" style={{ fontSize: 8, background: '#8f2c22', color: '#e0d6bc', padding: '2px 6px' }}>
                                    {t('docket_next_up')}
                                  </span>
                                )}
                                {entry.status === 'sealed' && (
                                  <span className="font-mono" style={{ fontSize: 8, color: '#5a5040' }}>
                                    {t('docket_sealed')}
                                  </span>
                                )}
                                {entry.status === 'on_record' && (
                                  <span className="font-mono" style={{ fontSize: 8, background: '#2e5d3a', color: '#e0d6bc', padding: '2px 6px' }}>
                                    {t('docket_on_record')}
                                  </span>
                                )}
                              </div>
                              <div style={{ fontFamily: `'Playfair Display', serif`, fontWeight: 700, fontSize: 15, marginTop: 5, color: '#2a241a' }}>
                                {loc(entry.topic)}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* CASE STATUS — green stamped box (Design Decision 9). */}
                        <div
                          className="mt-3.5"
                          style={{ border: '2px solid #2e5d3a', color: '#2e5d3a', padding: 9, textAlign: 'center', transform: 'rotate(-1.5deg)' }}
                        >
                          <div className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '.16em' }}>
                            {t('dash_case_status')}
                          </div>
                          <div style={{ fontFamily: `'Playfair Display', serif`, fontSize: 15, marginTop: 2 }}>
                            {casePatchStatusText}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ── §5 Institutional Ties (entity graph) beside §6 Structural
                    Metrics (era trajectory) — full-width row below §3/§4 (handoff
                    e2-dash, :1271–1319, Design Decision 10). Each in a bordered
                    stamped-form panel under a red `§N ·` section label. Both
                    widgets read the era's --pk-* vars; their legends/colours are
                    data legends (untouched). ────────────────────────────────── */}
                <div className="flex flex-col lg:flex-row gap-5">
                  {entityWidget && (
                    <div className="lg:flex-1">
                      <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                        §5 · {t('federal_dash_entity')}
                      </div>
                      <div style={{ border: '2px solid #2a241a', background: 'rgba(255,255,255,.14)', padding: '12px 14px' }}>
                        <WidgetCard widget={entityWidget} fullWidth />
                      </div>
                    </div>
                  )}
                  <div className="lg:flex-[1.15]">
                    <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                      §6 · {t('federal_dash_trajectory')}
                    </div>
                    <div style={{ border: '2px solid #2a241a', background: 'rgba(255,255,255,.14)', padding: '12px 14px' }}>
                      <MetricTrajectoryWidget />
                    </div>
                  </div>
                </div>

                {/* Leftover widgets — no handoff analog, kept in the masonry convention. */}
                {otherWidgets.length > 0 && (
                  <div className="columns-1 sm:columns-2 xl:columns-3 gap-3 mt-6">
                    {otherWidgets.map(widget => (
                      <WidgetCard key={widget.id} widget={widget} />
                    ))}
                  </div>
                )}
              </>
            ) : isGreenbar ? (
              <>
                {/* ── SEC 1 System Metrics — full-width tile grid (handoff e3-dash,
                    :1462–1465). SEC 5/6 (entity graph, trajectory) land in a later
                    task — see plan Task 4. ────────────────────────────────────── */}
                {metricWidget && (
                  <div className="mb-5">
                    <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                      SEC 1 · {t('greenbar_dash_metrics_label')}
                    </div>
                    <GreenbarMetricTiles macroMetrics={state.macroMetrics} loc={loc} />
                  </div>
                )}

                {/* ── SEC 2 National Indicators (handoff e3-dash, :1466–1472, Design
                    Decision 14) — omits itself when no demographics exist yet ────── */}
                {greenbarIndicators.length > 0 && (
                  <div className="mb-5">
                    <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                      SEC 2 · {t('greenbar_dash_indicators_label')}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      {greenbarIndicators.map(ind => (
                        <div key={ind.label} style={{ border: '1.5px solid #1e2a1c', padding: '9px 11px', background: '#f2f6ec' }}>
                          <div style={{ fontFamily: 'VT323, monospace', fontSize: 34, lineHeight: 1.1, color: '#1e2a1c' }}>
                            {ind.value}
                          </div>
                          <div className="uppercase" style={{ fontSize: 9, color: '#4a5644', lineHeight: 1.35, letterSpacing: '.04em' }}>
                            {ind.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── SEC 3 Medicare Cost Trend chart beside SEC 4 Docket + Case
                    Status (handoff e3-dash, :1473–1487) — single column below `lg`,
                    two-up row at `lg`+, same shape as federal's §3/§4 row. ───────── */}
                {(medicareCostWidget || (!isReviewing && eraDocket.length > 0)) && (
                  <div className="flex flex-col lg:flex-row gap-[22px] mb-5">
                    {medicareCostWidget && (
                      <div className="lg:flex-[1.4]">
                        <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                          SEC 3 · {t('greenbar_dash_chart_label')}
                        </div>
                        <div style={{ border: '1.5px solid #1e2a1c', background: '#f2f6ec', padding: '12px 14px' }}>
                          <WidgetCard widget={medicareCostWidget} fullWidth />
                        </div>
                      </div>
                    )}
                    {!isReviewing && eraDocket.length > 0 && (
                      <div className="lg:w-[300px] lg:flex-none">
                        <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                          SEC 4 · {t('docket_heading')} — {eraDocket.length}
                        </div>
                        <div className="grid gap-2.5">
                          {eraDocket.map((entry, i) => (
                            <div key={entry.key} style={{ border: '1.5px solid #1e2a1c', background: '#f2f6ec', padding: '9px 11px' }}>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono uppercase" style={{ fontSize: 9, letterSpacing: '.16em', color: entry.status === 'next' ? '#2f7d32' : '#4a5644' }}>
                                  {t('docket_file_no', { n: i + 1, year: entry.year })}
                                </span>
                                {entry.status === 'next' && (
                                  <span className="font-mono" style={{ fontSize: 8, background: '#2f7d32', color: '#e6efdd', padding: '2px 6px' }}>
                                    {t('docket_next_up')}
                                  </span>
                                )}
                                {entry.status === 'sealed' && (
                                  <span className="font-mono" style={{ fontSize: 8, color: '#4a5644' }}>
                                    {t('docket_sealed')}
                                  </span>
                                )}
                                {entry.status === 'on_record' && (
                                  <span className="font-mono" style={{ fontSize: 8, background: '#1b6b3a', color: '#fff', padding: '2px 6px' }}>
                                    {t('docket_on_record')}
                                  </span>
                                )}
                              </div>
                              <div style={{ fontFamily: 'var(--pk-font-display)', fontSize: 18, marginTop: 5, color: '#1e2a1c' }}>
                                {loc(entry.topic)}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* CASE STATUS — bordered green box (Design Decision, shared
                            `dash_case_status` label + `casePatchStatusText` value —
                            reused verbatim, never recomputed). */}
                        <div
                          className="mt-3.5"
                          style={{ border: '2px solid #2f7d32', color: '#2f7d32', padding: 9, textAlign: 'center', background: '#f2f6ec' }}
                        >
                          <div className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '.16em' }}>
                            {t('dash_case_status')}
                          </div>
                          <div style={{ fontFamily: 'var(--pk-font-display)', fontSize: 15, marginTop: 2 }}>
                            {casePatchStatusText}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ── SEC 5 Institutional Ties (entity graph) beside SEC 6 Structural
                    Metrics (era trajectory) — full-width row below SEC3/SEC4 (handoff
                    e3-dash, :1489–1536, Design Decision 15). Each in a bordered
                    line-printer panel under a green `SEC N ·` section label. Both
                    widgets read the era's --pk-* vars; their legends/colours are
                    data legends (untouched). ────────────────────────────────── */}
                <div className="flex flex-col lg:flex-row gap-5">
                  {entityWidget && (
                    <div className="lg:flex-1">
                      <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                        SEC 5 · {t('greenbar_dash_entity')}
                      </div>
                      <div style={{ border: '1.5px solid #1e2a1c', background: '#f2f6ec', padding: '12px 14px' }}>
                        <WidgetCard widget={entityWidget} fullWidth />
                      </div>
                    </div>
                  )}
                  <div className="lg:flex-[1.15]">
                    <div className="pk-section-head font-mono text-[11px] uppercase mb-2" style={{ letterSpacing: '.2em' }}>
                      SEC 6 · {t('greenbar_dash_trajectory')}
                    </div>
                    <div style={{ border: '1.5px solid #1e2a1c', background: '#f2f6ec', padding: '12px 14px' }}>
                      <MetricTrajectoryWidget />
                    </div>
                  </div>
                </div>

                {/* Leftover widgets — no handoff analog, kept in the masonry convention. */}
                {otherWidgets.length > 0 && (
                  <div className="columns-1 sm:columns-2 xl:columns-3 gap-3 mt-6">
                    {otherWidgets.map(widget => (
                      <WidgetCard key={widget.id} widget={widget} />
                    ))}
                  </div>
                )}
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

                {/* ── National Indicators strip (handoff e0-dash, :761–767) — bordered
                    left-rule stat blocks, Playfair figure + uppercase caption, omits
                    itself when no demographics exist yet (derive-or-omit rule). ───── */}
                {engravingIndicators.length > 0 && (
                  <div className="mb-6">
                    <SectionHeading>{t('greenbar_dash_indicators_label')}</SectionHeading>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {engravingIndicators.map(ind => (
                        <div key={ind.label} style={{ borderInlineStart: '3px solid var(--pk-accent2, var(--pk-accent))', paddingInlineStart: 10 }}>
                          <div style={{ fontFamily: 'var(--pk-font-display)', fontWeight: 800, fontSize: 26, color: 'var(--pk-ink)' }}>
                            {ind.value}
                          </div>
                          <div className="uppercase" style={{ fontSize: 9, color: 'var(--pk-ink)', opacity: 0.65, lineHeight: 1.35, letterSpacing: '.04em' }}>
                            {ind.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── Institutional Ties (entity graph) beside Structural Metrics (era
                    trajectory) — labeled two-column row (handoff e0-dash, :796–844),
                    mirroring the newsprint/federal/greenbar §5/§6-style pairing.
                    `MetricTrajectoryWidget` renders its own internal `trajectory_title`
                    header — same double-caption convention already used by every other
                    medium's equivalent row, so no need to suppress it here. `entityWidget`
                    is absent until a dilemma's patch activates a 2nd graph node/edge —
                    reachable on the very first Dashboard view of era 0 — so this uses
                    `flex` (not `grid-cols-2`) to let the trajectory column expand to full
                    width when the entity-graph column is empty, same as the other three
                    mediums' equivalent rows. ─────────────────────────────────────────── */}
                <div className="flex flex-col lg:flex-row gap-x-5 gap-y-3 mb-6">
                  {entityWidget && (
                    <div className="lg:flex-1">
                      <SectionHeading>{t('greenbar_dash_entity')}</SectionHeading>
                      <WidgetCard widget={entityWidget} fullWidth />
                    </div>
                  )}
                  <div className="lg:flex-1">
                    <SectionHeading>{t('greenbar_dash_trajectory')}</SectionHeading>
                    <MetricTrajectoryWidget />
                  </div>
                </div>

                {/* ── Widget masonry — uniform-width cards, natural heights, packed with no
                    overlap. One column on phones, more as width allows. Each card is
                    break-inside-avoid so it never splits across a column or covers a
                    neighbour as widgets are added. ─────────────────────────────────── */}
                <SectionHeading>{t('dash_live_metrics')}</SectionHeading>
                <div className="columns-1 sm:columns-2 xl:columns-3 gap-3">
                  {metricWidget && (
                    <MetricPanelWithPatches metricWidget={metricWidget} patchWidgets={patchWidgets} />
                  )}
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

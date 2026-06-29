import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  ReferenceArea, ReferenceDot,
} from 'recharts'
import { gameData } from '../../data/gameData'
import { eraMeta } from '../../data/eraMeta'
import { parseEraYears } from '../../utils/eraYears'
import { selectAllCatalystRefs, selectRevealHorizonYear } from '../../engine/selectors'

export function StatChartWidget({ widget }: { widget: DashboardWidget }) {
  const { state, t, loc } = useGame()
  const { chartData } = widget
  if (!chartData) return null

  // Find chart meta — search all eras since widget is now era-agnostic
  let chartMeta = null
  for (const era of Object.values(gameData.timeline.eras)) {
    if (era.era_dashboard.historical_charts[chartData.chartId]) {
      chartMeta = era.era_dashboard.historical_charts[chartData.chartId]
      break
    }
  }

  const points = state.chartData[chartData.chartId] ?? []

  if (!chartMeta || points.length === 0) return (
    <div className="font-mono text-xs text-ink-600 flex items-center justify-center h-full">
      No data yet
    </div>
  )

  // Spoiler guard: never plot beyond the current era's end year.
  const horizonYear = selectRevealHorizonYear(state)
  const sorted = points.filter(p => p.year <= horizonYear).sort((a, b) => a.year - b.year)
  const chartMax = Math.max(...sorted.map(p => Math.max(p.us_value, p.global_value)), 0)
  // Single-series charts (e.g. railroad fatalities) carry global_value 0 — hide the flat
  // baseline line + its legend entry so they don't read as a misleading "global = 0".
  const hasGlobal = sorted.some(p => p.global_value !== 0)

  // Current era band
  const viewingEraId = state.eraOrder[state.viewingEraIndex ?? state.currentEraIndex]
  const viewingEra = gameData.timeline.eras[viewingEraId]
  const { start: eraStart, end: eraEnd } = parseEraYears(viewingEra?.years ?? '')
  const accentColor = eraMeta[viewingEraId]?.accentColor ?? '#fbbf24'

  // Catalyst dots — only those inside the revealed horizon
  const catalystRefs = selectAllCatalystRefs().filter(c => c.year <= horizonYear)

  return (
    <div className="h-full flex flex-col gap-1">
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={sorted}>
          <XAxis dataKey="year" tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ background: '#0c0a09', border: '1px solid #374151', fontFamily: 'monospace', fontSize: 11 }}
          />
          {/* Current-era band */}
          {eraStart && eraEnd && (
            <ReferenceArea
              x1={eraStart}
              x2={eraEnd}
              fill={accentColor}
              fillOpacity={0.08}
              ifOverflow="visible"
            />
          )}
          {/* isAnimationActive=false: the draw animation only fired on interaction
              re-renders, leaving charts blank/dot-only on mount. Render deterministically. */}
          <Line type="monotone" dataKey="us_value" stroke="#f59e0b" dot={false} strokeWidth={1.5} name={t('us_data')} isAnimationActive={false} />
          {hasGlobal && (
            <Line type="monotone" dataKey="global_value" stroke="#6b7280" dot={false} strokeWidth={1} name={t('global_avg')} isAnimationActive={false} />
          )}
          {/* Catalyst dots */}
          {catalystRefs.map(c => {
            const dotColor = eraMeta[c.eraId]?.accentColor ?? '#fbbf24'
            return (
              <ReferenceDot
                key={c.id}
                x={c.year}
                y={chartMax}
                r={4}
                fill={dotColor}
                stroke="#fff"
                strokeWidth={1}
                ifOverflow="visible"
                isFront
              >
                <title>{loc(c.title)}</title>
              </ReferenceDot>
            )
          })}
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-3 justify-end">
        <span className="font-mono text-xs text-amber-500">— {t('us_data')}</span>
        {hasGlobal && <span className="font-mono text-xs text-ink-500">— {t('global_avg')}</span>}
      </div>
      {chartMeta.data_source && (
        chartMeta.data_source.url ? (
          <a
            href={chartMeta.data_source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] text-ink-600 hover:text-amber-400 truncate underline decoration-dotted"
            title={loc(chartMeta.data_source.citation)}
          >
            {t('chart_source_label')}: {loc(chartMeta.data_source.citation)}
          </a>
        ) : (
          <div className="font-mono text-[10px] text-ink-600 truncate" title={loc(chartMeta.data_source.citation)}>
            {t('chart_source_label')}: {loc(chartMeta.data_source.citation)}
          </div>
        )
      )}
    </div>
  )
}

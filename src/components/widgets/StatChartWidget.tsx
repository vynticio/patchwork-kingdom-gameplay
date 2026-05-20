import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { gameData } from '../../data/gameData'

export function StatChartWidget({ widget }: { widget: DashboardWidget }) {
  const { state, t } = useGame()
  const { chartData } = widget
  if (!chartData) return null

  const eraCharts = gameData.timeline.eras[chartData.eraId]?.era_dashboard.historical_charts
  const chartMeta = eraCharts?.[chartData.chartId]
  const points = state.chartData[chartData.chartId] ?? []

  if (!chartMeta || points.length === 0) return (
    <div className="font-mono text-xs text-ink-600 flex items-center justify-center h-full">
      No data yet
    </div>
  )

  const sorted = [...points].sort((a, b) => a.year - b.year)

  return (
    <div className="h-full flex flex-col gap-1">
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={sorted}>
          <XAxis dataKey="year" tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ background: '#0c0a09', border: '1px solid #374151', fontFamily: 'monospace', fontSize: 11 }}
          />
          <Line type="monotone" dataKey="us_value" stroke="#f59e0b" dot={false} strokeWidth={1.5} name={t('us_data')} />
          <Line type="monotone" dataKey="global_value" stroke="#6b7280" dot={false} strokeWidth={1} name={t('global_avg')} />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-3 justify-end">
        <span className="font-mono text-xs text-amber-500">— {t('us_data')}</span>
        <span className="font-mono text-xs text-ink-500">— {t('global_avg')}</span>
      </div>
    </div>
  )
}

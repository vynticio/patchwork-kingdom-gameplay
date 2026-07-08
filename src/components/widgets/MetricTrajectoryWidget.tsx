import { useGame } from '../../store/GameContext'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'

/**
 * "Structural Metrics — Era Trajectory" (design handoff §3, NET-NEW):
 * multi-line time-series of the 4 macro metrics reconstructed at each elapsed
 * era's end by `selectMetricTrajectory` (replays active patches only — spoiler
 * safe; the x domain ends at the current era by construction).
 */
const SERIES = [
  { key: 'federal', color: '#3b82f6', labelKey: 'trajectory_federal' },
  { key: 'labor',   color: '#10b981', labelKey: 'trajectory_labor' },
  { key: 'market',  color: '#f59e0b', labelKey: 'trajectory_market' },
  { key: 'debt',    color: '#f43f5e', labelKey: 'trajectory_debt', dashed: true },
] as const

const ACCENT = '#3b82f6'

export function MetricTrajectoryWidget() {
  const { metricTrajectory, t, loc } = useGame()

  const data = metricTrajectory.map(p => ({ ...p, label: loc(p.eraLabel) }))
  if (data.length < 2) return null

  const minYear = data[0].year
  const maxYear = data[data.length - 1].year

  return (
    <div
      className="pk-surface break-inside-avoid mb-3 border flex flex-col overflow-hidden"
      style={{
        borderColor: ACCENT + '40',
        background: 'var(--pk-surface, #0c0a09)',
        borderRadius: 'var(--pk-radius, 0px)',
      }}
    >
      {/* Header — mirrors WidgetCard's header treatment */}
      <div
        className="px-3 py-2 flex items-center gap-2 border-b flex-shrink-0"
        style={{ borderColor: ACCENT + '30', backgroundColor: ACCENT + '10' }}
      >
        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: ACCENT }} />
        <span
          className="font-mono text-xs font-bold truncate flex-1"
          style={{ color: 'var(--pk-ink, #ffffff)' }}
        >
          {t('trajectory_title')}
        </span>
      </div>

      <div className="p-3">
        <div className="h-[210px]" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: -22 }}>
              <XAxis
                dataKey="year"
                type="number"
                domain={[minYear, maxYear]}
                ticks={data.map(p => p.year)}
                tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 50, 100]}
                tick={{ fontSize: 9, fontFamily: 'monospace', fill: '#6b7280' }}
              />
              <Tooltip
                labelFormatter={(year) => {
                  const point = data.find(p => p.year === year)
                  return point ? `${point.label} · ${year}` : String(year)
                }}
                contentStyle={{ background: '#0c0a09', border: '1px solid #374151', fontFamily: 'monospace', fontSize: 11, color: '#e5e7eb' }}
              />
              {SERIES.map(s => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={t(s.labelKey)}
                  stroke={s.color}
                  strokeWidth={2}
                  strokeDasharray={'dashed' in s && s.dashed ? '5 4' : undefined}
                  dot={{ r: 2.5, fill: s.color, strokeWidth: 0 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div
          className="flex gap-x-3 gap-y-1 flex-wrap border-t mt-2 pt-2"
          style={{ borderColor: ACCENT + '30' }}
        >
          {SERIES.map(s => (
            <span key={s.key} className="flex items-center gap-1.5 font-mono text-[10px]" style={{ color: 'var(--pk-ink, #9ca3af)', opacity: 0.85 }}>
              <span
                className="inline-block w-3.5 flex-shrink-0"
                style={{
                  height: 2,
                  background: 'dashed' in s && s.dashed
                    ? `repeating-linear-gradient(90deg, ${s.color} 0 4px, transparent 4px 7px)`
                    : s.color,
                }}
              />
              {t(s.labelKey)}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

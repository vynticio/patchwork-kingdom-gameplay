import { useGame } from '../../store/GameContext'
import { metricConfig } from '../../data/metrics'
import type { DashboardWidget } from '../../types'

export function MetricPanelWidget({ widget: _widget }: { widget: DashboardWidget }) {
  const { state, t } = useGame()
  const { macroMetrics } = state

  return (
    <div className="h-full flex flex-col">
      <div className="space-y-3">
        {metricConfig.map(({ key, labelKey, color, goodHigh }) => {
          const value = macroMetrics[key]
          const isBad = goodHigh ? value < 30 : value > 70
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-xs text-ink-300">{t(labelKey)}</span>
                <span className="font-mono text-xs font-bold" style={{ color: isBad ? '#f43f5e' : color }}>
                  {value}
                </span>
              </div>
              <div className="h-1.5 bg-ink-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${value}%`, backgroundColor: color }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

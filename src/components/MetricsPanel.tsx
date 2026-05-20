import { useGame } from '../store/GameContext'
import { metricConfig } from '../data/metrics'

export function MetricsPanel() {
  const { state, t, loc, activePatchDetails } = useGame()
  const { macroMetrics } = state

  return (
    <div className="bg-ink-900 border border-ink-700 p-4">
      <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
        {t('metrics_title')}
      </div>

      <div className="space-y-3 mb-4">
        {metricConfig.map(({ key, labelKey, color, goodHigh }) => {
          const value = macroMetrics[key]
          const isBad = goodHigh ? value < 30 : value > 70
          return (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-xs text-ink-300">{t(labelKey)}</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: isBad ? '#f43f5e' : color }}
                >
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

      {activePatchDetails.length > 0 && (
        <div>
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
            {t('active_patches')}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activePatchDetails.map(patch => (
              <span
                key={patch.id}
                className="font-mono text-xs bg-rose-950 border border-rose-800 text-rose-400 px-2 py-0.5"
                title={loc(patch.name)}
              >
                {patch.id}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

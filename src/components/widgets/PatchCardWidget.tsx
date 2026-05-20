import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { metricConfig } from '../../data/metrics'
import { GlossaryText } from '../../utils/glossary'

export function PatchCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const { patchData } = widget
  if (!patchData) return null

  return (
    <div className="h-full flex flex-col gap-3">
      <p className="font-mono text-xs text-ink-300 leading-relaxed">
        <GlossaryText text={loc(widget.description)} />
      </p>
      {/* Metric impact */}
      <div className="border-t border-ink-700 pt-2 space-y-1">
        {metricConfig.map(cfg => {
          const delta = patchData.metrics_modifiers[cfg.key]
          if (!delta) return null
          return (
            <div key={cfg.key} className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink-500">{cfg.key.replace(/_/g, ' ')}</span>
              <span
                className="font-mono text-xs font-bold"
                style={{ color: delta > 0 ? '#10b981' : '#f43f5e' }}
              >
                {delta > 0 ? `+${delta}` : delta}
              </span>
            </div>
          )
        })}
      </div>
      <div className="font-mono text-xs text-rose-500 border border-rose-900 bg-rose-950 px-2 py-1">
        -{patchData.penalty_points} pts if wrong
      </div>
    </div>
  )
}

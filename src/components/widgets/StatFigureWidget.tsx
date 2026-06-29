import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'

export function StatFigureWidget({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const data = widget.statFigureData
  if (!data) return null

  return (
    <div className="h-full flex flex-col justify-center">
      <div className="font-mono text-3xl font-bold text-amber-400 leading-none">
        {data.value}
      </div>
      {data.unit && (
        <div className="font-mono text-xs text-ink-400 mt-1 uppercase tracking-widest">
          {loc(data.unit)}
        </div>
      )}
      <div className="font-mono text-xs text-ink-300 mt-2 leading-snug overflow-hidden">
        {loc(widget.description)}
      </div>
    </div>
  )
}

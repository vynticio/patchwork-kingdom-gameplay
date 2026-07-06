import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'

export function StatFigureWidget({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const data = widget.statFigureData
  if (!data) return null

  return (
    <div className="h-full flex flex-col justify-center">
      <div
        className="text-3xl font-bold leading-none"
        style={{ color: 'var(--pk-accent, #fbbf24)', fontFamily: 'var(--pk-font-display, "Playfair Display", serif)' }}
      >
        {data.value}
      </div>
      {data.unit && (
        <div className="font-mono text-xs mt-1 uppercase tracking-widest" style={{ color: 'var(--pk-ink, #a8a29e)', opacity: 0.65 }}>
          {loc(data.unit)}
        </div>
      )}
      <div className="font-mono text-xs mt-2 leading-snug overflow-hidden" style={{ color: 'var(--pk-ink, #d6d3d1)', opacity: 0.85 }}>
        {loc(widget.description)}
      </div>
    </div>
  )
}

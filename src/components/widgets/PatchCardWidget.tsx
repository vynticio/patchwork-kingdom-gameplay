import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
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
      <div className="font-mono text-xs text-rose-500 border border-rose-900 bg-rose-950 px-2 py-1">
        -{patchData.penalty_points} pts if wrong
      </div>
    </div>
  )
}

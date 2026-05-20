import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { GlossaryText } from '../../utils/glossary'

export function CatalystCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc, t } = useGame()
  const { catalystData } = widget
  return (
    <div className="h-full flex flex-col gap-2">
      <div className="font-mono text-xs text-amber-500 uppercase tracking-widest">
        {t('catalyst_year')}: {catalystData?.year}
      </div>
      <p className="font-mono text-xs text-ink-300 leading-relaxed">
        <GlossaryText text={loc(widget.description)} />
      </p>
    </div>
  )
}

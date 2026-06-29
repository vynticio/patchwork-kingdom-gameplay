import { useEffect, useState } from 'react'
import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { GlossaryText } from '../../utils/glossary'

export function CatalystCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc, t, state, dispatch } = useGame()
  const { catalystData } = widget
  const [confirming, setConfirming] = useState(false)

  const catalystId = catalystData?.catalystId
  const hasCheckpoint = !!catalystId && !!state.checkpoints[catalystId]

  // Reset the destructive confirm prompt if this component instance is reused for a
  // different catalyst (grid re-order / unmount-remount), so it never shows pre-armed.
  useEffect(() => { setConfirming(false) }, [catalystId])

  function handleRewindClick() {
    setConfirming(true)
  }

  function handleConfirm() {
    if (catalystId) {
      dispatch({ type: 'REWIND_TO_CATALYST', catalystId })
    }
    setConfirming(false)
  }

  function handleCancel() {
    setConfirming(false)
  }

  return (
    <div className="h-full flex flex-col gap-2">
      <div className="font-mono text-xs text-amber-500 uppercase tracking-widest">
        {t('catalyst_year')}: {catalystData?.year}
      </div>
      <p className="font-mono text-xs text-ink-300 leading-relaxed">
        <GlossaryText text={loc(widget.description)} />
      </p>

      {hasCheckpoint && (
        <div className="mt-auto pt-2 border-t border-ink-700">
          {!confirming ? (
            <button
              onClick={handleRewindClick}
              className="font-mono text-xs text-amber-400 hover:text-amber-300 uppercase tracking-widest transition-colors"
            >
              {t('rewind_here')}
            </button>
          ) : (
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs text-rose-300 leading-snug">
                {t('rewind_confirm')}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleConfirm}
                  className="font-mono text-xs bg-rose-700 hover:bg-rose-600 text-white px-2 py-1 rounded transition-colors"
                >
                  {t('rewind_confirm_yes')}
                </button>
                <button
                  onClick={handleCancel}
                  className="font-mono text-xs text-ink-400 hover:text-white px-2 py-1 transition-colors"
                >
                  {t('rewind_cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

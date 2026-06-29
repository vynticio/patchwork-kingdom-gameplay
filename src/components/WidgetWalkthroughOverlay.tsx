import { useGame } from '../store/GameContext'
import { WidgetWalkthroughCard } from './WidgetWalkthroughCard'

/** On-demand walkthrough opened from a widget's ⓘ button. Renders over any phase (like the
 *  glossary) and closes on backdrop click or the dismiss button — no queue, no flow change. */
export function WidgetWalkthroughOverlay() {
  const { state, dispatch, t } = useGame()
  const id = state.activeWidgetWalkthroughId
  const widget = id ? state.dashboardWidgets.find(w => w.id === id) ?? null : null
  if (!widget) return null

  return (
    <div
      className="fixed inset-0 z-40 bg-ink-950/80 flex items-center justify-center"
      onClick={() => dispatch({ type: 'CLOSE_WIDGET_WALKTHROUGH' })}
    >
      <div onClick={e => e.stopPropagation()} className="w-full max-w-xl flex justify-center">
        <WidgetWalkthroughCard
          widget={widget}
          footer={
            <button
              onClick={() => dispatch({ type: 'CLOSE_WIDGET_WALKTHROUGH' })}
              className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
            >
              {t('walkthrough_got_it')}
            </button>
          }
        />
      </div>
    </div>
  )
}

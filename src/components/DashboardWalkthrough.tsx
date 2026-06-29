import { useGame } from '../store/GameContext'
import { Dashboard } from './Dashboard'
import { WidgetWalkthroughCard } from './WidgetWalkthroughCard'

/** Auto-sequenced walkthrough shown when the player lands on the dashboard with unseen
 *  analytical widgets. Steps through state.walkthroughQueue one widget at a time, over a live
 *  Dashboard so the player sees the widget being explained in context. */
export function DashboardWalkthrough() {
  const { state, dispatch, t } = useGame()
  const queue = state.walkthroughQueue
  const currentId = queue[0]
  const widget = currentId
    ? state.dashboardWidgets.find(w => w.id === currentId) ?? null
    : null
  const total = state.walkthroughBatchTotal
  const step = total - queue.length + 1
  const isLast = queue.length <= 1

  return (
    <div>
      <Dashboard />
      {widget && (
        <div className="fixed inset-0 z-30 bg-ink-950/80 flex items-end justify-center pb-24">
          <WidgetWalkthroughCard
            widget={widget}
            footer={
              <>
                {total > 1 && (
                  <div className="font-mono text-xs text-ink-500 mb-2 text-center">
                    {t('walkthrough_step_label', { n: step, total })}
                  </div>
                )}
                <button
                  onClick={() => dispatch({ type: 'DISMISS_WALKTHROUGH' })}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
                >
                  {isLast ? t('walkthrough_got_it') : t('walkthrough_next')}
                </button>
              </>
            }
          />
        </div>
      )}
    </div>
  )
}

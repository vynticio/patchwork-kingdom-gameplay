import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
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

  // Freeze the Dashboard behind the overlay so only the overlay scrolls (no double bar).
  useScrollLock(!!widget)

  return (
    <div>
      <Dashboard />
      {widget && (
        // Overlay is the ONE scroll container — content that's taller than the
        // viewport scrolls here instead of clipping while Dashboard scrolls behind
        // it unnoticed. overscroll-contain stops the scroll from chaining through.
        <div className="fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-ink-950/80">
          <div className="min-h-full flex items-end justify-center px-4 py-8">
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
        </div>
      )}
    </div>
  )
}

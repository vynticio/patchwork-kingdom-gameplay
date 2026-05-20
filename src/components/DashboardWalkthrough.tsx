import { useGame } from '../store/GameContext'
import { Dashboard } from './Dashboard'
import { getMetricConfig } from '../data/metrics'

export function DashboardWalkthrough() {
  const { state, dispatch, t, loc } = useGame()
  const targetId = state.walkthroughTargetMetricId
  const target = targetId ? getMetricConfig(targetId) : null

  return (
    <div>
      <Dashboard />
      {target && (
        <div className="fixed inset-0 z-30 bg-ink-950/70 flex items-end justify-center pb-24">
          <div className="bg-ink-900 border border-amber-500 p-6 max-w-xl mx-4">
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-3">
              📊 {t('walkthrough_new_metric')}
            </div>
            <div className="font-mono text-xl font-bold text-white mb-2">{loc(target.label)}</div>
            <div className="font-mono text-sm text-ink-300 mb-4">{loc(target.description)}</div>
            <button
              onClick={() => dispatch({ type: 'DISMISS_WALKTHROUGH' })}
              className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
            >
              {t('walkthrough_got_it')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

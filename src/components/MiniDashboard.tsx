import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { MetricsPanel } from './MetricsPanel'

export function MiniDashboard() {
  const { state, actions, t, loc, activePatchDetails } = useGame()

  useScrollLock(state.miniDashboardOpen)   // freeze the page behind the panel

  if (!state.miniDashboardOpen) return null

  return (
    <>
      {/* Click-outside backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={() => actions.toggleMiniDashboard()}
      />

      {/* Panel — anchored above the toggle button, bottom-start */}
      <div
        className="fixed z-50 bg-ink-900 border border-ink-700 shadow-2xl
                   inset-x-2 bottom-[44px] max-h-[70vh] overflow-y-auto overscroll-contain rounded-t-lg
                   sm:inset-x-auto sm:start-4 sm:w-72 sm:max-h-none sm:overflow-visible sm:rounded-none"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink-700 px-3 py-2">
          <span className="font-mono text-xs text-ink-400 uppercase tracking-widest">
            {t('metrics_title')}
          </span>
          <button
            onClick={() => actions.toggleMiniDashboard()}
            className="font-mono text-xs text-ink-600 hover:text-ink-400 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Compact metrics */}
        <div className="p-3">
          <MetricsPanel compact />
        </div>

        {/* Active patches */}
        {activePatchDetails.length > 0 && (
          <div className="border-t border-ink-700 px-3 py-2">
            <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-1.5">
              {t('active_patches')}
            </div>
            <div className="flex flex-wrap gap-1">
              {activePatchDetails.map(patch => (
                <span
                  key={patch.id}
                  className="font-mono text-[10px] bg-rose-950 border border-rose-800 text-rose-400 px-1.5 py-0.5"
                  title={loc(patch.name)}
                >
                  {patch.id}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

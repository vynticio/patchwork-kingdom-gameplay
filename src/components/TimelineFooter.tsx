import { useGame } from '../store/GameContext'
import { eraMeta } from '../data/eraMeta'
import { gameData } from '../data/gameData'

export function TimelineFooter() {
  const { state, dispatch, t, loc } = useGame()

  const hidden =
    state.phase === 'ERA_INTRO' ||
    state.phase === 'DILEMMA_VOTE'
  if (hidden) return null

  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex

  return (
    <div className="fixed bottom-0 inset-x-0 z-20 border-t border-ink-700 bg-ink-900/95 backdrop-blur px-4 py-2">
      <div className="flex items-center gap-1 overflow-x-auto">
        {state.eraOrder.map((eraId, idx) => {
          const era = gameData.timeline.eras[eraId]
          const meta = eraMeta[eraId]
          const isCurrent = idx === state.currentEraIndex
          const isViewing = idx === viewingIdx
          const isLocked = idx > state.currentEraIndex

          return (
            <button
              key={eraId}
              disabled={isLocked}
              onClick={() => {
                if (idx === state.currentEraIndex) {
                  dispatch({ type: 'EXIT_ERA_REVIEW' })
                } else {
                  dispatch({ type: 'JUMP_TO_ERA_REVIEW', eraIndex: idx })
                }
              }}
              className={`flex-shrink-0 font-mono text-xs px-3 py-1.5 border transition-colors ${
                isLocked
                  ? 'text-ink-700 border-ink-800 cursor-not-allowed'
                  : isViewing
                  ? 'text-ink-950 border-amber-500'
                  : 'text-ink-300 border-ink-700 hover:border-amber-500'
              }`}
              style={{
                backgroundColor: isViewing
                  ? meta?.accentColor ?? '#fbbf24'
                  : 'transparent',
              }}
              title={loc(era.name)}
            >
              <span className="font-bold">{era.years}</span>
              <span className="hidden sm:inline ml-2 opacity-80">{loc(era.name)}</span>
              {isCurrent && state.viewingEraIndex !== null && (
                <span className="ml-2 text-amber-400">●</span>
              )}
            </button>
          )
        })}
        {state.viewingEraIndex !== null && (
          <button
            onClick={() => dispatch({ type: 'EXIT_ERA_REVIEW' })}
            className="ms-auto font-mono text-xs px-3 py-1.5 border border-amber-600 text-amber-400 hover:bg-amber-950"
          >
            {t('timeline_return_current')} →
          </button>
        )}
      </div>
    </div>
  )
}

import { useGame } from '../store/GameContext'
import { Layout } from './Layout'

export function DilemmaPlayerSelect() {
  const { actions, dispatch, t, loc, currentDilemma, state } = useGame()

  const dilemmaNumber = state.currentDilemmaIndex + 1
  const totalDilemmas = state.currentDilemmaKeys.length
  const count = state.currentDilemmaPlayerCount

  return (
    <Layout>
      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
          Dilemma {dilemmaNumber} / {totalDilemmas}
          {currentDilemma && (
            <span className="text-amber-600 ml-2">— {loc(currentDilemma.topic)}</span>
          )}
        </div>

        <h1 className="font-mono text-2xl font-bold text-white mb-2">
          {t('dilemma_player_select_title')}
        </h1>
        <p className="font-mono text-sm text-ink-400 mb-8">
          {t('dilemma_player_select_subtitle')}
        </p>

        <div className="flex items-center gap-6 my-8 justify-center">
          <button
            onClick={() => count > 1 && dispatch({ type: 'SET_DILEMMA_PLAYER_COUNT', count: count - 1 })}
            disabled={count <= 1}
            className="font-mono text-2xl font-bold text-amber-500 w-12 h-12 border border-ink-700 flex items-center justify-center hover:border-amber-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            −
          </button>
          <span className="font-mono text-6xl font-bold text-white w-16 text-center">{count}</span>
          <button
            onClick={() => count < 3 && dispatch({ type: 'SET_DILEMMA_PLAYER_COUNT', count: count + 1 })}
            disabled={count >= 3}
            className="font-mono text-2xl font-bold text-amber-500 w-12 h-12 border border-ink-700 flex items-center justify-center hover:border-amber-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            +
          </button>
        </div>

        {state.defaultPlayerCount !== count && (
          <p className="font-mono text-xs text-amber-600 text-center mb-4">
            {t('adjusted_from_default', { default: state.defaultPlayerCount })}
          </p>
        )}

        <button
          onClick={() => actions.selectPlayerCount(state.currentDilemmaPlayerCount)}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('proceed_to_characters')} →
        </button>
      </div>
    </Layout>
  )
}

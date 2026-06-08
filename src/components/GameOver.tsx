import { useGame } from '../store/GameContext'
import { Layout } from './Layout'
import { MetricsPanel } from './MetricsPanel'

const MEDALS = ['🥇', '🥈', '🥉', '']

export function GameOver() {
  const { state, dispatch, t, loc, sortedPlayers, activePatchDetails } = useGame()
  const winner = sortedPlayers[0]
  const eraCount = state.eraOrder.length

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-2">
            ◈ THE FINAL LEDGER ◈
          </div>
          <h1 className="font-mono text-3xl font-bold text-white mb-3">{t('game_over_title')}</h1>
          <p className="font-mono text-sm text-ink-400 max-w-lg mx-auto">{t('game_over_subtitle', { n: eraCount })}</p>
        </div>

        {winner && (
          <div className="bg-amber-950 border border-amber-700 p-5 text-center mb-6">
            <div className="text-3xl mb-2">🏆</div>
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
              {t('winner_label')}
            </div>
            <div className="font-mono text-2xl font-bold text-white">{winner.name}</div>
            <div className="font-mono text-amber-400 text-sm mt-1">{winner.score} pts</div>
          </div>
        )}

        <div className="bg-ink-900 border border-ink-700 p-6 mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">Final Rankings</div>
          <div className="space-y-3">
            {sortedPlayers.map((player, i) => (
              <div key={player.id} className="flex items-center gap-3">
                <span className="text-lg w-6">{MEDALS[i] ?? ''}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm text-ink-200 flex-1">{player.name}</span>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            {t('final_metrics')}
          </div>
          <MetricsPanel />
        </div>

        {activePatchDetails.length > 0 && (
          <div className="bg-ink-900 border border-ink-700 p-5 mb-6">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
              All Structural Patches Applied
            </div>
            <div className="space-y-3">
              {activePatchDetails.map(p => (
                <div key={p.id} className="border-l-2 border-rose-800 pl-3">
                  <div className="font-mono text-xs font-bold text-rose-400">{p.id}</div>
                  <div className="font-mono text-xs text-ink-300">{loc(p.name)}</div>
                  <div className="font-mono text-xs text-ink-600">
                    {Object.entries(p.modifiers).map(([k, v]) =>
                      `${k.replace(/_/g, ' ')}: ${v > 0 ? '+' : ''}${v}`
                    ).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => dispatch({ type: 'RESTART_GAME' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors mb-3"
        >
          {t('play_again')} →
        </button>

        <div className="text-center">
          <button
            onClick={() => {
              localStorage.removeItem('pk_walkthrough_seen')
              window.location.reload()
            }}
            className="font-mono text-xs text-ink-600 hover:text-ink-400 transition-colors underline"
          >
            {t('replay_tutorial')}
          </button>
        </div>
      </div>
    </Layout>
  )
}

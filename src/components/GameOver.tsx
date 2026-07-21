import { useGame } from '../store/GameContext'
import { Layout } from './Layout'
import { eraMediumClass } from '../data/eraThemes'

const MEDALS = ['🥇', '🥈', '🥉', '']

export function GameOver() {
  const { state, dispatch, t, loc, currentEra, sortedPlayers, activePatchDetails } = useGame()
  const winner = sortedPlayers[0]
  const eraCount = state.eraOrder.length

  return (
    <Layout>
      {/* eraMediumClass here (vars already set by Layout, an ancestor) is what
          lets the `.pk-m-modern .pk-surface` / `.pk-m-desktop .pk-surface` etc.
          rules in mediums.css apply to this screen's `pk-surface` cards below —
          without it those descendant selectors never match. */}
      <div className={`max-w-2xl mx-auto px-4 py-8 ${eraMediumClass(currentEra.id)}`}>
        <div className="text-center mb-8">
          <div className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-2">
            ◈ THE FINAL LEDGER ◈
          </div>
          <h1 className="font-mono text-3xl font-bold mb-3" style={{ color: 'var(--pk-ink)' }}>{t('game_over_title')}</h1>
          <p
            className="font-mono text-sm max-w-lg mx-auto"
            style={{ color: 'color-mix(in srgb, var(--pk-ink) 65%, transparent)' }}
          >
            {t('game_over_subtitle', { n: eraCount })}
          </p>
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

        <div
          className="pk-surface border p-6 mb-4"
          style={{
            background: 'var(--pk-surface)',
            borderColor: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)',
            borderRadius: 'var(--pk-radius, 0px)',
          }}
        >
          <div
            className="font-mono text-xs uppercase tracking-widest mb-4"
            style={{ color: 'color-mix(in srgb, var(--pk-ink) 65%, transparent)' }}
          >
            Final Rankings
          </div>
          <div className="space-y-3">
            {sortedPlayers.map((player, i) => (
              <div key={player.id} className="flex items-center gap-3">
                <span className="text-lg w-6">{MEDALS[i] ?? ''}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm flex-1" style={{ color: 'var(--pk-ink)' }}>{player.name}</span>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        {activePatchDetails.length > 0 && (
          <div
            className="pk-surface border p-5 mb-6"
            style={{
              background: 'var(--pk-surface)',
              borderColor: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)',
              borderRadius: 'var(--pk-radius, 0px)',
            }}
          >
            <div
              className="font-mono text-xs uppercase tracking-widest mb-4"
              style={{ color: 'color-mix(in srgb, var(--pk-ink) 65%, transparent)' }}
            >
              All Structural Patches Applied
            </div>
            <div className="space-y-3">
              {activePatchDetails.map(p => (
                <div key={p.id} className="border-l-2 border-rose-800 pl-3">
                  <div className="font-mono text-xs font-bold text-rose-400">{p.id}</div>
                  <div className="font-mono text-xs" style={{ color: 'color-mix(in srgb, var(--pk-ink) 75%, transparent)' }}>
                    {loc(p.name)}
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
            className="font-mono text-xs hover:text-amber-400 transition-colors underline"
            style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}
          >
            {t('replay_tutorial')}
          </button>
        </div>
      </div>
    </Layout>
  )
}

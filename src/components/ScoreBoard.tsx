import { useGame } from '../store/GameContext'
import { Layout } from './Layout'
import { MetricsPanel } from './MetricsPanel'

const RANK_LABELS = ['1st', '2nd', '3rd', '4th']

export function ScoreBoard() {
  const { dispatch, t, loc, currentEra, sortedPlayers, isLastEra } = useGame()

  // Scores can be negative (the addPoints floor was removed). Clamp ONLY the bar geometry —
  // both here and at the width numerator below — the raw score TEXT (line ~49) must stay
  // truthful and show real negative values. Don't remove these clamps; don't clamp the text.
  const maxScore = Math.max(0, sortedPlayers[0]?.score ?? 1)

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            {t('era_complete')}
          </div>
          <h1 className="font-mono text-3xl font-bold text-white">{loc(currentEra.name)}</h1>
          <div className="font-mono text-amber-600 text-sm mt-1">{currentEra.years}</div>
        </div>

        <div className="bg-ink-900 border border-ink-700 p-6 mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-5">
            {t('scoreboard_title')}
          </div>
          <div className="space-y-4">
            {sortedPlayers.map((player, i) => (
              <div key={player.id} className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-mono text-xs text-ink-500 w-6">{RANK_LABELS[i]}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm text-ink-200 flex-1 min-w-0 truncate">{player.name}</span>
                {/* Bar + terms: their own full-width line on phones, inline from sm: up */}
                <div className="basis-full order-last flex items-center gap-3 sm:basis-0 sm:flex-1 sm:order-none">
                  <div className="flex-1 bg-ink-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${maxScore > 0 ? (Math.max(0, player.score) / maxScore) * 100 : 0}%`,
                        backgroundColor: player.color,
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs text-amber-600 whitespace-nowrap">
                    {Object.keys(player.termStates).length} {t('glossary_terms_collected')}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <MetricsPanel />
        </div>

        <button
          onClick={() => dispatch({ type: 'NEXT_ERA' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {isLastEra ? t('game_over_title') : t('next_era')} →
        </button>
      </div>
    </Layout>
  )
}

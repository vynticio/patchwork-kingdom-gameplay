import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'
import { Layout } from './Layout'
import { WorldComparison } from './WorldComparison'

function PassScreen() {
  const { dispatch, t, currentVoter } = useGame()
  return (
    <div className="fixed inset-0 z-40 bg-ink-950 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md bg-ink-900 border border-emerald-700 p-8 text-center">
        <div className="font-mono text-4xl mb-4">🙈</div>
        <div className="font-mono text-emerald-400 text-sm mb-4">{t('your_vote_cast')}</div>
        <div className="font-mono text-xl font-bold text-white mb-2">{t('pass_device')}</div>
        {currentVoter && (
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: currentVoter.color }} />
            <span className="font-mono text-amber-400 font-bold text-lg">
              {t('player_voting', { name: currentVoter.name })}
            </span>
          </div>
        )}
        <button
          onClick={() => dispatch({ type: 'PASS_CONFIRMED' })}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          I'm Ready →
        </button>
      </div>
    </div>
  )
}

function VoteScreen() {
  const { actions, t, loc, currentDilemma, currentVoter } = useGame()
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)

  if (!currentDilemma || !currentVoter) return null

  const handleCast = () => {
    if (!selectedChoice) return
    actions.submitVote(currentVoter.id, selectedChoice)
    setSelectedChoice(null)
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
          {t('dilemma_title')}
        </div>
        <div className="font-mono text-xs text-amber-600 mb-6">
          {t('dilemma_topic')}: {loc(currentDilemma.topic)}
        </div>

        <div className="bg-ink-900 border border-ink-700 p-6 mb-6">
          <p className="font-mono text-sm text-ink-200 leading-relaxed">
            <GlossaryText text={loc(currentDilemma.the_historical_dilemma)} />
          </p>
        </div>

        <div className="bg-ink-900 border border-amber-700 p-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentVoter.color }} />
            <span className="font-mono text-amber-400 font-bold">{currentVoter.name}</span>
          </div>
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-5">
            {t('secret_vote_title')} — {t('secret_vote_subtitle')}
          </div>

          <div className="space-y-3 mb-6">
            {Object.entries(currentDilemma.options).map(([optId, opt]) => (
              <label
                key={optId}
                className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                  selectedChoice === optId
                    ? 'border-amber-500 bg-amber-950'
                    : 'border-ink-700 hover:border-ink-500'
                }`}
              >
                <input
                  type="radio"
                  name="dilemma-choice"
                  checked={selectedChoice === optId}
                  onChange={() => setSelectedChoice(optId)}
                  className="mt-0.5 flex-shrink-0 accent-amber-500"
                />
                <div>
                  <div className="font-mono text-sm font-bold text-white">{loc(opt.title)}</div>
                  <div className="font-mono text-xs text-ink-400 mt-0.5">{loc(opt.represented_interest)}</div>
                </div>
              </label>
            ))}
          </div>

          <button
            onClick={handleCast}
            disabled={!selectedChoice}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            Cast My Vote →
          </button>
        </div>
      </div>
    </Layout>
  )
}

function RevealScreen() {
  const { state, actions, t, loc, currentDilemma, isLastDilemma } = useGame()

  if (!currentDilemma) return null
  const truth = currentDilemma.historical_truth_node
  const debt  = truth.structural_debt_generated

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-6">
          {t('reveal_title')}
        </div>

        <div className="bg-ink-900 border border-ink-700 p-6 mb-4">
          <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-3">
            ✦ {t('what_happened')}
          </div>
          <p className="font-mono text-sm text-ink-200 leading-relaxed">
            <GlossaryText text={loc(truth.narrative_reveal)} />
          </p>
        </div>

        <div className="bg-rose-950 border border-rose-800 p-5 mb-6">
          <div className="font-mono text-xs text-rose-400 uppercase tracking-widest mb-2">
            ⚠ {t('structural_debt_label')}
          </div>
          <div className="font-mono text-sm font-bold text-rose-300 mb-1">
            {t('patch_applied')}: {loc(debt.patch_name)}
          </div>
          <div className="font-mono text-xs text-rose-500 space-y-0.5">
            {Object.entries(debt.metrics_modifiers).map(([k, v]) => (
              <div key={k}>
                {k.replace(/_/g, ' ')}: {(v as number) > 0 ? '+' : ''}{v as number}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-ink-900 border border-ink-700 p-5 mb-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
            Player Judgments
          </div>
          <div className="space-y-2">
            {state.players.slice(0, state.currentDilemmaPlayerCount).map(player => {
              const vote    = state.currentVotes.find(v => v.playerId === player.id)
              const correct = vote?.choiceId === truth.historical_choice_id
              return (
                <div key={player.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: player.color }} />
                    <span className="font-mono text-sm text-ink-200">{player.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-xs font-bold ${correct ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {correct ? t('correct_guess') : t('wrong_guess')}
                    </span>
                    <span className={`font-mono text-xs ${correct ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {correct
                        ? t('points_earned', { pts: 20 })
                        : t('points_lost', { pts: debt.penalty_points })}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {truth.world_comparison && (
          <WorldComparison comparison={truth.world_comparison} />
        )}

        <button
          onClick={actions.advanceFromReveal}
          className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {isLastDilemma ? t('end_era') : t('next_dilemma')} →
        </button>
      </div>
    </Layout>
  )
}

export function DilemmaModal() {
  const { state } = useGame()

  if (state.phase === 'DILEMMA_REVEAL') return <RevealScreen />
  if (state.showPassScreen) return <PassScreen />
  return <VoteScreen />
}

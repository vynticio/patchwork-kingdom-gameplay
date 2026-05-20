import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { Layout } from './Layout'

export function CharacterRegistry() {
  const { state, dispatch, actions, t, loc, charactersForEra, currentDilemma } = useGame()
  const [localSubmitted, setLocalSubmitted] = useState<Record<string, string>>({})
  const [localResults, setLocalResults]     = useState<Record<string, boolean>>({})
  const [selected, setSelected]             = useState<Record<string, string>>({})
  const [showPassScreen, setShowPassScreen] = useState(false)

  const currentPlayerIndex = state.deductionPlayerIndex
  const currentPlayer = state.players[currentPlayerIndex]

  // Whether all characters have been answered for the current player
  const allAnswered = charactersForEra.length > 0 &&
    charactersForEra.every(c => !!localSubmitted[`${currentPlayerIndex}_${c.character.id}`])

  const handleSubmit = (charId: string) => {
    const key = `${currentPlayerIndex}_${charId}`
    const optionId = selected[key]
    if (!optionId || localSubmitted[key]) return

    const charData = charactersForEra.find(c => c.character.id === charId)
    if (!charData) return

    const opt = charData.evolution.deduction_challenge.options.find(o => o.thesis_id === optionId)
    const isCorrect = opt != null && (
      opt.is_correct_if_patch_present == null ||
      state.activePatchIds.includes(opt.is_correct_if_patch_present)
    )

    actions.submitDeduction(charId, optionId)
    setLocalSubmitted(prev => ({ ...prev, [key]: optionId }))
    setLocalResults(prev => ({ ...prev, [key]: isCorrect }))
  }

  const handleNextPlayer = () => {
    const nextIndex = currentPlayerIndex + 1
    if (nextIndex >= state.currentDilemmaPlayerCount) {
      // All players done — go to DILEMMA_VOTE
      dispatch({ type: 'START_DILEMMA' })
    } else {
      // Show pass screen, then advance deduction player
      setShowPassScreen(true)
    }
  }

  if (showPassScreen) {
    const nextPlayer = state.players[currentPlayerIndex + 1]
    return (
      <div className="fixed inset-0 z-40 bg-ink-950 flex flex-col items-center justify-center">
        <div className="w-full max-w-md bg-ink-900 border border-amber-700 p-8 text-center">
          <div className="font-mono text-4xl mb-4">🙈</div>
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
            {t('deduction_pass_device')}
          </div>
          {nextPlayer && (
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: nextPlayer.color }} />
              <span className="font-mono text-white font-bold text-lg">
                {t('deduction_player_turn', { name: nextPlayer.name })}
              </span>
            </div>
          )}
          <button
            onClick={() => {
              setShowPassScreen(false)
              dispatch({ type: 'ADVANCE_DEDUCTION_PLAYER' })
            }}
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            {t('deduction_ready')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
            {t('character_title')}
            {currentDilemma && (
              <span className="text-amber-600 ml-2">— {loc(currentDilemma.topic)}</span>
            )}
          </div>
          <p className="font-mono text-sm text-ink-400">{t('character_subtitle')}</p>

          {/* Current player indicator */}
          {state.currentDilemmaPlayerCount > 1 && currentPlayer && (
            <div className="mt-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentPlayer.color }} />
              <span className="font-mono text-xs text-ink-300 font-bold">{currentPlayer.name}</span>
              <span className="font-mono text-xs text-ink-500">
                ({currentPlayerIndex + 1}/{state.currentDilemmaPlayerCount})
              </span>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {charactersForEra.map(({ character, evolution }) => {
            const charId      = character.id
            const key         = `${currentPlayerIndex}_${charId}`
            const challenge   = evolution.deduction_challenge
            const isSubmitted = !!localSubmitted[key]
            const isCorrect   = localResults[key]
            const selectedOpt = selected[key]

            return (
              <div key={charId} className="bg-ink-900 border border-ink-700 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl flex-shrink-0">{evolution.avatar_emoji}</span>
                  <div>
                    <div className="font-mono text-white font-bold text-lg">{loc(evolution.displayed_name)}</div>
                    <div className="font-mono text-xs text-ink-500 mt-0.5">
                      Archetype: {loc(evolution.meta_vibe)}
                    </div>
                  </div>
                </div>

                <div className="bg-ink-800 border-l-2 border-amber-600 pl-3 py-2 mb-5">
                  <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
                    {t('symptom_hint_label')}
                  </div>
                  <p className="font-mono text-sm text-ink-300">{loc(evolution.symptom_hint)}</p>
                </div>

                <div className="border-t border-ink-700 pt-4">
                  <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
                    {t('deduction_label')} (+{challenge.points_value} pts)
                  </div>
                  <p className="font-mono text-sm text-ink-200 mb-4">{loc(challenge.question)}</p>

                  <div className="space-y-2 mb-4">
                    {challenge.options.map(opt => (
                      <label
                        key={opt.thesis_id}
                        className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                          isSubmitted ? 'cursor-default' : ''
                        } ${
                          selectedOpt === opt.thesis_id
                            ? 'border-amber-500 bg-amber-950'
                            : 'border-ink-700 hover:border-ink-500'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`deduction-${key}`}
                          checked={selectedOpt === opt.thesis_id}
                          onChange={() => !isSubmitted && setSelected(prev => ({ ...prev, [key]: opt.thesis_id }))}
                          disabled={isSubmitted}
                          className="mt-0.5 flex-shrink-0 accent-amber-500"
                        />
                        <span className="font-mono text-sm text-ink-200">{loc(opt.text)}</span>
                      </label>
                    ))}
                  </div>

                  {isSubmitted ? (
                    <div className={`font-mono text-sm font-bold py-2 ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isCorrect
                        ? t('correct_deduction', { pts: challenge.points_value })
                        : t('wrong_deduction')}
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSubmit(charId)}
                      disabled={!selectedOpt}
                      className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono text-sm font-bold px-5 py-2 tracking-wider uppercase transition-colors"
                    >
                      {t('submit_deduction')}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-ink-700">
          {state.currentDilemmaPlayerCount > 1 && currentPlayerIndex + 1 < state.currentDilemmaPlayerCount ? (
            <button
              onClick={handleNextPlayer}
              disabled={!allAnswered}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
            >
              Pass to Next Player →
            </button>
          ) : (
            <button
              onClick={() => dispatch({ type: 'START_DILEMMA' })}
              disabled={!allAnswered}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
            >
              {t('proceed_to_dilemma')} →
            </button>
          )}
        </div>
      </div>
    </Layout>
  )
}

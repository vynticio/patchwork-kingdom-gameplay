import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { Layout } from './Layout'

export function CharacterRegistry() {
  const { state, dispatch, actions, t, charactersForEra, currentDilemma } = useGame()
  const [localSubmitted, setLocalSubmitted] = useState<Record<string, string>>({})
  const [localResults, setLocalResults]     = useState<Record<string, boolean>>({})
  const [selected, setSelected]             = useState<Record<string, string>>({})

  const handleSubmit = (charId: string) => {
    const optionId = selected[charId]
    if (!optionId || localSubmitted[charId]) return

    const charData = charactersForEra.find(c => c.character.id === charId)
    if (!charData) return

    const opt = charData.evolution.deduction_challenge.options.find(o => o.thesis_id === optionId)
    const isCorrect = opt != null && (
      opt.is_correct_if_patch_present == null ||
      state.activePatchIds.includes(opt.is_correct_if_patch_present)
    )

    actions.submitDeduction(charId, optionId)
    setLocalSubmitted(prev => ({ ...prev, [charId]: optionId }))
    setLocalResults(prev => ({ ...prev, [charId]: isCorrect }))
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-1">
            {t('character_title')}
            {currentDilemma && (
              <span className="text-amber-600 ml-2">— {currentDilemma.topic}</span>
            )}
          </div>
          <p className="font-mono text-sm text-ink-400">{t('character_subtitle')}</p>
          <div className="mt-2 flex gap-2 flex-wrap">
            {state.players.slice(0, state.currentDilemmaPlayerCount).map(p => (
              <span key={p.id} className="flex items-center gap-1.5 font-mono text-xs border border-ink-700 px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {charactersForEra.map(({ character, evolution }) => {
            const charId      = character.id
            const challenge   = evolution.deduction_challenge
            const isSubmitted = !!localSubmitted[charId]
            const isCorrect   = localResults[charId]
            const selectedOpt = selected[charId]

            return (
              <div key={charId} className="bg-ink-900 border border-ink-700 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl flex-shrink-0">{evolution.avatar_emoji}</span>
                  <div>
                    <div className="font-mono text-white font-bold text-lg">{evolution.displayed_name}</div>
                    <div className="font-mono text-xs text-ink-500 mt-0.5">
                      Archetype: {evolution.meta_vibe}
                    </div>
                  </div>
                </div>

                <div className="bg-ink-800 border-l-2 border-amber-600 pl-3 py-2 mb-5">
                  <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
                    {t('symptom_hint_label')}
                  </div>
                  <p className="font-mono text-sm text-ink-300">{evolution.symptom_hint}</p>
                </div>

                <div className="border-t border-ink-700 pt-4">
                  <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
                    {t('deduction_label')} (+{challenge.points_value} pts)
                  </div>
                  <p className="font-mono text-sm text-ink-200 mb-4">{challenge.question}</p>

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
                          name={`deduction-${charId}`}
                          checked={selectedOpt === opt.thesis_id}
                          onChange={() => !isSubmitted && setSelected(prev => ({ ...prev, [charId]: opt.thesis_id }))}
                          disabled={isSubmitted}
                          className="mt-0.5 flex-shrink-0 accent-amber-500"
                        />
                        <span className="font-mono text-sm text-ink-200">{opt.text}</span>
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
          <button
            onClick={() => dispatch({ type: 'START_DILEMMA' })}  // → DILEMMA_VOTE
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            {t('proceed_to_dilemma')} →
          </button>
        </div>
      </div>
    </Layout>
  )
}

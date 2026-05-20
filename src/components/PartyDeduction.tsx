import { useState } from 'react'
import { useGame } from '../store/GameContext'

export function PartyDeduction() {
  const { state, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const partyId = player ? state.dilemmaPartyChoices[player.id] : null
  const [selected, setSelected] = useState<string | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!player || !partyId || !currentDilemma) return null

  const challenge = currentDilemma.party_deductions?.[partyId]
  if (!challenge) {
    dispatch({ type: 'SUBMIT_PARTY_DEDUCTION', playerId: player.id, partyId, optionId: '__none__' })
    return null
  }

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4 pb-24">
      <div className="w-full max-w-2xl">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
          {t('party_deduction_step')} — <span style={{ color: player.color }}>{player.name}</span>
        </div>
        <div className="border border-ink-700 bg-ink-900 p-6 mb-4">
          <div className="font-mono text-xs text-amber-500 uppercase mb-3">{t('deduction_prompt_intro')}</div>
          <p className="font-mono text-lg text-white leading-relaxed">{loc(challenge.question)}</p>
        </div>

        <div className="space-y-2 mb-6">
          {challenge.options.map(opt => (
            <button
              key={opt.thesis_id}
              onClick={() => setSelected(opt.thesis_id)}
              className={`w-full text-start border p-4 transition-colors ${
                selected === opt.thesis_id ? 'border-amber-500 bg-amber-950/20' : 'border-ink-700 hover:border-ink-500'
              }`}
            >
              <div className="font-mono text-sm text-white">{loc(opt.text)}</div>
            </button>
          ))}
        </div>

        <button
          onClick={() => selected && dispatch({ type: 'SUBMIT_PARTY_DEDUCTION', playerId: player.id, partyId, optionId: selected })}
          disabled={!selected}
          className="w-full bg-amber-500 disabled:opacity-30 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
        >
          {t('deduction_confirm')}
        </button>
      </div>
    </div>
  )
}

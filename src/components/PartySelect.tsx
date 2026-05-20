import { useState } from 'react'
import { useGame } from '../store/GameContext'
import type { PartyId } from '../types'
import { parties } from '../data/playerConfig'

export function PartySelect() {
  const { state, dispatch, t, loc } = useGame()
  const [selectingIndex, setSelectingIndex] = useState(0)
  const [pendingParty, setPendingParty] = useState<PartyId | null>(null)

  const activePlayers = state.players.slice(0, state.defaultPlayerCount)
  const player = activePlayers[selectingIndex]

  const handleConfirm = () => {
    if (!pendingParty || !player) return
    dispatch({ type: 'SELECT_PARTY', playerId: player.id, partyId: pendingParty })
    const nextIndex = selectingIndex + 1
    if (nextIndex >= activePlayers.length) {
      dispatch({ type: 'CONFIRM_PARTY_SELECTIONS' })
    } else {
      setSelectingIndex(nextIndex)
      setPendingParty(null)
    }
  }

  if (!player) {
    return (
      <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="font-mono text-sm text-emerald-400 mb-4">{t('party_all_selected')}</div>
          <button
            onClick={() => dispatch({ type: 'CONFIRM_PARTY_SELECTIONS' })}
            className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold px-8 py-3 tracking-wider uppercase transition-colors"
          >
            {t('party_begin')}
          </button>
        </div>
      </div>
    )
  }

  const isFirstPlayer = selectingIndex === 0

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        {/* Pass screen between players (not shown for first player) */}
        {!isFirstPlayer && selectingIndex > 0 && (
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest text-center mb-6">
            {t('party_pass_device')}
          </div>
        )}

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="font-mono text-xs text-ink-500 border border-ink-700 px-3 py-1">
            {selectingIndex + 1} / {activePlayers.length}
          </div>
          <div className="h-px flex-1 bg-ink-700" />
        </div>

        {/* Player badge */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: player.color }} />
          <span className="font-mono text-white font-bold text-lg">{player.name}</span>
        </div>

        <div className="border border-amber-600 bg-ink-900 p-6 mb-4">
          <h1 className="font-mono text-2xl font-bold text-white mb-2">{t('party_select_title')}</h1>
          <p className="font-mono text-sm text-ink-400">{t('party_select_subtitle')}</p>
        </div>

        {/* Party cards */}
        <div className="grid grid-cols-1 gap-3 mb-6">
          {parties.map(party => {
            const isSelected = pendingParty === party.id
            return (
              <button
                key={party.id}
                onClick={() => setPendingParty(party.id)}
                className={`w-full flex items-start gap-4 p-5 border text-left transition-colors ${
                  isSelected
                    ? 'border-amber-500 bg-amber-950'
                    : 'border-ink-700 bg-ink-900 hover:border-ink-500'
                }`}
              >
                <span className="text-2xl flex-shrink-0">{party.icon}</span>
                <div className="flex-1 min-w-0">
                  <div
                    className="font-mono text-sm font-bold mb-1"
                    style={{ color: isSelected ? '#fbbf24' : party.color }}
                  >
                    {loc(party.name)}
                  </div>
                  <div className="font-mono text-xs text-ink-400 leading-relaxed">
                    {loc(party.description)}
                  </div>
                </div>
                {isSelected && (
                  <span className="font-mono text-xs text-amber-500 flex-shrink-0 mt-0.5">✓</span>
                )}
              </button>
            )
          })}
        </div>

        <button
          onClick={handleConfirm}
          disabled={!pendingParty}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('party_confirm')}
        </button>
      </div>
    </div>
  )
}

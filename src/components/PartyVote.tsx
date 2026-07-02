import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import { STAKE_TABLE } from '../engine/scoring'
import type { StakeLevel } from '../types'

const STAKE_ORDER: StakeLevel[] = ['hedge', 'commit', 'allin']

export function PartyVote() {
  const { state, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const partyId = player ? state.dilemmaPartyChoices[player.id] : null
  const party = partyId ? parties.find(p => p.id === partyId) : null
  const [selected, setSelected] = useState<string | null>(null)
  const [stake, setStake] = useState<StakeLevel | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  // Engagement Layer · Instrument 2 — late eras reward earned mastery.
  const isMasteryEra = state.currentEraIndex >= 3

  if (!player || !party || !currentDilemma) return null

  const handleVote = () => {
    if (!selected || !stake) return
    dispatch({ type: 'CAST_PARTY_VOTE', playerId: player.id, choiceId: selected, confidence: stake })
    dispatch({ type: 'ADVANCE_TO_NEXT_PARTY_VOTER' })
  }

  const handleSkip = () => {
    dispatch({ type: 'SKIP_PARTY_VOTE', playerId: player.id })
    dispatch({ type: 'ADVANCE_TO_NEXT_PARTY_VOTER' })
  }

  const stakeMeta: Record<StakeLevel, { label: string; sub: string }> = {
    hedge:  { label: t('stake_hedge'),  sub: t('stake_hedge_sub') },
    commit: { label: t('stake_commit'), sub: t('stake_commit_sub') },
    allin:  { label: t('stake_allin'),  sub: t('stake_allin_sub') },
  }

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4 pb-24">
      <div className="w-full max-w-2xl">
        <div className="font-mono text-xs text-ink-500 uppercase mb-2">
          {t('party_vote_step')} — <span style={{ color: player.color }}>{player.name}</span>
        </div>
        {state.deductionResults[player.id] && (
          <div className="font-mono text-[11px] text-emerald-500/80 mb-2">
            {t('deduction_locked')}
          </div>
        )}
        <div className="border border-ink-700 bg-ink-900 p-5 mb-4">
          <div className="font-mono text-xs uppercase mb-1" style={{ color: party.color }}>
            {loc(party.name)}
          </div>
          <div className="font-mono text-lg font-bold text-white">
            {t('vote_party_question')}
          </div>
          <div className="font-mono text-xs text-ink-400 mt-2">
            {t('vote_party_subtitle')}
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {Object.entries(currentDilemma.options).map(([optId, opt]) => (
            <button
              key={optId}
              onClick={() => setSelected(optId)}
              className={`w-full text-start border p-4 transition-colors ${
                selected === optId ? 'border-amber-500 bg-amber-950/20' : 'border-ink-700 hover:border-ink-500'
              }`}
            >
              <div className="font-mono text-sm font-bold text-white">{loc(opt.title)}</div>
              <div className="font-mono text-xs text-ink-400 mt-1">{loc(opt.represented_interest)}</div>
            </button>
          ))}
        </div>

        {/* ── Stake your credibility (Engagement Layer · Instrument 1) ───────── */}
        <div className={`border bg-ink-900 p-4 mb-6 transition-opacity ${selected ? 'border-ink-700 opacity-100' : 'border-ink-800 opacity-50 pointer-events-none'}`}>
          <div className="font-mono text-xs text-ink-300 uppercase tracking-wider mb-1">
            ◆ {t('stake_prompt')}
          </div>
          <div className="font-mono text-[11px] text-ink-500 mb-3">{t('stake_hint')}</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {STAKE_ORDER.map(lvl => {
              const tbl = STAKE_TABLE[lvl]
              const win = Math.round(20 * tbl.reward * (1 + 0.2 * state.currentEraIndex))
              const isSel = stake === lvl
              return (
                <button
                  key={lvl}
                  onClick={() => setStake(lvl)}
                  className={`border p-2.5 text-center transition-colors ${
                    isSel ? 'border-amber-500 bg-amber-950/30' : 'border-ink-700 hover:border-ink-500'
                  }`}
                >
                  <div className={`font-mono text-sm font-bold ${isSel ? 'text-amber-300' : 'text-white'}`}>{stakeMeta[lvl].label}</div>
                  <div className="font-mono text-[10px] text-ink-500 mt-0.5">{stakeMeta[lvl].sub}</div>
                  <div className="font-mono text-[10px] mt-1">
                    <span className="text-emerald-400">+{win}</span>
                    <span className="text-ink-600"> / </span>
                    <span className="text-rose-400">×{tbl.penalty}</span>
                  </div>
                </button>
              )
            })}
          </div>
          {isMasteryEra && (
            <div className="font-mono text-[10px] text-sky-400/80 mt-3">★ {t('mastery_era_note')}</div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleVote}
            disabled={!selected || !stake}
            className="flex-1 bg-amber-500 disabled:opacity-30 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
          >
            {t('party_vote_confirm')}
          </button>
          {state.defaultPlayerCount >= 2 && (
            <button
              onClick={handleSkip}
              className="border border-ink-600 text-ink-300 font-mono py-3 px-6 uppercase tracking-wider hover:border-rose-700 hover:text-rose-400"
            >
              {t('party_vote_skip')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

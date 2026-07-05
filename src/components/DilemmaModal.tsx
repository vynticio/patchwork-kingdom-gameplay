import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'
import { Layout } from './Layout'
import { WorldComparison } from './WorldComparison'
import { parties } from '../data/playerConfig'
import { getMetricConfig } from '../data/metrics'
import { scoreVote, scorePartyVote } from '../engine/scoring'
import { getDilemmaImagePath, hideImageContainerOnError } from '../utils/assetPaths'
import type { StakeLevel } from '../types'

const STAKE_BADGE: Record<StakeLevel, string> = { hedge: 'HEDGE', commit: 'COMMIT', allin: 'ALL-IN' }

function RevealScreen() {
  const { state, dispatch, actions, t, loc, currentDilemma, isLastDilemma } = useGame()

  if (!currentDilemma) return null
  const truth = currentDilemma.historical_truth_node
  const debt  = truth.structural_debt_generated
  const hasPartyPositions = !!currentDilemma.party_positions

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8 pb-24">

        <div className="mb-6 border border-ink-700 overflow-hidden aspect-[21/9]">
          <img
            src={getDilemmaImagePath(currentDilemma.id)}
            alt=""
            className="w-full h-full object-cover"
            onError={hideImageContainerOnError}
          />
        </div>

        {/* ── Party positions ─────────────────────────────────────── */}
        {hasPartyPositions && (
          <section className="mb-6">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
              ◈ {t('reveal_party_positions')}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {parties.map(party => {
                const pos = currentDilemma.party_positions?.[party.id]
                if (!pos) return null
                const isWinner = pos.advocated_option_id === truth.historical_choice_id
                const optionTitle = currentDilemma.options[pos.advocated_option_id]?.title
                return (
                  <div
                    key={party.id}
                    className={`border p-4 ${isWinner ? 'border-emerald-600 bg-emerald-950/30' : 'border-ink-700 bg-ink-900'}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span>{party.icon}</span>
                      <span className="font-mono text-xs font-bold uppercase" style={{ color: party.color }}>
                        {loc(party.name)}
                      </span>
                      {isWinner && <span className="font-mono text-xs text-emerald-400">✓ won</span>}
                    </div>
                    {optionTitle && (
                      <div className="font-mono text-sm font-bold text-white mb-1">
                        {loc(optionTitle)}
                      </div>
                    )}
                    <div className="font-mono text-xs text-ink-300 leading-relaxed">
                      {loc(pos.rationale)}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* ── What actually happened ──────────────────────────────── */}
        <section className="mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            ✦ {hasPartyPositions ? t('reveal_what_won') : t('what_happened')}
          </div>
          <div className="bg-ink-900 border border-amber-800 p-6">
            <p className="font-mono text-sm text-ink-200 leading-relaxed">
              <GlossaryText text={loc(truth.narrative_reveal)} />
            </p>
          </div>
        </section>

        {/* ── Structural debt ─────────────────────────────────────── */}
        <div className="bg-rose-950 border border-rose-800 p-5 mb-6">
          <div className="font-mono text-xs text-rose-400 uppercase tracking-widest mb-2">
            ⚠ {t('structural_debt_label')}
          </div>
          <div className="font-mono text-sm font-bold text-rose-300 mb-1">
            {t('patch_applied')}: {loc(debt.patch_name)}
          </div>
          <div className="font-mono text-xs space-y-1 mt-2">
            {Object.entries(debt.metrics_modifiers).map(([k, v]) => {
              const cfg = getMetricConfig(k)
              const label = cfg ? loc(cfg.label) : k.replace(/_/g, ' ')
              const val = v as number
              return (
                <div key={k} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: cfg?.color ?? '#f43f5e' }} />
                  <span className="text-rose-200">{label}</span>
                  <span className={`font-bold ${val > 0 ? 'text-amber-300' : 'text-rose-400'}`}>
                    {val > 0 ? '▲ +' : '▼ '}{val}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Per-player results ──────────────────────────────────── */}
        <div className="bg-ink-900 border border-ink-700 p-5 mb-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
            {hasPartyPositions ? t('reveal_player_results') : 'Player Judgments'}
          </div>
          <div className="space-y-2">
            {state.players.slice(0, state.defaultPlayerCount).map(player => {
              const vote    = state.currentVotes.find(v => v.playerId === player.id)
              const partyId = state.dilemmaPartyChoices[player.id]
              const party   = partyId ? parties.find(p => p.id === partyId) : null
              const skipped = vote?.choiceId === '__SKIP__'

              let correct = false
              if (!skipped && vote) {
                if (hasPartyPositions && partyId) {
                  const partyPos = currentDilemma.party_positions?.[partyId]
                  correct = partyPos ? vote.choiceId === partyPos.advocated_option_id : false
                } else {
                  correct = vote.choiceId === truth.historical_choice_id
                }
              }

              // Actual credibility delta — scaled by the player's stake and the era's
              // mastery curve (Engagement Layer · Instruments 1 & 2). Matches the reducer.
              const stake: StakeLevel = vote?.confidence ?? 'commit'
              const voteDelta = (!skipped && vote)
                ? (hasPartyPositions && partyId
                    ? scorePartyVote(vote, currentDilemma.party_positions?.[partyId], debt, state.currentEraIndex)
                    : scoreVote(vote, truth, state.currentEraIndex))
                : 0
              const masteryEra = state.currentEraIndex >= 3

              // Deduction outcome — recorded at submit time so the player finally
              // learns whether their structural reasoning was right (and why).
              const ded = state.deductionResults[player.id]
              const challenge = partyId ? currentDilemma.party_deductions?.[partyId] : undefined
              const correctOption = ded?.correctOptionId && challenge
                ? challenge.options.find(o => o.thesis_id === ded.correctOptionId)
                : undefined

              return (
                <div key={player.id} className="border border-ink-700 p-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                    <span className="font-mono text-sm text-ink-200 flex-1">{player.name}</span>
                    {party && (
                      <span className="font-mono text-xs" title={loc(party.name)}>{party.icon}</span>
                    )}
                    {ded && (
                      <span className={`font-mono text-xs font-bold ${ded.correct ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t('reveal_deduction_label')} {ded.correct ? `✓ +${ded.points}` : '✗ +0'}
                      </span>
                    )}
                    {skipped ? (
                      <span className="font-mono text-xs text-ink-500 uppercase">{t('skipped')}</span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <span className="font-mono text-[9px] text-ink-500 border border-ink-700 px-1 py-0.5 rounded uppercase tracking-wide">
                          {STAKE_BADGE[stake]}
                        </span>
                        {correct ? (
                          <span className="font-mono text-xs text-emerald-400 font-bold">
                            {t('reveal_vote_label')} ✓ +{voteDelta}
                            {masteryEra && <span className="text-sky-400"> ★{t('mastery_bonus_label')}</span>}
                          </span>
                        ) : (
                          <span className="font-mono text-xs text-rose-400 font-bold">
                            {t('reveal_vote_label')} ✗ {voteDelta}
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                  {ded && !ded.correct && correctOption && (
                    <div className="font-mono text-xs text-ink-400 mt-2 ps-5 leading-relaxed">
                      <span className="text-emerald-500">{t('reveal_correct_was')}</span> {loc(correctOption.text)}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* ── World comparison ────────────────────────────────────── */}
        {truth.world_comparison && (
          <WorldComparison comparison={truth.world_comparison} />
        )}

        {/* ── Replay-as-another-party ─────────────────────────────── */}
        {hasPartyPositions && !state.replayingPlayerId && (
          <div className="border-t border-ink-700 pt-6 mb-6">
            <div className="font-mono text-xs uppercase text-ink-500 tracking-widest mb-3">
              {t('replay_label')}
            </div>
            {state.players.slice(0, state.defaultPlayerCount).map(player => {
              const usedPartyId = state.dilemmaPartyChoices[player.id]
              const otherParties = parties.filter(p => p.id !== usedPartyId)
              return (
                <div key={player.id} className="mb-3">
                  <div className="font-mono text-xs text-ink-400 mb-1.5">
                    {player.name}: {t('replay_try_other_party')}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {otherParties.map(p => (
                      <button
                        key={p.id}
                        onClick={() => dispatch({ type: 'REPLAY_DILEMMA_AS_PARTY', playerId: player.id, partyId: p.id })}
                        className="font-mono text-xs border border-ink-700 hover:border-amber-500 px-3 py-1.5 transition-colors"
                        style={{ color: p.color }}
                      >
                        {p.icon} {loc(p.name)}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* ── Advance CTA ─────────────────────────────────────────── */}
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
  return <RevealScreen />
}

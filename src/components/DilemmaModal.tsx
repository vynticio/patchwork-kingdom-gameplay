import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'
import { WorldComparison } from './WorldComparison'
import { parties } from '../data/playerConfig'
import { getMetricConfig } from '../data/metrics'
import { scoreVote, scorePartyVote } from '../engine/scoring'
import { getDilemmaImagePath, hideImageContainerOnError } from '../utils/assetPaths'
import { ReelFrame, MediumChrome } from './cinematic'
import { DesktopFieldset } from './cinematic/mediums'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useStandaloneScreenHeight } from '../hooks/useStandaloneScreenHeight'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'
import type { StakeLevel } from '../types'

const STAKE_BADGE: Record<StakeLevel, string> = { hedge: 'HEDGE', commit: 'COMMIT', allin: 'ALL-IN' }

/** Muted variants of the era ink for borders / secondary copy. */
const inkMix = (pct: number) => `color-mix(in srgb, var(--pk-ink) ${pct}%, transparent)`

/** Winner (historically enacted) treatment — emerald, works on light + dark media. */
const WIN_GREEN = '#10b981'

function RevealScreen() {
  const { state, dispatch, actions, t, loc, currentEra, currentDilemma, isLastDilemma } = useGame()

  if (!currentDilemma) return null
  const truth = currentDilemma.historical_truth_node
  const debt  = truth.structural_debt_generated
  const hasPartyPositions = !!currentDilemma.party_positions
  const theme = ERA_THEMES[currentEra.id as EraId] ?? ERA_THEMES.E_GILDED
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const winningOption = currentDilemma.options[truth.historical_choice_id]
  const { kind, isFramelessMedium, rootHeightClass, reelHeightClass } = useStandaloneScreenHeight(currentEra.id)
  const isDesktop = kind === 'desktop'
  const isNewsprint = kind === 'newsprint'
  const isFederal = kind === 'federal'
  const isGreenbar = kind === 'greenbar'
  const debtTotal = Object.values(debt.metrics_modifiers).reduce((sum: number, v) => sum + (Number(v) || 0), 0)
  const signedDebtTotal = `${debtTotal > 0 ? '+' : debtTotal < 0 ? '−' : ''}${Math.abs(debtTotal)}`

  const sectionLabelStyle = {
    letterSpacing: '.28em',
    color: 'var(--pk-accent2, var(--pk-accent))',
  } as const

  // Party Positions — desktop renders a compact fieldset list (no rationale,
  // navy "ENACTED" highlight); non-desktop keeps the existing 2-column card
  // grid with rationale text and a green "✓ WON" badge, byte-for-byte.
  const partyPositionsSection = hasPartyPositions && (
    isDesktop ? (
      <section className="mb-6">
        <DesktopFieldset legend={t('desktop_rec_positions')}>
          <div className="flex flex-col">
            {parties.map((party, i, arr) => {
              const pos = currentDilemma.party_positions?.[party.id]
              if (!pos) return null
              const isWinner = pos.advocated_option_id === truth.historical_choice_id
              const optionTitle = currentDilemma.options[pos.advocated_option_id]?.title
              const isLast = i === arr.length - 1
              return (
                <div
                  key={party.id}
                  className="flex items-center gap-2 px-1.5 py-1.5 font-mono text-[12px]"
                  style={{
                    borderBottom: isLast ? 'none' : '1px dotted #c0c0c0',
                    background: isWinner ? '#000080' : 'transparent',
                    color: isWinner ? '#fff' : '#000',
                  }}
                >
                  <span>{party.icon}</span>
                  <span className="font-bold uppercase" style={{ color: isWinner ? '#fff' : party.color }}>
                    {loc(party.name)}
                  </span>
                  {isWinner && (
                    <span className="font-bold" style={{ color: '#ffb0b0' }}>
                      [{t('desktop_rec_enacted')}]
                    </span>
                  )}
                  {optionTitle && (
                    <span className="ms-auto text-end">{loc(optionTitle)}</span>
                  )}
                </div>
              )
            })}
          </div>
        </DesktopFieldset>
      </section>
    ) : isNewsprint ? (
      // Newsprint (mock e1-rec :1155-1161): compact stacked dashed rows; the
      // enacted party's row is bold + red-washed with a ✓. Full rationale text
      // is omitted here (kept on the other mediums' card grid below).
      <section className="mb-6">
        <div className="pk-section-head font-mono text-[10px] uppercase mb-2" style={sectionLabelStyle}>
          {t('reveal_party_positions')}
        </div>
        <div className="flex flex-col">
          {parties.map(party => {
            const pos = currentDilemma.party_positions?.[party.id]
            if (!pos) return null
            const isWinner = pos.advocated_option_id === truth.historical_choice_id
            const optionTitle = currentDilemma.options[pos.advocated_option_id]?.title
            return (
              <div
                key={party.id}
                className="flex items-center justify-between gap-3"
                style={{
                  padding: '7px 0',
                  borderBottom: '1px dashed #b7ad93',
                  background: isWinner ? 'rgba(163,32,44,.08)' : 'transparent',
                }}
              >
                <span
                  className="font-mono"
                  style={{ fontSize: 12, fontWeight: isWinner ? 700 : 400, color: 'var(--pk-ink)' }}
                >
                  {party.icon} {loc(party.name)}{isWinner ? ' ✓' : ''}
                </span>
                {optionTitle && (
                  <span
                    className="font-mono text-end"
                    style={{ fontSize: 11, color: isWinner ? '#a3202c' : '#5c5344', fontWeight: isWinner ? 700 : 400 }}
                  >
                    {loc(optionTitle)}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>
    ) : isFederal ? (
      // Federal (handoff e2-rec :1379-1385): stacked dashed rows, no
      // rationale — same posture as the newsprint arm above, restyled in
      // federal tones. Reuses the same isWinner computation verbatim.
      <section className="mb-6">
        <div className="pk-section-head font-mono text-[10px] uppercase mb-2">
          {t('federal_rec_positions_filed')}
        </div>
        <div className="flex flex-col">
          {parties.map(party => {
            const pos = currentDilemma.party_positions?.[party.id]
            if (!pos) return null
            const isWinner = pos.advocated_option_id === truth.historical_choice_id
            const optionTitle = currentDilemma.options[pos.advocated_option_id]?.title
            return (
              <div
                key={party.id}
                className="flex items-center justify-between gap-3"
                style={{
                  borderBottom: '1px dashed #a89a76',
                  padding: '7px 0',
                  background: isWinner ? 'rgba(143,44,34,.08)' : 'transparent',
                }}
              >
                <span
                  className="font-mono"
                  style={{ fontSize: 12, fontWeight: isWinner ? 700 : 400, color: 'var(--pk-ink)' }}
                >
                  {party.icon} {loc(party.name)}{isWinner ? ' ✓' : ''}
                </span>
                {optionTitle && (
                  <span
                    className="font-mono text-end"
                    style={{ fontSize: 11, color: isWinner ? '#8f2c22' : '#5a5040', fontWeight: isWinner ? 700 : 400 }}
                  >
                    {loc(optionTitle)}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>
    ) : isGreenbar ? (
      // Greenbar (handoff e3-rec :1612-1616): stacked dot-leader rows, no
      // rationale — same posture as the newsprint/federal arms above,
      // restyled in greenbar tones. Reuses the same isWinner computation
      // verbatim (no rescoring). Dot-leader FEEL achieved via
      // justify-between + padding, not literal fill characters.
      <section className="mb-6">
        <div className="pk-section-head font-mono text-[10px] uppercase mb-2">
          SEC · {t('greenbar_rec_party_positions')}
        </div>
        <div className="flex flex-col">
          {parties.map(party => {
            const pos = currentDilemma.party_positions?.[party.id]
            if (!pos) return null
            const isWinner = pos.advocated_option_id === truth.historical_choice_id
            const optionTitle = currentDilemma.options[pos.advocated_option_id]?.title
            return (
              <div
                key={party.id}
                className="flex items-center justify-between gap-3"
                style={{
                  borderBottom: '1px dashed #a9bd9c',
                  padding: '7px 0',
                  background: isWinner ? '#d9e6cf' : 'transparent',
                }}
              >
                <span
                  className="font-mono"
                  style={{ fontSize: 12, lineHeight: 1.9, fontWeight: isWinner ? 700 : 400, color: 'var(--pk-ink)' }}
                >
                  {party.icon} {loc(party.name)}{isWinner ? ' ✓' : ''}
                </span>
                {optionTitle && (
                  <span
                    className="font-mono text-end"
                    style={{ fontSize: 11, lineHeight: 1.9, color: isWinner ? '#a83232' : '#4a5644', fontWeight: isWinner ? 700 : 400 }}
                  >
                    {loc(optionTitle)}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>
    ) : (
      <section className="mb-6">
        <div className="pk-section-head font-mono text-[10px] sm:text-[11px] uppercase mb-3" style={sectionLabelStyle}>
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
                className="pk-surface p-4"
                style={
                  isWinner
                    ? {
                        border: `1px solid ${WIN_GREEN}`,
                        background: `color-mix(in srgb, ${WIN_GREEN} 10%, var(--pk-surface))`,
                        boxShadow: `0 0 22px -6px color-mix(in srgb, ${WIN_GREEN} 50%, transparent)`,
                        borderRadius: 'var(--pk-radius, 0px)',
                      }
                    : {
                        border: `1px solid ${inkMix(18)}`,
                        background: 'var(--pk-surface)',
                        borderRadius: 'var(--pk-radius, 0px)',
                      }
                }
              >
                <div className="flex items-center gap-2 mb-1">
                  <span>{party.icon}</span>
                  <span
                    className="font-mono text-[11px] font-bold uppercase"
                    style={{ letterSpacing: '.1em', color: party.color }}
                  >
                    {loc(party.name)}
                  </span>
                  {isWinner && (
                    <span
                      className="font-mono text-[10px] font-bold ms-auto"
                      style={{ color: WIN_GREEN }}
                    >
                      ✓ {t('reveal_won')}
                    </span>
                  )}
                </div>
                {optionTitle && (
                  <div
                    className="text-sm font-bold mb-1"
                    style={{
                      fontFamily: 'var(--pk-font-display)',
                      color: isWinner ? 'var(--pk-ink)' : inkMix(80),
                    }}
                  >
                    {loc(optionTitle)}
                  </div>
                )}
                <div
                  className="font-mono text-xs leading-relaxed"
                  style={{ color: inkMix(isWinner ? 75 : 60) }}
                >
                  {loc(pos.rationale)}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    )
  )

  // Player Judgments — the per-player scoring computation (correct / voteDelta /
  // skipped / stake / deduction result) is derived ONCE per player in this single
  // map; only the returned JSX branches on `isDesktop`, so neither medium can
  // drift from the other's notion of "correct" or its point delta.
  const judgedPlayers = state.players.slice(0, state.defaultPlayerCount).map(player => {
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

    return { player, party, skipped, correct, stake, voteDelta, masteryEra, ded, correctOption }
  })

  const playerJudgmentsSection = (
    <section className="mb-6">
      {isDesktop ? (
        <DesktopFieldset legend={t('desktop_rec_judgments')}>
          <div className="flex flex-col">
            {judgedPlayers.map(({ player, skipped, correct, stake, voteDelta }, i) => {
              const isLast = i === judgedPlayers.length - 1
              return (
                <div
                  key={player.id}
                  className="flex items-center gap-2 px-1.5 py-1.5 font-mono text-[12px]"
                  style={{ borderBottom: isLast ? 'none' : '1px dotted #c0c0c0' }}
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: player.color }}
                  />
                  <span className="flex-1" style={{ color: '#000' }}>{player.name}</span>
                  {!skipped && (
                    <span
                      className="text-[9px] px-1 py-0.5 uppercase tracking-wide"
                      style={{ border: '1px solid #808080', color: '#333' }}
                    >
                      {STAKE_BADGE[stake]}
                    </span>
                  )}
                  {skipped ? (
                    <span className="uppercase" style={{ color: '#666' }}>{t('skipped')}</span>
                  ) : correct ? (
                    <span className="font-bold" style={{ color: '#0a7a3d' }}>✓ +{voteDelta}</span>
                  ) : (
                    <span className="font-bold" style={{ color: '#c00000' }}>✗ {voteDelta}</span>
                  )}
                </div>
              )
            })}
          </div>
        </DesktopFieldset>
      ) : isNewsprint ? (
        // Newsprint (mock e1-rec :1162-1167): ink-bordered rows — colour dot,
        // name, stake chip, then the VOTE result (✓ +delta green / ✗ delta red /
        // skipped). Reuses the shared judgedPlayers math (no rescoring). The
        // deduction "correct reasoning" line is kept beneath a wrong deduction.
        <>
          <div className="pk-section-head font-mono text-[10px] uppercase mb-2" style={sectionLabelStyle}>
            {t('reveal_player_results')}
          </div>
          <div className="flex flex-col" style={{ gap: 7 }}>
            {judgedPlayers.map(({ player, skipped, correct, stake, voteDelta, ded, correctOption }) => (
              <div key={player.id} style={{ border: '1px solid #221c12', padding: '9px 11px' }}>
                <div className="flex items-center" style={{ gap: 8 }}>
                  <span
                    className="rounded-full flex-shrink-0"
                    style={{ width: 7, height: 7, backgroundColor: player.color }}
                  />
                  <span className="font-mono flex-1" style={{ fontSize: 12, color: 'var(--pk-ink)' }}>
                    {player.name}
                  </span>
                  {!skipped && (
                    <span
                      className="font-mono uppercase"
                      style={{ fontSize: 9, border: '1px solid #221c12', padding: '1px 5px', letterSpacing: '.06em' }}
                    >
                      {STAKE_BADGE[stake]}
                    </span>
                  )}
                  {skipped ? (
                    <span className="font-mono uppercase" style={{ fontSize: 10.5, color: '#5c5344' }}>
                      {t('skipped')}
                    </span>
                  ) : correct ? (
                    <span className="font-mono font-bold" style={{ fontSize: 10.5, color: '#1b6b3a' }}>
                      ✓ +{voteDelta}
                    </span>
                  ) : (
                    <span className="font-mono font-bold" style={{ fontSize: 10.5, color: '#a3202c' }}>
                      ✗ {voteDelta}
                    </span>
                  )}
                </div>
                {ded && !ded.correct && correctOption && (
                  <div className="font-mono mt-1.5 ps-4 leading-relaxed" style={{ fontSize: 11, color: '#5c5344' }}>
                    <span style={{ color: '#1b6b3a' }}>{t('reveal_correct_was')}</span>{' '}
                    {loc(correctOption.text)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : isFederal ? (
        // Federal (handoff e2-rec :1386-1391): ink-bordered rows, reusing the
        // shared judgedPlayers computation verbatim (no rescoring) — same
        // structural posture as the newsprint arm above, restyled in federal
        // tones (heavier border, accent green/red).
        <>
          <div className="pk-section-head font-mono text-[10px] uppercase mb-2">
            {t('reveal_player_results')}
          </div>
          <div className="flex flex-col" style={{ gap: 7 }}>
            {judgedPlayers.map(({ player, skipped, correct, stake, voteDelta, ded, correctOption }) => (
              <div key={player.id} style={{ border: '1.5px solid #2a241a', padding: '9px 11px' }}>
                <div className="flex items-center" style={{ gap: 8 }}>
                  <span
                    className="rounded-full flex-shrink-0"
                    style={{ width: 7, height: 7, backgroundColor: player.color }}
                  />
                  <span className="font-mono flex-1" style={{ fontSize: 12, color: 'var(--pk-ink)' }}>
                    {player.name}
                  </span>
                  {!skipped && (
                    <span
                      className="font-mono uppercase"
                      style={{ fontSize: 9, border: '1px solid #2a241a', padding: '1px 5px', letterSpacing: '.06em' }}
                    >
                      {STAKE_BADGE[stake]}
                    </span>
                  )}
                  {skipped ? (
                    <span className="font-mono uppercase" style={{ fontSize: 10.5, color: '#5a5040' }}>
                      {t('skipped')}
                    </span>
                  ) : correct ? (
                    <span className="font-mono font-bold" style={{ fontSize: 10.5, color: '#2e5d3a' }}>
                      ✓ +{voteDelta}
                    </span>
                  ) : (
                    <span className="font-mono font-bold" style={{ fontSize: 10.5, color: '#8f2c22' }}>
                      ✗ {voteDelta}
                    </span>
                  )}
                </div>
                {ded && !ded.correct && correctOption && (
                  <div className="font-mono mt-1.5 ps-4 leading-relaxed" style={{ fontSize: 11, color: '#5a5040' }}>
                    <span style={{ color: '#2e5d3a' }}>{t('reveal_correct_was')}</span>{' '}
                    {loc(correctOption.text)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : isGreenbar ? (
        // Greenbar (handoff e3-rec :1617-1622): ink-bordered rows on the
        // green-tinted card wash, reusing the shared judgedPlayers
        // computation verbatim (no rescoring) — same structural posture as
        // the newsprint/federal arms above, restyled in greenbar tones. The
        // mock's row (:1620-1622) is a single flex box (dot, name, result —
        // no stake chip); the deduction line is kept as a sibling beneath it
        // rather than inside the bordered box, same posture as e1/e2.
        <>
          <div className="pk-section-head font-mono text-[10px] uppercase mb-2">
            {t('reveal_player_results')}
          </div>
          <div className="flex flex-col" style={{ gap: 7 }}>
            {judgedPlayers.map(({ player, skipped, correct, voteDelta, ded, correctOption }) => (
              <div key={player.id}>
                <div
                  className="flex items-center"
                  style={{ gap: 8, border: '1.5px solid #1e2a1c', padding: '9px 11px', background: '#f2f6ec' }}
                >
                  <span
                    className="flex-shrink-0"
                    style={{ width: 7, height: 7, backgroundColor: player.color }}
                  />
                  <span className="font-mono flex-1" style={{ fontSize: 12, color: 'var(--pk-ink)' }}>
                    {player.name}
                  </span>
                  {skipped ? (
                    <span className="font-mono uppercase" style={{ fontSize: 11, color: '#4a5644' }}>
                      {t('skipped')}
                    </span>
                  ) : correct ? (
                    <span className="font-mono font-bold" style={{ fontSize: 11, color: '#2f7d32' }}>
                      ✓ +{voteDelta}
                    </span>
                  ) : (
                    <span className="font-mono font-bold" style={{ fontSize: 11, color: '#a83232' }}>
                      ✗ {voteDelta}
                    </span>
                  )}
                </div>
                {ded && !ded.correct && correctOption && (
                  <div className="font-mono ps-4 leading-relaxed" style={{ fontSize: 11, color: '#4a5644' }}>
                    <span style={{ color: '#2f7d32' }}>{t('reveal_correct_was')}</span>{' '}
                    {loc(correctOption.text)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="pk-section-head font-mono text-[10px] sm:text-[11px] uppercase mb-3" style={sectionLabelStyle}>
            {t('reveal_player_results')}
          </div>
          <div className="flex flex-col gap-2">
            {judgedPlayers.map(({ player, party, skipped, correct, stake, voteDelta, masteryEra, ded, correctOption }) => (
              <div
                key={player.id}
                className="pk-surface p-3"
                style={{
                  border: `1px solid ${inkMix(18)}`,
                  background: 'var(--pk-surface)',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: player.color, boxShadow: `0 0 8px ${player.color}` }}
                  />
                  <span className="font-mono text-sm flex-1" style={{ color: inkMix(90) }}>
                    {player.name}
                  </span>
                  {party && (
                    <span className="font-mono text-xs" title={loc(party.name)}>{party.icon}</span>
                  )}
                  {ded && (
                    <span
                      className="font-mono text-[11px] font-bold"
                      style={{ color: ded.correct ? WIN_GREEN : 'var(--pk-danger)' }}
                    >
                      {t('reveal_deduction_label')} {ded.correct ? `✓ +${ded.points}` : '✗ +0'}
                    </span>
                  )}
                  {skipped ? (
                    <span className="font-mono text-xs uppercase" style={{ color: inkMix(45) }}>
                      {t('skipped')}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <span
                        className="font-mono text-[9px] px-1 py-0.5 uppercase tracking-wide"
                        style={{
                          border: `1px solid ${inkMix(25)}`,
                          color: inkMix(55),
                          borderRadius: 'var(--pk-radius, 0px)',
                        }}
                      >
                        {STAKE_BADGE[stake]}
                      </span>
                      {correct ? (
                        <span className="font-mono text-[11px] font-bold" style={{ color: WIN_GREEN }}>
                          {t('reveal_vote_label')} ✓ +{voteDelta}
                          {masteryEra && (
                            <span style={{ color: 'var(--pk-accent2, var(--pk-accent))' }}>
                              {' '}★{t('mastery_bonus_label')}
                            </span>
                          )}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--pk-danger)' }}>
                          {t('reveal_vote_label')} ✗ {voteDelta}
                        </span>
                      )}
                    </span>
                  )}
                </div>
                {ded && !ded.correct && correctOption && (
                  <div className="font-mono text-xs mt-2 ps-5 leading-relaxed" style={{ color: inkMix(60) }}>
                    <span style={{ color: WIN_GREEN }}>{t('reveal_correct_was')}</span>{' '}
                    {loc(correctOption.text)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )

  const advanceButton = isDesktop ? (
    <button
      onClick={actions.advanceFromReveal}
      className="pk-btn-primary w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-90"
    >
      {isLastDilemma ? t('end_era') : t('desktop_rec_save')} →
    </button>
  ) : isNewsprint ? (
    // Ink plate (mock e1-rec :1168) — NOT the red pk-btn-primary plate, so it
    // renders WITHOUT that class (the red-plate escape hatch). Label already
    // carries its own arrow glyph (flipped for RTL in i18n).
    <button
      onClick={actions.advanceFromReveal}
      className="w-full font-mono font-bold text-[12px] uppercase py-4 transition-opacity hover:opacity-90"
      style={{ background: '#221c12', color: '#e4ddca', letterSpacing: '.2em', border: 'none' }}
    >
      {isLastDilemma ? t('end_era') : t('newsprint_rec_file_story')}
    </button>
  ) : isFederal ? (
    // Ink plate (handoff e2-rec :1392) — NOT the green pk-btn-primary plate,
    // so it renders WITHOUT that class (same escape-hatch posture as the
    // newsprint ink plate above). Label already carries its own arrow glyph
    // (flipped for RTL in i18n).
    <button
      onClick={actions.advanceFromReveal}
      className="w-full font-mono font-bold text-[12px] uppercase py-4 transition-opacity hover:opacity-90"
      style={{ background: '#2a241a', color: '#e2d8bd', letterSpacing: '.2em', border: 'none' }}
    >
      {isLastDilemma ? t('end_era') : t('federal_rec_stamp_and_file')}
    </button>
  ) : isGreenbar ? (
    // Ink plate (handoff e3-rec :1623) — NOT the green pk-btn-primary plate,
    // so it renders WITHOUT that class (same escape-hatch posture as the
    // newsprint/federal ink plates above). Label already carries its own
    // arrow glyph (flipped for RTL in i18n).
    <button
      onClick={actions.advanceFromReveal}
      className="w-full font-mono font-bold text-[12px] uppercase py-4 transition-opacity hover:opacity-90"
      style={{ background: '#1e2a1c', color: '#e6efdd', letterSpacing: '.2em', border: 'none' }}
    >
      {isLastDilemma ? t('end_era') : t('greenbar_rec_commit_to_record')}
    </button>
  ) : (
    <button
      onClick={actions.advanceFromReveal}
      className="pk-btn-primary w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-90"
      style={{
        background: 'var(--pk-accent)',
        color: 'var(--pk-bg)',
        letterSpacing: '.24em',
        borderRadius: 'var(--pk-radius, 0px)',
      }}
    >
      {isLastDilemma ? t('end_era') : t('reveal_enter_record')} →
    </button>
  )

  // World comparison + Replay — extracted as standalone blocks so the newsprint
  // reveal can relocate them full-width BELOW the two-column record (Design
  // Decision 5), while desktop / non-desktop keep them inside revealSideContent.
  const worldComparisonBlock = truth.world_comparison && (
    <WorldComparison comparison={truth.world_comparison} />
  )

  const replayBlock = hasPartyPositions && !state.replayingPlayerId && (
    <div className="pk-rule pt-5 mb-6" style={{ borderTop: `1px solid ${inkMix(16)}` }}>
      <div className="pk-section-head font-mono text-[10px] uppercase mb-3" style={sectionLabelStyle}>
        {t('replay_label')}
      </div>
      {state.players.slice(0, state.defaultPlayerCount).map(player => {
        const usedPartyId = state.dilemmaPartyChoices[player.id]
        const otherParties = parties.filter(p => p.id !== usedPartyId)
        return (
          <div key={player.id} className="mb-3">
            <div className="font-mono text-xs mb-1.5" style={{ color: inkMix(60) }}>
              {player.name}: {t('replay_try_other_party')}
            </div>
            <div className="flex gap-2 flex-wrap">
              {otherParties.map(p => (
                <button
                  key={p.id}
                  onClick={() => dispatch({ type: 'REPLAY_DILEMMA_AS_PARTY', playerId: player.id, partyId: p.id })}
                  className="font-mono text-xs px-3 py-1.5 transition-colors"
                  style={{
                    border: `1px solid ${inkMix(25)}`,
                    color: p.color,
                    borderRadius: 'var(--pk-radius, 0px)',
                  }}
                >
                  {p.icon} {loc(p.name)}
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )

  // Party Positions / Player Judgments / World Comparison / Replay / Advance —
  // shared between the non-desktop single-column stack and the desktop
  // right-hand column. The newsprint reveal composes these pieces directly
  // (right column = positions/judgments/advance; world+replay below).
  const revealSideContent = (
    <>
      {partyPositionsSection}
      {playerJudgmentsSection}
      {worldComparisonBlock}
      {replayBlock}
      {advanceButton}
    </>
  )

  return (
    <div
      dir={dir}
      className={`${rootHeightClass} ${eraMediumClass(currentEra.id)}`}
      style={{
        ...eraThemeVars(currentEra.id),
        background: 'var(--pk-bg)',
        color: 'var(--pk-ink)',
        fontFamily: 'var(--pk-font-body)',
      }}
    >
      <ReelFrame
        reelNumeral={toRoman(state.currentEraIndex + 1)}
        meta={t('dilemma_reveal_meta', { year: currentDilemma.year })}
        accentColor={theme.accent2 ?? theme.accent}
        className={reelHeightClass}
        hideBar={isDesktop}
      >
        <MediumChrome
          kind={kind}
          caption={t('dilemma_reveal_meta', { year: currentDilemma.year })}
          title={loc(currentDilemma.topic)}
          desktop={isDesktop ? { title: t('desktop_rec_title', { year: currentDilemma.year }), buttons: 'none', showMenu: false } : undefined}
          newsprint={isNewsprint ? {
            variant: 'extra',
            kicker: t('newsprint_rec_kicker'),
            headline: t('newsprint_rec_headline'),
            fileLine: t('newsprint_rec_subline', { topic: loc(currentDilemma.topic), year: currentDilemma.year }),
          } : undefined}
          federal={isFederal ? { variant: 'plain' } : undefined}
          greenbar={isGreenbar ? {
            variant: 'report',
            title: t('greenbar_rec_title', { option: loc(winningOption.title) }),
            runLine: t('greenbar_rec_run_line'),
          } : undefined}
        >
        <div className={`relative max-w-4xl mx-auto px-4 ${isFramelessMedium ? 'pt-14' : 'pt-0'} pb-16 sm:px-6`}>
        {isDesktop ? (
        <div className="flex flex-col lg:flex-row gap-4">
          {/* LEFT column — flat hero, headline, finding prose, debt fieldset */}
          <div className="lg:flex-[1.5] min-w-0">
            <div
              className="overflow-hidden mb-3"
              style={{ height: 180, border: '2px solid', borderColor: '#808080 #fff #fff #808080' }}
            >
              <img
                src={getDilemmaImagePath(currentDilemma.id)}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <h2
              className="font-bold m-0 mb-3"
              style={{
                fontFamily: 'var(--pk-font-display)',
                fontSize: 24,
                lineHeight: 1.2,
                color: 'var(--pk-ink)',
              }}
            >
              {hasPartyPositions ? t('reveal_what_won') : t('what_happened')} — {t('desktop_rec_headline')}
            </h2>
            <div
              className="mb-4"
              style={{
                background: '#fff',
                border: '2px solid',
                borderColor: '#808080 #fff #fff #808080',
                padding: '12px 14px',
              }}
            >
              <p className="text-sm m-0" style={{ lineHeight: 1.7, color: '#000' }}>
                <GlossaryText text={loc(truth.narrative_reveal)} />
              </p>
            </div>
            <DesktopFieldset
              legend={<span style={{ color: '#c00000' }}>⚠ {t('desktop_rec_debt', { total: signedDebtTotal })}</span>}
              style={{ borderColor: '#c00000 #ffaaaa #ffaaaa #c00000', background: '#ffe0e0' }}
            >
              <div className="flex flex-col gap-2">
                {Object.entries(debt.metrics_modifiers).map(([k, v]) => {
                  const cfg = getMetricConfig(k)
                  const label = cfg ? loc(cfg.label) : k.replace(/_/g, ' ')
                  const val = v as number
                  return (
                    <div key={k} className="flex items-center gap-2.5 font-mono text-[13px]">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cfg?.color ?? '#f43f5e' }}
                      />
                      <span className="flex-1" style={{ color: '#333' }}>{label}</span>
                      <span
                        className="font-bold"
                        style={{ color: val > 0 ? '#0a7a3d' : '#c00000' }}
                      >
                        {val > 0 ? '▲ +' : '▼ '}{val}
                      </span>
                    </div>
                  )
                })}
              </div>
            </DesktopFieldset>
          </div>

          {/* RIGHT column — party positions / player judgments / world comparison / replay / advance, relocated as-is (Task 12 restyles internals) */}
          <div className="lg:w-[330px] lg:flex-none min-w-0">
            {revealSideContent}
          </div>
        </div>
        ) : isNewsprint ? (
        <>
          {/* Centered story headline (mock e1-rec :1146) — DERIVED from data
              (Design Decision 2), never a hardcoded playthrough outcome line. */}
          <h2
            className="font-bold text-center m-0 mb-4"
            style={{
              fontFamily: 'var(--pk-font-display)',
              fontWeight: 900,
              fontSize: 'clamp(26px, 4vw, 40px)',
              lineHeight: 1.05,
              borderBottom: '1px solid #221c12',
              paddingBottom: 12,
              color: 'var(--pk-ink)',
            }}
          >
            {loc(winningOption.title)}
          </h2>

          {/* Two-column record (mock :1148): left finding / right ledger. */}
          <div className="flex flex-col lg:flex-row">
            {/* LEFT — finding prose, grayscale photo, debt box */}
            <div
              className="lg:flex-[1.5] min-w-0 lg:pe-5"
              style={{ borderInlineEnd: '1px solid #b7ad93' }}
            >
              <p className="m-0" style={{ fontSize: 13, lineHeight: 1.85, color: 'var(--pk-ink)' }}>
                <GlossaryText text={loc(truth.narrative_reveal)} />
              </p>

              {/* 170px grayscale bordered photo (no caption per mock :1151);
                  the medium's global img filter grayscales it. */}
              <div
                className="relative overflow-hidden"
                style={{ height: 170, margin: '14px 0', border: '1px solid var(--pk-ink)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: 'center 26%' }}
                  onError={hideImageContainerOnError}
                />
              </div>

              {/* Debt box (mock :1152) — red plate. Metric rows reuse the same
                  getMetricConfig map as the desktop branch; the dot colours are a
                  data legend (kept), while the value sign colours stay honest:
                  positive debt red, reductions muted. */}
              <div style={{ border: '2px solid #a3202c', background: 'rgba(163,32,44,.06)', padding: '14px 16px' }}>
                <div
                  className="uppercase"
                  style={{ fontSize: 10, letterSpacing: '.16em', color: '#a3202c', marginBottom: 8 }}
                >
                  ⚠ {t('newsprint_rec_debt', { patch: debt.patch_id, penalty: debt.penalty_points })}
                </div>
                <div className="flex flex-col" style={{ gap: 6 }}>
                  {Object.entries(debt.metrics_modifiers).map(([k, v]) => {
                    const cfg = getMetricConfig(k)
                    const label = cfg ? loc(cfg.label) : k.replace(/_/g, ' ')
                    const val = v as number
                    return (
                      <div key={k} className="flex items-center justify-between font-mono" style={{ fontSize: 12.5 }}>
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: cfg?.color ?? '#f43f5e' }}
                          />
                          {label}
                        </span>
                        <span className="font-bold" style={{ color: val > 0 ? '#a3202c' : '#6b5a38' }}>
                          {val > 0 ? '▲ +' : '▼ '}{val}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT — party positions, player judgments, File The Story */}
            <div className="lg:w-[330px] lg:flex-none min-w-0 mt-6 lg:mt-0 lg:ps-5">
              {partyPositionsSection}
              {playerJudgmentsSection}
              {advanceButton}
            </div>
          </div>

          {/* World comparison + replay — full-width below the record (Design
              Decision 5: kept, not deleted; relocated per mock's compact record). */}
          <div className="mt-8">
            {worldComparisonBlock}
            {replayBlock}
          </div>
        </>
        ) : isFederal ? (
        <div className="relative">
          {/* Rotated ruling stamp (handoff e2-rec :1370) — decorative; the
              same information (the enacted option's title) is already
              legible in the headline below, so this is aria-hidden. DERIVED
              from data (Design Decision 2) — never a hardcoded "EXEMPTED"-
              style string; uppercased via CSS `textTransform` only, so the
              underlying text stays the real, localized option title. */}
          <div
            aria-hidden="true"
            className="absolute top-0 end-0 z-10 text-end"
            style={{
              fontFamily: 'var(--pk-font-display)',
              fontWeight: 800,
              fontSize: 'clamp(11px, 1.6vw, 16px)',
              lineHeight: 1.25,
              letterSpacing: '.06em',
              color: '#8f2c22',
              border: '4px double #8f2c22',
              padding: '6px 16px',
              transform: 'rotate(-12deg)',
              // Physical, not logical (CSS has no logical transform-origin
              // shorthand) — flip explicitly to match the `end-0` placement,
              // which itself flips sides in RTL.
              transformOrigin: dir === 'rtl' ? 'top left' : 'top right',
              opacity: .9,
              textTransform: 'uppercase',
              maxWidth: 220,
            }}
          >
            {loc(winningOption.title)}
          </div>

          {/* Bottom-ruled header band (handoff :1371) — caption carries the
              patch id (Design Decision 2: `debt.patch_id`, never invented),
              headline is the real enacted option title. */}
          <div
            className="pe-28 sm:pe-44 pb-3 mb-5"
            style={{ borderBottom: '2px solid var(--pk-ink)' }}
          >
            <div className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '.2em' }}>
              {t('federal_rec_ruling_line', { patchId: debt.patch_id })}
            </div>
            <h2
              className="font-bold m-0"
              style={{
                fontFamily: 'var(--pk-font-display)',
                fontWeight: 900,
                fontSize: 'clamp(28px, 5vw, 40px)',
                lineHeight: 1,
                marginTop: 6,
                color: 'var(--pk-ink)',
              }}
            >
              {loc(winningOption.title)}
            </h2>
          </div>

          {/* Two-column record (handoff :1372). */}
          <div className="flex flex-col lg:flex-row">
            {/* LEFT — finding prose, bordered photo, debt box */}
            <div
              className="lg:flex-[1.5] min-w-0 lg:pe-5"
              style={{ borderInlineEnd: '1.5px solid #a89a76' }}
            >
              <p className="m-0" style={{ fontSize: 13.5, lineHeight: 1.85, color: 'var(--pk-ink)' }}>
                <GlossaryText text={loc(truth.narrative_reveal)} />
              </p>

              {/* 170px bordered photo (handoff :1375) — no caption per mock. */}
              <div
                className="relative overflow-hidden"
                style={{ height: 170, margin: '14px 0', border: '2px solid var(--pk-ink)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={hideImageContainerOnError}
                />
              </div>

              {/* Debt box (handoff :1376) — metric rows reuse the same
                  getMetricConfig map as the desktop/newsprint branches; the
                  dot colours are a data legend (kept). Value colour is the
                  box's own alarm red throughout, matching the mock. */}
              <div style={{ border: '2px solid #8f2c22', background: 'rgba(143,44,34,.06)', padding: '14px 16px' }}>
                <div
                  className="uppercase"
                  style={{ fontSize: 10, letterSpacing: '.16em', color: '#8f2c22', marginBottom: 8 }}
                >
                  ⚠ {t('federal_rec_debt', { total: signedDebtTotal })}
                </div>
                <div className="flex flex-col" style={{ gap: 6 }}>
                  {Object.entries(debt.metrics_modifiers).map(([k, v]) => {
                    const cfg = getMetricConfig(k)
                    const label = cfg ? loc(cfg.label) : k.replace(/_/g, ' ')
                    const val = v as number
                    return (
                      <div key={k} className="flex items-center justify-between font-mono" style={{ fontSize: 12.5 }}>
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: cfg?.color ?? '#f43f5e' }}
                          />
                          {label}
                        </span>
                        <span className="font-bold" style={{ color: '#8f2c22' }}>
                          {val > 0 ? '▲ +' : '▼ '}{val}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT — party positions, player judgments, advance. Structure
                only (Task 9); internals still fall through to the shared
                default styling until Task 10 adds a federal arm to each. */}
            <div className="lg:w-[330px] lg:flex-none min-w-0 mt-6 lg:mt-0 lg:ps-5">
              {partyPositionsSection}
              {playerJudgmentsSection}
              {advanceButton}
            </div>
          </div>

          {/* World comparison + replay — full-width below the record (Design
              Decision 5: kept, not deleted; same posture as the newsprint
              branch above). */}
          <div className="mt-8">
            {worldComparisonBlock}
            {replayBlock}
          </div>
        </div>
        ) : isGreenbar ? (
        <>
          {/* Two-column execution log (handoff e3-rec :1602-1610). No header
              band inside the content area — the chrome's boxed RESULT title
              (derived from `winningOption.title`, never the mock's fabricated
              "50 SEPARATE SYSTEMS" paraphrase — Design Decision 4) already
              carries the headline. */}
          <div className="flex flex-col lg:flex-row">
            {/* LEFT — finding prose, bordered photo, debt box */}
            <div
              className="lg:flex-[1.5] min-w-0 lg:pe-6"
              style={{ borderInlineEnd: '1.5px solid #a9bd9c' }}
            >
              <p className="m-0" style={{ fontSize: 13.5, lineHeight: 1.8, color: 'var(--pk-ink)' }}>
                <GlossaryText text={loc(truth.narrative_reveal)} />
              </p>

              {/* 160px bordered photo — no caption per mock's no-caption
                  treatment (same recipe as Task 7's photo band minus the
                  caption). Border uses the CSS var, not a literal hex, per
                  the consistency fix established in Task 7. */}
              <div
                className="relative overflow-hidden"
                style={{ height: 160, margin: '14px 0', border: '2px solid var(--pk-ink)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={hideImageContainerOnError}
                />
              </div>

              {/* Debt box — header uses `debt.penalty_points` (NOT a summed
                  total), mirroring newsprint's `newsprint_rec_debt` pattern.
                  Metric rows reuse the same getMetricConfig map/loop as the
                  desktop/newsprint/federal branches; dot colours stay a data
                  legend, value colour is the box's own alarm red. */}
              <div style={{ border: '2px solid #a83232', background: '#f2ecec', padding: '12px 14px' }}>
                <div
                  className="uppercase"
                  style={{ fontSize: 10, letterSpacing: '.14em', color: '#a83232', marginBottom: 8 }}
                >
                  {t('greenbar_rec_debt', { penalty: debt.penalty_points })}
                </div>
                <div className="flex flex-col" style={{ gap: 6 }}>
                  {Object.entries(debt.metrics_modifiers).map(([k, v]) => {
                    const cfg = getMetricConfig(k)
                    const label = cfg ? loc(cfg.label) : k.replace(/_/g, ' ')
                    const val = v as number
                    return (
                      <div key={k} className="flex items-center justify-between font-mono" style={{ fontSize: 12.5 }}>
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: cfg?.color ?? '#f43f5e' }}
                          />
                          {label}
                        </span>
                        <span className="font-bold" style={{ color: val > 0 ? '#a83232' : '#4a5644' }}>
                          {val > 0 ? '▲ +' : '▼ '}{val}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT — party positions, player judgments, advance. Structure
                only (Task 9); internals still fall through to the shared
                default styling until Task 10 adds a greenbar arm to each. */}
            <div className="lg:w-[330px] lg:flex-none min-w-0 mt-6 lg:mt-0 lg:ps-6">
              {partyPositionsSection}
              {playerJudgmentsSection}
              {advanceButton}
            </div>
          </div>

          {/* World comparison + replay — full-width below the two-column
              record (Design Decision 11: kept, not deleted). */}
          <div className="mt-8">
            {worldComparisonBlock}
            {replayBlock}
          </div>
        </>
        ) : (
        <>
          {/* ── Hero: era-graded photo, seal, reveal headline ──────────── */}
          <div
            className="relative h-[240px] sm:h-[300px] overflow-hidden mb-6"
            style={{ borderRadius: 'var(--pk-radius, 0px)', background: '#0b0805' }}
          >
            <div
              className="pk-ken-burns absolute inset-0"
              style={{
                backgroundImage: `url(${getDilemmaImagePath(currentDilemma.id)})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center 28%',
                filter: theme.heroFilter ?? 'saturate(.4) contrast(1.06) brightness(.58)',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,3,1,.55) 0%, rgba(6,3,1,.2) 34%, rgba(6,3,1,.45) 78%, var(--pk-bg) 100%)',
              }}
            />
            <div className="absolute inset-0 pk-grain" />

            {/* Historical Record seal */}
            <div
              className="absolute top-4 end-4 sm:top-6 sm:end-8 w-20 h-20 sm:w-[100px] sm:h-[100px] rounded-full flex flex-col items-center justify-center text-center"
              style={{
                border: `2px solid color-mix(in srgb, ${theme.accent} 60%, transparent)`,
                color: '#e9cf96',
                boxShadow: 'inset 0 0 24px rgba(0,0,0,.5)',
              }}
            >
              <div
                className="absolute inset-1.5 rounded-full"
                style={{ border: `1px solid color-mix(in srgb, ${theme.accent} 40%, transparent)` }}
              />
              <div className="font-mono text-[8px] tracking-[0.24em]">{t('reveal_seal_historical')}</div>
              <div className="font-bold text-sm my-0.5" style={{ fontFamily: 'var(--pk-font-display)' }}>
                {t('reveal_seal_record')}
              </div>
              <div className="font-mono text-[8px] tracking-[0.24em]">{currentDilemma.year}</div>
            </div>

            {/* Kicker + headline */}
            <div className="absolute start-4 end-4 sm:start-8 sm:end-8 bottom-4">
              <div
                className="font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase"
                style={{ color: '#e9cf96', textShadow: '0 1px 6px rgba(0,0,0,.8)' }}
              >
                ✦ {hasPartyPositions ? t('reveal_what_won') : t('what_happened')}
              </div>
              <h2
                className="font-bold m-0 animate-pk-up"
                style={{
                  fontFamily: 'var(--pk-font-display)',
                  fontSize: 'clamp(24px, 4.2vw, 36px)',
                  lineHeight: 1.08,
                  color: '#f7f0e2',
                  textShadow: '0 2px 16px rgba(0,0,0,.9)',
                  marginTop: 10,
                  maxWidth: '32ch',
                }}
              >
                {loc(winningOption.title)}
              </h2>
            </div>
          </div>

          {/* ── Two-column record (e0-rec / e5-rec): left = record + debt,
              right = party positions/judgments/comparison/replay/advance —
              same `flex flex-col lg:flex-row` wrapper pattern as the desktop
              branch above (Task 2). */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="lg:flex-[1.5] min-w-0">
              {/* ── The Record — narrative in the aged-document look ───── */}
              <section
                className="pk-surface mb-5 p-5 sm:p-6 animate-pk-up"
                style={{
                  border: `1px solid color-mix(in srgb, var(--pk-accent) 40%, transparent)`,
                  background: 'var(--pk-surface)',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                <div className="pk-section-head font-mono text-[10px] sm:text-[11px] uppercase mb-2.5" style={sectionLabelStyle}>
                  ✦ {t('reveal_the_record')}
                </div>
                <p
                  className="text-sm m-0"
                  style={{ lineHeight: 1.85, color: inkMix(85) }}
                >
                  <GlossaryText text={loc(truth.narrative_reveal)} />
                </p>
              </section>

              {/* ── Structural Debt Applied ─────────────────────────────── */}
              <section
                className="pk-surface mb-6 p-5 sm:p-6"
                style={{
                  border: `1px solid color-mix(in srgb, var(--pk-danger) 45%, transparent)`,
                  background: 'color-mix(in srgb, var(--pk-danger) 9%, var(--pk-surface))',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                <div
                  className="pk-section-head font-mono text-[10px] sm:text-[11px] uppercase mb-2"
                  style={{ letterSpacing: '.28em', color: 'var(--pk-danger)' }}
                >
                  ⚠ {t('structural_debt_label')}
                </div>
                <div
                  className="font-bold"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontSize: 19,
                    color: 'color-mix(in srgb, var(--pk-danger) 60%, var(--pk-ink))',
                  }}
                >
                  {loc(debt.patch_name)}
                </div>
                <div
                  className="font-mono text-[11px] mt-1 mb-3.5"
                  style={{ color: 'color-mix(in srgb, var(--pk-danger) 55%, var(--pk-ink) 45%)' }}
                >
                  {t('reveal_patch_line', { patch: debt.patch_id, penalty: debt.penalty_points })}
                </div>
                <div className="flex flex-col gap-2">
                  {Object.entries(debt.metrics_modifiers).map(([k, v]) => {
                    const cfg = getMetricConfig(k)
                    const label = cfg ? loc(cfg.label) : k.replace(/_/g, ' ')
                    const val = v as number
                    return (
                      <div key={k} className="flex items-center gap-2.5 font-mono text-[13px]">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: cfg?.color ?? '#f43f5e' }}
                        />
                        <span className="flex-1" style={{ color: inkMix(80) }}>{label}</span>
                        <span
                          className="font-bold"
                          style={{ color: val > 0 ? 'var(--pk-accent)' : 'var(--pk-danger)' }}
                        >
                          {val > 0 ? '▲ +' : '▼ '}{val}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </section>
            </div>

            <div className="lg:w-[330px] lg:flex-none min-w-0">
              {revealSideContent}
            </div>
          </div>
        </>
        )}
        </div>
        </MediumChrome>
      </ReelFrame>
    </div>
  )
}

export function DilemmaModal() {
  return <RevealScreen />
}

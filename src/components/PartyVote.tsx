import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import { STAKE_TABLE } from '../engine/scoring'
import type { StakeLevel } from '../types'
import { GlossaryText } from '../utils/glossary'
import { ReelFrame, DilemmaHero, MediumChrome } from './cinematic'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useMediumChromeInfo } from '../hooks/useMediumChromeInfo'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'
import { getDilemmaImagePath, hideImageContainerOnError } from '../utils/assetPaths'

const STAKE_ORDER: StakeLevel[] = ['hedge', 'commit', 'allin']

/** Muted variants of the era ink for borders / secondary copy. */
const inkMix = (pct: number) => `color-mix(in srgb, var(--pk-ink) ${pct}%, transparent)`

export function PartyVote() {
  const { state, currentEra, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const partyId = player ? state.dilemmaPartyChoices[player.id] : null
  const party = partyId ? parties.find(p => p.id === partyId) : null
  const [selected, setSelected] = useState<string | null>(null)
  const [stake, setStake] = useState<StakeLevel | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  // Engagement Layer · Instrument 2 — late eras reward earned mastery.
  const isMasteryEra = state.currentEraIndex >= 3

  if (!player || !party || !currentDilemma) return null

  const theme = ERA_THEMES[currentEra.id as EraId] ?? ERA_THEMES.E_GILDED
  // The four bespoke chrome components each reserve their own top clearance below
  // the reel bar internally. Only the frameless mediums (engraving/modern), which
  // render this content directly with no chrome wrapper, still need this screen's
  // own padding to clear the reel bar. See Dashboard.tsx / PartyPick.tsx for the
  // same pattern.
  const { kind, isFramelessMedium, rootHeightClass: hookRootHeightClass, reelHeightClass } = useMediumChromeInfo(currentEra.id)
  const isDesktop = kind === 'desktop'
  // Desktop-only root height fix — see PartyPick.tsx's fuller explanation
  // (this screen has no <Layout> ancestor either; CLAUDE.md "Known Issues" #4).
  const rootHeightClass = isDesktop ? 'h-[100dvh] flex flex-col overflow-hidden' : hookRootHeightClass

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
        meta={t('dilemma_vote_meta', { year: currentDilemma.year })}
        accentColor={theme.accent2 ?? theme.accent}
        className={reelHeightClass}
      >
        <MediumChrome
          kind={kind}
          caption={t('dilemma_vote_meta', { year: currentDilemma.year })}
          title={loc(currentDilemma.topic)}
          desktop={isDesktop ? { title: t('desktop_dil_title', { year: currentDilemma.year }), modal: true, buttons: 'close', showMenu: false } : undefined}
        >
        <div className={`relative max-w-4xl mx-auto px-4 ${isFramelessMedium ? 'pt-14' : 'pt-0'} pb-28 sm:px-6`}>
          {isDesktop ? (
            <div className="flex flex-col sm:flex-row gap-5 mb-6">
              {/* LEFT — dilemma image + minimal caption */}
              <div className="sm:w-[340px] flex-shrink-0">
                <div
                  className="overflow-hidden"
                  style={{ border: '2px solid', borderColor: '#808080 #fff #fff #808080' }}
                >
                  <img
                    src={getDilemmaImagePath(currentDilemma.id)}
                    alt=""
                    className="w-full h-auto object-cover"
                    onError={hideImageContainerOnError}
                  />
                </div>
                <div
                  className="italic text-[11px] mt-1.5"
                  style={{ color: inkMix(55) }}
                >
                  {t('desktop_dil_caption', { topic: loc(currentDilemma.topic), year: currentDilemma.year })}
                </div>
              </div>

              {/* RIGHT — "?" badge + dilemma headline, party framing demoted to secondary */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-3">
                  <div
                    aria-hidden="true"
                    style={{
                      background: '#000080',
                      color: '#fff',
                      borderRadius: '50%',
                      width: 34,
                      height: 34,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    ?
                  </div>
                  <div className="min-w-0">
                    <div
                      className="font-bold"
                      style={{ fontSize: 20, lineHeight: 1.25, color: 'var(--pk-ink)' }}
                    >
                      {loc(currentDilemma.topic)}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                      <span
                        className="font-mono text-[10px] uppercase"
                        style={{ letterSpacing: '.16em', color: party.color }}
                      >
                        {loc(party.name)}
                      </span>
                      {state.deductionResults[player.id] && (
                        <span className="font-mono text-[10px]" style={{ color: '#10b981' }}>
                          {t('deduction_locked')}
                        </span>
                      )}
                    </div>
                    <div className="text-[12px] mt-1" style={{ color: inkMix(60) }}>
                      {t('vote_party_question')}
                    </div>
                    <div className="font-mono text-[11px] mt-0.5" style={{ color: inkMix(48) }}>
                      {t('vote_party_subtitle')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <DilemmaHero
                imageSrc={getDilemmaImagePath(currentDilemma.id)}
                imageFilter={theme.heroFilter}
                eyebrow={<>◈ {t('dilemma_file_label', { year: currentDilemma.year })}</>}
                kicker={t('party_vote_step')}
                headline={loc(currentDilemma.topic)}
              />

              {/* Party framing + deduction-locked chip */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-4">
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.18em', color: party.color }}
                >
                  {loc(party.name)}
                </span>
                {state.deductionResults[player.id] && (
                  <span className="font-mono text-[11px]" style={{ color: '#10b981' }}>
                    {t('deduction_locked')}
                  </span>
                )}
              </div>
              <h2
                className="font-bold m-0 animate-pk-up"
                style={{
                  fontFamily: 'var(--pk-font-display)',
                  fontSize: 'clamp(20px, 3.4vw, 27px)',
                  lineHeight: 1.2,
                  color: 'var(--pk-ink)',
                  marginTop: 8,
                }}
              >
                {t('vote_party_question')}
              </h2>
              <div className="font-mono text-xs mt-1.5" style={{ color: inkMix(55) }}>
                {t('vote_party_subtitle')}
              </div>

              {/* The historical dilemma — narrative with clickable glossary terms */}
              <p
                className="text-[13px] leading-relaxed max-w-3xl"
                style={{ color: inkMix(70), margin: '16px 0 22px' }}
              >
                <GlossaryText text={loc(currentDilemma.the_historical_dilemma)} />
              </p>
            </>
          )}

          {/* Positions on the floor — desktop radio box vs. card grid */}
          {!isDesktop && (
            <div
              className="pk-section-head font-mono text-[10px] uppercase mb-3"
              style={{ letterSpacing: '.28em', color: 'var(--pk-accent2, var(--pk-accent))' }}
            >
              {t('vote_positions_label')}
            </div>
          )}
          {isDesktop ? (
            <div
              style={{ background: '#fff', border: '2px solid', borderColor: '#808080 #fff #fff #808080', padding: 10 }}
              className="mb-7"
            >
              {Object.entries(currentDilemma.options).map(([optId, opt]) => {
                const isSelected = selected === optId
                return (
                  <button
                    key={optId}
                    onClick={() => setSelected(optId)}
                    aria-pressed={isSelected}
                    className="w-full text-start flex items-start gap-3 px-2.5 py-2.5"
                    style={{
                      background: isSelected ? '#000080' : 'transparent',
                      color: isSelected ? '#fff' : '#000',
                      margin: '0 -2px',
                      width: 'calc(100% + 4px)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        marginTop: 4,
                        flexShrink: 0,
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        border: '2px solid',
                        borderColor: '#808080 #fff #fff #808080',
                        background: '#fff',
                        boxShadow: isSelected ? 'inset 0 0 0 3px #000080' : undefined,
                      }}
                    />
                    <div className="min-w-0">
                      <div className="font-bold" style={{ fontSize: 14 }}>
                        {loc(opt.title)}
                      </div>
                      <div
                        className="text-[11px] mt-0.5"
                        style={{ color: isSelected ? '#fff' : '#666' }}
                      >
                        {loc(opt.represented_interest)}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
              {Object.entries(currentDilemma.options).map(([optId, opt], i) => {
                const isSelected = selected === optId
                return (
                  <button
                    key={optId}
                    onClick={() => setSelected(optId)}
                    aria-pressed={isSelected}
                    className="pk-surface text-start p-5 transition-all duration-150"
                    style={
                      isSelected
                        ? {
                            border: '1px solid var(--pk-accent)',
                            background: 'color-mix(in srgb, var(--pk-accent) 10%, var(--pk-surface))',
                            boxShadow: '0 0 30px -8px var(--pk-accent)',
                            borderRadius: 'var(--pk-radius, 0px)',
                          }
                        : {
                            border: `1px solid ${inkMix(18)}`,
                            background: 'var(--pk-surface)',
                            borderRadius: 'var(--pk-radius, 0px)',
                          }
                    }
                  >
                    <div
                      className="font-mono text-[10px] uppercase"
                      style={{
                        letterSpacing: '.18em',
                        color: isSelected ? 'var(--pk-accent)' : inkMix(55),
                      }}
                    >
                      {t('vote_option_label', { letter: String.fromCharCode(65 + i) })}
                    </div>
                    <div
                      className="font-bold"
                      style={{
                        fontFamily: 'var(--pk-font-display)',
                        fontSize: 19,
                        lineHeight: 1.25,
                        color: 'var(--pk-ink)',
                        margin: '8px 0 6px',
                      }}
                    >
                      {loc(opt.title)}
                    </div>
                    <div
                      className="font-mono text-xs leading-relaxed"
                      style={{ color: inkMix(isSelected ? 75 : 60) }}
                    >
                      {loc(opt.represented_interest)}
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {/* ── Stake your credibility (Engagement Layer · Instrument 1) ───── */}
          {isDesktop ? (
            <div
              className={`mb-7 flex flex-wrap items-center gap-3 transition-opacity ${selected ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
            >
              <label
                htmlFor="pk-desktop-stake-select"
                className="font-bold"
                style={{ fontSize: 13, color: 'var(--pk-ink)' }}
              >
                {t('desktop_stake_label')}
              </label>
              <select
                id="pk-desktop-stake-select"
                value={stake ?? ''}
                onChange={e => setStake(e.target.value as StakeLevel)}
                style={{
                  fontFamily: 'inherit',
                  border: '2px solid',
                  borderColor: '#808080 #fff #fff #808080',
                  padding: '3px 6px',
                  background: '#fff',
                  color: '#000',
                }}
              >
                <option value="" disabled>
                  {t('desktop_stake_placeholder')}
                </option>
                {STAKE_ORDER.map(lvl => (
                  <option key={lvl} value={lvl}>
                    {stakeMeta[lvl].label} ×{STAKE_TABLE[lvl].reward}
                  </option>
                ))}
              </select>
              <span
                className="font-mono text-[11px] uppercase ms-2"
                style={{ letterSpacing: '.14em', color: 'var(--pk-accent2, var(--pk-accent))' }}
              >
                {t('desktop_players_turn', { name: player.name })}
              </span>
              {isMasteryEra && (
                <span
                  className="font-mono text-[10px]"
                  style={{ color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  ★ {t('mastery_era_note')}
                </span>
              )}
            </div>
          ) : (
            <div
              className={`pk-surface p-4 sm:p-5 mb-7 transition-opacity ${selected ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
              style={{
                border: `1px solid ${inkMix(selected ? 20 : 12)}`,
                background: 'var(--pk-surface)',
                borderRadius: 'var(--pk-radius, 0px)',
              }}
            >
              <div
                className="pk-section-head font-mono text-[10px] uppercase mb-1"
                style={{ letterSpacing: '.28em', color: 'var(--pk-accent2, var(--pk-accent))' }}
              >
                ◆ {t('stake_prompt')}
              </div>
              <div className="font-mono text-[11px] mb-3" style={{ color: inkMix(55) }}>
                {t('stake_hint')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {STAKE_ORDER.map(lvl => {
                  const tbl = STAKE_TABLE[lvl]
                  const win = Math.round(20 * tbl.reward * (1 + 0.2 * state.currentEraIndex))
                  const isSel = stake === lvl
                  // Spec: middle segment (Commit) reads as the visual default —
                  // emphasized border only; never pre-selected.
                  const isDefaultEmphasis = stake === null && lvl === 'commit'
                  return (
                    <button
                      key={lvl}
                      onClick={() => setStake(lvl)}
                      aria-pressed={isSel}
                      className="pk-surface p-3 text-center transition-all duration-150"
                      style={
                        isSel
                          ? {
                              border: '1px solid var(--pk-accent)',
                              background: 'color-mix(in srgb, var(--pk-accent) 12%, var(--pk-surface))',
                              boxShadow: '0 0 22px -8px var(--pk-accent)',
                              borderRadius: 'var(--pk-radius, 0px)',
                            }
                          : {
                              border: `1px solid ${isDefaultEmphasis ? inkMix(45) : inkMix(18)}`,
                              background: 'var(--pk-surface)',
                              borderRadius: 'var(--pk-radius, 0px)',
                            }
                      }
                    >
                      <div
                        style={{
                          fontFamily: 'var(--pk-font-display)',
                          fontSize: 18,
                          fontWeight: 700,
                          color: isSel ? 'var(--pk-accent)' : 'var(--pk-ink)',
                        }}
                      >
                        {stakeMeta[lvl].label}
                      </div>
                      <div className="font-mono text-[10px] mt-0.5" style={{ color: inkMix(50) }}>
                        ×{tbl.reward} · {stakeMeta[lvl].sub}
                      </div>
                      <div className="font-mono text-[10px] mt-1">
                        <span style={{ color: '#10b981' }}>+{win}</span>
                        <span style={{ color: inkMix(35) }}> / </span>
                        <span style={{ color: 'var(--pk-danger)' }}>×{tbl.penalty}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
              {isMasteryEra && (
                <div
                  className="font-mono text-[10px] mt-3"
                  style={{ color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  ★ {t('mastery_era_note')}
                </div>
              )}
            </div>
          )}

          {/* Footer: player-turn chip + hot-seat hint + CTAs (desktop: Cancel / OK — Lock In) */}
          {isDesktop ? (
            <div className="pk-rule flex items-center gap-3 pt-4" style={{ borderTop: `1px solid ${inkMix(16)}` }}>
              {state.defaultPlayerCount >= 2 && (
                <button
                  onClick={handleSkip}
                  className="pk-btn-primary font-mono font-bold text-[13px] px-6 py-2.5"
                >
                  {t('desktop_skip_vote')}
                </button>
              )}
              <button
                onClick={handleVote}
                disabled={!selected || !stake}
                className="pk-btn-primary ms-auto font-mono font-bold text-[13px] px-6 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              >
                {t('desktop_lock_in')}
              </button>
            </div>
          ) : (
            <div
              className="pk-rule flex flex-wrap items-center gap-x-4 gap-y-3 pt-4"
              style={{ borderTop: `1px solid ${inkMix(16)}` }}
            >
              <span className="flex items-center gap-2">
                <span
                  className="inline-block w-[9px] h-[9px] rounded-full"
                  style={{ background: player.color, boxShadow: `0 0 10px ${player.color}` }}
                />
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.14em', color: inkMix(80) }}
                >
                  {t('vote_player_turn', { name: player.name })}
                </span>
              </span>
              {state.defaultPlayerCount >= 2 && (
                <span className="font-mono text-[11px]" style={{ color: inkMix(45) }}>
                  {t('vote_hotseat_hint')}
                </span>
              )}
              <span className="ms-auto flex items-center gap-3">
                {state.defaultPlayerCount >= 2 && (
                  <button
                    onClick={handleSkip}
                    className="font-mono text-[12px] uppercase px-5 py-3.5 transition-colors"
                    style={{
                      border: `1px solid ${inkMix(30)}`,
                      color: inkMix(65),
                      letterSpacing: '.18em',
                      borderRadius: 'var(--pk-radius, 0px)',
                    }}
                  >
                    {t('party_vote_skip')}
                  </button>
                )}
                <button
                  onClick={handleVote}
                  disabled={!selected || !stake}
                  className="pk-btn-primary font-mono font-bold text-[13px] uppercase px-8 py-3.5 disabled:opacity-30 transition-opacity"
                  style={{
                    background: 'var(--pk-accent)',
                    color: 'var(--pk-bg)',
                    letterSpacing: '.22em',
                    borderRadius: 'var(--pk-radius, 0px)',
                  }}
                >
                  {t('party_vote_confirm')}
                </button>
              </span>
            </div>
          )}
        </div>
        </MediumChrome>
      </ReelFrame>
    </div>
  )
}

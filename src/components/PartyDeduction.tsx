import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { ReelFrame, DilemmaHero, MediumChrome } from './cinematic'
import { DesktopFieldset, DesktopRadioList } from './cinematic/mediums'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useStandaloneScreenHeight } from '../hooks/useStandaloneScreenHeight'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'
import { getDilemmaImagePath } from '../utils/assetPaths'

/** Muted variants of the era ink for borders / secondary copy. */
const inkMix = (pct: number) => `color-mix(in srgb, var(--pk-ink) ${pct}%, transparent)`

export function PartyDeduction() {
  const { state, currentEra, currentDilemma, eraDocket, dispatch, t, loc } = useGame()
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

  const theme = ERA_THEMES[currentEra.id as EraId] ?? ERA_THEMES.E_GILDED
  // The four bespoke chrome components each reserve their own top clearance below
  // the reel bar internally. Only the frameless mediums (engraving/modern), which
  // render this content directly with no chrome wrapper, still need this screen's
  // own padding to clear the reel bar. See Dashboard.tsx / PartyPick.tsx for the
  // same pattern.
  const { kind, isFramelessMedium, rootHeightClass, reelHeightClass } = useStandaloneScreenHeight(currentEra.id)
  const isDesktop = kind === 'desktop'
  const isNewsprint = kind === 'newsprint'
  const isFederal = kind === 'federal'
  const isGreenbar = kind === 'greenbar'

  // File number for the newsprint "File №N" masthead line (derived treatment —
  // no handoff badge; mirrors PartyVote's dil file line). Falls back to a no-№
  // line when the current dilemma isn't found in the docket.
  const fileIdx = eraDocket.findIndex(e => e.key === currentDilemma.id)
  const newsprintFileLine =
    fileIdx >= 0
      ? t('newsprint_dil_file_line', { n: fileIdx + 1, year: currentDilemma.year })
      : t('newsprint_dil_file_line_no_n', { year: currentDilemma.year })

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
        meta={t('dilemma_deduction_meta', { year: currentDilemma.year })}
        accentColor={theme.accent2 ?? theme.accent}
        className={reelHeightClass}
        hideBar={isDesktop}
      >
        <MediumChrome
          kind={kind}
          caption={t('dilemma_deduction_meta', { year: currentDilemma.year })}
          title={loc(currentDilemma.topic)}
          desktop={isDesktop ? { title: t('desktop_deduction_title', { year: currentDilemma.year }), buttons: 'close', showMenu: false } : undefined}
          newsprint={isNewsprint ? {
            variant: 'section',
            sectionTitle: t('newsprint_deduction_section'),
            fileLine: newsprintFileLine,
          } : undefined}
          federal={isFederal ? { variant: 'plain' } : undefined}
          greenbar={isGreenbar ? {
            variant: 'report',
            title: t('greenbar_deduction_title'),
            runLine: t('greenbar_deduction_run_line'),
          } : undefined}
        >
        <div className={`relative max-w-3xl mx-auto px-4 ${isFramelessMedium ? 'pt-14' : 'pt-0'} pb-28 sm:px-6`}>
          {isDesktop ? (
            <>
              {/* Wizard header: navy "?" badge + question as headline, player-turn demoted */}
              <div className="flex items-start gap-3 mb-5">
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
                <div>
                  <div
                    className="font-bold"
                    style={{ fontSize: 18, lineHeight: 1.3, color: 'var(--pk-ink)' }}
                  >
                    {loc(challenge.question)}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      aria-hidden="true"
                      className="inline-block w-[8px] h-[8px] rounded-full"
                      style={{ background: player.color }}
                    />
                    <span className="text-[12px]" style={{ color: inkMix(65) }}>
                      {t('deduction_player_turn', { name: player.name })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Option list */}
              <DesktopFieldset legend={t('desktop_deduction_legend')} className="mb-6">
                <DesktopRadioList
                  items={challenge.options}
                  getKey={o => o.thesis_id}
                  isSelected={o => selected === o.thesis_id}
                  onSelect={o => setSelected(o.thesis_id)}
                  renderRow={(o, isSel) => (
                    <div className="text-[13px]" style={{ color: isSel ? '#fff' : '#000' }}>
                      {loc(o.text)}
                    </div>
                  )}
                />
              </DesktopFieldset>

              {/* Lock In Reasoning CTA */}
              <button
                onClick={() =>
                  selected &&
                  dispatch({ type: 'SUBMIT_PARTY_DEDUCTION', playerId: player.id, partyId, optionId: selected })
                }
                disabled={!selected}
                className="pk-btn-primary w-full font-mono font-bold text-[13px] uppercase py-3.5 disabled:opacity-30 transition-opacity"
              >
                {t('desktop_deduction_confirm')}
              </button>
            </>
          ) : (
            <>
              {/* Newsprint carries context via the "Letters To The Editor"
                  section masthead + file line, so skip the hero band there.
                  Federal (derived, no handoff badge — Task 13) swaps the
                  illustrated DilemmaHero for a plain "FORM PWK-3" header box,
                  mirroring the PartyPick/PartyVote federal header shape.
                  Greenbar (derived, no handoff badge — Task 13) skips an
                  in-body header box entirely — the chrome's boxed title
                  already carries the report label — and renders the
                  challenge question directly as the report's VT323
                  headline, same posture as PartyVote's Task 7 branch. */}
              {!isNewsprint && (
                isFederal ? (
                  <div
                    className="mb-5"
                    style={{ border: '2px solid var(--pk-ink)', padding: '14px 18px' }}
                  >
                    <div
                      className="font-mono uppercase"
                      style={{ fontSize: 10, letterSpacing: '.2em' }}
                    >
                      {t('federal_deduction_form')}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--pk-font-display)',
                        fontWeight: 900,
                        fontSize: 22,
                        lineHeight: 1.3,
                        color: 'var(--pk-ink)',
                        marginTop: 4,
                      }}
                    >
                      {loc(challenge.question)}
                    </div>
                  </div>
                ) : isGreenbar ? (
                  <div
                    className="mb-5"
                    style={{
                      fontFamily: 'var(--pk-font-display)',
                      fontSize: 'clamp(26px, 5vw, 38px)',
                      lineHeight: 1.05,
                      color: 'var(--pk-ink)',
                    }}
                  >
                    {loc(challenge.question)}
                  </div>
                ) : (
                  <DilemmaHero
                    imageSrc={getDilemmaImagePath(currentDilemma.id)}
                    imageFilter={theme.heroFilter}
                    eyebrow={<>◈ {t('dilemma_file_label', { year: currentDilemma.year })}</>}
                    kicker={t('party_deduction_step')}
                    headline={loc(currentDilemma.topic)}
                  />
                )
              )}

              {/* Player-turn chip */}
              <div className="flex items-center gap-2 mt-4">
                <span
                  className="inline-block w-[9px] h-[9px] rounded-full"
                  style={{ background: player.color, boxShadow: `0 0 10px ${player.color}` }}
                />
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.18em', color: inkMix(70) }}
                >
                  {t('deduction_player_turn', { name: player.name })}
                </span>
              </div>

              {/* "Think like your party" question panel */}
              <div
                className="pk-surface mt-4 p-5 sm:p-6 animate-pk-up"
                // On newsprint the .pk-m-newsprint .pk-surface !important rules own
                // background + border — setting them inline is dead code, so pass
                // only the uncontested radius there (CSS skins the rest).
                style={isNewsprint
                  ? { borderRadius: 'var(--pk-radius, 0px)' }
                  : {
                      border: `1px solid ${inkMix(20)}`,
                      background: 'var(--pk-surface)',
                      borderRadius: 'var(--pk-radius, 0px)',
                    }}
              >
                <div
                  className="pk-section-head font-mono text-[10px] uppercase"
                  style={{ letterSpacing: '.28em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  {t('deduction_prompt_intro')}
                </div>
                <p
                  className="m-0"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontSize: 'clamp(19px, 3vw, 25px)',
                    lineHeight: 1.35,
                    color: 'var(--pk-ink)',
                    marginTop: 10,
                  }}
                >
                  {loc(challenge.question)}
                </p>
              </div>

              {/* Long-text option cards */}
              <div className="space-y-2.5 mt-5 mb-7">
                {challenge.options.map(opt => {
                  const isSelected = selected === opt.thesis_id
                  return (
                    <button
                      key={opt.thesis_id}
                      onClick={() => setSelected(opt.thesis_id)}
                      aria-pressed={isSelected}
                      className="pk-surface relative w-full text-start p-4 sm:p-5 transition-all duration-150"
                      // On newsprint the .pk-m-newsprint .pk-surface !important rules
                      // own background + border, so selection can't ride inline
                      // border/bg here. Express it via outline (uncontested) + a
                      // child red-tint overlay below — same cue as PartyPick.
                      style={
                        isNewsprint
                          ? isSelected
                            ? { outline: '2.5px solid #a3202c', outlineOffset: '-2px' }
                            : {}
                          : isFederal
                          ? isSelected
                            ? { outline: '2.5px solid var(--pk-accent)', outlineOffset: '-2px' }
                            : {}
                          : isGreenbar
                          ? isSelected
                            ? { outline: '2.5px solid #2f7d32', outlineOffset: '-2px' }
                            : {}
                          : isSelected
                          ? {
                              border: '1px solid var(--pk-accent)',
                              background: 'color-mix(in srgb, var(--pk-accent) 10%, var(--pk-surface))',
                              boxShadow: '0 0 26px -10px var(--pk-accent)',
                              borderRadius: 'var(--pk-radius, 0px)',
                            }
                          : {
                              border: `1px solid ${inkMix(18)}`,
                              background: 'var(--pk-surface)',
                              borderRadius: 'var(--pk-radius, 0px)',
                            }
                      }
                    >
                      {/* Newsprint 5% red tint — a child overlay so it doesn't
                          fight the !important pk-surface background rule. */}
                      {isNewsprint && isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 pointer-events-none"
                          style={{ background: 'rgba(163,32,44,.05)' }}
                        />
                      )}
                      <div
                        className="font-mono text-[13px] leading-relaxed"
                        style={{ color: isSelected ? 'var(--pk-ink)' : inkMix(80) }}
                      >
                        {loc(opt.text)}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Lock In Reasoning CTA */}
              <button
                onClick={() =>
                  selected &&
                  dispatch({ type: 'SUBMIT_PARTY_DEDUCTION', playerId: player.id, partyId, optionId: selected })
                }
                disabled={!selected}
                className="pk-btn-primary w-full font-mono font-bold text-[13px] uppercase py-3.5 disabled:opacity-30 transition-opacity"
                // On newsprint/federal/greenbar the red-/green-plate
                // background/colour come from the
                // .pk-m-newsprint/.pk-m-federal/.pk-m-greenbar .pk-btn-primary
                // rules in mediums.css — setting them inline here would be
                // dead code against their !important.
                style={isNewsprint || isFederal || isGreenbar
                  ? { letterSpacing: '.22em', borderRadius: 'var(--pk-radius, 0px)' }
                  : {
                      background: 'var(--pk-accent)',
                      color: 'var(--pk-bg)',
                      letterSpacing: '.22em',
                      borderRadius: 'var(--pk-radius, 0px)',
                    }}
              >
                {t('deduction_confirm')}
              </button>
            </>
          )}
        </div>
        </MediumChrome>
      </ReelFrame>
    </div>
  )
}

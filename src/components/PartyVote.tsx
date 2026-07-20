import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import { STAKE_TABLE } from '../engine/scoring'
import type { StakeLevel } from '../types'
import { GlossaryText } from '../utils/glossary'
import { ReelFrame, DilemmaHero, MediumChrome } from './cinematic'
import { DesktopRadioList } from './cinematic/mediums'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useStandaloneScreenHeight } from '../hooks/useStandaloneScreenHeight'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'
import { getDilemmaImagePath, hideImageContainerOnError } from '../utils/assetPaths'

const STAKE_ORDER: StakeLevel[] = ['hedge', 'commit', 'allin']

/** Muted variants of the era ink for borders / secondary copy. */
const inkMix = (pct: number) => `color-mix(in srgb, var(--pk-ink) ${pct}%, transparent)`

export function PartyVote() {
  const { state, currentEra, currentDilemma, eraDocket, dispatch, t, loc } = useGame()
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
  const { kind, isFramelessMedium, rootHeightClass, reelHeightClass } = useStandaloneScreenHeight(currentEra.id)
  const isDesktop = kind === 'desktop'
  const isNewsprint = kind === 'newsprint'
  const isFederal = kind === 'federal'
  const isGreenbar = kind === 'greenbar'

  // File number for the newsprint "File №N" editorial masthead line: 1-based
  // position of the current dilemma within the era docket (docket key ===
  // dilemma id). Falls back to a no-№ file line when not found.
  const fileIdx = eraDocket.findIndex(e => e.key === currentDilemma.id)
  const newsprintFileLine =
    fileIdx >= 0
      ? t('newsprint_dil_file_line', { n: fileIdx + 1, year: currentDilemma.year })
      : t('newsprint_dil_file_line_no_n', { year: currentDilemma.year })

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
        hideBar={isDesktop}
      >
        <MediumChrome
          kind={kind}
          caption={t('dilemma_vote_meta', { year: currentDilemma.year })}
          title={loc(currentDilemma.topic)}
          desktop={isDesktop ? { title: t('desktop_dil_title', { year: currentDilemma.year }), modal: true, buttons: 'close', showMenu: false } : undefined}
          newsprint={isNewsprint ? {
            variant: 'section',
            sectionTitle: t('newsprint_dil_section'),
            fileLine: newsprintFileLine,
          } : undefined}
          federal={isFederal ? { variant: 'plain' } : undefined}
          greenbar={isGreenbar ? {
            variant: 'report',
            title: t('greenbar_dil_title', { n: fileIdx + 1, year: currentDilemma.year }),
            runLine: t('greenbar_dil_run_line'),
            boxRight: t('greenbar_dil_status'),
          } : undefined}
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
          ) : isNewsprint ? (
            <>
              {/* Newsprint editorial: the section masthead carries the "Editorial
                  & Opinion" title + file line, so skip DilemmaHero. Red eyebrow =
                  party name (+ deduction-locked chip); Playfair headline = the
                  dilemma topic; the party-prediction framing stays as secondary
                  lines (Design Decision 4). */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.16em', color: 'var(--pk-accent)' }}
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
                className="font-bold animate-pk-up"
                style={{
                  fontFamily: 'var(--pk-font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(28px, 4.5vw, 44px)',
                  lineHeight: 1.04,
                  color: 'var(--pk-ink)',
                  margin: '8px 0 0',
                }}
              >
                {loc(currentDilemma.topic)}
              </h2>
              <div className="text-[12px] mt-2" style={{ color: inkMix(60) }}>
                {t('vote_party_question')}
              </div>
              <div className="font-mono text-[11px] mt-0.5" style={{ color: inkMix(48) }}>
                {t('vote_party_subtitle')}
              </div>

              {/* Captioned grayscale photo band (mock :1119). The medium's global
                  img filter grayscales the image — no inline filter here. */}
              <div
                className="relative overflow-hidden mt-4"
                style={{ height: 220, border: '1px solid var(--pk-ink)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: 'center 30%' }}
                  onError={hideImageContainerOnError}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(180deg,transparent 60%,rgba(228,221,202,.9))' }}
                />
                <div
                  className="absolute bottom-2 start-3"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontStyle: 'italic',
                    fontSize: 12,
                    color: 'var(--pk-ink)',
                  }}
                >
                  {t('newsprint_photo_caption', { topic: loc(currentDilemma.topic), year: currentDilemma.year })}
                </div>
              </div>

              {/* Two-column narrative from sm: up (single column below); glossary
                  terms stay clickable. columnGap/columnRule are inert at single
                  column, so they can ride the inline style unconditionally. */}
              <p
                className="text-[13px] sm:[column-count:2]"
                style={{
                  lineHeight: 1.8,
                  margin: '16px 0 20px',
                  color: 'var(--pk-ink)',
                  columnGap: '34px',
                  columnRule: '1px solid #b7ad93',
                }}
              >
                <GlossaryText text={loc(currentDilemma.the_historical_dilemma)} />
              </p>
            </>
          ) : isFederal ? (
            /* Federal: no seal/tab chrome on this screen (Design Decision 1,
               same posture as PartyPick's FORM PWK-4 box) — the in-body
               "FORM 1040-H" header box carries the caption + the real dilemma
               topic (Design Decision 4 — never a bespoke "Ruling On…" line).
               No second file-line naming the determination's subject: the
               Dilemma type has no short-subject field to source it from, so
               it is omitted rather than invented. Party framing + the
               deduction-locked chip render as secondary lines below the box,
               same posture as the newsprint branch above (e1 Task 7 Step 2). */
            <>
              <div
                className="flex flex-wrap items-center justify-between gap-4 mb-5"
                style={{ border: '2px solid var(--pk-ink)', padding: '14px 18px' }}
              >
                <div>
                  <div
                    className="font-mono uppercase"
                    style={{ fontSize: 10, letterSpacing: '.2em' }}
                  >
                    {t('federal_dil_form')}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--pk-font-display)',
                      fontWeight: 900,
                      fontSize: 22,
                      color: 'var(--pk-ink)',
                    }}
                  >
                    {loc(currentDilemma.topic)}
                  </div>
                </div>
                <div
                  className="font-mono text-end"
                  style={{ fontSize: 10, letterSpacing: '.14em', color: '#5a5040' }}
                >
                  <div>{t('federal_dil_file_line', { n: fileIdx + 1, year: currentDilemma.year })}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.16em', color: 'var(--pk-accent)' }}
                >
                  {loc(party.name)}
                </span>
                {state.deductionResults[player.id] && (
                  <span className="font-mono text-[11px]" style={{ color: '#10b981' }}>
                    {t('deduction_locked')}
                  </span>
                )}
              </div>
              <div className="text-[12px] mt-2" style={{ color: inkMix(60) }}>
                {t('vote_party_question')}
              </div>
              <div className="font-mono text-[11px] mt-0.5" style={{ color: inkMix(48) }}>
                {t('vote_party_subtitle')}
              </div>

              {/* Photo band (handoff 1346): 210px bordered band, federal buff
                  gradient overlay (rgba(215,203,173,.92) — distinct from
                  newsprint's cream rgba(228,221,202,.9)) + italic Playfair
                  caption, same recipe as the newsprint band above. */}
              <div
                className="relative overflow-hidden mt-4"
                style={{ height: 210, border: '2px solid var(--pk-ink)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={hideImageContainerOnError}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(180deg,transparent 55%,rgba(215,203,173,.92))' }}
                />
                <div
                  className="absolute bottom-2 start-3"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontStyle: 'italic',
                    fontSize: 13,
                    color: 'var(--pk-ink)',
                  }}
                >
                  {t('federal_photo_caption', { topic: loc(currentDilemma.topic), year: currentDilemma.year })}
                </div>
              </div>

              {/* Narrative — single column, full width (unlike newsprint's
                  two-column split; the mock keeps this one full-width). */}
              <p
                className="text-[13px] max-w-[1000px]"
                style={{ lineHeight: 1.8, margin: '16px 0 22px', color: 'var(--pk-ink)' }}
              >
                <GlossaryText text={loc(currentDilemma.the_historical_dilemma)} />
              </p>
            </>
          ) : isGreenbar ? (
            /* Greenbar: no in-body form-header box (unlike federal above) — the
               chrome's boxed title already carries "FILE {n} · {year}"
               (Design Decision 5). The real subject headline is the actual
               dilemma topic, rendered as the report's big VT323 line, followed
               by party framing + the deduction-locked chip as secondary lines
               (same posture as the federal branch above), then the shared
               vote_party_question/vote_party_subtitle lines reused verbatim. */
            <>
              <div
                style={{
                  fontFamily: 'var(--pk-font-display)',
                  fontSize: 'clamp(26px, 5vw, 38px)',
                  lineHeight: 1.05,
                  color: 'var(--pk-ink)',
                }}
              >
                {loc(currentDilemma.topic)}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3">
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.16em', color: 'var(--pk-accent)' }}
                >
                  {loc(party.name)}
                </span>
                {state.deductionResults[player.id] && (
                  <span className="font-mono text-[11px]" style={{ color: '#10b981' }}>
                    {t('deduction_locked')}
                  </span>
                )}
              </div>
              <div className="text-[12px] mt-2" style={{ color: inkMix(60) }}>
                {t('vote_party_question')}
              </div>
              <div className="font-mono text-[11px] mt-0.5" style={{ color: inkMix(48) }}>
                {t('vote_party_subtitle')}
              </div>

              {/* Photo band (handoff 1573): 200px bordered band, green-paper
                  gradient overlay + sepia/desaturated period filter (distinct
                  from the medium-global img treatment used elsewhere) + italic
                  Playfair caption, same recipe as the newsprint/federal bands
                  above. */}
              <div
                className="relative overflow-hidden mt-4"
                style={{ height: 200, border: '2px solid var(--pk-ink)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ filter: 'sepia(.2) saturate(.7) contrast(1.05) brightness(1.02)' }}
                  onError={hideImageContainerOnError}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(180deg,transparent 55%,rgba(230,239,221,.92))' }}
                />
                <div
                  className="absolute bottom-2 start-3"
                  style={{
                    fontFamily: '"Playfair Display", serif',
                    fontStyle: 'italic',
                    fontSize: 13,
                    color: 'var(--pk-ink)',
                  }}
                >
                  {t('greenbar_photo_caption', { topic: loc(currentDilemma.topic), year: currentDilemma.year })}
                </div>
              </div>

              {/* Narrative — single column, full width. */}
              <p
                className="text-[13px]"
                style={{ lineHeight: 1.75, margin: '16px 0 22px', color: 'var(--pk-ink)' }}
              >
                <GlossaryText text={loc(currentDilemma.the_historical_dilemma)} />
              </p>
            </>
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
              {isNewsprint ? t('newsprint_dil_editorials') : isFederal ? (
                <>§ · {t('federal_dil_determination_label')}</>
              ) : isGreenbar ? (
                <>SEC · {t('greenbar_dil_determination_label')}</>
              ) : t('vote_positions_label')}
            </div>
          )}
          {isDesktop ? (
            <DesktopRadioList
              className="mb-7"
              items={Object.entries(currentDilemma.options)}
              getKey={([optId]) => optId}
              isSelected={([optId]) => selected === optId}
              onSelect={([optId]) => setSelected(optId)}
              renderRow={([, opt], isSelected) => (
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
              )}
            />
          ) : isNewsprint ? (
            /* Two editorials, opposed (mock :1122–1127): plain bordered-top
               columns — NOT pk-surface, so the inline borders are free. Selection
               cue = red top-border + red POSITION label (Design Decision 4). */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7">
              {Object.entries(currentDilemma.options).map(([optId, opt], i) => {
                const isSelected = selected === optId
                return (
                  <button
                    key={optId}
                    onClick={() => setSelected(optId)}
                    aria-pressed={isSelected}
                    className="text-start transition-all duration-150"
                    style={{
                      borderTop: `3px solid ${isSelected ? 'var(--pk-accent)' : 'var(--pk-ink)'}`,
                      paddingTop: 10,
                    }}
                  >
                    <div
                      className="font-mono text-[10px] uppercase"
                      style={{ letterSpacing: '.14em', color: isSelected ? 'var(--pk-accent)' : '#5c5344' }}
                    >
                      {t('newsprint_dil_position', { letter: String.fromCharCode(65 + i) })}
                    </div>
                    <div
                      className="font-bold"
                      style={{
                        fontFamily: 'var(--pk-font-display)',
                        fontWeight: 800,
                        fontSize: 19,
                        lineHeight: 1.25,
                        color: 'var(--pk-ink)',
                        margin: '5px 0 6px',
                      }}
                    >
                      {loc(opt.title)}
                    </div>
                    <div className="text-[12px]" style={{ lineHeight: 1.55, color: '#3a3224' }}>
                      {loc(opt.represented_interest)}
                    </div>
                  </button>
                )
              })}
            </div>
          ) : isFederal ? (
            /* Federal: two determination options (handoff 1349–1353). These
               plain buttons carry NO pk-surface class (confirmed — unlike
               PartyPick's/PartyDeduction's card grid, this is new markup
               built for this task), so a direct inline border-color swap on
               selection is safe and simpler than the outline escape hatch
               used elsewhere in this codebase for pk-surface elements. */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              {Object.entries(currentDilemma.options).map(([optId, opt]) => {
                const isSelected = selected === optId
                return (
                  <button
                    key={optId}
                    onClick={() => setSelected(optId)}
                    aria-pressed={isSelected}
                    className="text-start transition-colors duration-150"
                    style={{
                      border: `2px solid ${isSelected ? 'var(--pk-accent)' : 'var(--pk-ink)'}`,
                      padding: '16px 18px',
                      display: 'flex',
                      gap: 14,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 flex items-center justify-center font-bold"
                      style={{
                        width: 22,
                        height: 22,
                        border: `2px solid ${isSelected ? 'var(--pk-accent)' : 'var(--pk-ink)'}`,
                        background: isSelected ? 'var(--pk-ink)' : 'transparent',
                        color: 'var(--pk-bg)',
                        fontSize: 14,
                        lineHeight: '18px',
                      }}
                    >
                      {isSelected ? '✓' : ''}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="font-bold"
                        style={{
                          fontFamily: 'var(--pk-font-display)',
                          fontWeight: 800,
                          fontSize: 18,
                          lineHeight: 1.25,
                          color: 'var(--pk-ink)',
                        }}
                      >
                        {loc(opt.title)}
                      </div>
                      <div
                        className="mt-1"
                        style={{ fontSize: 12, lineHeight: 1.5, color: '#4a4232' }}
                      >
                        {loc(opt.represented_interest)}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          ) : isGreenbar ? (
            /* Greenbar: two determination options (handoff 1577–1580). These
               plain cards carry NO pk-surface class (confirmed — same
               posture as the federal branch above), so a direct inline
               border-color swap on selection is safe and simpler than the
               outline escape hatch used elsewhere in this codebase for
               pk-surface elements. */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              {Object.entries(currentDilemma.options).map(([optId, opt], i) => {
                const isSelected = selected === optId
                return (
                  <button
                    key={optId}
                    onClick={() => setSelected(optId)}
                    aria-pressed={isSelected}
                    className="text-start transition-colors duration-150"
                    style={{
                      border: `2px solid ${isSelected ? '#2f7d32' : '#1e2a1c'}`,
                      padding: '15px 17px',
                      background: '#f2f6ec',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--pk-font-display)',
                        fontSize: 22,
                        color: '#1e2a1c',
                      }}
                    >
                      [{String.fromCharCode(65 + i)}] {loc(opt.title)}
                    </div>
                    <div
                      className="mt-1.5"
                      style={{ fontSize: 12, lineHeight: 1.55, color: '#3a463a' }}
                    >
                      {loc(opt.represented_interest)}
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
          ) : isNewsprint ? (
            /* Newsprint: the 3 stakes render as inline chips inside the footer
               row below (mock :1129–1134), so nothing is drawn here. */
            null
          ) : isFederal ? (
            /* Federal: the 3 stakes also render as inline chips inside the
               footer row below (handoff 1355–1360), same posture as
               newsprint above — nothing is drawn here. */
            null
          ) : isGreenbar ? (
            /* Greenbar: the 3 stakes also render as inline chips inside the
               footer row below (handoff 1583–1587), same posture as
               newsprint/federal above — nothing is drawn here. */
            null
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
          ) : isNewsprint ? (
            /* Newsprint footer (mock :1129–1136): a single rule-topped row —
               "Stake:" label + the 3 stake chips (gated until an option is
               selected) + red turn chip + skip chip + "Go To Press" red-plate
               CTA. All three stakes preserved and scored (Design Decision 3);
               skip stays honest, never "Cancel". */
            <div className="pk-rule pt-4" style={{ borderTop: '1px solid var(--pk-ink)' }}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
                <span
                  className="font-mono text-[10px] uppercase"
                  style={{ letterSpacing: '.14em', color: '#5c5344' }}
                >
                  {t('newsprint_stake_label')}
                </span>
                <div
                  className={`flex flex-wrap items-center gap-2 transition-opacity ${selected ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
                >
                  {STAKE_ORDER.map(lvl => {
                    const isSel = stake === lvl
                    return (
                      <button
                        key={lvl}
                        onClick={() => setStake(lvl)}
                        aria-pressed={isSel}
                        className="font-mono text-[11px] transition-colors"
                        style={{
                          border: '1px solid var(--pk-ink)',
                          padding: '5px 12px',
                          background: isSel ? 'var(--pk-ink)' : 'transparent',
                          color: isSel ? 'var(--pk-bg)' : 'var(--pk-ink)',
                        }}
                      >
                        {stakeMeta[lvl].label} ×{STAKE_TABLE[lvl].reward}
                      </button>
                    )
                  })}
                </div>
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.1em', color: 'var(--pk-accent)' }}
                >
                  ◆ {t('vote_player_turn', { name: player.name })}
                </span>
                {state.defaultPlayerCount >= 2 && (
                  <button
                    onClick={handleSkip}
                    className="font-mono text-[11px] uppercase transition-colors"
                    style={{ border: '1px solid var(--pk-ink)', padding: '5px 12px', color: 'var(--pk-ink)' }}
                  >
                    {t('party_vote_skip')}
                  </button>
                )}
                <button
                  onClick={handleVote}
                  disabled={!selected || !stake}
                  className="pk-btn-primary ms-auto font-mono font-bold text-[12px] uppercase px-7 py-3 disabled:opacity-30 transition-opacity"
                  style={{ letterSpacing: '.2em', borderRadius: 'var(--pk-radius, 0px)' }}
                >
                  {t('newsprint_go_to_press')}
                </button>
              </div>
              {isMasteryEra && (
                <div className="font-mono text-[10px] mt-3" style={{ color: 'var(--pk-accent)' }}>
                  ★ {t('mastery_era_note')}
                </div>
              )}
            </div>
          ) : isFederal ? (
            /* Federal footer (handoff 1355–1361): "Stake:" label + the 3 stake
               chips (gated until an option is selected) + red turn chip + skip
               chip (only when >=2 players, never "Cancel") + a bare
               pk-btn-primary CTA — its green plate comes from the
               .pk-m-federal .pk-btn-primary rule already added in Task 6, so
               no inline background/color here. Same handleVote/stake wiring
               as every other medium. */
            <div className="pk-rule pt-4" style={{ borderTop: '1px solid var(--pk-ink)' }}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
                <span
                  className="font-mono text-[10px] uppercase"
                  style={{ letterSpacing: '.14em', color: '#5a5040' }}
                >
                  {t('federal_stake_label')}
                </span>
                <div
                  className={`flex flex-wrap items-center gap-2 transition-opacity ${selected ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
                >
                  {STAKE_ORDER.map(lvl => {
                    const isSel = stake === lvl
                    return (
                      <button
                        key={lvl}
                        onClick={() => setStake(lvl)}
                        aria-pressed={isSel}
                        className="font-mono transition-colors"
                        style={{
                          border: '1.5px solid var(--pk-ink)',
                          padding: '5px 12px',
                          fontSize: 11,
                          background: isSel ? 'var(--pk-ink)' : 'transparent',
                          color: isSel ? 'var(--pk-bg)' : 'var(--pk-ink)',
                        }}
                      >
                        {stakeMeta[lvl].label} ×{STAKE_TABLE[lvl].reward}
                      </button>
                    )
                  })}
                </div>
                <span
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.1em', color: 'var(--pk-danger)' }}
                >
                  ◆ {t('vote_player_turn', { name: player.name })}
                </span>
                {state.defaultPlayerCount >= 2 && (
                  <button
                    onClick={handleSkip}
                    className="font-mono text-[11px] uppercase transition-colors"
                    style={{ border: '1px solid var(--pk-ink)', padding: '5px 12px', color: 'var(--pk-ink)' }}
                  >
                    {t('party_vote_skip')}
                  </button>
                )}
                <button
                  onClick={handleVote}
                  disabled={!selected || !stake}
                  className="pk-btn-primary ms-auto font-mono font-bold text-[12px] uppercase px-7 py-3 disabled:opacity-30 transition-opacity"
                  style={{ letterSpacing: '.2em', borderRadius: 'var(--pk-radius, 0px)' }}
                >
                  {t('federal_submit_determination')}
                </button>
              </div>
              {isMasteryEra && (
                <div className="font-mono text-[10px] mt-3" style={{ color: 'var(--pk-danger)' }}>
                  ★ {t('mastery_era_note')}
                </div>
              )}
            </div>
          ) : isGreenbar ? (
            /* Greenbar footer (handoff 1583–1588): "STAKE:" label + the 3
               stake chips (gated until an option is selected) + red turn
               chip + skip chip (only when >=2 players, never "Cancel") + a
               bare pk-btn-primary CTA — its green plate comes from the
               .pk-m-greenbar .pk-btn-primary rule already added in Task 6,
               so no inline background/color here. Same handleVote/stake
               wiring as every other medium. */
            <div className="pk-rule pt-4" style={{ borderTop: '2px solid #1e2a1c' }}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
                <span
                  className="font-mono"
                  style={{ fontSize: 10, letterSpacing: '.12em', color: '#1e2a1c' }}
                >
                  {t('greenbar_stake_label')}
                </span>
                <div
                  className={`flex flex-wrap items-center gap-2 transition-opacity ${selected ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
                >
                  {STAKE_ORDER.map(lvl => {
                    const isSel = stake === lvl
                    return (
                      <button
                        key={lvl}
                        onClick={() => setStake(lvl)}
                        aria-pressed={isSel}
                        className="font-mono transition-colors"
                        style={{
                          border: '1.5px solid #1e2a1c',
                          padding: '5px 12px',
                          fontSize: 11,
                          background: isSel ? '#1e2a1c' : '#f2f6ec',
                          color: isSel ? '#e6efdd' : '#1e2a1c',
                        }}
                      >
                        {stakeMeta[lvl].label} ×{STAKE_TABLE[lvl].reward}
                      </button>
                    )
                  })}
                </div>
                <span
                  className="font-mono"
                  style={{ fontSize: 11, letterSpacing: '.1em', color: '#a83232' }}
                >
                  ■ {t('vote_player_turn', { name: player.name })}
                </span>
                {state.defaultPlayerCount >= 2 && (
                  <button
                    onClick={handleSkip}
                    className="font-mono text-[11px] uppercase transition-colors"
                    style={{ border: '1px solid #1e2a1c', padding: '5px 12px', color: '#1e2a1c' }}
                  >
                    {t('party_vote_skip')}
                  </button>
                )}
                <button
                  onClick={handleVote}
                  disabled={!selected || !stake}
                  className="pk-btn-primary ms-auto font-mono font-bold text-[12px] uppercase px-7 py-3 disabled:opacity-30 transition-opacity"
                  style={{ letterSpacing: '.2em', borderRadius: 'var(--pk-radius, 0px)' }}
                >
                  {t('greenbar_execute')}
                </button>
              </div>
              {isMasteryEra && (
                <div className="font-mono text-[10px] mt-3" style={{ color: '#a83232' }}>
                  ★ {t('mastery_era_note')}
                </div>
              )}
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

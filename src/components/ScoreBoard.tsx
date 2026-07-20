import type { CSSProperties } from 'react'
import { useGame } from '../store/GameContext'
import { Layout } from './Layout'
import { ReelFrame, MediumChrome } from './cinematic'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useMediumChromeInfo } from '../hooks/useMediumChromeInfo'
import type { EraId } from '../data/gameData'
import { eraMeta } from '../data/eraMeta'
import { getMetricConfig } from '../data/metrics'
import { toRoman } from '../utils/roman'
import { hideImageContainerOnError } from '../utils/assetPaths'

const RANK_LABELS = ['1st', '2nd', '3rd', '4th']

/** Rubber-stamp red — constant across eras (design handoff §7). */
const STAMP_RED = '#a3202c'

/** Relative luminance of a `#rrggbb` / `#rgb` hex — decides aged-paper vs theme surface. */
function isDarkHex(hex: string): boolean {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map(c => c + c).join('')
  const n = parseInt(h, 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128
}

interface PaperStyle {
  bg: string
  ink: string
  muted: string
  label: string
  rule: string
  dashed: string
}

/** Aged-document sheet palette. Dark-surface eras (Gilded) get the prototype's
 *  cream paper; light-medium eras keep their own surface as the "paper". */
function paperFor(surface: string): PaperStyle {
  if (isDarkHex(surface)) {
    return {
      bg: 'linear-gradient(160deg,#ece1c6,#dcceac)',
      ink: '#2a2016',
      muted: '#6b5a38',
      label: '#8a6a3a',
      rule: '#b7a67e',
      dashed: '#c3b287',
    }
  }
  return {
    bg: 'var(--pk-surface)',
    ink: 'var(--pk-ink)',
    muted: 'color-mix(in srgb, var(--pk-ink) 62%, transparent)',
    label: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)',
    rule: 'color-mix(in srgb, var(--pk-ink) 28%, transparent)',
    dashed: 'color-mix(in srgb, var(--pk-ink) 22%, transparent)',
  }
}

function SheetLabel({ paper, children }: { paper: PaperStyle; children: React.ReactNode }) {
  return (
    <div
      className="pk-section-head font-mono text-[10px] uppercase pb-2"
      style={{ letterSpacing: '.26em', color: paper.label, borderBottom: `1px solid ${paper.rule}` }}
    >
      {children}
    </div>
  )
}

/** Shared double-border stamp recipe for the "enacted" marker — kept in one
 *  place so `EnactedStamp`/`EnactedChip` can't drift apart on a future edit. */
const ENACTED_STAMP_STYLE: CSSProperties = {
  fontFamily: 'var(--pk-font-display)',
  fontSize: 15,
  color: STAMP_RED,
  border: `3px double ${STAMP_RED}`,
  padding: '1px 10px',
  borderRadius: 3,
  transform: 'rotate(-9deg)',
  opacity: 0.92,
}

function EnactedStamp({ label }: { label: string }) {
  return (
    <div
      className="absolute font-bold pointer-events-none"
      style={{ ...ENACTED_STAMP_STYLE, insetInlineEnd: 2, top: -14 }}
    >
      {label}
    </div>
  )
}

/** Federal (New Deal) variant of the "enacted" marker — same double-border
 *  stamp recipe as `EnactedStamp` (color, border, font, rotate), but laid
 *  out inline in the row's normal flow instead of `position:absolute` at
 *  the row's corner (handoff 1409's floating corner badge doesn't hold up
 *  well against real, variable-length party data — see Task 12). */
function EnactedChip({ label }: { label: string }) {
  return (
    <span className="inline-block font-bold" style={ENACTED_STAMP_STYLE}>
      {label}
    </span>
  )
}

export function ScoreBoard() {
  const { state, dispatch, t, loc, currentEra, sortedPlayers, isLastEra, eraVerdicts, eraList } = useGame()

  // Scores can be negative (the addPoints floor was removed). Clamp ONLY the bar geometry —
  // both here and at the width numerator below — the raw score TEXT (line ~49) must stay
  // truthful and show real negative values. Don't remove these clamps; don't clamp the text.
  const maxScore = Math.max(0, sortedPlayers[0]?.score ?? 1)

  const theme = ERA_THEMES[currentEra.id as EraId] ?? ERA_THEMES.E_GILDED
  const paper = paperFor(theme.surface)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const meta = eraMeta[currentEra.id]
  const heroPath = meta?.media.heroImagePath
  const { kind, isFramelessMedium, rootHeightClass, reelHeightClass } = useMediumChromeInfo(currentEra.id)
  const isDesktop = kind === 'desktop'
  const isNewsprint = kind === 'newsprint'
  const isFederal = kind === 'federal'
  const isGreenbar = kind === 'greenbar'
  const isEngraving = kind === 'engraving'

  // Finding: era theme_description — era-level, already seen at ERA_INTRO, zero
  // spoiler risk; reads as the era's closing verdict.
  const finding = loc(currentEra.theme_description)
  const filedPatches = eraVerdicts.map(v => v.patchId).join(', ')

  // Case number — derived once and consumed by both the federal folder-tab
  // element and the greenbar header eyebrow (greenbar has no separate tab).
  // Derived from the era's FINAL resolved dilemma (chronologically last,
  // since selectEraVerdicts sorts by year),
  // never a hardcoded playthrough-specific string (Design Decision 2): the
  // dilemma's year plus a short subject-code fragment from its patch id
  // (stripping the universal "P_" prefix so the letter actually varies by
  // subject rather than always reading "P"). Gated eras can legitimately
  // reach ScoreBoard with eraVerdicts === [] (skipped dilemmas never apply
  // their patch) — fall back to the era's own years, still real data.
  const finalVerdict = eraVerdicts[eraVerdicts.length - 1]
  const caseNoId = finalVerdict
    ? `${finalVerdict.year}-${finalVerdict.patchId.replace(/^P_/, '').charAt(0)}`
    : currentEra.years

  // World comparison: the LAST resolved dilemma of the era that carries one
  // (scope call — full per-dilemma panels already appeared at DILEMMA_REVEAL).
  const worldComparison = [...eraVerdicts].reverse().find(v => v.worldComparison)?.worldComparison

  const sheetBase: CSSProperties = {
    background: paper.bg,
    color: paper.ink,
    borderRadius: 'var(--pk-radius, 0px)',
    boxShadow: '0 20px 40px -12px rgba(0,0,0,.55)',
  }

  // Desktop (Managed Care) "File Properties" skin — flat grey bevel panels,
  // no rotation, no drop shadow, no cream paper. Used ONLY inside the four
  // sheet containers below (Step 3) and the pinned-photo frame (Step 4) —
  // `paper`/`sheetBase` themselves stay untouched so every other era (and
  // any other reference to `paper` in this file) keeps rendering exactly
  // as before.
  const desktopPaper: PaperStyle = {
    bg: '#c3c3c3',
    ink: '#000',
    muted: '#404040',
    label: '#000080',
    rule: '#808080',
    dashed: '#c0c0c0',
  }
  // NOTE: no `background` here — the `.pk-m-desktop .pk-surface` rule in
  // mediums.css sets `background:#fff !important`, which always wins over a
  // plain inline style regardless of specificity. White is the correct,
  // established flat 90s-OS panel background (same as every other desktop
  // surface via that class) — an inline background here would be dead code.
  const desktopSheetBase: CSSProperties = {
    color: '#000',
    border: '2px solid',
    borderColor: '#808080 #fff #fff #808080',
  }
  // Scoped to the four sheet containers only — see comment above.
  const dp: PaperStyle = isDesktop ? desktopPaper : paper

  return (
    <Layout>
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
          meta={t('verdict_meta', { years: currentEra.years })}
          accentColor={theme.accent2 ?? theme.accent}
          className={reelHeightClass}
          hideBar={isDesktop}
        >
          {/* Dossier felt wash under the sheets */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 20% 12%, rgba(120,90,50,.10), transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(80,40,30,.09), transparent 50%)',
            }}
          />

          <MediumChrome
            kind={kind}
            caption={t('verdict_meta', { years: currentEra.years })}
            title={t('verdict_title')}
            desktop={isDesktop ? {
              title: t('desktop_ver_title', { era: loc(currentEra.name) }),
              buttons: 'close',
              showMenu: false,
              tabs: [
                { label: t('desktop_ver_tab_verdict'), active: true },
                { label: t('desktop_ver_tab_world') },
                { label: t('desktop_ver_tab_ledger') },
              ],
            } : undefined}
            newsprint={isNewsprint ? { variant: 'plain' } : undefined}
            federal={isFederal ? { variant: 'plain' } : undefined}
            greenbar={isGreenbar ? { variant: 'plain' } : undefined}
          >
          {/* Clippings-board wash — Progressive only (Design Decision 8): a
              darker board behind the cream filed sheets. ScoreBoard-scoped div;
              NEVER mutate --pk-bg / ERA_THEMES. Sibling before the content div
              so the sheets (positioned, later in source order) paint above it. */}
          {isNewsprint && (
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 70% 10%, #d6cdb2, #bcb298 75%)' }}
            />
          )}
          {/* Board wash — New Deal only (Design Decision 11): a darker board
              behind the cream filed sheets, same pattern/purpose as the
              isNewsprint wash above. ScoreBoard-scoped div; NEVER mutate
              --pk-bg / ERA_THEMES. Sibling before the content div so the
              sheets (positioned, later in source order) paint above it. */}
          {isFederal && (
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 75% 8%, #c4ac7c, #a8905f 78%)' }}
            />
          )}
          {/* Board wash — Great Society (greenbar) only: this screen's own
              distinct green tint per the handoff (1634), separate from the
              `#e6efdd`/`#dae7cd`-`#edf3e6` used elsewhere on this medium.
              ScoreBoard-scoped div; NEVER mutate --pk-bg / ERA_THEMES.
              Sibling before the content div so the sheets (positioned, later
              in source order) paint above it. */}
          {isGreenbar && (
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background: '#dde8d1',
                backgroundImage: 'repeating-linear-gradient(0deg, #d2e0c6 0 26px, #e4ede0 26px 52px)',
              }}
            />
          )}
          <div className={`relative max-w-4xl mx-auto px-4 ${isFramelessMedium ? 'pt-14' : isFederal ? 'pt-11' : 'pt-0'} pb-14 sm:px-6`}>
            {/* Case-folder tab — New Deal only (handoff 1402, Design Decision 11):
                a small rounded pill attached to the board, sitting above the
                case-file header. aria-hidden decorative — the same case/era
                info is legible in the header eyebrow just below, so hiding
                this from assistive tech loses nothing. Never a hardcoded
                case number (Design Decision 2) — see caseNoId derivation above. */}
            {isFederal && (
              <div
                aria-hidden
                className="absolute flex items-center justify-center font-mono uppercase"
                style={{
                  top: 0,
                  insetInlineStart: 70,
                  width: 200,
                  height: 34,
                  background: '#a8905f',
                  border: '1px solid #7d6838',
                  borderBottom: 'none',
                  borderRadius: '8px 8px 0 0',
                  fontSize: 10,
                  letterSpacing: '.2em',
                  color: '#2a241a',
                }}
              >
                {t('federal_ver_case_no', { id: caseNoId })}
              </div>
            )}
            {/* ── Case-file header ─────────────────────────────────────────── */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-7 animate-pk-up">
              <div>
                <div
                  className="pk-section-head font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.34em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  {/* Era aggregate, not the mock's single-dilemma "№1912-L" (Design Decision 7). */}
                  {isNewsprint
                    ? t('newsprint_ver_case_file', { years: currentEra.years })
                    : isFederal
                      ? t('federal_ver_case_file', { years: currentEra.years })
                      : isGreenbar
                        ? t('greenbar_ver_case_file', { id: caseNoId })
                        : t('era_complete')}
                </div>
                <div
                  className="font-bold mt-1.5"
                  style={{ fontFamily: 'var(--pk-font-display)', fontSize: 'clamp(24px, 4.5vw, 32px)', color: 'var(--pk-ink)' }}
                >
                  {t('verdict_title')}
                </div>
                <div className="font-mono text-xs mt-1" style={{ color: 'color-mix(in srgb, var(--pk-ink) 60%, transparent)' }}>
                  {loc(currentEra.name)} · {currentEra.years}
                </div>
              </div>
              <div className="text-end font-mono text-[10px] uppercase" style={{ letterSpacing: '.2em', lineHeight: 1.9 }}>
                <span style={{ color: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)' }}>{t('verdict_classification')}</span>
                <br />
                {isDesktop ? (
                  <span
                    className="inline-block"
                    style={{ background: '#ffe0e0', border: '2px solid #c00000', color: '#c00000', padding: '4px 10px', fontWeight: 700 }}
                  >
                    {t('verdict_classification_value')}
                  </span>
                ) : isFederal ? (
                  <span
                    className="inline-block"
                    style={{ border: '2px solid #8f2c22', color: '#8f2c22', padding: '6px 12px', transform: 'rotate(3deg)' }}
                  >
                    {t('verdict_classification_value')}
                  </span>
                ) : isGreenbar ? (
                  <span
                    className="inline-block"
                    style={{ border: '2px solid #a83232', color: '#a83232', padding: '6px 12px', transform: 'rotate(3deg)' }}
                  >
                    {t('verdict_classification_value')}
                  </span>
                ) : (
                  <span style={{ color: 'var(--pk-danger)' }}>{t('verdict_classification_value')}</span>
                )}
              </div>
            </div>

            {/* ── Filed sheets: positions + finding | pinned photo + ledger ── */}
            <div className="flex flex-col lg:flex-row gap-6 mb-8">
              {/* Main case sheet */}
              <div
                className="pk-surface pk-surface-sheet flex-1 p-6 sm:p-7"
                style={isDesktop ? { ...desktopSheetBase } : { ...sheetBase, transform: 'rotate(-.5deg)' }}
              >
                <SheetLabel paper={dp}>{isFederal ? t('federal_ver_positions') : isGreenbar ? t('greenbar_ver_positions') : t('verdict_positions')}</SheetLabel>

                {eraVerdicts.length === 0 && (
                  <p className="font-mono text-xs mt-4 leading-relaxed" style={{ color: dp.muted }}>
                    {t('verdict_no_record')}
                  </p>
                )}

                {eraVerdicts.map(v => (
                  <div key={v.dilemmaId} className="mt-4">
                    <div
                      className="font-bold text-sm"
                      style={{ fontFamily: 'var(--pk-font-display)', color: dp.ink }}
                    >
                      № {v.year} — {loc(v.topic)}
                    </div>
                    <div className="flex flex-col mt-1">
                      {v.positions.length > 0 ? (
                        v.positions.map(pos =>
                          pos.enacted ? (
                            <div
                              key={pos.partyId}
                              className="pk-rule relative flex flex-wrap gap-x-2.5 gap-y-0.5 items-baseline px-2 py-2.5 -mx-2 my-0.5"
                              style={{
                                background: isDesktop ? '#ffe8cc' : 'rgba(180,40,50,.08)',
                                borderBottom: `1px dashed ${dp.dashed}`,
                              }}
                            >
                              <span className="text-[13px] font-bold flex-1 min-w-[10ch]">
                                {pos.partyIcon} {loc(pos.partyName)}
                                {isDesktop && (
                                  <span
                                    className="inline-block"
                                    style={{
                                      background: '#ffe8cc',
                                      color: '#c00000',
                                      fontWeight: 700,
                                      padding: '1px 6px',
                                      marginInlineStart: '6px',
                                    }}
                                  >
                                    [{t('verdict_enacted')}]
                                  </span>
                                )}
                              </span>
                              <span className="text-xs font-semibold" style={{ color: dp.ink }}>
                                → {loc(pos.optionTitle)}
                              </span>
                              {(isFederal || isGreenbar) && <EnactedChip label={t('verdict_enacted')} />}
                              {!isDesktop && !isFederal && !isGreenbar && <EnactedStamp label={t('verdict_enacted')} />}
                            </div>
                          ) : (
                            <div
                              key={pos.partyId}
                              className="pk-rule flex flex-wrap gap-x-2.5 gap-y-0.5 items-baseline py-2"
                              style={{ borderBottom: `1px dashed ${dp.dashed}` }}
                            >
                              <span className="text-[13px] font-semibold flex-1 min-w-[10ch]">
                                {pos.partyIcon} {loc(pos.partyName)}
                              </span>
                              <span className="text-xs" style={{ color: dp.muted }}>
                                → {loc(pos.optionTitle)}
                              </span>
                            </div>
                          )
                        )
                      ) : (
                        <div
                          className="pk-rule relative flex flex-wrap gap-x-2.5 gap-y-0.5 items-baseline px-2 py-2.5 -mx-2 my-0.5"
                          style={{
                            background: isDesktop ? '#ffe8cc' : 'rgba(180,40,50,.08)',
                            borderBottom: `1px dashed ${dp.dashed}`,
                          }}
                        >
                          <span className="text-[13px] font-bold flex-1 min-w-[10ch]" style={{ color: dp.muted }}>
                            {t('verdict_enacted_outcome')}
                            {isDesktop && (
                              <span
                                className="inline-block"
                                style={{
                                  background: '#ffe8cc',
                                  color: '#c00000',
                                  fontWeight: 700,
                                  padding: '1px 6px',
                                  marginInlineStart: '6px',
                                }}
                              >
                                [{t('verdict_enacted')}]
                              </span>
                            )}
                          </span>
                          <span className="text-xs font-semibold">→ {loc(v.enactedOptionTitle)}</span>
                          {(isFederal || isGreenbar) && <EnactedChip label={t('verdict_enacted')} />}
                          {!isDesktop && !isFederal && !isGreenbar && <EnactedStamp label={t('verdict_enacted')} />}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <div className="mt-6">
                  <SheetLabel paper={dp}>{t('verdict_finding')}</SheetLabel>
                  <p className="text-[13px] mt-3 mb-0" style={{ lineHeight: 1.9, color: dp.ink }}>
                    {finding}
                  </p>
                  {filedPatches && (
                    <div
                      className="mt-4 text-[13px] italic"
                      style={{ fontFamily: 'var(--pk-font-display)', color: dp.muted }}
                    >
                      {t('verdict_filed_under', { patches: filedPatches })}
                    </div>
                  )}
                </div>
              </div>

              {/* Side column: pinned photo + debt ledger */}
              <div className="lg:w-72 flex flex-col gap-5">
                {heroPath && (
                  <div className="relative" style={isDesktop ? undefined : { transform: 'rotate(2deg)' }}>
                    {/* Tape — non-desktop only */}
                    {!isDesktop && (
                      <div
                        aria-hidden
                        className="absolute -top-2.5 left-1/2 w-[70px] h-5 z-10"
                        style={{
                          transform: 'translateX(-50%) rotate(-2deg)',
                          background: 'rgba(201,164,95,.35)',
                          border: '1px solid rgba(201,164,95,.4)',
                        }}
                      />
                    )}
                    <div
                      style={
                        isDesktop
                          ? { border: '2px solid', borderColor: '#808080 #fff #fff #808080' }
                          : { border: '6px solid #efe6d0', boxShadow: '0 14px 30px -10px rgba(0,0,0,.7)' }
                      }
                    >
                      <img
                        src={heroPath}
                        alt={loc(meta.media.heroImageAlt)}
                        className="w-full h-[140px] object-cover block"
                        style={{ filter: theme.heroFilter ?? 'sepia(.5) contrast(1.05) brightness(.9)' }}
                        onError={hideImageContainerOnError}
                      />
                      <div
                        className="text-[10px] italic px-2 py-1.5"
                        style={{
                          background: isDesktop ? '#c3c3c3' : '#efe6d0',
                          color: isDesktop ? '#000' : '#4a3a22',
                          fontFamily: 'var(--pk-font-display)',
                        }}
                      >
                        {loc(meta.media.heroImageAlt)}
                      </div>
                    </div>
                  </div>
                )}

                {eraVerdicts.length > 0 && (
                  <div
                    className="pk-surface pk-surface-sheet p-4"
                    style={isDesktop ? { ...desktopSheetBase } : { ...sheetBase, transform: 'rotate(-1.5deg)' }}
                  >
                    <div
                      className="pk-section-head font-mono text-[10px] uppercase font-semibold"
                      style={{ letterSpacing: '.2em', color: STAMP_RED }}
                    >
                      ⚠ {isFederal ? t('federal_ver_ledger') : isGreenbar ? t('greenbar_ver_ledger') : t('verdict_ledger')}
                    </div>
                    <div className="flex flex-col gap-3.5 mt-3">
                      {eraVerdicts.map(v => (
                        <div key={v.patchId}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[13px] font-bold" style={{ fontFamily: 'var(--pk-font-display)' }}>
                              {loc(v.patchName)}
                            </span>
                            <span className="font-mono text-[10px] whitespace-nowrap" style={{ color: STAMP_RED }}>
                              {t('verdict_penalty_pts', { pts: v.penaltyPoints })}
                            </span>
                          </div>
                          <div className="flex flex-col gap-1 mt-1.5">
                            {Object.entries(v.modifiers).map(([k, val]) => {
                              const cfg = getMetricConfig(k)
                              return (
                                <div key={k} className="flex justify-between font-mono text-[12px]">
                                  <span style={{ color: dp.muted }}>{cfg ? loc(cfg.label) : k.replace(/_/g, ' ')}</span>
                                  <span
                                    className="font-bold"
                                    style={{
                                      // Dark-surface eras (currently Gilded only) use their own
                                      // gold/red polarity — positive=gold (dp.label), matching
                                      // DilemmaModal's frameless-medium convention. ACA (modern)
                                      // is light-surface but still frameless and reveal-screen
                                      // uses var(--pk-accent) (blue) for positive there, so mirror
                                      // that instead of falling through to red-for-positive. Every
                                      // other (framed / desktop) medium keeps the original
                                      // red-for-positive/muted-for-negative rule unchanged.
                                      color: isDarkHex(theme.surface)
                                        ? (val > 0 ? dp.label : STAMP_RED)
                                        : kind === 'modern'
                                          ? (val > 0 ? 'var(--pk-accent)' : STAMP_RED)
                                          : (val > 0 ? STAMP_RED : dp.muted),
                                    }}
                                  >
                                    {val > 0 ? `+${val}` : val}
                                  </span>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Punch-card decoration — greenbar only, purely decorative
                    (handoff 1655). patchId is derived from the era's own
                    final resolved verdict (`finalVerdict`, same source as
                    `caseNoId` above) — NEVER the mock's fabricated literal
                    (Design Decision 3). The bar row is a fixed alternating
                    texture, not real per-patch encoding. */}
                {isGreenbar && finalVerdict && (
                  <div style={{ border: '2px solid #1e2a1c', background: '#f4f8ee', padding: '10px 12px' }}>
                    <div
                      className="font-mono text-[10px] uppercase"
                      style={{ letterSpacing: '.2em', color: '#1e2a1c' }}
                    >
                      {t('greenbar_ver_punch_card', { patchId: finalVerdict.patchId })}
                    </div>
                    <div aria-hidden className="flex gap-1 mt-2">
                      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
                        <div
                          key={i}
                          style={{
                            width: 6,
                            height: 18,
                            background: i % 2 === 0 ? '#1e2a1c' : 'transparent',
                            border: '1px solid #1e2a1c',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── Standings — the analysts' dossier table ─────────────────── */}
            <div
              className="pk-surface pk-surface-sheet p-6 sm:p-7 mb-8"
              style={isDesktop ? { ...desktopSheetBase } : { ...sheetBase, transform: 'rotate(.4deg)' }}
            >
              <SheetLabel paper={dp}>{t('verdict_standings')}</SheetLabel>
              <div className="flex flex-col gap-4 mt-4">
                {sortedPlayers.map((player, i) => (
                  <div key={player.id} className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-mono text-xs w-6" style={{ color: dp.muted }}>{RANK_LABELS[i]}</span>
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: player.color, boxShadow: `0 0 6px ${player.color}` }}
                    />
                    <span className="font-mono text-sm flex-1 min-w-0 truncate" style={{ color: dp.ink }}>
                      {player.name}
                    </span>
                    {/* Bar + terms: their own full-width line on phones, inline from sm: up */}
                    <div className="basis-full order-last flex items-center gap-3 sm:basis-0 sm:flex-1 sm:order-none">
                      <div
                        className="flex-1 h-2 rounded-full overflow-hidden"
                        style={{ background: 'rgba(0,0,0,.14)', border: `1px solid ${dp.dashed}` }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${maxScore > 0 ? (Math.max(0, player.score) / maxScore) * 100 : 0}%`,
                            backgroundColor: player.color,
                          }}
                        />
                      </div>
                      <span className="font-mono text-xs whitespace-nowrap" style={{ color: dp.label }}>
                        {Object.keys(player.termStates).length} {t('glossary_terms_collected')}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                      {player.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── How Other Nations Chose (last resolved dilemma's panel) ─── */}
            {worldComparison && (
              <div className="mb-8">
                <div
                  className="pk-section-head font-mono text-[11px] uppercase mb-3"
                  style={{ letterSpacing: '.28em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  ◈ {t('verdict_world')}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  {worldComparison.entries.map((entry, i) => (
                    <div
                      key={i}
                      className="pk-surface pk-surface-sheet flex-1 p-4"
                      style={
                        isDesktop
                          ? { ...desktopSheetBase }
                          : { ...sheetBase, transform: `rotate(${i % 2 === 0 ? -0.5 : 0.6}deg)` }
                      }
                    >
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="font-bold text-[15px]" style={{ fontFamily: 'var(--pk-font-display)' }}>
                          {entry.country_flag} {loc(entry.country_name)}
                        </span>
                        <span className="font-mono text-[10px]" style={{ color: dp.label }}>{entry.years}</span>
                      </div>
                      <div className="text-xs mt-1.5" style={{ lineHeight: 1.55, color: dp.muted }}>
                        {loc(entry.outcome_summary)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Close File · Advance ────────────────────────────────────── */}
            {isDesktop ? (
              <button
                onClick={() => dispatch({ type: 'NEXT_ERA' })}
                className="pk-btn-primary w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-85"
              >
                {isLastEra
                  ? t('game_over_title')
                  : t('desktop_ver_advance', {
                      era: eraList[state.currentEraIndex + 1] ? loc(eraList[state.currentEraIndex + 1].name) : t('next_era'),
                    })}
              </button>
            ) : isNewsprint ? (
              // Outline CTA (mock e1-ver :1203): transparent bg + red text/border.
              // Rendered WITHOUT pk-btn-primary so the `.pk-m-newsprint .pk-btn-primary`
              // red-plate rule (mediums.css) can't force the filled plate here —
              // mirrors the ink/File-The-Story escape hatch used on the reveal screen.
              <button
                onClick={() => dispatch({ type: 'NEXT_ERA' })}
                className="w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-85"
                style={{
                  background: 'transparent',
                  color: STAMP_RED,
                  border: `1px solid ${STAMP_RED}`,
                  letterSpacing: '.22em',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                {isLastEra
                  ? t('game_over_title')
                  : t('newsprint_ver_advance', {
                      era: eraList[state.currentEraIndex + 1] ? loc(eraList[state.currentEraIndex + 1].name) : t('next_era'),
                    })}
              </button>
            ) : isFederal ? (
              // Outline CTA (mock e2-ver :1428): transparent bg + brown-red
              // text/border. Rendered WITHOUT pk-btn-primary so the
              // `.pk-m-federal .pk-btn-primary` green-plate rule (Task 6,
              // mediums.css) can't force the filled plate here — mirrors the
              // newsprint/RevealScreen ink-plate escape hatch (Task 10).
              <button
                onClick={() => dispatch({ type: 'NEXT_ERA' })}
                className="w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-85"
                style={{
                  background: 'transparent',
                  color: '#8f2c22',
                  border: '1.5px solid #8f2c22',
                  letterSpacing: '.22em',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                {isLastEra
                  ? t('game_over_title')
                  : t('federal_ver_advance', {
                      era: eraList[state.currentEraIndex + 1] ? loc(eraList[state.currentEraIndex + 1].name) : t('next_era'),
                    })}
              </button>
            ) : isGreenbar ? (
              // Outline CTA (handoff 1665): transparent bg + red text/border.
              // Rendered WITHOUT pk-btn-primary so the `.pk-m-greenbar .pk-btn-primary`
              // green-plate rule (Task 6, mediums.css) can't force the filled
              // plate here — mirrors the newsprint/federal outline escape hatch.
              <button
                onClick={() => dispatch({ type: 'NEXT_ERA' })}
                className="w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-85"
                style={{
                  background: 'transparent',
                  color: '#a83232',
                  border: '2px solid #a83232',
                  letterSpacing: '.22em',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                {isLastEra
                  ? t('game_over_title')
                  : t('greenbar_ver_advance', {
                      era: eraList[state.currentEraIndex + 1] ? loc(eraList[state.currentEraIndex + 1].name) : t('next_era'),
                    })}
              </button>
            ) : isEngraving ? (
              // Outline CTA (handoff e0-ver, source.decoded.html line 976):
              // transparent bg + amber text, `#7a5a1f` border — a deliberately
              // darker/muted period-ink shade, not the `--pk-accent2` token
              // (`#c9a45f`), so rendered as a literal hex. Rendered WITHOUT
              // pk-btn-primary so the `.pk-m-engraving .pk-btn-primary`
              // filled-plate rule can't force the filled plate here — mirrors
              // the newsprint/federal/greenbar outline escape hatch.
              <button
                onClick={() => dispatch({ type: 'NEXT_ERA' })}
                className="w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-85"
                style={{
                  background: 'transparent',
                  color: 'var(--pk-accent)',
                  border: '1px solid #7a5a1f',
                  letterSpacing: '.24em',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                {t('verdict_close_file')} · {isLastEra ? t('game_over_title') : t('next_era')} →
              </button>
            ) : (
              <button
                onClick={() => dispatch({ type: 'NEXT_ERA' })}
                className="pk-btn-primary w-full font-mono font-bold text-[13px] uppercase py-4 transition-opacity hover:opacity-85"
                style={{
                  background: 'var(--pk-accent)',
                  color: 'var(--pk-bg)',
                  letterSpacing: '.24em',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                {t('verdict_close_file')} · {isLastEra ? t('game_over_title') : t('next_era')} →
              </button>
            )}
          </div>
          </MediumChrome>
        </ReelFrame>
      </div>
    </Layout>
  )
}

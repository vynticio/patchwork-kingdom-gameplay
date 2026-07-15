import { useState } from 'react'
import type { CSSProperties } from 'react'
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import type { PartyId } from '../types'
import { getDilemmaImagePath, hideImageContainerOnError } from '../utils/assetPaths'
import { ReelFrame, FilmGrain, MediumChrome } from './cinematic'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useMediumChromeInfo } from '../hooks/useMediumChromeInfo'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'

/** Muted variants of the era ink for borders / secondary copy. */
const inkMix = (pct: number) => `color-mix(in srgb, var(--pk-ink) ${pct}%, transparent)`

export function PartyPick() {
  const { state, currentEra, currentDilemma, currentVoter, dispatch, t, loc } = useGame()
  const [selected, setSelected] = useState<PartyId | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!currentVoter || !currentDilemma) return null

  const theme = ERA_THEMES[currentEra.id as EraId] ?? ERA_THEMES.E_GILDED
  const selectedParty = parties.find(p => p.id === selected) ?? null
  // The four bespoke chrome components each reserve their own top clearance below
  // the reel bar internally. Only the frameless mediums (engraving/modern), which
  // render this content directly with no chrome wrapper, still need this screen's
  // own padding to clear the reel bar. See Dashboard.tsx for the same pattern.
  const { kind, isFramelessMedium, rootHeightClass: hookRootHeightClass, reelHeightClass } = useMediumChromeInfo(currentEra.id)
  const isDesktop = kind === 'desktop'
  // PartyPick renders standalone — it is NOT wrapped in <Layout> (unlike Dashboard/
  // ScoreBoard/GameOver). The shared hook's framed-medium rootHeightClass
  // ('flex-1 min-h-0 flex flex-col') assumes an ambient flex parent with a bounded
  // height — Layout's <main> — to anchor to; without one the root collapses to 0
  // height and the whole screen renders invisibly (pre-existing bug, not introduced
  // here — see commit a2350ba, which applied this hook to PartyPick/PartyVote/
  // PartyDeduction/DilemmaModal without any of them having a <Layout> ancestor).
  // Adding <Layout> here would pull in its header bar for every era, violating the
  // "non-desktop path unchanged" constraint, so instead: only for the desktop
  // medium, give the root its own explicit viewport height instead of relying on an
  // ambient flex ancestor. Frameless mediums are untouched (min-h-screen is already
  // self-sufficient); non-desktop framed mediums (newsprint/federal/greenbar) keep
  // the hook's value as-is — out of this task's scope.
  const rootHeightClass = isDesktop ? 'h-[100dvh] flex flex-col overflow-hidden' : hookRootHeightClass

  // ── Pass-device scrim — film-dark interstitial between hot-seat players ──
  if (state.showPassScreen) {
    return (
      <div
        dir={dir}
        // overflow-y-auto (not overflow-hidden) + overscroll-contain: a long player
        // name or a zoomed-in viewport can still exceed the screen height, so this
        // scrim must scroll in place rather than silently clipping its content.
        className="fixed inset-0 z-10 overflow-y-auto overscroll-contain"
        style={{ backgroundColor: 'rgba(6, 4, 2, 0.96)', backdropFilter: 'blur(2px)' }}
      >
        <FilmGrain />
        {isDesktop ? (
          <div className="relative min-h-full flex flex-col items-center justify-center px-4 py-8">
            <div
              className="w-full font-mono"
              style={{ maxWidth: 440, background: '#c3c3c3', borderWidth: 2, borderStyle: 'solid', borderColor: '#dfdfdf #404040 #404040 #dfdfdf' }}
            >
              <div
                className="flex items-center px-2 text-[12px]"
                style={{ height: 26, background: 'linear-gradient(90deg,#000080,#1084d0)', color: '#fff' }}
              >
                Patchwork Kingdom — Pass The Device
              </div>
              <div className="flex flex-col items-center px-6 py-8">
                <div className="text-[11px] uppercase mb-3" style={{ letterSpacing: '.2em', color: '#404040' }}>
                  {t('pass_device_to')}
                </div>
                <div
                  className="mb-6 flex items-center gap-2"
                  style={{ fontSize: 22, fontWeight: 700, color: '#000' }}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-[10px] h-[10px] rounded-full"
                    style={{ background: currentVoter.color }}
                  />
                  {currentVoter.name}
                </div>
                <button
                  onClick={() => dispatch({ type: 'PASS_CONFIRMED' })}
                  className="font-mono font-bold text-[13px] px-8 py-2.5"
                  style={{
                    background: '#c3c3c3',
                    color: '#000',
                    borderWidth: 2,
                    borderStyle: 'solid',
                    borderColor: '#fff #404040 #404040 #fff',
                    borderInlineStartColor: currentVoter.color,
                    borderInlineStartWidth: 4,
                  }}
                >
                  {t('pass_ready')}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative min-h-full flex flex-col items-center justify-center px-4 py-8">
            <div
              className="font-mono text-[11px] uppercase mb-4"
              style={{ letterSpacing: '.42em', color: '#c9a45f' }}
            >
              {t('pass_device_to')}
            </div>
            <div
              className="mb-8 animate-pk-up"
              style={{ fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: 'clamp(30px, 7vw, 46px)', color: currentVoter.color, textShadow: `0 0 34px ${currentVoter.color}55` }}
            >
              {currentVoter.name}
            </div>
            <button
              onClick={() => dispatch({ type: 'PASS_CONFIRMED' })}
              className="font-mono font-bold text-[13px] uppercase px-9 py-3.5"
              style={{ background: '#f0b23c', color: '#1a1206', letterSpacing: '.22em' }}
            >
              {t('pass_ready')}
            </button>
          </div>
        )}
      </div>
    )
  }

  // ── Party selection screen ────────────────────────────────────────────────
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
        meta={t('party_pick_meta', { year: currentDilemma.year })}
        accentColor={theme.accent2 ?? theme.accent}
        className={reelHeightClass}
      >
        <MediumChrome
          kind={kind}
          caption={t('party_pick_meta', { year: currentDilemma.year })}
          title={loc(currentDilemma.topic)}
          desktop={isDesktop ? { title: t('desktop_party_title', { year: currentDilemma.year }) } : undefined}
        >
        <div className={`relative max-w-4xl mx-auto px-4 ${isFramelessMedium ? 'pt-14' : 'pt-0'} pb-28 sm:px-6`}>
          {isDesktop ? (
            <>
              {/* Wizard header: navy "?" badge + headline + player subtitle */}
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
                    style={{ fontSize: 20, lineHeight: 1.2, color: 'var(--pk-ink)' }}
                  >
                    {t('desktop_party_headline')}
                  </div>
                  <div
                    className="text-[12px] mt-1"
                    style={{ color: inkMix(65) }}
                  >
                    {t('desktop_party_subtitle', { player: currentVoter.name })}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Dilemma scene band */}
              <div
                className="mb-5 overflow-hidden aspect-[21/9]"
                style={{ border: `1px solid ${inkMix(20)}`, borderRadius: 'var(--pk-radius, 0px)' }}
              >
                <img
                  src={getDilemmaImagePath(currentDilemma.id)}
                  alt=""
                  className="w-full h-full object-cover animate-pk-ken"
                  onError={hideImageContainerOnError}
                />
              </div>

              {/* Header: eyebrow + headline + now-choosing chip */}
              <div
                className="pk-section-head font-mono text-[11px] uppercase"
                style={{ letterSpacing: '.42em', color: 'var(--pk-accent2, var(--pk-accent))' }}
              >
                {t('party_pick_eyebrow')}
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 mt-2">
                <h1
                  className="font-bold m-0"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontSize: 'clamp(26px, 5vw, 40px)',
                    lineHeight: 1.05,
                    color: 'var(--pk-ink)',
                    maxWidth: '22ch',
                  }}
                >
                  {t('party_pick_headline')}
                </h1>
                <div
                  className="px-4 py-2.5 text-end"
                  style={{ border: '1px solid var(--pk-accent)', borderRadius: 'var(--pk-radius, 0px)' }}
                >
                  <div
                    className="font-mono text-[10px] uppercase"
                    style={{ letterSpacing: '.2em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                  >
                    {t('party_pick_now_choosing')}
                  </div>
                  <div className="flex items-center gap-2 mt-1 justify-end">
                    <span
                      className="inline-block w-[9px] h-[9px] rounded-full"
                      style={{ background: currentVoter.color, boxShadow: `0 0 10px ${currentVoter.color}` }}
                    />
                    <span style={{ fontFamily: 'var(--pk-font-display)', fontSize: 18, color: 'var(--pk-ink)' }}>
                      {currentVoter.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Intro line naming the featured dilemma */}
              <p
                className="text-[13px] leading-relaxed max-w-3xl"
                style={{ color: inkMix(65), margin: '16px 0 22px' }}
              >
                {t('party_pick_intro', { dilemma: loc(currentDilemma.topic), year: currentDilemma.year })}
              </p>
            </>
          )}

          {/* Party selection: desktop radio-list vs. 2×2 card grid */}
          {isDesktop ? (
            <div
              style={{ background: '#fff', border: '2px solid', borderColor: '#808080 #fff #fff #808080', padding: 10 }}
              className="mb-6"
            >
              {parties.map(p => {
                const isSelected = selected === p.id
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p.id)}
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
                    {p.svg ? (
                      <img
                        src={p.svg}
                        alt=""
                        className="w-6 h-6 flex-shrink-0"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                    ) : (
                      <span className="text-[20px] leading-none flex-shrink-0">{p.icon}</span>
                    )}
                    <div className="min-w-0">
                      <div style={{ fontSize: 14 }}>
                        <span className="font-bold">{loc(p.name)}</span>
                        {' — '}
                        <span style={{ color: isSelected ? '#cddcf5' : '#666' }}>{loc(p.subLabel)}</span>
                      </div>
                      <div
                        className="text-[11px] mt-0.5"
                        style={{ color: isSelected ? '#fff' : '#666' }}
                      >
                        {loc(p.interestHint)}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {parties.map(p => {
                const isSelected = selected === p.id
                const cardStyle: CSSProperties = isSelected
                  ? {
                      border: `1px solid ${p.color}`,
                      background: `linear-gradient(160deg, ${p.color}1f, var(--pk-surface))`,
                      boxShadow: `0 0 30px -8px ${p.color}80`,
                      borderRadius: 'var(--pk-radius, 0px)',
                    }
                  : {
                      border: `1px solid ${inkMix(18)}`,
                      background: 'var(--pk-surface)',
                      borderRadius: 'var(--pk-radius, 0px)',
                    }
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p.id)}
                    className="pk-surface relative text-start p-5 transition-all duration-150"
                    style={cardStyle}
                    aria-pressed={isSelected}
                  >
                    {isSelected && (
                      <span
                        className="absolute top-3 end-3.5 font-mono text-[9px] uppercase px-2 py-0.5"
                        style={{ letterSpacing: '.14em', background: p.color, color: 'var(--pk-bg)' }}
                      >
                        {t('party_pick_selected')}
                      </span>
                    )}
                    <div className="flex items-center gap-3">
                      {p.svg ? (
                        <img
                          src={p.svg}
                          alt=""
                          className="w-10 h-10"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                        />
                      ) : (
                        <span className="text-[28px] leading-none">{p.icon}</span>
                      )}
                      <div>
                        <div
                          className="font-bold"
                          style={{ fontFamily: 'var(--pk-font-display)', fontSize: 19, color: 'var(--pk-ink)' }}
                        >
                          {loc(p.name)}
                        </div>
                        <div
                          className="font-mono text-[10px] uppercase mt-0.5"
                          style={{ letterSpacing: '.14em', color: p.color }}
                        >
                          {loc(p.subLabel)}
                        </div>
                      </div>
                    </div>
                    <div
                      className="text-xs leading-relaxed"
                      style={{ color: inkMix(isSelected ? 80 : 65), margin: '12px 0' }}
                    >
                      {loc(p.description)}
                    </div>
                    <div
                      className="pk-rule font-mono text-[11px] pt-2.5"
                      style={{ borderTop: `1px solid ${inkMix(16)}`, color: inkMix(55) }}
                    >
                      {t('party_pick_on_dilemma')}{' '}
                      <span style={{ color: isSelected ? 'var(--pk-ink)' : inkMix(80) }}>{loc(p.interestHint)}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {/* Info strip (desktop only) — carries the context that party_pick_footer_note
              gives on other mediums, since the desktop footer drops that text span. */}
          {isDesktop && (
            <div
              className="mb-6 text-[12px]"
              style={{ background: '#ffffe1', border: '1px solid #808080', padding: '9px 12px', color: '#404040' }}
            >
              {t('desktop_party_info', { year: currentDilemma.year })}
            </div>
          )}

          {/* Footer: note + Represent CTA (non-desktop) / Back + Next (desktop) */}
          {isDesktop ? (
            <div className="pk-rule flex items-center gap-3 pt-4" style={{ borderTop: `1px solid ${inkMix(16)}` }}>
              <button
                disabled
                className="font-mono font-bold text-[13px] px-6 py-2.5"
                style={{
                  background: '#c3c3c3',
                  color: '#000',
                  borderWidth: 2,
                  borderStyle: 'solid',
                  borderColor: '#fff #404040 #404040 #fff',
                  opacity: 0.4,
                  cursor: 'not-allowed',
                }}
              >
                {t('desktop_back')}
              </button>
              <button
                onClick={() => selected && dispatch({ type: 'SELECT_PARTY_FOR_DILEMMA', playerId: currentVoter.id, partyId: selected })}
                disabled={!selected}
                className="ms-auto font-mono font-bold text-[13px] px-6 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                style={{
                  background: '#c3c3c3',
                  color: '#000',
                  borderWidth: 2,
                  borderStyle: 'solid',
                  borderColor: '#fff #404040 #404040 #fff',
                }}
              >
                {selectedParty
                  ? t('desktop_party_next', { party: loc(selectedParty.name) })
                  : t('desktop_party_next_empty')}
              </button>
            </div>
          ) : (
            <div
              className="pk-rule flex flex-wrap items-center gap-4 pt-4"
              style={{ borderTop: `1px solid ${inkMix(16)}` }}
            >
              <span className="text-[11px]" style={{ color: inkMix(55) }}>
                {t('party_pick_footer_note', { year: currentDilemma.year })}
              </span>
              <button
                onClick={() => selected && dispatch({ type: 'SELECT_PARTY_FOR_DILEMMA', playerId: currentVoter.id, partyId: selected })}
                disabled={!selected}
                className="pk-btn-primary ms-auto font-mono font-bold text-[13px] uppercase px-8 py-3.5 disabled:opacity-30 transition-opacity"
                style={{
                  background: 'var(--pk-accent)',
                  color: 'var(--pk-bg)',
                  letterSpacing: '.22em',
                  borderRadius: 'var(--pk-radius, 0px)',
                }}
              >
                {selectedParty
                  ? t('party_pick_represent', { party: loc(selectedParty.name) })
                  : t('party_pick_confirm')}
              </button>
            </div>
          )}
        </div>
        </MediumChrome>
      </ReelFrame>
    </div>
  )
}

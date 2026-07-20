import { useState } from 'react'
import type { CSSProperties } from 'react'
import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'
import type { PartyId } from '../types'
import { getDilemmaImagePath, hideImageContainerOnError } from '../utils/assetPaths'
import { ReelFrame, FilmGrain, MediumChrome } from './cinematic'
import { DesktopRadioList } from './cinematic/mediums'
import { eraThemeVars, eraMediumClass, ERA_THEMES } from '../data/eraThemes'
import { useStandaloneScreenHeight } from '../hooks/useStandaloneScreenHeight'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'

/** Muted variants of the era ink for borders / secondary copy. */
const inkMix = (pct: number) => `color-mix(in srgb, var(--pk-ink) ${pct}%, transparent)`

export function PartyPick() {
  const { state, currentEra, currentDilemma, currentVoter, eraDocket, dispatch, t, loc } = useGame()
  const [selected, setSelected] = useState<PartyId | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!currentVoter || !currentDilemma) return null

  const theme = ERA_THEMES[currentEra.id as EraId] ?? ERA_THEMES.E_GILDED
  const selectedParty = parties.find(p => p.id === selected) ?? null
  // The four bespoke chrome components each reserve their own top clearance below
  // the reel bar internally. Only the frameless mediums (engraving/modern), which
  // render this content directly with no chrome wrapper, still need this screen's
  // own padding to clear the reel bar. See Dashboard.tsx for the same pattern.
  const { kind, isFramelessMedium, rootHeightClass, reelHeightClass } = useStandaloneScreenHeight(currentEra.id)
  const isDesktop = kind === 'desktop'
  const isNewsprint = kind === 'newsprint'
  const isFederal = kind === 'federal'
  const isGreenbar = kind === 'greenbar'

  // File number for the newsprint "File №N" masthead line: 1-based position of
  // the current dilemma within the era docket (docket key === dilemma id). Falls
  // back to a no-№ file line when the current dilemma isn't found in the docket.
  const fileIdx = eraDocket.findIndex(e => e.key === currentDilemma.id)
  const newsprintFileLine =
    fileIdx >= 0
      ? t('newsprint_file_line', {
          n: fileIdx + 1,
          year: currentDilemma.year,
          topic: loc(currentDilemma.topic),
        })
      : t('newsprint_file_line_no_n', {
          year: currentDilemma.year,
          topic: loc(currentDilemma.topic),
        })

  // Federal FORM PWK-4 header's "ASSIGNING:" line bolds just the player's name
  // inside a translated sentence (word order differs EN/HE) — found via the
  // already-resolved string rather than an assumed position, so one i18n key
  // serves both languages without a second "label only" key. lastIndexOf (not
  // indexOf): both en/he templates place {name} at the end of the string, and
  // a name that happens to be a substring of the label text ("SIGN" inside
  // "ASSIGNING:") would otherwise match the label instead of the real name.
  const federalAssigningLine = t('federal_party_assigning', { name: currentVoter.name })
  const federalAssigningNameStart = federalAssigningLine.lastIndexOf(currentVoter.name)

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
        hideBar={isDesktop}
      >
        <MediumChrome
          kind={kind}
          caption={t('party_pick_meta', { year: currentDilemma.year })}
          title={loc(currentDilemma.topic)}
          desktop={isDesktop ? { title: t('desktop_party_title', { year: currentDilemma.year }) } : undefined}
          newsprint={isNewsprint ? {
            variant: 'desk',
            kicker: t('newsprint_party_kicker'),
            headline: t('newsprint_party_headline'),
            fileLine: newsprintFileLine,
          } : undefined}
          federal={isFederal ? { variant: 'plain' } : undefined}
          greenbar={isGreenbar ? {
            variant: 'report',
            title: t('greenbar_party_title'),
            runLine: t('greenbar_party_run_line', { name: currentVoter.name }),
          } : undefined}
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
          ) : isNewsprint ? (
            /* Newsprint: the desk masthead already carries kicker/headline/file
               line, so skip the 21:9 hero + eyebrow/h1/now-choosing header;
               render just the intro paragraph beside a "Now Choosing" box. */
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p
                className="text-[13px] max-w-[760px] m-0"
                style={{ lineHeight: 1.7, color: 'var(--pk-ink)' }}
              >
                {t('party_pick_intro', { dilemma: loc(currentDilemma.topic), year: currentDilemma.year })}
              </p>
              <div
                className="text-center"
                style={{ border: '2px solid var(--pk-ink)', padding: '8px 14px' }}
              >
                <div
                  className="font-mono text-[9px] uppercase"
                  style={{ letterSpacing: '.16em', color: 'var(--pk-accent)' }}
                >
                  {t('party_pick_now_choosing')}
                </div>
                <div className="flex items-center gap-2 mt-1 justify-center">
                  <span
                    className="inline-block w-[9px] h-[9px] rounded-full"
                    style={{ background: currentVoter.color }}
                  />
                  <span style={{ fontFamily: 'var(--pk-font-display)', fontWeight: 800, fontSize: 18, color: 'var(--pk-ink)' }}>
                    {currentVoter.name}
                  </span>
                </div>
              </div>
            </div>
          ) : isFederal ? (
            /* Federal: no seal/tab chrome on this screen (Design Decision 1) —
               the in-body "FORM PWK-4" header box carries all identifying copy.
               Hero image is dropped, same posture as newsprint above. */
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
                    {t('federal_party_form')}
                  </div>
                  <div style={{ fontFamily: 'var(--pk-font-display)', fontWeight: 900, fontSize: 24, color: 'var(--pk-ink)' }}>
                    {t('federal_party_headline')}
                  </div>
                </div>
                <div
                  className="font-mono text-end"
                  style={{ fontSize: 10, letterSpacing: '.14em', color: '#5a5040' }}
                >
                  <div>{t('federal_party_file_line', { n: fileIdx + 1, year: currentDilemma.year })}</div>
                  <div>
                    {federalAssigningNameStart === -1 ? (
                      federalAssigningLine
                    ) : (
                      <>
                        {federalAssigningLine.slice(0, federalAssigningNameStart)}
                        <b style={{ color: 'var(--pk-ink)' }}>{currentVoter.name}</b>
                        {federalAssigningLine.slice(federalAssigningNameStart + currentVoter.name.length)}
                      </>
                    )}
                  </div>
                </div>
              </div>
              <p
                className="text-[13px] leading-relaxed max-w-3xl"
                style={{ lineHeight: 1.7, color: 'var(--pk-ink)', margin: '0 0 22px' }}
              >
                {t('party_pick_intro', { dilemma: loc(currentDilemma.topic), year: currentDilemma.year })}
              </p>
            </>
          ) : isGreenbar ? (
            /* Greenbar: the chrome's boxed title already carries the report
               label ("Choose Your Party"), so drop the 21:9 hero + eyebrow/h1
               (same posture as newsprint/federal above) and render just the
               two >> prefixed operator-instruction lines the mock shows below
               the boxed title (handoff 1551-1552). */
            <div className="font-mono mb-6" style={{ fontSize: 12.5, lineHeight: 1.6, color: '#2f7d32' }}>
              <div>{t('greenbar_party_instructions_1', { n: fileIdx + 1, topic: loc(currentDilemma.topic) })}</div>
              <div>{t('greenbar_party_instructions_2', { year: currentDilemma.year })}</div>
            </div>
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
            <DesktopRadioList
              className="mb-6"
              items={parties}
              getKey={p => p.id}
              isSelected={p => selected === p.id}
              onSelect={p => setSelected(p.id)}
              renderRow={(p, isSelected) => (
                <>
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
                </>
              )}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {parties.map((p, i) => {
                const isSelected = selected === p.id
                // On newsprint the .pk-m-newsprint .pk-surface !important rules own
                // background + border, so selection can't ride inline border/bg here.
                // Express it via outline (uncontested) + a child red-tint overlay
                // below; the ink card border comes from CSS. Design Decision 11:
                // selected = accent-red, party colour stays on the icon/sub-label.
                //
                // Federal is the same escape hatch (pk-surface's background/border
                // are !important-owned by mediums.css:302 too) but its own branch,
                // not shared with newsprint: unselected cards set no inline style at
                // all (bare pk-surface CSS already supplies the buff/ink look "for
                // free"); selected uses a green outline instead of newsprint's red.
                //
                // Greenbar is the same escape hatch again (pk-surface's background/
                // border are !important-owned by mediums.css:370 too): unselected
                // cards set no inline style (bare pk-surface CSS supplies the green
                // card "for free"); selected uses an outline in the medium's own
                // accent green plus a solid child-overlay wash (handoff e3-party
                // :1557 `background:#e8f2e0`), same posture as newsprint/federal.
                const cardStyle: CSSProperties = isNewsprint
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
                    className="pk-surface relative isolate text-start p-5 transition-all duration-150"
                    style={cardStyle}
                    aria-pressed={isSelected}
                  >
                    {/* Newsprint 5% red tint (mock :1103) — a child overlay so it
                        doesn't fight the !important pk-surface background rule. */}
                    {isNewsprint && isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'rgba(163,32,44,.05)' }}
                      />
                    )}
                    {/* Federal 8% green tint (mock e2-party :1333) — same child-overlay
                        escape hatch as newsprint above, own branch/colour. */}
                    {isFederal && isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'rgba(46,93,58,.08)' }}
                      />
                    )}
                    {/* Greenbar solid selected-card wash (mock e3-party :1557
                        `background:#e8f2e0`) — same child-overlay escape hatch as
                        newsprint/federal above, own branch/colour; opaque (not a
                        tint) since the mock's selected card uses a distinct solid
                        paper tone rather than a translucent wash. */}
                    {isGreenbar && isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        // Unlike newsprint/federal's translucent tints (which read fine
                        // painted above in-flow content because they're low-alpha), this
                        // wash is an OPAQUE solid fill (mock's own #e8f2e0, nearly the
                        // same paper tone as the base #edf3e6 card) — without a negative
                        // z-index it would paint over and fully hide the icon/name/
                        // description. `zIndex: -1` alone isn't enough here: the parent
                        // button has `position: relative` but no z-index of its own, so it
                        // doesn't establish a stacking context, and a negative z-index on
                        // this span would escape the button entirely and paint behind
                        // sibling cards instead. The button also carries `isolate`
                        // (`isolation: isolate`) so it IS its own stacking context — that's
                        // what keeps this span behind the button's static children while
                        // staying above the button's own pk-surface background.
                        style={{ background: '#e8f2e0', zIndex: -1 }}
                      />
                    )}
                    {isSelected && !isFederal && !isGreenbar && (
                      <span
                        className="absolute top-3 end-3.5 font-mono text-[9px] uppercase px-2 py-0.5"
                        style={{
                          letterSpacing: '.14em',
                          background: isNewsprint ? '#a3202c' : p.color,
                          color: isNewsprint ? '#f2e9d3' : 'var(--pk-bg)',
                        }}
                      >
                        {t('party_pick_selected')}
                      </span>
                    )}
                    {/* Federal "FILED ✓" chip (mock e2-party :1333) — outlined, not
                        filled, and rotated, unlike the shared filled chip above. */}
                    {isFederal && isSelected && (
                      <span
                        className="absolute top-3 end-3.5 font-mono text-[9px] uppercase px-2 py-0.5"
                        style={{
                          letterSpacing: '.12em',
                          color: 'var(--pk-accent)',
                          border: '2px solid var(--pk-accent)',
                          transform: 'rotate(-4deg)',
                        }}
                      >
                        {t('federal_party_filed')}
                      </span>
                    )}
                    {/* Greenbar "◄ SELECTED" chip (mock e3-party :1557) — flat, no
                        rotation (unlike federal's rotated "FILED ✓" chip above),
                        VT323 green ink, matching the mock's own inline chip exactly. */}
                    {isGreenbar && isSelected && (
                      <span
                        className="absolute top-3 end-3.5"
                        style={{ fontFamily: 'var(--pk-font-display)', fontSize: 16, color: '#2f7d32' }}
                      >
                        {t('greenbar_party_selected')}
                      </span>
                    )}
                    <div className="flex items-center gap-3">
                      {/* Federal checkbox affordance (mock e2-party :1331-1334) —
                          decorative; the real selection state lives in `selected`. */}
                      {isFederal && (
                        <span
                          aria-hidden="true"
                          className="flex-shrink-0 flex items-center justify-center font-bold"
                          style={{
                            width: 20,
                            height: 20,
                            border: `2px solid ${isSelected ? 'var(--pk-accent)' : 'var(--pk-ink)'}`,
                            background: isSelected ? 'var(--pk-accent)' : 'transparent',
                            color: 'var(--pk-bg)',
                            fontSize: 13,
                            lineHeight: '16px',
                          }}
                        >
                          {isSelected ? '✓' : ''}
                        </span>
                      )}
                      {/* Greenbar "[N]" bracket-numeral prefix (mock e3-party
                          :1554-1557) — decorative, 1-based card position; the real
                          selection state still lives in `selected`, not this label. */}
                      {isGreenbar && (
                        <span
                          aria-hidden="true"
                          style={{ fontFamily: 'var(--pk-font-display)', fontSize: 22, color: isSelected ? '#2f7d32' : 'var(--pk-ink)' }}
                        >
                          [{i + 1}]
                        </span>
                      )}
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
                      style={{
                        borderTop: `1px solid ${inkMix(16)}`,
                        // Greenbar restyles this EXISTING, already-safe line (label +
                        // p.interestHint — never party_positions) in the mock's green
                        // ink voice (handoff e3-party :1554-1557 `POSITION >` chip
                        // colour, #2f7d32); no new i18n key, no new data source, only
                        // colour changes here and on the span below.
                        color: isGreenbar ? (isSelected ? '#2f7d32' : '#3a463a') : isNewsprint ? '#a3202c' : inkMix(55),
                      }}
                    >
                      {t('party_pick_on_dilemma')}{' '}
                      <span
                        style={{
                          color: isGreenbar
                            ? isSelected ? '#2f7d32' : '#3a463a'
                            : isNewsprint ? 'var(--pk-ink)' : isFederal ? '#8f2c22' : isSelected ? 'var(--pk-ink)' : inkMix(80),
                          fontWeight: isNewsprint || isFederal ? 700 : undefined,
                        }}
                      >
                        {loc(p.interestHint)}
                      </span>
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
                className="pk-btn-primary font-mono font-bold text-[13px] px-6 py-2.5"
                style={{
                  opacity: 0.4,
                  cursor: 'not-allowed',
                }}
              >
                {t('desktop_back')}
              </button>
              <button
                onClick={() => selected && dispatch({ type: 'SELECT_PARTY_FOR_DILEMMA', playerId: currentVoter.id, partyId: selected })}
                disabled={!selected}
                className="pk-btn-primary ms-auto font-mono font-bold text-[13px] px-6 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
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
                {isFederal
                  ? t('federal_party_footer', { year: currentDilemma.year })
                  : isNewsprint
                  ? t('newsprint_party_footer', { year: currentDilemma.year })
                  : isGreenbar
                  ? t('greenbar_party_footer', { year: currentDilemma.year })
                  : t('party_pick_footer_note', { year: currentDilemma.year })}
              </span>
              <button
                onClick={() => selected && dispatch({ type: 'SELECT_PARTY_FOR_DILEMMA', playerId: currentVoter.id, partyId: selected })}
                disabled={!selected}
                className="pk-btn-primary ms-auto font-mono font-bold text-[13px] uppercase px-8 py-3.5 disabled:opacity-30 transition-opacity"
                // On newsprint/federal/greenbar the plate background/colour come
                // from the .pk-m-newsprint/.pk-m-federal/.pk-m-greenbar
                // .pk-btn-primary rules in mediums.css — setting them inline here
                // would be dead code against their !important (federal's rule
                // added in Task 6 of e2; greenbar's added in Task 6 of e3, below).
                style={isNewsprint || isFederal || isGreenbar
                  ? { letterSpacing: '.22em', borderRadius: 'var(--pk-radius, 0px)' }
                  : {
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

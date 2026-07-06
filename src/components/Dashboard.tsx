import type { CSSProperties } from 'react'
import { useGame } from '../store/GameContext'
import { WidgetCard } from './widgets/WidgetCard'
import { MetricPanelWithPatches } from './widgets/MetricPanelWithPatches'
import { MetricTrajectoryWidget } from './widgets/MetricTrajectoryWidget'
import { PATCH_DEPENDENCIES } from '../data/patches'
import { Layout } from './Layout'
import { ReelFrame } from './cinematic'
import { eraThemeVars, ERA_THEMES } from '../data/eraThemes'
import type { EraId } from '../data/gameData'
import { toRoman } from '../utils/roman'

/** Section header in the era's accent, prototype "◈ SECTION" treatment. */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="font-mono text-[11px] uppercase mb-3"
      style={{ letterSpacing: '.28em', color: 'var(--pk-accent2, var(--pk-accent))' }}
    >
      ◈ {children}
    </div>
  )
}

export function Dashboard() {
  const { state, currentDilemma, dispatch, actions, t, loc, viewingEra, eraDocket, catalystChainNodes } = useGame()
  const { dashboardWidgets } = state
  const metricWidget = dashboardWidgets.find(w => w.type === 'metric_panel')
  const patchWidgets = dashboardWidgets.filter(w => w.type === 'patch_card')
  // catalyst_card widgets surface as violet signal cards on the Case Board (the
  // fullscreen evidence board opened from the launcher below) — not in this grid.
  const otherWidgets = dashboardWidgets.filter(w =>
    w.type !== 'metric_panel' && w.type !== 'patch_card' && w.type !== 'catalyst_card'
  )
  const isReviewing = state.viewingEraIndex !== null

  // CTA depends on the current event: a catalyst (surveyed at era start) gets a "Continue"
  // button into its gate; a dilemma gets the party-pick / coming-soon CTA.
  const currentEvt = state.currentEraEvents[state.currentEraEventIndex]
  const isDilemmaNext = currentEvt?.kind === 'dilemma'
  const isCatalystNext = currentEvt?.kind === 'catalyst'
  const hasPartyContent = currentDilemma?.party_positions != null

  // Era-medium theming (design handoff "Per-Era Themes") — CSS vars drive every
  // era-varying surface below; widgets read the same vars with dark fallbacks.
  const themeEraId = viewingEra.id
  const themeIdx = state.viewingEraIndex ?? state.currentEraIndex
  const theme = ERA_THEMES[themeEraId as EraId] ?? ERA_THEMES.E_GILDED

  const primaryBtnStyle: CSSProperties = {
    background: 'var(--pk-accent)',
    color: 'var(--pk-bg)',
    borderRadius: 'var(--pk-radius, 0px)',
  }

  return (
    <Layout>
      <div
        style={{
          ...eraThemeVars(themeEraId),
          background: 'var(--pk-bg)',
          color: 'var(--pk-ink)',
          fontFamily: 'var(--pk-font-body)',
        }}
        className="min-h-full"
      >
        <ReelFrame
          reelNumeral={toRoman(themeIdx + 1)}
          meta={`${t('dash_meta_situation', { years: viewingEra.years })} / ${theme.medium.toUpperCase()}`}
          accentColor={theme.accent2 ?? theme.accent}
          className="min-h-full"
        >
          <div className="relative px-4 pt-12 pb-14 sm:px-6">
            {/* ── Screen header: eyebrow + era headline + case status ─────────── */}
            <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
              <div>
                <div
                  className="font-mono text-[11px] uppercase"
                  style={{ letterSpacing: '.42em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  {t('dashboard_title')}
                  {isReviewing && (
                    <span
                      className="ms-3 border px-2 py-0.5 tracking-widest"
                      style={{ borderColor: 'var(--pk-accent)', color: 'var(--pk-accent)' }}
                    >
                      review only
                    </span>
                  )}
                </div>
                <div
                  className="font-bold mt-2"
                  style={{
                    fontFamily: 'var(--pk-font-display)',
                    fontSize: 'clamp(26px, 5vw, 40px)',
                    lineHeight: 1,
                    color: 'var(--pk-ink)',
                  }}
                >
                  {loc(viewingEra.name)}
                </div>
              </div>

              <div
                className="border px-4 py-2 text-end"
                style={{ borderColor: 'var(--pk-accent)', borderRadius: 'var(--pk-radius, 0px)' }}
              >
                <div
                  className="font-mono text-[10px] uppercase"
                  style={{ letterSpacing: '.24em', color: 'var(--pk-accent2, var(--pk-accent))' }}
                >
                  {t('dash_case_status')}
                </div>
                <div
                  className="mt-0.5"
                  style={{ fontFamily: 'var(--pk-font-display)', fontSize: 15, color: 'var(--pk-ink)' }}
                >
                  {state.activePatchIds.length === 0
                    ? t('dashboard_gathering')
                    : `${state.activePatchIds.length} ${t(state.activePatchIds.length === 1 ? 'dashboard_patch_one' : 'dashboard_patch_many')}`}
                </div>
              </div>
            </div>

            {/* ── CTA row ─────────────────────────────────────────────────────── */}
            <div className="flex flex-wrap items-center justify-end gap-3 mb-5">
              {!isReviewing && isCatalystNext && (
                <button
                  onClick={() => dispatch({ type: 'OPEN_CATALYST' })}
                  className="font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-opacity hover:opacity-85"
                  style={primaryBtnStyle}
                >
                  {t('proceed_to_catalyst')} →
                </button>
              )}
              {!isReviewing && isDilemmaNext && (
                hasPartyContent ? (
                  <button
                    onClick={() => dispatch({ type: 'START_PARTY_PICK' })}
                    className="font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-opacity hover:opacity-85"
                    style={primaryBtnStyle}
                  >
                    {t('start_dilemma_cta')} →
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <div
                      className="border px-4 py-2 text-center"
                      style={{ borderColor: 'var(--pk-accent)', borderRadius: 'var(--pk-radius, 0px)' }}
                    >
                      <div className="font-mono text-xs uppercase" style={{ color: 'var(--pk-accent)' }}>
                        {t('coming_soon')}
                      </div>
                      <div className="font-mono text-xs" style={{ color: 'var(--pk-ink)', opacity: 0.65 }}>
                        {t('era_content_pending')}
                      </div>
                    </div>
                    <button
                      onClick={() => dispatch({ type: 'SKIP_GATED_DILEMMA' })}
                      className="border font-mono text-xs px-3 py-2 uppercase transition-colors hover:border-rose-500 hover:text-rose-400"
                      style={{ borderColor: 'var(--pk-ink)', color: 'var(--pk-ink)', opacity: 0.75, borderRadius: 'var(--pk-radius, 0px)' }}
                    >
                      Skip →
                    </button>
                  </div>
                )
              )}
            </div>

            {/* ── Case Docket — the era's dilemma files ───────────────────────── */}
            {!isReviewing && eraDocket.length > 0 && (
              <div className="mb-6">
                <SectionHeading>
                  {t('docket_heading')} — {eraDocket.length}
                </SectionHeading>
                <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                  {eraDocket.map((entry, i) => {
                    const isNext = entry.status === 'next'
                    const isSealed = entry.status === 'sealed'
                    return (
                      <div
                        key={entry.key}
                        className="border px-3.5 py-3"
                        style={{
                          borderRadius: 'var(--pk-radius, 0px)',
                          borderColor: isNext ? 'var(--pk-accent)' : 'var(--pk-ink)',
                          borderStyle: isSealed ? 'dashed' : 'solid',
                          background: 'var(--pk-surface)',
                          opacity: isSealed ? 0.6 : 1,
                          boxShadow: isNext ? '0 0 18px 0 color-mix(in srgb, var(--pk-accent) 35%, transparent)' : undefined,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-[10px]"
                            style={{ letterSpacing: '.18em', color: isNext ? 'var(--pk-accent)' : 'var(--pk-accent2, var(--pk-accent))' }}
                          >
                            {t('docket_file_no', { n: i + 1, year: entry.year })}
                          </span>
                          {isNext && (
                            <span
                              className="font-mono text-[9px] px-1.5 py-0.5"
                              style={{ background: 'var(--pk-accent)', color: 'var(--pk-bg)' }}
                            >
                              {t('docket_next_up')}
                            </span>
                          )}
                          {isSealed && (
                            <span className="font-mono text-[9px]" style={{ color: 'var(--pk-ink)', opacity: 0.55 }}>
                              {t('docket_sealed')}
                            </span>
                          )}
                          {entry.status === 'on_record' && (
                            <span
                              className="font-mono text-[9px] px-1.5 py-0.5 text-white"
                              style={{ background: '#1b6b3a' }}
                            >
                              {t('docket_on_record')}
                            </span>
                          )}
                        </div>
                        <div
                          className="font-bold mt-1.5 leading-snug"
                          style={{ fontFamily: 'var(--pk-font-display)', fontSize: 15, color: 'var(--pk-ink)' }}
                        >
                          {loc(entry.topic)}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* ── Widget masonry — uniform-width cards, natural heights, packed with no
                overlap. One column on phones, more as width allows. Each card is
                break-inside-avoid so it never splits across a column or covers a
                neighbour as widgets are added. ─────────────────────────────────── */}
            <SectionHeading>{t('dash_live_metrics')}</SectionHeading>
            <div className="columns-1 sm:columns-2 xl:columns-3 gap-3">
              {metricWidget && (
                <MetricPanelWithPatches metricWidget={metricWidget} patchWidgets={patchWidgets} />
              )}
              <MetricTrajectoryWidget />
              {otherWidgets.map(widget => (
                <WidgetCard key={widget.id} widget={widget} />
              ))}
            </div>

            {/* ── Case Board launcher — the evidence board (patches + catalysts, strung
                across the eras) lives fullscreen where it can breathe. It stays dark in
                every era: it is the investigation's cork board, not part of the era's
                medium, so this panel is not era-themed. ─────────────────────────────── */}
            <div className="mt-6">
              <SectionHeading>{t('patch_chain_heading')}</SectionHeading>
              <button
                type="button"
                onClick={() => actions.toggleCaseBoard()}
                className="w-full text-start bg-ink-900 border border-ink-700 hover:border-amber-500/70 transition-colors p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base leading-none">📌</span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                      {t('case_board_eyebrow')}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-ink-300 leading-relaxed max-w-xl">
                    {t('case_board_launch_blurb')}
                  </p>
                  <div className="font-mono text-[11px] text-ink-500 uppercase tracking-wider mt-2.5">
                    {t('case_board_launch_meta', {
                      active: state.activePatchIds.length,
                      total: Object.keys(PATCH_DEPENDENCIES).length,
                      catalysts: catalystChainNodes.length,
                    })}
                  </div>
                </div>
                <span className="flex-shrink-0 font-mono font-bold text-xs uppercase tracking-wider bg-amber-500 text-ink-950 px-4 py-2.5">
                  {t('case_board_open_cta')} →
                </span>
              </button>
            </div>
          </div>
        </ReelFrame>
      </div>
    </Layout>
  )
}

import { useGame } from '../store/GameContext'
import { WidgetCard } from './widgets/WidgetCard'
import { MetricPanelWithPatches } from './widgets/MetricPanelWithPatches'
import { PatchChain } from './PatchChain'
import { Layout } from './Layout'

export function Dashboard() {
  const { state, currentDilemma, dispatch, t, loc, viewingEra } = useGame()
  const { dashboardWidgets } = state
  const metricWidget = dashboardWidgets.find(w => w.type === 'metric_panel')
  const patchWidgets = dashboardWidgets.filter(w => w.type === 'patch_card')
  // catalyst_card widgets surface via the purple badge on the Structural Patch Chain
  // instead of the dashboard grid — see PatchChain.tsx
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

  return (
    <Layout>
      <div className="px-4 py-4 pb-14">
        {/* Era context bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            {isReviewing ? (
              <span className="text-amber-400">
                {t('dashboard_title')} — {loc(viewingEra.name)} · {viewingEra.years}
                <span className="ml-3 border border-amber-700 text-amber-500 px-2 py-0.5">
                  review only
                </span>
              </span>
            ) : (
              <>
                {t('dashboard_title')} — {state.activePatchIds.length === 0
                  ? t('dashboard_gathering')
                  : `${state.activePatchIds.length} ${t(state.activePatchIds.length === 1 ? 'dashboard_patch_one' : 'dashboard_patch_many')}`}
              </>
            )}
          </div>
          {!isReviewing && isCatalystNext && (
            <button
              onClick={() => dispatch({ type: 'OPEN_CATALYST' })}
              className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-colors"
            >
              {t('proceed_to_catalyst')} →
            </button>
          )}
          {!isReviewing && isDilemmaNext && (
            hasPartyContent ? (
              <button
                onClick={() => dispatch({ type: 'START_PARTY_PICK' })}
                className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-colors"
              >
                {t('start_dilemma_cta')} →
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="border border-ink-700 bg-ink-900 px-4 py-2 text-center">
                  <div className="font-mono text-xs text-amber-500 uppercase">{t('coming_soon')}</div>
                  <div className="font-mono text-xs text-ink-400">{t('era_content_pending')}</div>
                </div>
                <button
                  onClick={() => dispatch({ type: 'SKIP_GATED_DILEMMA' })}
                  className="border border-ink-600 text-ink-400 font-mono text-xs px-3 py-2 uppercase hover:border-rose-700 hover:text-rose-400"
                >
                  Skip →
                </button>
              </div>
            )
          )}
        </div>

        {/* Widget masonry — uniform-width cards, natural heights, packed with no overlap.
            One column on phones, more as width allows. Each card is break-inside-avoid so it
            never splits across a column or covers a neighbour as widgets are added. */}
        <div className="columns-1 sm:columns-2 xl:columns-3 gap-3">
          {metricWidget && (
            <MetricPanelWithPatches metricWidget={metricWidget} patchWidgets={patchWidgets} />
          )}
          {otherWidgets.map(widget => (
            <WidgetCard key={widget.id} widget={widget} />
          ))}
        </div>

        {/* Structural Patch Chain DAG */}
        <div className="mt-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
            {t('patch_chain_heading')}
          </div>
          <div className="bg-ink-900 border border-ink-700 p-4 overflow-x-auto">
            <PatchChain />
          </div>
        </div>
      </div>
    </Layout>
  )
}

import { useGame } from '../store/GameContext'
import { WidgetCard } from './widgets/WidgetCard'
import { PatchChain } from './PatchChain'
import { Layout } from './Layout'
import { CharacterLegend } from './CharacterLegend'

export function Dashboard() {
  const { state, currentDilemma, dispatch, t, loc, viewingEra } = useGame()
  const { dashboardWidgets } = state
  const isReviewing = state.viewingEraIndex !== null

  // CTA is only shown when viewing the current era and the next event is a dilemma
  const currentEvt = state.currentEraEvents[state.currentEraEventIndex]
  const isDilemmaNext = currentEvt?.kind === 'dilemma'
  const hasPartyContent = currentDilemma?.party_positions != null

  return (
    <Layout>
      <div className="px-4 py-4 pb-14">
        {/* Era context bar */}
        <div className="flex items-center justify-between mb-4">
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

        {/* Individual actor legend */}
        <CharacterLegend />

        {/* Widget grid */}
        <div
          className="grid gap-3 auto-rows-[160px]"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
        >
          {dashboardWidgets.map(widget => (
            <WidgetCard key={widget.id} widget={widget} />
          ))}
        </div>

        {/* Structural Patch Chain DAG */}
        <div className="mt-6">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
            Structural Patch Chain
          </div>
          <div className="bg-ink-900 border border-ink-700 p-4 overflow-x-auto">
            <PatchChain />
          </div>
        </div>
      </div>
    </Layout>
  )
}

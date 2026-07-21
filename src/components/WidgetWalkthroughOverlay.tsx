import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { WidgetWalkthroughCard } from './WidgetWalkthroughCard'
import { eraThemeVars } from '../data/eraThemes'

/** On-demand walkthrough opened from a widget's ⓘ button. Renders over any phase (like the
 *  glossary) and closes on backdrop click or the dismiss button — no queue, no flow change. */
export function WidgetWalkthroughOverlay() {
  const { state, dispatch, t, eraList } = useGame()
  const id = state.activeWidgetWalkthroughId
  const widget = id ? state.dashboardWidgets.find(w => w.id === id) ?? null : null
  useScrollLock(!!widget)   // freeze the page behind — only the overlay scrolls
  if (!widget) return null

  // Global overlay reachable regardless of era/medium — same fix as GlossaryPanel/GlossaryQuiz.
  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex
  const themeVars = eraThemeVars(eraList[viewingIdx]?.id ?? eraList[0].id)

  return (
    <div
      // The overlay itself is the ONE scroll container so a long popup (e.g. a stat
      // chart's Why/How/Marks/Sources) scrolls in place on short viewports instead
      // of clipping while the page behind scrolls unnoticed. overscroll-contain
      // stops that scroll from chaining into the page behind at the edges.
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-ink-950/80"
      onClick={() => dispatch({ type: 'CLOSE_WIDGET_WALKTHROUGH' })}
    >
      <div className="min-h-full flex items-center justify-center px-4 py-8">
        <div onClick={e => e.stopPropagation()} className="w-full max-w-xl flex justify-center">
          <WidgetWalkthroughCard
            widget={widget}
            themeVars={themeVars}
            footer={
              <button
                onClick={() => dispatch({ type: 'CLOSE_WIDGET_WALKTHROUGH' })}
                className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
              >
                {t('walkthrough_got_it')}
              </button>
            }
          />
        </div>
      </div>
    </div>
  )
}

import { useGame } from '../store/GameContext'
import { WidgetCard } from './widgets/WidgetCard'
import { PatchChain } from './PatchChain'
import { Layout } from './Layout'

export function Dashboard() {
  const { state, actions, dispatch, t } = useGame()
  const { dashboardWidgets } = state

  return (
    <Layout>
      <div className="px-4 py-4">
        {/* Era context bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            {t('dashboard_title')} — {dashboardWidgets.length} {t('widgets_active')}
          </div>
          <button
            onClick={() => dispatch({ type: 'OPEN_CHARACTER_DETECTIVE' })}
            className="bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold px-4 py-2 text-xs tracking-wider uppercase transition-colors"
          >
            {t('proceed_to_characters')} →
          </button>
        </div>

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

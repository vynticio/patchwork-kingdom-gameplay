import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'
import { MetricPanelWidget } from './MetricPanelWidget'
import { PatchCardWidget } from './PatchCardWidget'
import { CatalystCardWidget } from './CatalystCardWidget'
import { StatChartWidget } from './StatChartWidget'
import { StatFigureWidget } from './StatFigureWidget'
import { EntityGraphWidget } from './EntityGraphWidget'
import { OrgCardWidget } from './OrgCardWidget'
import { widgetHasWalkthrough } from '../../utils/widgetWalkthrough'

const sizeClasses: Record<string, string> = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-1 row-span-2',
  // One column on phones (each card its own row); two columns from sm up.
  large: 'col-span-1 sm:col-span-2 row-span-2',
}

const sourceColors: Record<string, string> = {
  patch: '#f43f5e',
  character: '#f59e0b',
  catalyst: '#8b5cf6',
  chart: '#3b82f6',
  system: '#10b981',
}

export function WidgetCard({ widget }: { widget: DashboardWidget }) {
  const { loc, t, dispatch } = useGame()
  const accentColor = sourceColors[widget.sourceType] ?? '#6b7280'
  const hasWalkthrough = widgetHasWalkthrough(widget)

  return (
    <div
      className={`${sizeClasses[widget.size]} bg-ink-900 border flex flex-col overflow-hidden`}
      style={{ borderColor: accentColor + '40' }}
    >
      {/* Widget header */}
      <div
        className="px-3 py-2 flex items-center gap-2 border-b flex-shrink-0"
        style={{ borderColor: accentColor + '30', backgroundColor: accentColor + '10' }}
      >
        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
        <span className="font-mono text-xs font-bold text-white truncate flex-1">
          {loc(widget.title)}
        </span>
        {hasWalkthrough && (
          <button
            onClick={() => dispatch({ type: 'OPEN_WIDGET_WALKTHROUGH', widgetId: widget.id })}
            title={t('widget_reopen_walkthrough')}
            aria-label={t('widget_reopen_walkthrough')}
            className="flex-shrink-0 w-4 h-4 rounded-full border border-amber-500/60 text-amber-400 hover:bg-amber-500 hover:text-ink-950 font-mono text-[10px] leading-none flex items-center justify-center"
          >
            i
          </button>
        )}
        <span className="font-mono text-xs text-ink-600 flex-shrink-0 uppercase tracking-widest">
          {widget.type.replace(/_/g, ' ')}
        </span>
      </div>

      {/* Widget body */}
      <div className="p-3 flex-1 min-h-0 overflow-hidden">
        {widget.type === 'metric_panel' && <MetricPanelWidget widget={widget} />}
        {widget.type === 'patch_card' && <PatchCardWidget widget={widget} />}
        {widget.type === 'catalyst_card' && <CatalystCardWidget widget={widget} />}
        {widget.type === 'stat_chart' && <StatChartWidget widget={widget} />}
        {widget.type === 'stat_figure' && <StatFigureWidget widget={widget} />}
        {widget.type === 'entity_graph' && <EntityGraphWidget widget={widget} />}
        {widget.type === 'org_card' && <OrgCardWidget widget={widget} />}
        {widget.type === 'world_compare' && (
          <div className="font-mono text-xs text-ink-600 flex items-center justify-center h-full">
            Coming soon
          </div>
        )}
      </div>
    </div>
  )
}

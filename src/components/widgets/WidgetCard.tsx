import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'
import { MetricPanelWidget } from './MetricPanelWidget'
import { PatchCardWidget } from './PatchCardWidget'
import { CharacterCardWidget } from './CharacterCardWidget'
import { CatalystCardWidget } from './CatalystCardWidget'
import { StatChartWidget } from './StatChartWidget'
import { EntityGraphWidget } from './EntityGraphWidget'

const sizeClasses: Record<string, string> = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-1 row-span-2',
  large: 'col-span-2 row-span-2',
}

const sourceColors: Record<string, string> = {
  patch: '#f43f5e',
  character: '#f59e0b',
  catalyst: '#8b5cf6',
  chart: '#3b82f6',
  system: '#10b981',
}

export function WidgetCard({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const accentColor = sourceColors[widget.sourceType] ?? '#6b7280'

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
        <span className="font-mono text-xs text-ink-600 flex-shrink-0 uppercase tracking-widest">
          {widget.type.replace(/_/g, ' ')}
        </span>
      </div>

      {/* Widget body */}
      <div className="p-3 flex-1 min-h-0 overflow-hidden">
        {widget.type === 'metric_panel' && <MetricPanelWidget widget={widget} />}
        {widget.type === 'patch_card' && <PatchCardWidget widget={widget} />}
        {widget.type === 'character_card' && <CharacterCardWidget widget={widget} />}
        {widget.type === 'catalyst_card' && <CatalystCardWidget widget={widget} />}
        {widget.type === 'stat_chart' && <StatChartWidget widget={widget} />}
        {widget.type === 'entity_graph' && <EntityGraphWidget widget={widget} />}
        {widget.type === 'world_compare' && (
          <div className="font-mono text-xs text-ink-600 flex items-center justify-center h-full">
            Coming soon
          </div>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { MetricPanelWidget } from './MetricPanelWidget'
import { PatchCardWidget } from './PatchCardWidget'
import { widgetHasWalkthrough } from '../../utils/widgetWalkthrough'

const ACCENT = '#10b981'   // matches sourceColors.system in WidgetCard
const PATCH_ACCENT = '#f43f5e'   // matches sourceColors.patch in WidgetCard

/** Renders the metrics widget with any active patch cards stacked beneath it as attached
 *  drawers — a shared border, no gap — so a patch reads as structural residue hanging off
 *  the metrics it modified, not an unrelated card floating in the grid. Each drawer is
 *  independently collapsible so the stack stays readable as patches accumulate. */
export function MetricPanelWithPatches({ metricWidget, patchWidgets }: {
  metricWidget: DashboardWidget
  patchWidgets: DashboardWidget[]
}) {
  const { loc, t, dispatch } = useGame()
  const hasWalkthrough = widgetHasWalkthrough(metricWidget)
  // Newest patch opens expanded; earlier ones default collapsed so the stack stays compact.
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(patchWidgets.length > 0 ? [patchWidgets[patchWidgets.length - 1].id] : [])
  )
  const toggleExpanded = (id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  // Reserve one extra row-span per expanded patch, a fraction of a row per collapsed one,
  // so the grid track grows with content instead of clipping it (grid rows otherwise fixed height).
  const rowSpan = Math.ceil(
    2 + patchWidgets.reduce((sum, w) => sum + (expandedIds.has(w.id) ? 2 : 0.5), 0)
  )

  return (
    <div
      className="col-span-1 bg-ink-900 border flex flex-col self-start"
      style={{ borderColor: ACCENT + '40', gridRow: `span ${rowSpan}` }}
    >
      <div
        className="px-3 py-2 flex items-center gap-2 border-b flex-shrink-0"
        style={{ borderColor: ACCENT + '30', backgroundColor: ACCENT + '10' }}
      >
        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: ACCENT }} />
        <span className="font-mono text-xs font-bold text-white truncate flex-1">
          {loc(metricWidget.title)}
        </span>
        {hasWalkthrough && (
          <button
            onClick={() => dispatch({ type: 'OPEN_WIDGET_WALKTHROUGH', widgetId: metricWidget.id })}
            title={t('widget_reopen_walkthrough')}
            aria-label={t('widget_reopen_walkthrough')}
            className="flex-shrink-0 w-4 h-4 rounded-full border border-amber-500/60 text-amber-400 hover:bg-amber-500 hover:text-ink-950 font-mono text-[10px] leading-none flex items-center justify-center"
          >
            i
          </button>
        )}
      </div>
      <div className="p-3">
        <MetricPanelWidget widget={metricWidget} />
      </div>

      {patchWidgets.map(patchWidget => {
        const isExpanded = expandedIds.has(patchWidget.id)
        return (
          <div key={patchWidget.id} className="border-t" style={{ borderColor: PATCH_ACCENT + '40' }}>
            <button
              onClick={() => toggleExpanded(patchWidget.id)}
              aria-expanded={isExpanded}
              className="w-full px-3 py-1.5 flex items-center gap-2 border-b text-left"
              style={{ borderColor: PATCH_ACCENT + '30', backgroundColor: PATCH_ACCENT + '10' }}
            >
              <span
                className="flex-shrink-0 text-rose-400 font-mono text-[10px] leading-none transition-transform"
                style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
              >
                ▶
              </span>
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: PATCH_ACCENT }} />
              <span className="font-mono text-xs font-bold text-rose-300 truncate flex-1">
                {loc(patchWidget.title)}
              </span>
              <span className="font-mono text-[10px] text-rose-600 uppercase tracking-widest flex-shrink-0">
                patch
              </span>
            </button>
            {isExpanded && (
              <div className="p-3">
                <PatchCardWidget widget={patchWidget} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

import type { ReactNode } from 'react'
import type { DashboardWidget } from '../types'
import { useGame } from '../store/GameContext'
import { resolveWidgetWalkthrough } from '../utils/widgetWalkthrough'

/** The explanatory card body shared by the auto-walkthrough modal and the reopenable overlay.
 *  Renders why the widget appeared, how to read it for structural analysis, and what its
 *  axes / figure mean. Returns null if the widget carries no walkthrough. */
export function WidgetWalkthroughCard({
  widget,
  footer,
}: {
  widget: DashboardWidget
  footer?: ReactNode
}) {
  const { t, loc } = useGame()
  const content = resolveWidgetWalkthrough(widget)
  if (!content) return null

  return (
    <div className="bg-ink-900 border border-amber-500 p-6 max-w-xl mx-4 w-full">
      <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-2">
        📊 {t('widget_walkthrough_label')}
      </div>
      <div className="font-mono text-xl font-bold text-white mb-4">{loc(widget.title)}</div>

      <Section heading={t('widget_why')} body={loc(content.why)} />
      <Section heading={t('widget_how')} body={loc(content.how)} />
      {content.axes && <Section heading={t('widget_axes')} body={loc(content.axes)} />}

      {footer && <div className="mt-5">{footer}</div>}
    </div>
  )
}

function Section({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="mb-3">
      <div className="font-mono text-xs text-amber-400/80 uppercase tracking-widest mb-1">
        {heading}
      </div>
      <div className="font-mono text-sm text-ink-300 leading-relaxed">{body}</div>
    </div>
  )
}

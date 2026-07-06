import type { ReactNode } from 'react'
import type { DashboardWidget } from '../types'
import type { TranslationKey } from '../i18n'
import { useGame } from '../store/GameContext'
import { resolveWidgetWalkthrough, resolveEventTitle } from '../utils/widgetWalkthrough'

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
    // Responsive: full width up to a readable cap, padding/title scale down on phones.
    // No horizontal margin here — the overlay wrapper already provides the gutter, and
    // `mx-4 w-full` together would overflow (100% + margins) and spawn a horizontal bar.
    <div className="bg-ink-900 border border-amber-500 p-4 sm:p-6 w-full max-w-xl">
      <div className="font-mono text-[11px] sm:text-xs text-amber-500 uppercase tracking-widest mb-2">
        📊 {t('widget_walkthrough_label')}
      </div>
      <div className="font-mono text-lg sm:text-xl font-bold text-white mb-4 leading-snug">{loc(widget.title)}</div>

      <Section heading={t('widget_why')} body={loc(content.why)} />
      <Section heading={t('widget_how')} body={loc(content.how)} />
      {content.axes && <Section heading={t('widget_axes')} body={loc(content.axes)} />}

      {/* Marks explanation — invariants 5 & 6. The current-era band (a period) + the amber
          event dots (points where a decision bent the line). Each dot resolves to its event's
          real title via resolveEventTitle. */}
      {widget.type === 'stat_chart' && (
        <div className="mb-3">
          <div className="font-mono text-xs text-amber-400/80 uppercase tracking-widest mb-1">
            {t('widget_marks_label')}
          </div>
          <div className="font-mono text-sm text-ink-300 leading-relaxed">{t('mark_era_band_desc')}</div>
          <div className="font-mono text-sm text-ink-300 leading-relaxed mt-1">{t('mark_event_dot_desc')}</div>
          {content.dots.length > 0 && (
            <ul className="mt-1 space-y-0.5">
              {content.dots.map(d => {
                const title = resolveEventTitle(d.ref)
                return (
                  <li key={d.year} className="font-mono text-xs text-ink-400">
                    • {d.year} — {title ? loc(title) : d.ref}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}

      {/* Sources — invariants 2 & 3. Three sources, ONLY here. Show the tier's MEANING, not the letter. */}
      {widget.type === 'stat_chart' && content.sources.length > 0 && (
        <div className="mb-1">
          <div className="font-mono text-xs text-amber-400/80 uppercase tracking-widest mb-1">
            {t('widget_sources')}
          </div>
          <ul className="space-y-1">
            {content.sources.map((s, i) => (
              <li key={i} className="font-mono text-xs text-ink-300 flex items-start gap-2">
                <span className={`px-1 border text-[10px] leading-tight whitespace-nowrap ${tierClass(s.tier)}`}>
                  {t(tierMeaningKey(s.tier))}
                </span>
                {s.url
                  ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 underline decoration-dotted">{loc(s.citation)}</a>
                  : <span>{loc(s.citation)}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {footer && <div className="mt-5">{footer}</div>}
    </div>
  )
}

function tierMeaningKey(tier: string): TranslationKey {
  return ({ A: 'tier_meaning_A', B: 'tier_meaning_B', C: 'tier_meaning_C', D: 'tier_meaning_D' }[tier]
    ?? 'tier_meaning_D') as TranslationKey
}

function tierClass(tier: string) {
  return {
    A: 'border-emerald-600 text-emerald-400',
    B: 'border-amber-600 text-amber-400',
    C: 'border-orange-700 text-orange-400',
    D: 'border-rose-700 text-rose-400',
  }[tier] ?? 'border-ink-600 text-ink-400'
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

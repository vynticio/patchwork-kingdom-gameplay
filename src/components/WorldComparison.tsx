import { useState } from 'react'
import { useGame } from '../store/GameContext'
import type { WorldComparison as WorldComparisonData } from '../types'

interface Props {
  comparison: WorldComparisonData
}

export function WorldComparison({ comparison }: Props) {
  const { loc, t } = useGame()
  // Reveal-screen widget starts EXPANDED on every medium; the collapse button
  // below still lets users fold it. (Global default — Task 14.)
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="border-t border-ink-700 mt-4 pt-4">
      {/* Toggle header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between group"
      >
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-ink-500 uppercase tracking-widest">
            {t('world_compare_title')}
          </span>
          <span className="font-mono text-xs text-ink-600">
            ({comparison.entries.length} {t('world_compare_countries')})
          </span>
        </div>
        <span className="font-mono text-xs text-ink-500 group-hover:text-ink-300 transition-colors">
          {expanded ? '▲' : '▼'}
        </span>
      </button>

      {expanded && (
        <div className="mt-3">
          {/* Framing sentence */}
          <p className="font-mono text-xs text-ink-400 italic mb-4">
            {loc(comparison.framing)}
          </p>

          {/* Country cards — CSS grid, single column on small screens */}
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
            }}
          >
            {comparison.entries.map((entry, i) => (
              <div
                key={i}
                className="bg-ink-800 border border-ink-700 p-3 flex flex-col gap-2"
              >
                {/* Country header */}
                <div className="flex items-center gap-2">
                  <span className="text-xl">{entry.country_flag}</span>
                  <div>
                    <div className="font-mono text-xs font-bold text-white">
                      {loc(entry.country_name)}
                    </div>
                    <div className="font-mono text-xs text-ink-600">{entry.years}</div>
                  </div>
                </div>

                {/* What they chose */}
                <div>
                  <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
                    {t('world_compare_their_choice')}
                  </div>
                  <p className="font-mono text-xs text-ink-300 leading-relaxed">
                    {loc(entry.structural_choice)}
                  </p>
                </div>

                {/* Outcome */}
                <div>
                  <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
                    {t('world_compare_outcome')}
                  </div>
                  <p className="font-mono text-xs text-ink-400 leading-relaxed">
                    {loc(entry.outcome_summary)}
                  </p>
                </div>

                {/* Key metric comparison */}
                {entry.key_metric && (
                  <div className="border-t border-ink-700 pt-2 mt-1">
                    <div className="font-mono text-xs text-ink-500 mb-1.5">
                      {loc(entry.key_metric.label)}
                    </div>
                    <div className="flex gap-3">
                      <div className="text-center flex-1">
                        <div className="font-mono text-base font-bold text-rose-400">
                          {entry.key_metric.us_value}
                        </div>
                        <div className="font-mono text-xs text-ink-600">{t('world_compare_us')}</div>
                      </div>
                      <div className="font-mono text-xs text-ink-700 self-center">vs</div>
                      <div className="text-center flex-1">
                        <div className="font-mono text-base font-bold text-emerald-400">
                          {entry.key_metric.their_value}
                        </div>
                        <div className="font-mono text-xs text-ink-600">
                          {loc(entry.country_name)}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

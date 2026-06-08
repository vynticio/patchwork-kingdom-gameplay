import { useEffect, useState } from 'react'
import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'

type Stage = 'year' | 'title' | 'narrative' | 'metric' | 'ready'

export function CatalystGate() {
  const { state, actions, t, loc, currentCatalyst } = useGame()
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const [stage, setStage] = useState<Stage>('year')

  useEffect(() => {
    setStage('year')
    const t1 = setTimeout(() => setStage('title'), 900)
    const t2 = setTimeout(() => setStage('narrative'), 1800)
    const t3 = setTimeout(() => setStage(currentCatalyst?.metric_introduced ? 'metric' : 'ready'), 2700)
    const t4 = setTimeout(() => setStage('ready'), 4200)
    return () => { [t1, t2, t3, t4].forEach(clearTimeout) }
  }, [currentCatalyst?.id])

  if (!currentCatalyst) return null

  const visible = (s: Stage) => {
    const order: Stage[] = ['year', 'title', 'narrative', 'metric', 'ready']
    return order.indexOf(stage) >= order.indexOf(s)
  }

  return (
    <div
      dir={dir}
      // Scroll container (NOT flex-centered itself, to avoid clipping the top of tall content).
      // The inner wrapper centers when content is short and grows past the viewport when tall —
      // keeping the dismiss button reachable on short screens.
      className="fixed inset-0 z-40 overflow-y-auto"
      // Inline near-opaque scrim: guarantees the staged fade-in text never fights
      // the parallax backdrop, regardless of crossfade state (was inconsistent).
      style={{ backgroundColor: 'rgba(8, 24, 45, 0.94)', backdropFilter: 'blur(2px)' }}
    >
     <div className="min-h-full flex flex-col items-center justify-center px-6 py-12 text-center">
      {/* Year */}
      <div className="font-mono text-7xl md:text-9xl font-bold text-white tracking-tighter transition-opacity duration-700">
        {currentCatalyst.year}
      </div>

      {/* Title */}
      <div
        className={`mt-8 max-w-3xl transition-all duration-700 ${visible('title') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <div className="font-mono text-xs text-rose-400 uppercase tracking-widest mb-3">
          ◆ {t('breaking_news')} · {currentCatalyst.year}
        </div>
        <h1 className="font-mono text-3xl md:text-5xl font-bold text-white leading-tight">
          {loc(currentCatalyst.title)}
        </h1>
      </div>

      {/* Narrative */}
      <div
        className={`mt-8 max-w-2xl transition-opacity duration-700 ${visible('narrative') ? 'opacity-100' : 'opacity-0'}`}
      >
        <p className="font-mono text-base text-ink-200 leading-relaxed">
          <GlossaryText text={loc(currentCatalyst.narrative_context)} />
        </p>
      </div>

      {/* New metric box */}
      {currentCatalyst.metric_introduced && (
        <div
          className={`mt-8 border border-amber-600 bg-ink-900 p-5 max-w-xl transition-opacity duration-700 ${visible('metric') ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-2">
            📊 {t('new_metric_introduced')}
          </div>
          <div className="font-mono text-lg font-bold text-amber-300 mb-1">
            {loc(currentCatalyst.metric_introduced.label)}
          </div>
          <div className="font-mono text-sm text-ink-300">
            {loc(currentCatalyst.metric_introduced.explanation)}
          </div>
        </div>
      )}

      <button
        onClick={actions.dismissCatalyst}
        disabled={stage !== 'ready'}
        className="mt-12 bg-rose-800 hover:bg-rose-700 disabled:opacity-30 text-white font-mono font-bold py-3 px-12 tracking-wider uppercase transition-all"
      >
        {t('dismiss_catalyst')} →
      </button>
     </div>
    </div>
  )
}

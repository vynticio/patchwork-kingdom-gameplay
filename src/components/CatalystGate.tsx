import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'

export function CatalystGate() {
  const { state, actions, t, loc, currentCatalyst } = useGame()
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!currentCatalyst) return null

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl border border-rose-800 bg-ink-900 p-8 relative overflow-hidden">
        <div className="absolute inset-0 border-2 border-rose-700 animate-pulse pointer-events-none" />

        <div className="flex items-center gap-3 mb-6">
          <span className="animate-pulse text-2xl">⚡</span>
          <span className="font-mono text-xs text-rose-400 uppercase tracking-widest">
            {t('breaking_news')}
          </span>
          <span className="font-mono text-xs text-rose-600 border border-rose-800 px-2 py-0.5">
            {t('catalyst_year')}: {currentCatalyst.year}
          </span>
        </div>

        <h1 className="font-mono text-3xl font-bold text-white mb-6 leading-tight">
          {loc(currentCatalyst.title)}
        </h1>

        <p className="text-ink-300 leading-relaxed mb-6 font-mono text-sm">
          <GlossaryText text={loc(currentCatalyst.narrative_context)} />
        </p>

        <div className="bg-emerald-950 border border-emerald-700 p-4 mb-8">
          <div className="font-mono text-xs text-emerald-500 uppercase tracking-widest mb-2">
            🔓 {t('new_widget_unlocked')}
          </div>
          <div className="font-mono text-sm font-bold text-emerald-300 mb-1">
            {loc(currentCatalyst.widget_unlock.title)}
          </div>
          <div className="font-mono text-xs text-emerald-600">
            {loc(currentCatalyst.widget_unlock.description)}
          </div>
        </div>

        <button
          onClick={actions.dismissCatalyst}
          className="w-full bg-rose-800 hover:bg-rose-700 text-white font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('dismiss_catalyst')} →
        </button>
      </div>
    </div>
  )
}

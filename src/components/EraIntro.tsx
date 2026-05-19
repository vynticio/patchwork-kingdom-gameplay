import { useGame } from '../store/GameContext';
import { eraMeta } from '../data/eraMeta';

export function EraIntro() {
  const { state, dispatch, t, currentEra } = useGame();
  const dir = state.language === 'he' ? 'rtl' : 'ltr';

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <button
        onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
        className="fixed top-4 right-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors z-10"
      >
        {t('lang_toggle')}
      </button>

      <div className="w-full max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="font-mono text-xs text-ink-500 border border-ink-700 px-3 py-1">
            {t('era_label')} {state.currentEraIndex + 1} / {state.eraOrder.length}
          </div>
          <div className="h-px flex-1 bg-ink-700" />
        </div>

        <div className="border border-amber-600 bg-ink-900 p-8 mb-4">
          <div className="text-5xl mb-4">{eraMeta[currentEra.id]?.icon ?? '🏛️'}</div>
          <div className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-2">
            {t('years_label')}: {currentEra.years}
          </div>
          <h1 className="font-mono text-3xl font-bold text-white mb-4">{currentEra.name}</h1>
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
            {t('theme_label')}
          </div>
          <p className="text-ink-300 leading-relaxed">{currentEra.theme_description}</p>
        </div>

        <div className="border border-ink-700 bg-ink-900 px-6 py-3 flex flex-wrap gap-6 mb-4">
          {state.players.map(p => (
            <div key={p.id} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="font-mono text-xs text-ink-400">{p.name}</span>
              <span className="font-mono text-xs font-bold" style={{ color: p.color }}>
                {p.score}pt
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => dispatch({ type: 'ADVANCE_FROM_ERA_INTRO' })}
          className="w-full border border-amber-600 bg-amber-600 hover:bg-amber-500 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('begin_investigation')}
        </button>
      </div>
    </div>
  );
}

import { useGame } from '../store/GameContext'
import { eraMeta } from '../data/eraMeta'
import { toRoman } from '../utils/roman'

export function ChapterPlate() {
  const { state, dispatch, t, loc, currentEra } = useGame()
  const meta = eraMeta[currentEra.id] ?? eraMeta['E_GILDED']
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const roman = toRoman(state.currentEraIndex + 1)

  return (
    <div dir={dir} className="min-h-screen flex items-center justify-center px-4">
      <button
        onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
        className="fixed top-4 end-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors z-10"
      >
        {t('lang_toggle')}
      </button>

      <div
        className="pk-scene-frame relative w-full max-w-4xl overflow-hidden flex flex-col md:flex-row"
        style={{ background: meta.visualIdentity.gradientTo }}
      >
        {/* Left: gradient panel with ghost numeral + info + CTA */}
        <div
          className="relative flex-1 p-8 md:p-12 flex flex-col"
          style={{ background: `linear-gradient(155deg, ${meta.visualIdentity.gradientFrom} 0%, ${meta.visualIdentity.gradientTo} 100%)` }}
        >
          <div
            className="absolute -top-10 right-4 font-bold pointer-events-none select-none"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 220, lineHeight: 1, color: meta.visualIdentity.accentColor, opacity: 0.05 }}
          >
            {roman}
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="font-mono text-xs uppercase tracking-[0.42em]" style={{ color: meta.visualIdentity.accentColor }}>
              {t('era_label')} {roman}
            </div>
            <div className="flex items-center gap-3 my-4">
              <span className="h-px w-11" style={{ backgroundColor: meta.visualIdentity.accentColor, opacity: 0.6 }} />
              <span className="font-mono text-xs tracking-[0.28em]" style={{ color: meta.visualIdentity.accentColor }}>{currentEra.years}</span>
            </div>
            <h1 className="font-bold leading-tight text-white" style={{ fontFamily: "'Playfair Display', serif", fontSize: 44 }}>
              {loc(currentEra.name)}
            </h1>
            <div className="font-mono text-xs uppercase tracking-[0.28em] text-ink-500 mt-6 mb-2">{t('theme_label')}</div>
            <p className="text-sm leading-relaxed text-ink-300">{loc(currentEra.theme_description)}</p>
            <div className="flex-1" />
            <div className="flex gap-5 border-t border-ink-700 pt-4 mt-6 flex-wrap">
              {state.players.map(p => (
                <span key={p.id} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="font-mono text-xs text-ink-400">{p.name}</span>
                </span>
              ))}
            </div>
            <button
              onClick={() => dispatch({ type: 'ADVANCE_FROM_ERA_INTRO' })}
              className="w-full mt-5 font-mono font-bold py-3 tracking-wider uppercase text-ink-950"
              style={{ backgroundColor: meta.visualIdentity.accentColor }}
            >
              {t('begin_investigation')}
            </button>
          </div>
        </div>

        {/* Sprocket strip */}
        <div className="hidden md:flex w-6 bg-black flex-col items-center justify-around py-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="w-2.5 h-4 bg-ink-800 rounded-sm" />
          ))}
        </div>

        {/* Right: Ken-Burns photo pane */}
        <div className="relative flex-1 min-h-[280px] overflow-hidden" style={{ backgroundColor: meta.visualIdentity.gradientFrom }}>
          {meta.media.heroImagePath && (
            <div
              className="pk-ken-burns-alt absolute inset-0"
              style={{
                backgroundImage: `url(${meta.media.heroImagePath})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'saturate(.4) contrast(1.05) brightness(.72)',
              }}
            />
          )}
          <div className="absolute inset-0 pk-grain" />
          <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 120px 30px rgba(4,3,1,.8)' }} />
        </div>
      </div>
    </div>
  )
}

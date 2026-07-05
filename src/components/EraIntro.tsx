import { useState } from 'react';
import { useGame } from '../store/GameContext';
import { eraMeta } from '../data/eraMeta';
import { SCENE_DATA } from '../remotion/sceneData';
import { SCENE_CONFIGS } from '../remotion/sceneConfig';
import { hideImageContainerOnError } from '../utils/assetPaths';

export function EraIntro() {
  const { state, dispatch, t, loc, currentEra, actions } = useGame();
  const dir = state.language === 'he' ? 'rtl' : 'ltr';
  const meta = eraMeta[currentEra.id] ?? eraMeta['E_GILDED'];
  const sceneCfg = SCENE_CONFIGS[currentEra.id] ?? SCENE_CONFIGS['E_GILDED'];

  const [cinematicDone, setCinematicDone] = useState(false);
  const hasScene = Boolean(SCENE_DATA[currentEra.id]);

  // ── Cinematic splash ──────────────────────────────────────────────────────
  // ParallaxScene is mounted in App.tsx as a fixed backdrop — this view is
  // transparent so the backdrop shows through.
  if (!cinematicDone) {
    return (
      <div
        dir={dir}
        className="relative min-h-screen overflow-hidden cursor-pointer select-none"
        onClick={() => setCinematicDone(true)}
        style={{ backgroundColor: hasScene ? 'transparent' : sceneCfg.skyColor }}
      >

        {/* Edge vignette + a dedicated scrim behind the text column.
            The scene is busy art — text needs its own dark pocket to live in. */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.7) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Text overlay */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
          <div className="pk-animate-fade-in flex flex-col items-center gap-8 max-w-2xl w-full text-center">
            <div
              className="text-6xl sm:text-7xl"
              style={{ filter: 'sepia(1) saturate(0.5) brightness(0.95)', opacity: 0.9 }}
            >
              {meta.icon}
            </div>

            <div
              className="font-mono text-xs tracking-[0.25em] uppercase"
              style={{ color: '#e8e0cf', textShadow: '0 1px 6px rgba(0,0,0,0.9)' }}
            >
              {t('era_label')} {state.currentEraIndex + 1} · {currentEra.years}
            </div>

            <h1
              className="font-mono text-4xl sm:text-5xl font-bold leading-tight"
              style={{ color: '#f5efe0', textShadow: '0 2px 12px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.6)' }}
            >
              {loc(currentEra.name)}
            </h1>

            <p
              className="font-mono text-lg sm:text-xl text-white/90 leading-relaxed italic"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}
            >
              "{loc(meta.cinematicTagline)}"
            </p>

            <div
              className="font-mono text-xs tracking-widest mt-4 animate-pulse"
              style={{ color: '#e8e0cf', opacity: 0.85, textShadow: '0 1px 6px rgba(0,0,0,0.9)' }}
            >
              {t('cinematic_tap_to_continue')}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Info card ─────────────────────────────────────────────────────────────
  return (
    <div dir={dir} className="min-h-screen flex items-center justify-center px-4">
      <button
        onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
        className="fixed top-4 end-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors z-10"
      >
        {t('lang_toggle')}
      </button>

      <div className="w-full max-w-2xl">
        {meta.media.heroImagePath && (
          <div className="mb-4 border overflow-hidden aspect-[16/9]" style={{ borderColor: 'var(--era-accent)' }}>
            <img
              src={meta.media.heroImagePath}
              alt={loc(meta.media.heroImageAlt)}
              className="w-full h-full object-cover"
              onError={hideImageContainerOnError}
            />
          </div>
        )}
        <div className="flex items-center gap-3 mb-6">
          <div className="font-mono text-xs text-ink-500 border border-ink-700 px-3 py-1">
            {t('era_label')} {state.currentEraIndex + 1} / {state.eraOrder.length}
          </div>
          <div className="h-px flex-1 bg-ink-700" />
        </div>

        <div className="border bg-ink-900 p-8 mb-4" style={{ borderColor: 'var(--era-accent)' }}>
          <div className="text-4xl sm:text-5xl mb-4">{meta.icon}</div>
          <div
            className="font-mono text-xs tracking-widest uppercase mb-2"
            style={{ color: 'var(--era-accent)' }}
          >
            {t('years_label')}: {currentEra.years}
          </div>
          <h1 className="font-mono text-3xl font-bold text-white mb-4">{loc(currentEra.name)}</h1>
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
            {t('theme_label')}
          </div>
          <p className="text-ink-300 leading-relaxed">{loc(currentEra.theme_description)}</p>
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
          className="w-full border font-mono font-bold py-3 tracking-wider uppercase transition-colors text-ink-950"
          style={{ borderColor: 'var(--era-accent)', backgroundColor: 'var(--era-accent)' }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          {t('begin_investigation')}
        </button>
      </div>
    </div>
  );
}

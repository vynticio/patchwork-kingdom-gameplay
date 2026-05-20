import { useState } from 'react';
import { Player } from '@remotion/player';
import { useGame } from '../store/GameContext';
import { eraMeta } from '../data/eraMeta';
import { EraComposition } from '../remotion/EraComposition';
import { SCENE_CONFIGS } from '../remotion/sceneConfig';

export function EraIntro() {
  const { state, dispatch, t, loc, currentEra, actions } = useGame();
  const dir = state.language === 'he' ? 'rtl' : 'ltr';
  const meta = eraMeta[currentEra.id] ?? eraMeta['E_GILDED'];
  const sceneCfg = SCENE_CONFIGS[currentEra.id] ?? SCENE_CONFIGS['E_GILDED'];

  const [cinematicDone, setCinematicDone] = useState(false);

  // ── Cinematic splash with Remotion parallax ───────────────────────────────
  if (!cinematicDone) {
    return (
      <div
        dir={dir}
        className="relative min-h-screen overflow-hidden cursor-pointer select-none"
        onClick={() => setCinematicDone(true)}
        style={{ backgroundColor: sceneCfg.skyColor }}
      >
        {/* Remotion parallax background — no controls, autoPlay, loop */}
        <div className="absolute inset-0" style={{ pointerEvents: 'none' }}>
          <Player
            component={EraComposition}
            inputProps={{ eraId: currentEra.id }}
            durationInFrames={sceneCfg.totalFrames}
            fps={30}
            compositionWidth={typeof window !== 'undefined' ? window.innerWidth : 1280}
            compositionHeight={typeof window !== 'undefined' ? window.innerHeight : 720}
            style={{ width: '100%', height: '100vh' }}
            autoPlayback
            loop
            controls={false}
            showVolumeControls={false}
            clickToPlay={false}
            spaceKeyToPlayOrPause={false}
            doubleClickToFullscreen={false}
          />
        </div>

        {/* Dark vignette overlay to ensure text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Text overlay */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
          <div className="pk-animate-fade-in flex flex-col items-center gap-8 max-w-2xl w-full text-center">
            <div className="text-7xl drop-shadow-lg">{meta.icon}</div>

            <div
              className="font-mono text-xs tracking-[0.25em] uppercase opacity-70"
              style={{ color: sceneCfg.accentColor }}
            >
              {t('era_label')} {state.currentEraIndex + 1} · {currentEra.years}
            </div>

            <h1
              className="font-mono text-4xl sm:text-5xl font-bold leading-tight drop-shadow-lg"
              style={{ color: sceneCfg.accentColor }}
            >
              {loc(currentEra.name)}
            </h1>

            <p className="font-mono text-lg sm:text-xl text-white/85 leading-relaxed italic drop-shadow-md">
              "{loc(meta.cinematicTagline)}"
            </p>

            <div
              className="font-mono text-xs tracking-widest opacity-40 mt-4"
              style={{ color: sceneCfg.accentColor }}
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

        <div className="border bg-ink-900 p-8 mb-4" style={{ borderColor: 'var(--era-accent)' }}>
          <div className="text-5xl mb-4">{meta.icon}</div>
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

        {state.currentEraIndex === 0 && (
          <div className="mb-6">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
              {t('default_player_count_label')}
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map(n => (
                <button
                  key={n}
                  onClick={() => actions.setDefaultPlayerCount(n)}
                  className={`font-mono text-sm font-bold px-4 py-2 border transition-colors ${
                    state.defaultPlayerCount === n
                      ? 'border-amber-500 bg-amber-950 text-amber-400'
                      : 'border-ink-700 bg-ink-900 text-ink-400 hover:border-ink-500'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs text-ink-600 mt-1">{t('default_player_count_hint')}</p>
          </div>
        )}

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

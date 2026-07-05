import { useState } from 'react';
import { useGame } from '../store/GameContext';
import { eraMeta } from '../data/eraMeta';
import { SCENE_DATA } from '../remotion/sceneData';
import { SCENE_CONFIGS } from '../remotion/sceneConfig';
import { toRoman } from '../utils/roman';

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
    const accent = meta.visualIdentity.accentColor;
    const filmYear = currentEra.years.match(/\d{4}/)?.[0] ?? '';

    return (
      <div
        dir={dir}
        className="relative min-h-screen overflow-hidden cursor-pointer select-none pk-scene-frame"
        onClick={() => setCinematicDone(true)}
        style={{ backgroundColor: hasScene ? 'transparent' : sceneCfg.skyColor }}
      >

        {/* Era color wash */}
        <div
          className="absolute inset-0"
          style={{
            background: accent,
            mixBlendMode: 'overlay',
            opacity: 0.22,
            pointerEvents: 'none',
          }}
        />

        {/* Edge vignette */}
        <div className="pk-vignette" />

        {/* Letterbox bars */}
        <div className="pk-letterbox" />

        {/* Film grain */}
        <div className="pk-grain" />

        {/* Top chrome bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 52,
            background: 'linear-gradient(180deg,#050403,transparent)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            padding: '16px 22px',
            pointerEvents: 'none',
          }}
        >
          <span
            className="font-mono text-[10px]"
            style={{ letterSpacing: '.34em', color: accent }}
          >
            ◈ PATCHWORK KINGDOM — REEL {toRoman(state.currentEraIndex + 1)}
          </span>
          <span
            className="font-mono text-[10px]"
            style={{ letterSpacing: '.28em', color: '#9c8f76' }}
          >
            <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
              {filmYear} / 24fps · LIVE
            </span>
          </span>
        </div>

        {/* Corner ticks — viewfinder-style decorative framing, intentionally fixed
            to the visual (LTR) corners regardless of `dir`. Like a camera/film
            HUD overlay, this is not text-flow content, so it does not mirror
            with reading direction. */}
        <div
          style={{
            position: 'absolute', top: 14, left: 14, width: 16, height: 16, opacity: 0.5,
            borderTop: `1px solid ${accent}`, borderLeft: `1px solid ${accent}`,
          }}
        />
        <div
          style={{
            position: 'absolute', top: 14, right: 14, width: 16, height: 16, opacity: 0.5,
            borderTop: `1px solid ${accent}`, borderRight: `1px solid ${accent}`,
          }}
        />
        <div
          style={{
            position: 'absolute', bottom: 14, left: 14, width: 16, height: 16, opacity: 0.5,
            borderBottom: `1px solid ${accent}`, borderLeft: `1px solid ${accent}`,
          }}
        />
        <div
          style={{
            position: 'absolute', bottom: 14, right: 14, width: 16, height: 16, opacity: 0.5,
            borderBottom: `1px solid ${accent}`, borderRight: `1px solid ${accent}`,
          }}
        />

        {/* Title block */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 80px',
          }}
        >
          <div
            className="font-mono text-xs uppercase"
            style={{ letterSpacing: '.5em', color: accent }}
          >
            {t('era_label')} {toRoman(state.currentEraIndex + 1)}
          </div>

          <div className="flex items-center gap-3.5 my-5">
            <span className="h-px w-[60px]" style={{ backgroundColor: accent, opacity: 0.7 }} />
            <span style={{ color: accent, fontSize: '12px' }}>◆</span>
            <span className="h-px w-[60px]" style={{ backgroundColor: accent, opacity: 0.7 }} />
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: 84,
              lineHeight: 0.98,
              color: '#f7f0e2',
              textShadow: '0 3px 18px rgba(0,0,0,.95), 0 0 60px rgba(0,0,0,.6)',
            }}
          >
            {loc(currentEra.name)}
          </h1>

          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: 22,
              lineHeight: 1.5,
              maxWidth: 760,
              margin: '30px auto 0',
              color: '#eadcc0',
              textShadow: '0 2px 10px rgba(0,0,0,.95)',
            }}
          >
            "{loc(meta.cinematicTagline)}"
          </p>

          <div
            className="font-mono text-xs uppercase"
            style={{
              animation: 'pkFlick 2.4s ease-in-out .8s infinite',
              marginTop: 50,
              letterSpacing: '.4em',
              color: accent,
            }}
          >
            ▸ {t('cinematic_tap_to_continue')}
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

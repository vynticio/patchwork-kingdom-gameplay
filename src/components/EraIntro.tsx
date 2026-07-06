import { useState } from 'react';
import { useGame } from '../store/GameContext';
import { eraMeta } from '../data/eraMeta';
import { SCENE_DATA } from '../remotion/sceneData';
import { SCENE_CONFIGS } from '../remotion/sceneConfig';
import { toRoman } from '../utils/roman';
import { ChapterPlate } from './ChapterPlate';
import { ReelFrame } from './cinematic';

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
      <ReelFrame
        dir={dir}
        className="min-h-screen overflow-hidden cursor-pointer select-none pk-scene-frame"
        onClick={() => setCinematicDone(true)}
        style={{ backgroundColor: hasScene ? 'transparent' : sceneCfg.skyColor }}
        reelNumeral={toRoman(state.currentEraIndex + 1)}
        accentColor={accent}
        metaColor="#9c8f76"
        meta={
          <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
            {filmYear} / 24fps · LIVE
          </span>
        }
        backdrop={
          <>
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
          </>
        }
      >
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
            className="pk-flick font-mono text-xs uppercase"
            style={{
              marginTop: 50,
              letterSpacing: '.4em',
              color: accent,
            }}
          >
            ▸ {t('cinematic_tap_to_continue')}
          </div>
        </div>
      </ReelFrame>
    );
  }

  return <ChapterPlate />;
}

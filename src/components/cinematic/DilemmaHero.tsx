import type { ReactNode } from 'react'
import { hideImageContainerOnError } from '../../utils/assetPaths'

/**
 * DilemmaHero — the shared hero band at the top of the dilemma screens
 * (PartyDeduction + PartyVote): era-graded dilemma photo with a slow
 * Ken Burns drift, a top scrim, a file/year eyebrow, a small-caps kicker,
 * and the Playfair question headline.
 *
 * Presentational only — pass all content and the era grade from the call
 * site; never import game state here. Must render inside an
 * `eraThemeVars()` root (uses `--pk-bg`, `--pk-font-display`, `--pk-radius`).
 *
 * A missing image collapses only the photo layer (via
 * `hideImageContainerOnError` on its own wrapper div); the scrim + text
 * remain legible over the gradient.
 */
export interface DilemmaHeroProps {
  /** Dilemma image, e.g. `getDilemmaImagePath(currentDilemma.id)`. */
  imageSrc: string
  /** Era grade for the photo (pass `theme.heroFilter`). */
  imageFilter?: string
  /** Top-start eyebrow, e.g. `◈ FILE · 1906`. */
  eyebrow: ReactNode
  /** Small-caps kicker above the headline (phase framing). */
  kicker?: ReactNode
  /** Playfair question headline (dilemma topic). */
  headline: ReactNode
}

export function DilemmaHero({ imageSrc, imageFilter, eyebrow, kicker, headline }: DilemmaHeroProps) {
  return (
    <div
      className="relative overflow-hidden h-[220px] sm:h-[270px]"
      style={{ borderRadius: 'var(--pk-radius, 0px)', background: '#0b0805' }}
    >
      {/* Photo layer — its own wrapper so a broken image hides only this div */}
      <div className="absolute inset-0">
        <img
          src={imageSrc}
          alt=""
          className="w-full h-full object-cover animate-pk-ken"
          style={imageFilter ? { filter: imageFilter } : undefined}
          onError={hideImageContainerOnError}
        />
      </div>

      {/* Scrim: dark at top for the eyebrow, fades into the era background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,3,1,.55) 0%, rgba(6,3,1,.2) 40%, rgba(6,3,1,.35) 74%, var(--pk-bg) 100%)',
        }}
      />

      {/* File/year eyebrow */}
      <div
        className="absolute top-5 start-6 font-mono text-[10px] uppercase"
        style={{ letterSpacing: '.34em', color: '#c9a45f', textShadow: '0 1px 6px rgba(0,0,0,.8)' }}
      >
        {eyebrow}
      </div>

      {/* Kicker + headline */}
      <div className="absolute bottom-5 start-6 end-6">
        {kicker != null && (
          <div
            className="font-mono text-[11px] uppercase"
            style={{ letterSpacing: '.28em', color: '#e9cf96', textShadow: '0 1px 6px rgba(0,0,0,.8)' }}
          >
            {kicker}
          </div>
        )}
        <h1
          className="font-bold m-0 animate-pk-up"
          style={{
            fontFamily: 'var(--pk-font-display)',
            fontSize: 'clamp(24px, 4.5vw, 38px)',
            lineHeight: 1.08,
            color: '#f7f0e2',
            textShadow: '0 2px 16px rgba(0,0,0,.9)',
            maxWidth: '28ch',
            marginTop: kicker != null ? 8 : 0,
          }}
        >
          {headline}
        </h1>
      </div>
    </div>
  )
}

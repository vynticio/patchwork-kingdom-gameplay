import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { FilmGrain } from './FilmGrain'

/**
 * ReelFrame — the shared "film reel" chrome that wraps a cinematic screen.
 *
 * Provides, in prototype layer order:
 *   1. `backdrop`   — optional background layers (hero image, washes,
 *                     vignettes) rendered UNDER the grain.
 *   2. `FilmGrain`  — animated noise overlay.
 *   3. Reel top bar — `◈ PATCHWORK KINGDOM — REEL <numeral>` (start side) and
 *                     optional meta text (end side), 10px mono, .34em tracking.
 *   4. Corner reel marks — 4 × 16px L-borders, inset 14px, 50% opacity.
 *   5. `children`   — the screen's foreground content, above the grain.
 *
 * Presentational only — pass `reelNumeral` from the call site (e.g.
 * `toRoman(state.currentEraIndex + 1)`); never import game state here.
 *
 * RTL: the top bar uses symmetric insets/padding and flex `justify-between`,
 * so it follows the inherited `dir`. The corner marks are intentionally fixed
 * to the visual (LTR) corners regardless of `dir` — like a camera/film HUD
 * overlay, they are not text-flow content and do not mirror with reading
 * direction.
 */
/**
 * Height of the reel top bar (`◈ PATCHWORK KINGDOM — REEL …`), in px. The bar is
 * `position: absolute; top: 0` and spans this height inside every `ReelFrame`.
 *
 * Any chrome rendered as a `ReelFrame` child that positions its own header at
 * `top: 0` (e.g. the per-medium chrome components in `./mediums/`) must reserve
 * at least this much top clearance, or its header text collides with the reel
 * bar's brand text. Chrome components should add a small buffer on top of this
 * (see `CHROME_TOP_CLEARANCE` in `./mediums/constants.ts`) rather than using
 * this raw value directly.
 */
export const REEL_BAR_HEIGHT = 52

export interface ReelFrameProps extends HTMLAttributes<HTMLDivElement> {
  /** Roman numeral (or other label) shown after "REEL" in the top bar. */
  reelNumeral: string
  /**
   * Optional override for the bar suffix. When set, the bar reads
   * `◈ PATCHWORK KINGDOM — {barLabel}` instead of `… — REEL {reelNumeral}`
   * (the start screen uses "TITLE REEL" per the prototype).
   */
  barLabel?: string
  /** Meta text for the end side of the top bar, e.g. "1875 / 24fps / SEPIA". */
  meta?: ReactNode
  /** Chrome accent (reel bar text + corner marks). Defaults to reel gold. */
  accentColor?: string
  /** Meta text color. Defaults to the prototype's muted gold. */
  metaColor?: string
  /** Background layers rendered under the film grain. */
  backdrop?: ReactNode
  /**
   * When true, skip rendering the top reel bar (brand text + meta). Used by the
   * `desktop` medium (Managed Care), whose handoff mockups show no cinematic
   * branding strip — the teal desktop background is the outermost visual layer.
   * `FilmGrain`, the corner reel marks, and `backdrop` still render regardless —
   * this only hides the bar `<div>` itself. Top clearance reserved for the bar
   * (`REEL_BAR_HEIGHT` / `CHROME_TOP_CLEARANCE`) is intentionally left as-is.
   */
  hideBar?: boolean
}

const CORNER_BASE: CSSProperties = {
  position: 'absolute',
  width: 16,
  height: 16,
  opacity: 0.5,
  pointerEvents: 'none',
}

export function ReelFrame({
  reelNumeral,
  barLabel,
  meta,
  accentColor = '#c9a45f',
  metaColor = '#8a6f3f',
  backdrop,
  hideBar,
  children,
  className,
  ...divProps
}: ReelFrameProps) {
  const edge = `1px solid ${accentColor}`

  // overflow-hidden is load-bearing, not cosmetic: the FilmGrain child is sized
  // `inset:-40%` (oversized so its ken-burns jitter never exposes an edge). Without
  // a clip here, that ~40% overhang bleeds past the frame and — on the body-scrolled
  // cinematic screens (min-h-screen: PartyPick, PartyVote, PartyDeduction, DilemmaModal,
  // PlayerSetup) — inflates the page's scroll height, producing a large dead zone of
  // empty space (with the fixed backdrop showing through) below the real content.
  // Clipping the grain to the frame box removes that phantom scroll everywhere.
  return (
    <div className={className ? `relative overflow-hidden ${className}` : 'relative overflow-hidden'} {...divProps}>
      {backdrop}

      <FilmGrain />

      {/* Film-reel top bar. Both spans stay on a single line (whiteSpace:nowrap): if
          they wrap, the strip grows past its 52px height and collides with each
          screen's own header, which sits just below at pt-12/pt-14. The brand never
          shrinks; the (longer, flavour) meta is shown only from `lg` up — the width at
          which it always fits in full beside the brand — and dropped below that so it
          never truncates or crowds the brand on phones and tablets. */}
      {!hideBar && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            insetInlineStart: 0,
            insetInlineEnd: 0,
            height: REEL_BAR_HEIGHT,
            background: 'linear-gradient(180deg,#050403,transparent)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            padding: '16px 22px',
            pointerEvents: 'none',
          }}
        >
          <span
            className="font-mono text-[10px]"
            style={{ letterSpacing: '.34em', color: accentColor, whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            ◈ PATCHWORK KINGDOM — {barLabel ?? `REEL ${reelNumeral}`}
          </span>
          {meta != null && (
            <span
              className="font-mono text-[10px] hidden lg:block"
              style={{ letterSpacing: '.28em', color: metaColor, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0, textAlign: 'end' }}
            >
              {meta}
            </span>
          )}
        </div>
      )}

      {/* Corner reel marks — fixed to visual corners (see RTL note above) */}
      <div style={{ ...CORNER_BASE, top: 14, left: 14, borderTop: edge, borderLeft: edge }} />
      <div style={{ ...CORNER_BASE, top: 14, right: 14, borderTop: edge, borderRight: edge }} />
      <div style={{ ...CORNER_BASE, bottom: 14, left: 14, borderBottom: edge, borderLeft: edge }} />
      <div style={{ ...CORNER_BASE, bottom: 14, right: 14, borderBottom: edge, borderRight: edge }} />

      {children}
    </div>
  )
}

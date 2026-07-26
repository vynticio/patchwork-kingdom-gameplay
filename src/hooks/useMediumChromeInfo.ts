import { mediumKind } from '../data/eraThemes'
import type { MediumKind } from '../data/eraThemes'

export interface MediumChromeInfo {
  kind: MediumKind
  /** engraving/modern render bare — no MediumChrome wrapper frame — so the
   *  screen's OWN top padding must still clear ReelFrame's reel bar. Framed
   *  mediums get their clearance from MediumChrome's own chrome instead, so
   *  the screen's padding must be zeroed out to avoid double-stacking
   *  (see Task 19's fix). */
  isFramelessMedium: boolean
  /**
   * Height/flex class for the screen ROOT element.
   *
   * Framed mediums render their content in an `absolute inset-0` chrome layer
   * that has its OWN internal `overflow-auto` scroll region. If the root is
   * `min-h-screen` (≥100vh) it grows taller than Layout's `<main>` (viewport −
   * header), so BOTH `main` and the chrome scroll — the double scrollbar. Making
   * the root a `flex-1 min-h-0 flex flex-col` flex child instead pins it to
   * exactly `main`'s visible height, so only the chrome's internal region scrolls
   * (single scroll, nothing clipped). Requires `<main>` to be `flex flex-col`
   * (see Layout).
   *
   * Frameless mediums (engraving/modern) render content in normal flow and rely
   * on `main` as the single scroll region, so they keep `min-h-screen` — plus
   * `h-full`. Without `h-full`, this root is a flex item of Layout's `<main>`
   * (`flex flex-col`) with no explicit height, so its flex-basis resolves to
   * `auto` (content-based); when that content is taller than the viewport,
   * the default `flex-shrink: 1` can shrink the item back down toward
   * `min-height`'s floor instead of the full content height, visually cutting
   * the dashboard mid-content even though `main` can still scroll. `h-full`
   * gives the item a definite flex-basis so it isn't shrunk below its content,
   * while `min-height: 100vh` still guarantees it's never shorter than the
   * viewport on short-content screens.
   */
  rootHeightClass: string
  /** Height class for the ReelFrame inside the root — fills the flex root for
   *  framed mediums, `min-h-screen h-full` for frameless. See {@link rootHeightClass}. */
  reelHeightClass: string
}

/** Shared across every screen that wraps its content in <MediumChrome> —
 *  Dashboard, PartyPick, PartyVote, PartyDeduction, DilemmaModal, ScoreBoard —
 *  so the frameless-medium padding rule and the framed-vs-frameless height rule
 *  live in one place instead of six. */
export function useMediumChromeInfo(eraId: string): MediumChromeInfo {
  const kind = mediumKind(eraId)
  const isFramelessMedium = kind === 'engraving' || kind === 'modern'
  return {
    kind,
    isFramelessMedium,
    rootHeightClass: isFramelessMedium ? 'min-h-screen h-full' : 'flex-1 min-h-0 flex flex-col',
    reelHeightClass: isFramelessMedium ? 'min-h-screen h-full' : 'flex-1 min-h-0',
  }
}

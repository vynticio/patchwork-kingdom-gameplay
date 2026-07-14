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
   * on `main` as the single scroll region, so they keep `min-h-screen`.
   */
  rootHeightClass: string
  /** Height class for the ReelFrame inside the root — fills the flex root for
   *  framed mediums, `min-h-screen` for frameless. See {@link rootHeightClass}. */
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
    rootHeightClass: isFramelessMedium ? 'min-h-screen' : 'flex-1 min-h-0 flex flex-col',
    reelHeightClass: isFramelessMedium ? 'min-h-screen' : 'flex-1 min-h-0',
  }
}

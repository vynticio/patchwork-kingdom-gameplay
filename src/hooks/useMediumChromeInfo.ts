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
}

/** Shared across every screen that wraps its content in <MediumChrome> —
 *  Dashboard, PartyPick, PartyVote, PartyDeduction, DilemmaModal — so the
 *  frameless-medium padding rule lives in one place instead of five. */
export function useMediumChromeInfo(eraId: string): MediumChromeInfo {
  const kind = mediumKind(eraId)
  return { kind, isFramelessMedium: kind === 'engraving' || kind === 'modern' }
}

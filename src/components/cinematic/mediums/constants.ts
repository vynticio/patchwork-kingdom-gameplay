import { REEL_BAR_HEIGHT } from '../ReelFrame'

/**
 * Top clearance (px) every chrome component in this directory must reserve
 * before its own header/masthead/tab content, so that content never collides
 * with `ReelFrame`'s absolutely-positioned reel top bar (`◈ PATCHWORK KINGDOM
 * — REEL …`), which every chrome component is always rendered inside.
 *
 * Derived from `ReelFrame.REEL_BAR_HEIGHT` plus a small buffer. If the reel
 * bar's height ever changes, this value (and every chrome component that
 * imports it) updates automatically — do not hardcode this as a literal
 * `56`/`pt-14`/`top-14` in an individual chrome component.
 */
export const CHROME_TOP_CLEARANCE = REEL_BAR_HEIGHT + 4

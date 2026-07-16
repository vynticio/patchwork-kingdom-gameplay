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

/**
 * Top clearance (px) for `DesktopWindow` specifically. Unlike the other three
 * framed chrome components (`NewsprintMasthead`/`FederalFolder`/`GreenbarShell`),
 * every screen that renders `DesktopWindow` also passes `hideBar={true}` to its
 * parent `ReelFrame` (see Task 17 / commit history) — the reel bar is therefore
 * NEVER visible behind a `DesktopWindow`, so it doesn't need `CHROME_TOP_CLEARANCE`'s
 * full reel-bar-height allowance. A small fixed buffer is enough to clear the
 * still-visible corner marks / avoid the window touching the viewport edge.
 */
export const DESKTOP_WINDOW_TOP_CLEARANCE = 16

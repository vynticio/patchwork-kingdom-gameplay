import { useMediumChromeInfo } from './useMediumChromeInfo'
import type { MediumChromeInfo } from './useMediumChromeInfo'

/**
 * Wraps `useMediumChromeInfo` for screens that render with NO `<Layout>` ancestor
 * (PartyPick, PartyVote, PartyDeduction, DilemmaModal — see CLAUDE.md "Known
 * Issues" #4). `useMediumChromeInfo`'s framed-medium `rootHeightClass`
 * (`'flex-1 min-h-0 flex flex-col'`) assumes an ambient bounded flex parent
 * (Layout's `<main>`) to anchor against; without one it collapses to 0 height —
 * for EVERY framed medium (desktop/newsprint/federal/greenbar), not just
 * desktop. This hook gives those standalone screens their own explicit
 * viewport height instead, for any framed medium.
 */
export function useStandaloneScreenHeight(eraId: string): MediumChromeInfo {
  const info = useMediumChromeInfo(eraId)
  const isFramed = !info.isFramelessMedium
  return {
    ...info,
    rootHeightClass: isFramed ? 'h-[100dvh] flex flex-col overflow-hidden' : info.rootHeightClass,
  }
}

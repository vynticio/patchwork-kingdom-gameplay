import { useMediumChromeInfo } from './useMediumChromeInfo'
import type { MediumChromeInfo } from './useMediumChromeInfo'

/**
 * Wraps `useMediumChromeInfo` for screens that render with NO `<Layout>` ancestor
 * (PartyPick, PartyVote, PartyDeduction, DilemmaModal — see CLAUDE.md "Known
 * Issues" #4). `useMediumChromeInfo`'s framed-medium `rootHeightClass` assumes an
 * ambient bounded flex parent (Layout's `<main>`) to anchor `flex-1 min-h-0`
 * against; without one it collapses to 0 height. This hook gives those
 * standalone screens their own explicit viewport height instead.
 */
export function useStandaloneScreenHeight(eraId: string): MediumChromeInfo {
  const info = useMediumChromeInfo(eraId)
  const isDesktop = info.kind === 'desktop'
  return {
    ...info,
    rootHeightClass: isDesktop ? 'h-[100dvh] flex flex-col overflow-hidden' : info.rootHeightClass,
  }
}

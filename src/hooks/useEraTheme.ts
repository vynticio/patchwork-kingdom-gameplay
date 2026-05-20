import { useEffect } from 'react'
import type { EraVisualIdentity } from '../data/eraMeta'

export function useEraTheme(identity: EraVisualIdentity) {
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--era-accent', identity.accentColor)
    root.style.setProperty('--era-accent-dim', identity.accentColorDim)
    root.style.setProperty('--era-gradient-from', identity.gradientFrom)
    root.style.setProperty('--era-gradient-to', identity.gradientTo)
    return () => {
      root.style.removeProperty('--era-accent')
      root.style.removeProperty('--era-accent-dim')
      root.style.removeProperty('--era-gradient-from')
      root.style.removeProperty('--era-gradient-to')
    }
  }, [identity.accentColor])
}

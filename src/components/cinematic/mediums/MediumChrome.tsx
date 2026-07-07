import type { ReactNode } from 'react'
import type { MediumKind } from '../../../data/eraThemes'

export interface ChromeOpts { title?: string; caption?: string; menu?: string[] }
export interface ChromeParts {
  frameless: boolean; hasTitlebar: boolean; hasMenubar: boolean
  hasMasthead: boolean; hasFolderTab: boolean; hasSprockets: boolean; hasTaskbar: boolean
}
export function chromeParts(kind: MediumKind, _o: ChromeOpts): ChromeParts {
  const base = { frameless:false, hasTitlebar:false, hasMenubar:false,
    hasMasthead:false, hasFolderTab:false, hasSprockets:false, hasTaskbar:false }
  switch (kind) {
    case 'desktop':   return { ...base, hasTitlebar:true, hasMenubar:true, hasTaskbar:true }
    case 'newsprint': return { ...base, hasMasthead:true }
    case 'federal':   return { ...base, hasFolderTab:true }
    case 'greenbar':  return { ...base, hasSprockets:true }
    case 'engraving':
    case 'modern':    return { ...base, frameless:true }
  }
}

export function MediumChrome(
  { kind, title, caption, menu, children }:
  ChromeOpts & { kind: MediumKind; children: ReactNode },
) {
  const p = chromeParts(kind, { title, caption, menu })
  if (p.frameless) return <>{children}</>          // engraving / modern: no extra frame
  // desktop/newsprint/federal/greenbar delegate to their sub-chrome (Tasks 10–13),
  // each of which wraps {children}. Start as a pass-through; fill in per task.
  return <>{children}</>
}

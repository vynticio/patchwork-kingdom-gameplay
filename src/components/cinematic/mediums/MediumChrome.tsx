import type { ReactNode } from 'react'
import type { MediumKind } from '../../../data/eraThemes'
import { DesktopWindow } from './DesktopWindow'
import { NewsprintMasthead } from './NewsprintMasthead'
import { FederalFolder } from './FederalFolder'

// `caption`'s meaning is chrome-specific per `kind`: in `DesktopWindow` it's the
// title-bar subtitle text; in `NewsprintMasthead` it's specifically a year/date
// used in the dateline row (e.g. "Situation Report · 1915"); in `FederalFolder`
// it's the case/file number line next to the seal (e.g. "FILE №2 · 1943"), while
// `title` there is the protruding folder tab's file label.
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
  // desktop/newsprint/federal/greenbar delegate to their sub-chrome (Tasks 10–13).
  // Dispatch directly on `kind` — simpler than routing through chromeParts' booleans.
  if (kind === 'desktop') {
    return <DesktopWindow caption={caption} menu={menu}>{children}</DesktopWindow>
  }
  if (kind === 'newsprint') {
    return <NewsprintMasthead caption={caption} title={title}>{children}</NewsprintMasthead>
  }
  if (kind === 'federal') {
    return <FederalFolder title={title} caption={caption}>{children}</FederalFolder>
  }
  // greenbar: not yet implemented (Task 13) — pass-through.
  return <>{children}</>
}

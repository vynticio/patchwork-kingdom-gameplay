import type { ReactNode } from 'react'
import type { MediumKind } from '../../../data/eraThemes'
import { DesktopWindow, type DesktopWindowProps } from './DesktopWindow'
import { NewsprintMasthead, type NewsprintMastheadProps } from './NewsprintMasthead'
import { FederalFolder, type FederalFolderProps } from './FederalFolder'
import { GreenbarShell, type GreenbarShellProps } from './GreenbarShell'

// `caption`'s meaning is chrome-specific per `kind`: in `DesktopWindow` it's the
// title-bar subtitle text; in `NewsprintMasthead` it's specifically a year/date
// used in the dateline row (e.g. "Situation Report · 1915"); in `FederalFolder`
// it's the case/file number line next to the seal (e.g. "FILE №2 · 1943"), while
// `title` there is the protruding folder tab's file label; in `GreenbarShell`
// it's the run/date reference shown in the print header line and beside the
// boxed heading (e.g. "Job 0965 · Page 001"), while `title` there is the report
// label shown in the big VT323 heading and reused as the ASCII section band's
// label.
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
  { kind, title, caption, menu, desktop, newsprint, federal, greenbar, children }:
  ChromeOpts & {
    kind: MediumKind
    desktop?: Omit<DesktopWindowProps, 'children'>
    newsprint?: Omit<NewsprintMastheadProps, 'children'>
    federal?: Omit<FederalFolderProps, 'children'>
    greenbar?: Omit<GreenbarShellProps, 'children'>
    children: ReactNode
  },
) {
  const p = chromeParts(kind, { title, caption, menu })
  if (p.frameless) return <>{children}</>          // engraving / modern: no extra frame
  // desktop/newsprint/federal/greenbar delegate to their sub-chrome (Tasks 10–13).
  // Dispatch directly on `kind` — simpler than routing through chromeParts' booleans.
  if (kind === 'desktop') {
    return <DesktopWindow caption={caption} menu={menu} {...desktop}>{children}</DesktopWindow>
  }
  if (kind === 'newsprint') {
    return <NewsprintMasthead caption={caption} title={title} {...newsprint}>{children}</NewsprintMasthead>
  }
  if (kind === 'federal') {
    return <FederalFolder title={title} caption={caption} {...federal}>{children}</FederalFolder>
  }
  if (kind === 'greenbar') {
    return <GreenbarShell title={title} caption={caption} {...greenbar}>{children}</GreenbarShell>
  }
  return <>{children}</>
}

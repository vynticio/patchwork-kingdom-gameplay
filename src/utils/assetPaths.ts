import type { SyntheticEvent } from 'react'

export function getDilemmaImagePath(dilemmaId: string): string {
  return `/images/dilemmas/${dilemmaId.toLowerCase()}.jpg`
}

/**
 * `onError` handler for image-asset call sites: hides the nearest wrapping
 * element so a missing/broken image collapses cleanly instead of showing a
 * broken-image icon. Uses optional chaining so a DOM structure without a
 * wrapping `div` degrades silently rather than throwing.
 */
export function hideImageContainerOnError(e: SyntheticEvent<HTMLImageElement>): void {
  (e.target as HTMLImageElement).closest('div')?.style.setProperty('display', 'none')
}

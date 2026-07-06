import { useEffect } from 'react'

/**
 * Freeze the page behind a full-screen overlay so only ONE scrollbar is ever visible.
 *
 * Without this, an overlay (`fixed inset-0 overflow-y-auto`) scrolls its own content
 * while the page underneath (`<main class="overflow-auto">` + the document) keeps its
 * own scrollbar too — that's the "double scrollbar". `overscroll-contain` only stops
 * scroll *chaining*; it does not remove the second bar. Locking the background does.
 *
 * A module-level counter makes this safe when several overlays are open at once
 * (e.g. the Lexicon quiz over the dashboard walkthrough): the lock is released only
 * when the last active overlay unmounts. The actual freeze is a CSS class on <html>
 * (see `.pk-scroll-locked` in index.css) which sets `overflow:hidden` on html/body/main
 * — overflow:hidden preserves the current scroll position, so nothing jumps.
 */
let lockCount = 0

export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return
    lockCount += 1
    document.documentElement.classList.add('pk-scroll-locked')
    return () => {
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0) {
        document.documentElement.classList.remove('pk-scroll-locked')
      }
    }
  }, [active])
}

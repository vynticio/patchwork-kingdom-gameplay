import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Measure a container's content-box width and keep it updated as the element
 * resizes (via ResizeObserver). Returns `[ref, width]`; attach `ref` to the
 * element you want to measure. `width` is 0 until the first measurement, so
 * callers should provide a sensible fallback (see fitCellSize / clamp).
 */
export function useElementWidth<T extends HTMLElement = HTMLDivElement>(): [
  React.RefObject<T>,
  number,
] {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) setWidth(entry.contentRect.width)
    })
    observer.observe(el)
    setWidth(el.getBoundingClientRect().width)
    return () => observer.disconnect()
  }, [])

  return [ref, width]
}

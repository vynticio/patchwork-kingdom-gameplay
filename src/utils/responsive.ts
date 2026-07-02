// Pure geometry helpers for the mobile-first responsive pass.
// No DOM or React imports — unit-testable with `bun test`.

/** Clamp `n` into the inclusive range [min, max]. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

/**
 * Size (px) of one of `cols` equal cells that together fill `containerWidth`,
 * clamped to [opts.min, opts.max].
 *
 * Returns `opts.max` when the container has not been measured yet
 * (`containerWidth <= 0`) so the first paint uses the full desktop size instead
 * of collapsing to the minimum.
 */
export function fitCellSize(
  containerWidth: number,
  cols: number,
  opts: { min: number; max: number },
): number {
  if (containerWidth <= 0 || cols <= 0) return opts.max
  return clamp(Math.floor(containerWidth / cols), opts.min, opts.max)
}

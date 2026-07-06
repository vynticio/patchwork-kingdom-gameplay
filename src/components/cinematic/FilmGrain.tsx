/**
 * FilmGrain — full-bleed animated SVG fractal-noise overlay.
 *
 * Renders the shared `.pk-grain` layer (defined in src/index.css): an
 * absolutely positioned, oversized (`inset:-40%`) div whose background is an
 * inline-SVG `feTurbulence` fractal-noise data URI, blended with
 * `mix-blend-mode: overlay` at low opacity and jittered by the `pkGrain`
 * keyframes (1.2s, steps(4), infinite). `prefers-reduced-motion` disables the
 * jitter via the media query in index.css.
 *
 * Purely decorative: `aria-hidden`, `pointer-events: none` (via the class).
 * The parent element must be `position: relative` (or otherwise establish a
 * containing block) and should usually have `overflow: hidden`.
 */
export function FilmGrain({ className }: { className?: string }) {
  return <div aria-hidden className={className ? `pk-grain ${className}` : 'pk-grain'} />
}

import type { CSSProperties } from 'react'
import type { EraId } from './gameData'

/**
 * Per-era "medium" themes for the cinematic redesign — each era is rendered
 * in the visual medium of its own time (design handoff: "Per-Era Themes").
 *
 * Consumed by screens via `eraThemeVars(eraId)`:
 *
 *   <div style={eraThemeVars(currentEra.id)}>
 *     <h1 style={{ color: 'var(--pk-accent)' }}>…</h1>
 *   </div>
 *
 * Not wired into any screen yet — later restyle tasks consume it.
 */
export type MediumKind =
  | 'engraving'
  | 'newsprint'
  | 'federal'
  | 'greenbar'
  | 'desktop'
  | 'modern'

export interface EraTheme {
  /** Human-readable name of the era's visual medium. */
  medium: string
  /** Discriminated medium, drives `<MediumChrome>`. Always `pk-m-${kind}`. */
  kind: MediumKind
  /**
   * CSS class that paints the era's *medium* — the texture/chrome that makes the
   * era read as its own artifact (steel engraving, newsprint, federal form,
   * green-bar printout, 90s desktop OS, modern web). Applied to a themed
   * screen's root alongside `eraThemeVars(id)`. Defined in `styles/mediums.css`;
   * self-contained (paints via ::before/::after so no inner markup is needed).
   */
  mediumClass: string
  /** Screen background. */
  bg: string
  /** Card / panel surface. */
  surface: string
  /** Primary text color on `bg`/`surface`. */
  inkText: string
  /** Primary accent. */
  accent: string
  /** Secondary accent, where the medium has one. */
  accent2?: string
  /** Danger / alert / debt color. */
  danger: string
  /** Body/UI font stack override (defaults to the app's IBM Plex Mono). */
  fontBody?: string
  /** Display/heading font stack override (defaults to Playfair Display). */
  fontDisplay?: string
  /** Corner radius for cards ("0px" for print/terminal media). */
  radius: string
  /** CSS `filter` grade applied to hero photos (era-graded look). */
  heroFilter?: string
}

export const ERA_THEMES: Record<EraId, EraTheme> = {
  // I · 1875–1891 — steel-engraving film plate (sepia photogravure)
  E_GILDED: {
    medium: 'Steel-engraving film plate',
    kind: 'engraving',
    mediumClass: 'pk-m-engraving',
    bg: '#0b0805',
    surface: '#15100a',
    inkText: '#e8dcc4',
    accent: '#f0b23c',
    accent2: '#c9a45f',
    danger: '#fb7185',
    fontBody: '"IBM Plex Mono", monospace',
    fontDisplay: '"Playfair Display", serif',
    radius: '0px',
    heroFilter: 'sepia(.5) saturate(1.1) contrast(1.06) brightness(.58)',
  },
  // II · 1910–1921 — muckraker newsprint (broadsheet columns, rubber stamps)
  E_PROGRESSIVE: {
    medium: 'Muckraker newsprint',
    kind: 'newsprint',
    mediumClass: 'pk-m-newsprint',
    bg: '#e4ddca',
    surface: '#ece6d4',
    inkText: '#221c12',
    accent: '#a3202c',
    danger: '#a3202c',
    fontBody: '"IBM Plex Mono", monospace',
    fontDisplay: '"Playfair Display", serif',
    radius: '0px',
    heroFilter: 'sepia(.4) contrast(1.12) brightness(.9)',
  },
  // III · 1929–1945 — stamped federal form (manila case folder, engraved seals)
  E_NEW_DEAL: {
    medium: 'Stamped federal form',
    kind: 'federal',
    mediumClass: 'pk-m-federal',
    bg: '#d7cbad',
    surface: '#e0d6bc',
    inkText: '#2a241a',
    accent: '#2e5d3a',
    accent2: '#8f2c22',
    danger: '#8f2c22',
    fontBody: '"IBM Plex Mono", monospace',
    fontDisplay: '"Playfair Display", serif',
    radius: '0px',
    heroFilter: 'sepia(.3) saturate(.9) contrast(1.08) brightness(.85)',
  },
  // IV · 1960–1968 — mainframe green-bar printout (tractor-feed, ASCII bars)
  E_GREAT_SOCIETY: {
    medium: 'Mainframe green-bar printout',
    kind: 'greenbar',
    mediumClass: 'pk-m-greenbar',
    bg: '#dae7cd',
    surface: '#edf3e6',
    inkText: '#1e2a1c',
    accent: '#2f7d32',
    danger: '#a83232',
    fontBody: '"IBM Plex Mono", monospace',
    fontDisplay: 'VT323, monospace', // depended on by .pk-figure in mediums.css (no explicit font-family rule for greenbar — see mediums.css's .pk-m-greenbar comment)
    radius: '0px',
    heroFilter: 'saturate(.8) contrast(1.08) brightness(.85)',
  },
  // V · 1973–1993 — early-90s desktop OS (teal desktop, silver bevel chrome)
  E_MANAGED_CARE: {
    medium: 'Early-90s desktop OS',
    kind: 'desktop',
    mediumClass: 'pk-m-desktop',
    bg: '#0f8a8a',
    surface: '#c3c3c3',
    inkText: '#000000',
    accent: '#000080',
    accent2: '#007000',
    danger: '#c00000',
    fontBody: 'Tahoma, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    fontDisplay: 'Tahoma, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    radius: '0px',
    heroFilter: 'saturate(1.15) contrast(1.05) brightness(.9)',
  },
  // VI · 2009–2020 — modern web dashboard (white cards, soft shadows)
  E_ACA_ERA: {
    medium: 'Modern web dashboard',
    kind: 'modern',
    mediumClass: 'pk-m-modern',
    bg: '#f1f5f9',
    surface: '#ffffff',
    inkText: '#0f172a',
    accent: '#2563eb',
    accent2: '#7c3aed',
    danger: '#dc2626',
    fontBody: '-apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    fontDisplay: '-apple-system, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    radius: '12px', // depended on by .pk-surface / .pk-btn-primary in mediums.css — both already
    // render at 12px via the inline `borderRadius: var(--pk-radius, 0px)` cascade, so
    // .pk-m-modern has no explicit border-radius rule of its own (see mediums.css's
    // .pk-m-modern comment). Also the only era whose `surface` (#ffffff) needs no
    // explicit .pk-surface background override for the same reason.
  },
}

/** Extra ACA-only semantic accents kept off the shared shape (README lists 5). */
export const ACA_EXTRA_ACCENTS = { green: '#16a34a', amber: '#d97706' } as const

/**
 * Returns the era's theme as CSS custom properties, for use as an inline
 * `style` on a screen's root element. Fallbacks default to the Gilded theme
 * so an unknown id never produces undefined vars.
 */
export function eraThemeVars(eraId: string): CSSProperties {
  const theme = ERA_THEMES[eraId as EraId] ?? ERA_THEMES.E_GILDED
  return {
    '--pk-bg': theme.bg,
    '--pk-surface': theme.surface,
    '--pk-ink': theme.inkText,
    '--pk-accent': theme.accent,
    '--pk-accent2': theme.accent2 ?? theme.accent,
    '--pk-danger': theme.danger,
    '--pk-font-body': theme.fontBody ?? '"IBM Plex Mono", monospace',
    '--pk-font-display': theme.fontDisplay ?? '"Playfair Display", serif',
    '--pk-radius': theme.radius,
  } as CSSProperties
}

/**
 * The era's medium CSS class (see `EraTheme.mediumClass`). Apply on the same
 * root that receives `eraThemeVars(id)` — the two together render the era in the
 * medium of its own time. Falls back to the Gilded engraving for unknown ids.
 */
export function eraMediumClass(eraId: string): string {
  return (ERA_THEMES[eraId as EraId] ?? ERA_THEMES.E_GILDED).mediumClass
}

/**
 * The era's `MediumKind` discriminator (see `EraTheme.kind`). Use this to
 * `switch` exhaustively in chrome components instead of string-matching
 * `mediumClass`. Falls back to the Gilded engraving for unknown ids.
 */
export function mediumKind(eraId: string): MediumKind {
  return (ERA_THEMES[eraId as EraId] ?? ERA_THEMES.E_GILDED).kind
}

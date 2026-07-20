import type { ReactNode } from 'react'
import { CHROME_TOP_CLEARANCE } from './constants'

/**
 * NewsprintMasthead — the muckraker-newspaper chrome for the Progressive era.
 *
 * Per-screen masthead variants (mirroring the `desktopChromeConfig()` /
 * `desktop={{…}}` precedent in `DesktopWindow.tsx`), configured via the
 * `newsprint={{…}}` opts bag on `MediumChrome`:
 *
 * - `nameplate` (default, back-compat) — the full Clarion nameplate + dateline
 *   rule (handoff e1-dash, source.decoded.html:1000–1004). Legacy `title` /
 *   `caption` keep templating the dateline labels exactly as before.
 * - `desk`      — centered kicker + big Playfair headline + file-line under a
 *   double rule (e1-party, :1099).
 * - `section`   — slim one-row masthead: 26px Playfair section title at the
 *   start, file-line at the end, double rule below (e1-dil, :1115).
 * - `extra`     — centered red "— EXTRA · EXTRA —" kicker + 52px headline +
 *   subline, double rule below (e1-rec, :1144).
 * - `plain`     — no masthead at all; children render in the same flex shell
 *   with only the top clearance (e1-ver draws its own case-file header).
 *
 * The faint column-divider background treatment comes from the
 * `.pk-m-newsprint` class applied separately by the screen's root (see
 * `src/styles/mediums.css`) — this component must not paint an opaque
 * background over the content region or it will hide that treatment.
 *
 * Responsive: the nameplate/headlines scale down via `clamp()` instead of
 * overflowing, dateline/section rows stack vertically below `sm`.
 */
export type NewsprintVariant = 'nameplate' | 'desk' | 'section' | 'extra' | 'plain'

export interface NewsprintOpts {
  variant?: NewsprintVariant // default 'nameplate' (back-compat)
  kicker?: string // desk: small letterspaced line; extra: red "— EXTRA · EXTRA —" line
  headline?: string // desk (50px) / extra (52px) Playfair headline
  fileLine?: string // "File №1 · 1912 · {topic}" sub/right line (desk, section, extra)
  sectionTitle?: string // section variant's 26px Playfair title ("Editorial & Opinion")
  volume?: string // nameplate dateline overrides (default templated from legacy title/caption)
  report?: string
}

export interface NewsprintMastheadProps extends NewsprintOpts {
  title?: string
  caption?: string
  children: ReactNode
}

const INK = '#221c12'
const MUTED = '#5c5344'
const HAIRLINE_MUTED = '#443c2e'
const RED = '#a3202c'
const PLAYFAIR = `'Playfair Display', serif`

/** Pure descriptor — resolves the opts bag into what the masthead renders. */
export function newsprintChromeConfig(p: Omit<NewsprintMastheadProps, 'children'>): {
  variant: NewsprintVariant
  kicker?: string
  headline?: string
  fileLine?: string
  sectionTitle?: string
  volumeLabel: string
  reportLabel: string
} {
  return {
    variant: p.variant ?? 'nameplate',
    kicker: p.kicker,
    headline: p.headline,
    fileLine: p.fileLine,
    sectionTitle: p.sectionTitle,
    // Legacy title/caption templating kept byte-compatible; explicit
    // volume/report override the templated labels.
    volumeLabel: p.volume ?? (p.title ? `Vol. II — ${p.title}` : 'Vol. II'),
    reportLabel: p.report ?? (p.caption ? `Situation Report · ${p.caption}` : 'Situation Report'),
  }
}

type NewsprintConfig = ReturnType<typeof newsprintChromeConfig>

/** The full Clarion nameplate + dateline (handoff :1000–1004) — unchanged. */
function NameplateMasthead({ cfg }: { cfg: NewsprintConfig }) {
  return (
    <div
      aria-hidden="true"
      className="flex-shrink-0 px-4 pb-3 sm:px-8 text-center"
      style={{ borderBottom: `3px double ${INK}`, paddingTop: CHROME_TOP_CLEARANCE }}
    >
      <div
        className="text-[9px] sm:text-[10px]"
        style={{ letterSpacing: '.3em', textTransform: 'uppercase', color: MUTED }}
      >
        Investigation Dashboard · Established 1875
      </div>
      <div
        title="The Patchwork Clarion"
        className="truncate"
        style={{
          fontFamily: PLAYFAIR,
          fontWeight: 900,
          fontSize: 'clamp(26px, 7vw, 64px)',
          lineHeight: 1,
          margin: '6px 0 8px',
        }}
      >
        The Patchwork Clarion
      </div>
      <div
        className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3 text-[8px] sm:text-[10px]"
        style={{
          letterSpacing: '.14em',
          textTransform: 'uppercase',
          color: HAIRLINE_MUTED,
          borderTop: `1px solid ${INK}`,
          borderBottom: `1px solid ${INK}`,
          padding: '6px 0',
        }}
      >
        <span className="truncate" title={cfg.volumeLabel} style={{ minWidth: 0 }}>
          {cfg.volumeLabel}
        </span>
        <span className="truncate" title={cfg.reportLabel} style={{ minWidth: 0 }}>
          {cfg.reportLabel}
        </span>
        <span>Price Two Cents</span>
      </div>
    </div>
  )
}

/** Centered kicker + headline + file-line (desk, :1099 / extra, :1144). */
function CenteredMasthead({ cfg }: { cfg: NewsprintConfig }) {
  const isExtra = cfg.variant === 'extra'
  return (
    <div
      aria-hidden="true"
      className="flex-shrink-0 px-4 pb-2.5 sm:px-8 text-center"
      style={{ borderBottom: `3px double ${INK}`, paddingTop: CHROME_TOP_CLEARANCE }}
    >
      {cfg.kicker && (
        <div
          className="truncate"
          title={cfg.kicker}
          style={
            isExtra
              ? // extra (:1144): Playfair 900, 20px, .3em tracking, red
                {
                  fontFamily: PLAYFAIR,
                  fontWeight: 900,
                  fontSize: 'clamp(14px, 2.5vw, 20px)',
                  letterSpacing: '.3em',
                  color: RED,
                }
              : // desk (:1099): 10px letterspaced uppercase, muted
                {
                  fontSize: 10,
                  letterSpacing: '.3em',
                  textTransform: 'uppercase',
                  color: MUTED,
                }
          }
        >
          {cfg.kicker}
        </div>
      )}
      {cfg.headline && (
        <div
          className="truncate"
          title={cfg.headline}
          style={{
            fontFamily: PLAYFAIR,
            fontWeight: 900,
            fontSize: isExtra ? 'clamp(30px, 6vw, 52px)' : 'clamp(28px, 5.5vw, 50px)',
            lineHeight: 1,
            marginTop: 4,
          }}
        >
          {cfg.headline}
        </div>
      )}
      {cfg.fileLine && (
        <div
          className="truncate"
          title={cfg.fileLine}
          style={{
            fontSize: 10,
            letterSpacing: '.16em',
            textTransform: 'uppercase',
            color: isExtra ? MUTED : HAIRLINE_MUTED,
            marginTop: 6,
          }}
        >
          {cfg.fileLine}
        </div>
      )}
    </div>
  )
}

/** Slim section-title | file-line row under a double rule (section, :1115). */
function SectionMasthead({ cfg }: { cfg: NewsprintConfig }) {
  return (
    <div
      aria-hidden="true"
      className="flex-shrink-0 flex flex-col gap-1 px-4 pb-2.5 sm:px-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
      style={{ borderBottom: `3px double ${INK}`, paddingTop: CHROME_TOP_CLEARANCE }}
    >
      <span
        className="truncate"
        title={cfg.sectionTitle}
        style={{ fontFamily: PLAYFAIR, fontWeight: 900, fontSize: 26, lineHeight: 1.1, minWidth: 0 }}
      >
        {cfg.sectionTitle}
      </span>
      {cfg.fileLine && (
        <span
          className="truncate"
          title={cfg.fileLine}
          style={{
            fontSize: 10,
            letterSpacing: '.16em',
            textTransform: 'uppercase',
            color: MUTED,
            minWidth: 0,
          }}
        >
          {cfg.fileLine}
        </span>
      )}
    </div>
  )
}

export function NewsprintMasthead(props: NewsprintMastheadProps) {
  const { children } = props
  const cfg = newsprintChromeConfig(props)

  // Masthead — decorative newspaper chrome, hidden from assistive tech.
  // Only `children` in the content region below remains exposed.
  let masthead: ReactNode = null
  switch (cfg.variant) {
    case 'nameplate':
      masthead = <NameplateMasthead cfg={cfg} />
      break
    case 'desk':
    case 'extra':
      masthead = <CenteredMasthead cfg={cfg} />
      break
    case 'section':
      masthead = <SectionMasthead cfg={cfg} />
      break
    case 'plain':
      masthead = null // ver draws its own case-file header
      break
  }

  return (
    <div className="absolute inset-0 flex flex-col" style={{ color: INK }}>
      {masthead}

      {/* Content region — deliberately no opaque background so the
          `.pk-m-newsprint` column-divider treatment shows through. With no
          masthead ('plain'), the content itself takes the top clearance so
          it still clears the reel bar. */}
      <div
        className="flex-1 min-h-0 overflow-auto"
        style={cfg.variant === 'plain' ? { paddingTop: CHROME_TOP_CLEARANCE } : undefined}
      >
        {children}
      </div>
    </div>
  )
}

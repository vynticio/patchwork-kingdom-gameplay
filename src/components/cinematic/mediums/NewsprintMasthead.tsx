import type { ReactNode } from 'react'
import { CHROME_TOP_CLEARANCE } from './constants'

/**
 * NewsprintMasthead — the muckraker-newspaper chrome for the Progressive era.
 *
 * Renders the nameplate ("The Patchwork Clarion") and its dateline rule on
 * cream newsprint, then the screen's content below. The faint column-divider
 * background treatment comes from the `.pk-m-newsprint` class applied
 * separately by the screen's root (see `src/styles/mediums.css`) — this
 * component must not paint an opaque background over the content region or
 * it will hide that treatment.
 *
 * Responsive: the nameplate scales down via `clamp()` instead of overflowing,
 * and the dateline row stacks vertically below `sm` instead of wrapping.
 */
export interface NewsprintMastheadProps {
  title?: string
  caption?: string
  children: ReactNode
}

const INK = '#221c12'
const MUTED = '#5c5344'
const HAIRLINE_MUTED = '#443c2e'

export function NewsprintMasthead({ title, caption, children }: NewsprintMastheadProps) {
  const volumeLabel = title ? `Vol. II — ${title}` : 'Vol. II'
  const reportLabel = caption ? `Situation Report · ${caption}` : 'Situation Report'

  return (
    <div className="absolute inset-0 flex flex-col" style={{ color: INK }}>
      {/* Masthead — decorative newspaper chrome. Purely decorative; hidden
          from assistive tech. Only `children` in the content region below
          remains exposed. */}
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
            fontFamily: `'Playfair Display', serif`,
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
          <span className="truncate" title={volumeLabel} style={{ minWidth: 0 }}>
            {volumeLabel}
          </span>
          <span className="truncate" title={reportLabel} style={{ minWidth: 0 }}>
            {reportLabel}
          </span>
          <span>Price Two Cents</span>
        </div>
      </div>

      {/* Content region — deliberately no opaque background so the
          `.pk-m-newsprint` column-divider treatment shows through. */}
      <div className="flex-1 min-h-0 overflow-auto">{children}</div>
    </div>
  )
}

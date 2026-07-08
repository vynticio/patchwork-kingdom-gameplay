import type { ReactNode } from 'react'
import { CHROME_TOP_CLEARANCE } from './constants'

/**
 * GreenbarShell — the mainframe-computer-printout chrome for the Great
 * Society era.
 *
 * Renders a small line-printer run header ("PATCHWORK KINGDOM /// IBM
 * SYSTEM/360 /// ...") followed by a boxed VT323 report title and an
 * `==== SECTION ====`-style ASCII band, then the screen's content below.
 * The alternating green bars and tractor-feed sprocket margins come from
 * the `.pk-m-greenbar` class applied separately by the screen's root (see
 * `src/styles/mediums.css`) — this component must not paint an opaque
 * background over the content region or it will hide that bar treatment,
 * and must inset its content so it never overlaps the 26px sprocket strips
 * painted by `.pk-m-greenbar::after` on both edges.
 *
 * `title` is the report label shown in the big VT323 heading (e.g. "System
 * Status Report") and reused as the ASCII section band's label; `caption`
 * is the run/date reference shown in the small print header line and beside
 * the heading (e.g. "Job 0965 · Page 001" — mirrors the handoff's "PAGE
 * 001" / "1960-1968" run tags).
 *
 * Responsive: the VT323 heading scales via `clamp()`, the print header line
 * truncates with an ellipsis instead of wrapping, and the ASCII band is a
 * fixed-length string clipped by `overflow:hidden` so it never forces
 * horizontal scroll at mobile widths.
 */
export interface GreenbarShellProps {
  title?: string
  caption?: string
  children: ReactNode
}

const INK = '#1e2a1c'
const ACCENT = '#2f7d32'
const DANGER = '#a83232'
const MONO = `"IBM Plex Mono", monospace`
const DISPLAY = 'VT323, monospace'

const ASCII_FILL = '===================================================='

export function GreenbarShell({ title, caption, children }: GreenbarShellProps) {
  const reportTitle = title ?? 'System Status Report'
  const runLabel = caption ?? 'Job 0965 · Page 001'
  const bandLabel = `== ${reportTitle.toUpperCase()} ${ASCII_FILL}`

  return (
    <div className="absolute inset-0 flex flex-col" style={{ color: INK, fontFamily: MONO }}>
      {/* Print-header chrome — decorative; hidden from assistive tech. Only
          `children` in the content region below remains exposed. */}
      <div aria-hidden="true" className="flex-shrink-0" style={{ paddingInline: 34, paddingTop: CHROME_TOP_CLEARANCE }}>
        <div
          title={`Patchwork Kingdom /// IBM System/360 /// ${runLabel}`}
          className="truncate text-[9px] sm:text-[10px]"
          style={{ color: ACCENT, letterSpacing: '.06em', minWidth: 0 }}
        >
          PATCHWORK KINGDOM /// IBM SYSTEM/360 /// {runLabel.toUpperCase()}
        </div>

        <div
          className="flex items-baseline justify-between gap-3 mt-2 pt-2 pb-2"
          style={{ borderTop: `2px solid ${INK}`, borderBottom: `2px solid ${INK}` }}
        >
          <span
            title={reportTitle}
            className="truncate"
            style={{
              fontFamily: DISPLAY,
              fontSize: 'clamp(20px, 6vw, 40px)',
              lineHeight: 0.85,
              minWidth: 0,
            }}
          >
            {reportTitle}
          </span>
          <span
            title={runLabel}
            className="truncate flex-shrink-0 text-[9px] sm:text-[11px]"
            style={{ letterSpacing: '.1em', maxWidth: '40%', minWidth: 0 }}
          >
            {runLabel.toUpperCase()}
          </span>
        </div>

        <div
          title={bandLabel}
          className="overflow-hidden whitespace-nowrap text-[9px] sm:text-[11px] mt-2"
          style={{ color: DANGER, letterSpacing: '.1em' }}
        >
          {bandLabel}
        </div>
      </div>

      {/* Content region — deliberately no opaque background so the
          `.pk-m-greenbar` bar/sprocket treatment shows through. Inset
          horizontally beyond the 26px sprocket margins. */}
      <div className="flex-1 min-h-0 overflow-auto mt-2" style={{ paddingInline: 34 }}>
        {children}
      </div>
    </div>
  )
}

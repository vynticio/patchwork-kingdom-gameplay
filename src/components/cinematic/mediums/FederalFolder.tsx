import type { ReactNode } from 'react'
import { CHROME_TOP_CLEARANCE } from './constants'

/**
 * FederalFolder — the stamped-government-form / manila-case-folder chrome
 * for the New Deal era.
 *
 * Renders a protruding manila folder tab (top-left, reads like a hanging
 * file poking above the case body) carrying the file label, an engraved
 * departmental seal (top-right), and a bordered "form" content area below.
 * The faint ruled-form-lines + red left-margin-rule treatment comes from
 * the `.pk-m-federal` class applied separately by the screen's root (see
 * `src/styles/mediums.css`) — this component must not paint an opaque
 * background over the content region or it will hide that treatment.
 *
 * `title` is the folder's file label (shown on the protruding tab, e.g.
 * "National Situation Schedule"); `caption` is the case/file number line
 * (shown beside the seal, e.g. "FILE №2 · 1943" — mirrors the handoff's
 * "CASE №1943-T" / "FILE №2 · 1943" tags).
 *
 * Responsive: below `sm` the tab and seal both shrink and tuck closer to
 * the edges instead of overflowing; the seal's text stays legible at a
 * smaller point size rather than being dropped.
 */
export interface FederalFolderProps {
  title?: string
  caption?: string
  children: ReactNode
}

const INK = '#2a241a'
const SURFACE = '#e0d6bc'
const ACCENT = '#2e5d3a'
const MUTED = '#5a5040'

export function FederalFolder({ title, caption, children }: FederalFolderProps) {
  const tabLabel = title ?? 'Case File'
  const captionLabel = caption ?? 'FORM PWK-2 (REV. 1940)'

  return (
    <div className="absolute inset-0 flex flex-col" style={{ color: INK, paddingTop: CHROME_TOP_CLEARANCE }}>
      {/* Folder tab — decorative chrome; hidden from assistive tech. Only
          `children` in the content area below remains exposed. */}
      <div
        aria-hidden="true"
        className="absolute left-3 sm:left-8"
        style={{
          // `top` (not the Tailwind `top-0` utility) so this reserves the same
          // reel-bar clearance as every other chrome — position:absolute escapes
          // the parent's paddingTop, so the offset must be set explicitly here
          // or this tab collides with ReelFrame's reel bar (see constants.ts).
          top: CHROME_TOP_CLEARANCE,
          maxWidth: 'calc(100% - 88px)',
          background: SURFACE,
          border: `1px solid ${INK}`,
          borderBottom: 'none',
          borderRadius: '6px 6px 0 0',
          padding: '4px 12px',
          fontSize: 10,
          letterSpacing: '.16em',
          textTransform: 'uppercase',
        }}
      >
        <span title={tabLabel} className="truncate block" style={{ minWidth: 0 }}>
          {tabLabel}
        </span>
      </div>

      {/* Engraved seal — decorative departmental stamp, opposite the tab. Same
          explicit-`top` reasoning as the folder tab above. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 96 96"
        className="absolute right-2 sm:right-6"
        style={{ top: CHROME_TOP_CLEARANCE + 4, width: 60, height: 60, transform: 'rotate(-8deg)', opacity: 0.85 }}
      >
        <circle cx="48" cy="48" r="42" fill="none" stroke={ACCENT} strokeWidth="2" />
        <circle cx="48" cy="48" r="34" fill="none" stroke={ACCENT} strokeWidth="1" strokeDasharray="2 3" />
        <text x="48" y="34" textAnchor="middle" fontSize="7" fill={ACCENT} style={{ letterSpacing: '.12em' }}>
          DEPT. OF THE
        </text>
        <text
          x="48"
          y="52"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill={ACCENT}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          UNION
        </text>
        <text x="48" y="66" textAnchor="middle" fontSize="7" fill={ACCENT} style={{ letterSpacing: '.12em' }}>
          FILE COPY
        </text>
      </svg>

      {/* Case number / caption line — sits between the seal and the form body. */}
      <div
        aria-hidden="true"
        className="flex-shrink-0 text-right pr-2 sm:pr-6"
        style={{ marginTop: 62, fontSize: 10, letterSpacing: '.14em', color: MUTED }}
      >
        <span title={captionLabel} className="truncate inline-block max-w-full align-bottom" style={{ minWidth: 0 }}>
          {captionLabel}
        </span>
      </div>

      {/* Form body — bordered like a stamped government form. Deliberately
          no opaque background so the `.pk-m-federal` ruled-lines + red
          margin-rule treatment shows through. */}
      <div
        className="flex-1 min-h-0 overflow-auto mx-2 mb-2 sm:mx-6 sm:mb-6 mt-2"
        style={{ border: `2px solid ${INK}` }}
      >
        {children}
      </div>
    </div>
  )
}

import type { CSSProperties, ReactNode } from 'react'

/**
 * DesktopFieldset — the 90s-OS inset `<fieldset><legend>` panel used
 * throughout the Managed Care era's desktop medium (e.g. "System Metrics",
 * "Case Docket", "Party Positions"). Desktop medium only.
 *
 * `minInlineSize: 0` stops the fieldset from forcing min-content width in
 * flex/grid layouts. Callers building a danger variant (e.g. a future
 * "Structural Debt Applied" panel) pass a `style` override, e.g.
 * `style={{ borderColor: '#c00000 #ffaaaa #ffaaaa #c00000', background: '#ffe0e0' }}`
 * plus a red-colored legend — no separate variant prop is needed.
 */
export function DesktopFieldset(
  { legend, className, style, children }:
  { legend: ReactNode; className?: string; style?: CSSProperties; children: ReactNode },
) {
  return (
    <fieldset
      className={className}
      style={{ border: '1px solid', borderColor: '#808080 #fff #fff #808080',
               padding: '10px 12px', minInlineSize: 0, ...style }}
    >
      <legend style={{ fontWeight: 700, padding: '0 5px' }}>{legend}</legend>
      {children}
    </fieldset>
  )
}

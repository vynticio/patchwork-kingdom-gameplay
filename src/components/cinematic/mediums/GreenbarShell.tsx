import type { ReactNode } from 'react'
import { CHROME_TOP_CLEARANCE } from './constants'

/**
 * GreenbarShell — the mainframe-computer-printout chrome for the Great
 * Society era.
 *
 * Per-screen chrome variants (mirroring the `desktopChromeConfig()` /
 * `desktop={{…}}`, `newsprintChromeConfig()` / `newsprint={{…}}`, and
 * `federalChromeConfig()` / `federal={{…}}` precedents), configured via the
 * `greenbar={{…}}` opts bag on `MediumChrome`:
 *
 * - `report` (default, back-compat) — the existing markup unchanged: a
 *   small line-printer run header ("PATCHWORK KINGDOM /// IBM SYSTEM/360 ///
 *   ...") followed by a boxed VT323 report title, optionally with a
 *   right-aligned `boxRight` field (e.g. an era/years tag or a status flag)
 *   when present. This is the chrome the handoff gives `e3-dash`/`e3-party`/
 *   `e3-dil`/`e3-rec` (source.decoded.html — see plan doc for line refs).
 * - `plain` — no print-header line, no boxed title: just the top-clearance
 *   flex shell wrapping the content region. `e3-ver` (ScoreBoard) draws its
 *   own two-part dossier header entirely in-body instead.
 *
 * The alternating green bars and tractor-feed sprocket margins come from
 * the `.pk-m-greenbar` class applied separately by the screen's root (see
 * `src/styles/mediums.css`) — this component must not paint an opaque
 * background over the content region or it will hide that bar treatment,
 * and must inset its content so it never overlaps the 26px sprocket strips
 * painted by `.pk-m-greenbar::after` on both edges.
 *
 * `title` is the report label shown in the big VT323 heading (e.g. "System
 * Status Report"); `caption` is the run/date reference shown in the small
 * print header line by default (e.g. "Job 0965 · Page 001" — mirrors the
 * handoff's "PAGE 001" / "1960-1968" run tags). `runLine` overrides the
 * composed print-header text outright when the legacy title/caption
 * composition isn't the right shape for a screen (e.g. PartyPick's operator
 * line). `boxRight` is an optional right-aligned field inside the boxed
 * title row (era years, a status flag) — omitted, the title renders alone.
 *
 * Responsive: the VT323 heading scales via `clamp()`, the print header line
 * truncates with an ellipsis instead of wrapping.
 */
export type GreenbarVariant = 'report' | 'plain'

export interface GreenbarOpts {
  variant?: GreenbarVariant // default 'report' (back-compat — dash/party/dil/rec keep the print-header + boxed title)
  runLine?: string // full print-header line text; default composes the legacy "PATCHWORK KINGDOM /// IBM SYSTEM/360 /// {caption}" from title/caption when omitted
  boxRight?: string // optional right-aligned field inside the boxed title row (era years / status flag); omitted → title renders alone, no flex-justify
}

export interface GreenbarShellProps extends GreenbarOpts {
  title?: string
  caption?: string
  children: ReactNode
}

const INK = '#1e2a1c'
const ACCENT = '#2f7d32'
const MONO = `"IBM Plex Mono", monospace`
const DISPLAY = 'VT323, monospace'

/** Pure descriptor — resolves the opts bag into what the shell chrome renders. */
export function greenbarChromeConfig(p: Omit<GreenbarShellProps, 'children'>): {
  variant: GreenbarVariant
  reportTitle: string
  runLine: string
  boxRight?: string
} {
  // Byte-compatible with the pre-config hardcoded fallbacks (title ??
  // 'System Status Report' / caption ?? 'Job 0965 · Page 001'). Resolved
  // unconditionally so the descriptor stays total even for the 'plain'
  // variant, which doesn't render these fields.
  const reportTitle = p.title ?? 'System Status Report'
  const runLabel = p.caption ?? 'Job 0965 · Page 001'
  return {
    variant: p.variant ?? 'report',
    reportTitle,
    runLine: p.runLine ?? `PATCHWORK KINGDOM /// IBM SYSTEM/360 /// ${runLabel.toUpperCase()}`,
    boxRight: p.boxRight,
  }
}

export function GreenbarShell({ title, caption, variant, runLine, boxRight, children }: GreenbarShellProps) {
  const cfg = greenbarChromeConfig({ title, caption, variant, runLine, boxRight })
  const isReport = cfg.variant === 'report'

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ color: INK, fontFamily: MONO, paddingTop: CHROME_TOP_CLEARANCE }}
    >
      {isReport && (
        /* Print-header chrome — decorative; hidden from assistive tech. Only
            `children` in the content area below remains exposed. */
        <div aria-hidden="true" className="flex-shrink-0" style={{ paddingInline: 34 }}>
          <div
            title={cfg.runLine}
            className="truncate text-[9px] sm:text-[10px]"
            style={{ color: ACCENT, letterSpacing: '.06em', minWidth: 0 }}
          >
            {cfg.runLine}
          </div>

          <div
            className={`mt-2 pt-2 pb-2 ${cfg.boxRight ? 'flex items-baseline justify-between gap-3' : ''}`}
            style={{ borderTop: `2px solid ${INK}`, borderBottom: `2px solid ${INK}` }}
          >
            <span
              title={cfg.reportTitle}
              className="truncate block"
              style={{
                fontFamily: DISPLAY,
                fontSize: 'clamp(20px, 6vw, 40px)',
                lineHeight: 0.85,
                minWidth: 0,
              }}
            >
              {cfg.reportTitle}
            </span>
            {cfg.boxRight && (
              <span
                title={cfg.boxRight}
                className="truncate flex-shrink-0 text-[9px] sm:text-[11px]"
                style={{ letterSpacing: '.1em', maxWidth: '40%', minWidth: 0 }}
              >
                {cfg.boxRight}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Content region — deliberately no opaque background so the
          `.pk-m-greenbar` bar/sprocket treatment shows through. Inset
          horizontally beyond the 26px sprocket margins. */}
      <div className="flex-1 min-h-0 overflow-auto mt-2" style={{ paddingInline: 34 }}>
        {children}
      </div>
    </div>
  )
}

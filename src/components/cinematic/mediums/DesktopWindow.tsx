import type { ReactNode } from 'react'
import { CHROME_TOP_CLEARANCE } from './constants'

/**
 * DesktopWindow — the 90s-desktop-OS window chrome for the Managed Care era.
 *
 * Renders the raised silver "window" (title bar + menu bar + content) that
 * sits on top of the teal desktop background (that backdrop comes from the
 * `.pk-m-desktop` class applied separately by the screen's root — not here),
 * plus a small desktop icon in the top-left corner and a taskbar pinned to
 * the bottom of the scene.
 *
 * Responsive: below `sm`, the desktop icon column is dropped, the window
 * shrinks to near full-bleed, the title-bar caption truncates with an
 * ellipsis instead of overflowing, the menu bar wraps, and the taskbar's
 * clock chip is hidden to save space.
 */
export interface DesktopWindowProps {
  caption?: string
  menu?: string[]
  children: ReactNode
}

const DEFAULT_MENU = ['File', 'Edit', 'View', 'Report', 'Help']

export function DesktopWindow({ caption, menu, children }: DesktopWindowProps) {
  const menuWords = menu && menu.length > 0 ? menu : DEFAULT_MENU
  const titleText = caption
    ? `Patchwork Kingdom — ${caption} [Managed Care]`
    : 'Patchwork Kingdom [Managed Care]'

  return (
    <div className="absolute inset-0">
      {/* Desktop icon — hidden below sm. Purely decorative chrome — hidden
          from assistive tech; only `children` in the content area below
          remains exposed. */}
      <div
        aria-hidden="true"
        className="hidden sm:block"
        style={{
          position: 'absolute',
          top: CHROME_TOP_CLEARANCE,
          left: 16,
          width: 64,
          textAlign: 'center',
          color: '#fff',
          textShadow: '1px 1px #000',
        }}
      >
        <div
          style={{
            width: 32,
            height: 28,
            margin: '0 auto',
            background: '#dfdfdf',
            border: '1px solid #fff',
            borderRightColor: '#404040',
            borderBottomColor: '#404040',
          }}
        />
        <div style={{ fontSize: 10, marginTop: 4 }}>Case Files</div>
      </div>

      {/* The window — Tailwind handles the responsive inset margins (near
          full-bleed below `sm`, generous insets at `sm` and up); inline
          style handles the exact bevel/background colors. */}
      <div
        className="absolute left-2 right-2 bottom-11 sm:left-9 sm:right-9 sm:bottom-[52px] flex flex-col"
        style={{
          top: CHROME_TOP_CLEARANCE,
          border: '2px solid',
          borderColor: '#dfdfdf #404040 #404040 #dfdfdf',
          background: '#c3c3c3',
        }}
      >
        {/* Title bar — decorative, hidden from assistive tech (see aria-hidden note above) */}
        <div
          aria-hidden="true"
          style={{
            height: 26,
            flexShrink: 0,
            background: 'linear-gradient(90deg,#000080,#1084d0)',
            color: '#fff',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 4px 0 7px',
            gap: 8,
          }}
        >
          <span
            title={titleText}
            className="truncate"
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              fontSize: 12,
              minWidth: 0,
            }}
          >
            {titleText}
          </span>
          <div style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
            {['_', '✕'].map((glyph) => (
              <div
                key={glyph}
                style={{
                  width: 18,
                  height: 16,
                  background: '#c3c3c3',
                  border: '1px solid',
                  borderColor: '#fff #404040 #404040 #fff',
                  color: '#000',
                  textAlign: 'center',
                  lineHeight: '14px',
                  fontSize: 11,
                }}
              >
                {glyph}
              </div>
            ))}
          </div>
        </div>

        {/* Menu bar — decorative, non-interactive */}
        <div
          aria-hidden="true"
          className="flex-wrap"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            fontSize: 11,
            padding: '5px 8px',
            borderBottom: '1px solid #808080',
            flexShrink: 0,
            color: '#000',
          }}
        >
          {menuWords.map((word) => (
            <span key={word}>
              <u>{word[0]}</u>
              {word.slice(1)}
            </span>
          ))}
        </div>

        {/* Content area */}
        <div style={{ padding: '14px 16px', overflow: 'auto', flex: 1, minHeight: 0 }}>
          {children}
        </div>
      </div>

      {/* Taskbar — decorative chrome */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 36,
          background: '#c3c3c3',
          borderTop: '2px solid #dfdfdf',
          display: 'flex',
          alignItems: 'center',
          padding: '0 6px',
          gap: 8,
        }}
      >
        <div
          style={{
            background: '#c3c3c3',
            border: '2px solid',
            borderColor: '#fff #404040 #404040 #fff',
            padding: '4px 12px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            color: '#000',
          }}
        >
          <div
            style={{
              width: 16,
              height: 14,
              background: 'linear-gradient(135deg,#c00,#00c 50%,#0c0,#cc0)',
            }}
          />
          Start
        </div>
        <div style={{ flex: 1 }} />
        <div
          className="hidden sm:block"
          style={{
            border: '2px solid',
            borderColor: '#808080 #fff #fff #808080',
            padding: '4px 10px',
            fontSize: 11,
            color: '#000',
          }}
        >
          10:40 AM
        </div>
      </div>
    </div>
  )
}

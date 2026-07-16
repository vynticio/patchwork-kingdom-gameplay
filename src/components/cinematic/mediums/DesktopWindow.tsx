import type { ReactNode } from 'react'
import { DESKTOP_WINDOW_TOP_CLEARANCE } from './constants'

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
export type DesktopButtons = 'both' | 'close' | 'none'
export interface DesktopTab { label: string; active?: boolean }
export interface DesktopWindowProps {
  caption?: string          // legacy fallback subtitle (kept for non-desktop callers)
  title?: string            // literal title-bar text; overrides the templated caption
  showMenu?: boolean        // default false — only the dashboard sets true
  menu?: string[]           // menu words when showMenu (defaults to DEFAULT_MENU)
  buttons?: DesktopButtons  // default 'both'
  desktopIcon?: boolean     // default false — only the dashboard sets true
  clock?: string            // default '10:40 AM'
  modal?: boolean           // default false — accept the prop but no-op for now (Task 2 implements rendering)
  tabs?: DesktopTab[]        // optional tab strip — accept the prop but no-op for now (Task 2 implements rendering)
  children: ReactNode
}

const DEFAULT_MENU = ['File', 'Edit', 'View', 'Report', 'Help']

export function desktopChromeConfig(p: Omit<DesktopWindowProps, 'children'>) {
  const titleText = p.title
    ? p.title
    : p.caption
      ? `Patchwork Kingdom — ${p.caption} [Managed Care]`
      : 'Patchwork Kingdom [Managed Care]'
  const buttons = p.buttons ?? 'both'
  const glyphs = buttons === 'none' ? [] : buttons === 'close' ? ['✕'] : ['_', '✕']
  return {
    titleText,
    showMenu: p.showMenu ?? false,
    menuWords: p.menu && p.menu.length ? p.menu : DEFAULT_MENU,
    buttons, glyphs,
    desktopIcon: p.desktopIcon ?? false,
    clock: p.clock ?? '10:40 AM',
    modal: p.modal ?? false,
    tabs: p.tabs,
  }
}

/** Shared navy title bar — used by both the normal window and the modal card. */
function TitleBar({ titleText, glyphs }: { titleText: string; glyphs: string[] }) {
  return (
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
        {glyphs.map((glyph) => (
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
  )
}

export function DesktopWindow(props: DesktopWindowProps) {
  const { children } = props
  const cfg = desktopChromeConfig(props)

  return (
    <div className="absolute inset-0">
      {/* Desktop icon — hidden below sm, and never shown in modal mode (a
          modal dialog doesn't have its own desktop icon). Purely decorative
          chrome — hidden from assistive tech; only `children` in the
          content area below remains exposed. */}
      {cfg.desktopIcon && !cfg.modal && (
        <div
          aria-hidden="true"
          className="hidden sm:block"
          style={{
            position: 'absolute',
            top: DESKTOP_WINDOW_TOP_CLEARANCE,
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
      )}

      {cfg.modal ? (
        <>
          {/* Dimmed parent — a decorative, content-less copy of the window
              shell with a grey (inactive) title bar, positioned exactly
              like the normal window. */}
          <div
            aria-hidden="true"
            className="absolute left-2 right-2 bottom-11 sm:left-9 sm:right-9 sm:bottom-[52px] flex flex-col"
            style={{
              top: DESKTOP_WINDOW_TOP_CLEARANCE,
              border: '2px solid',
              borderColor: '#dfdfdf #404040 #404040 #dfdfdf',
              background: '#c3c3c3',
              opacity: 0.5,
            }}
          >
            <div
              style={{
                height: 26,
                flexShrink: 0,
                background: 'linear-gradient(90deg,#7a7a7a,#a9a9a9)',
                color: '#fff',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                padding: '0 4px 0 7px',
                fontSize: 12,
              }}
            >
              {cfg.titleText}
            </div>
          </div>

          {/* Modal card — centered "Decision Required" dialog, floating
              over the dimmed parent. */}
          <div
            className="absolute flex flex-col"
            style={{
              top: DESKTOP_WINDOW_TOP_CLEARANCE + 60,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%',
              maxWidth: 'min(760px, calc(100% - 32px))',
              background: '#c3c3c3',
              border: '2px solid',
              borderColor: '#dfdfdf #404040 #404040 #dfdfdf',
              boxShadow: '6px 6px 0 rgba(0,0,0,.35)',
            }}
          >
            <TitleBar titleText={cfg.titleText} glyphs={cfg.glyphs} />
            <div style={{ padding: '18px 22px', overflow: 'auto' }}>{children}</div>
          </div>
        </>
      ) : (
        /* The window — Tailwind handles the responsive inset margins (near
            full-bleed below `sm`, generous insets at `sm` and up); inline
            style handles the exact bevel/background colors. */
        <div
          className="absolute left-2 right-2 bottom-11 sm:left-9 sm:right-9 sm:bottom-[52px] flex flex-col"
          style={{
            top: DESKTOP_WINDOW_TOP_CLEARANCE,
            border: '2px solid',
            borderColor: '#dfdfdf #404040 #404040 #dfdfdf',
            background: '#c3c3c3',
          }}
        >
          <TitleBar titleText={cfg.titleText} glyphs={cfg.glyphs} />

          {/* Tab strip — decorative chrome, e.g. "Verdict / World / Ledger" */}
          {cfg.tabs && cfg.tabs.length > 0 && (
            <div
              aria-hidden="true"
              style={{ display: 'flex', gap: 2, padding: '8px 10px 0', flexShrink: 0 }}
            >
              {cfg.tabs.map((tab) =>
                tab.active ? (
                  <div
                    key={tab.label}
                    style={{
                      background: '#c3c3c3',
                      border: '2px solid',
                      borderColor: '#fff #808080 #c3c3c3 #fff',
                      borderBottom: 'none',
                      fontWeight: 700,
                      position: 'relative',
                      top: 1,
                      padding: '5px 14px',
                      fontSize: 11,
                      color: '#000',
                    }}
                  >
                    {tab.label}
                  </div>
                ) : (
                  <div
                    key={tab.label}
                    style={{
                      background: '#b0b0b0',
                      border: '2px solid',
                      borderColor: '#dfdfdf #808080 #808080 #dfdfdf',
                      color: '#404040',
                      padding: '5px 14px',
                      fontSize: 11,
                    }}
                  >
                    {tab.label}
                  </div>
                )
              )}
            </div>
          )}

          {/* Menu bar — decorative, non-interactive */}
          {cfg.showMenu && (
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
              {cfg.menuWords.map((word) => (
                <span key={word}>
                  <u>{word[0]}</u>
                  {word.slice(1)}
                </span>
              ))}
            </div>
          )}

          {/* Content area */}
          <div style={{ padding: '14px 16px', overflow: 'auto', flex: 1, minHeight: 0 }}>
            {children}
          </div>
        </div>
      )}

      {/* Taskbar — decorative chrome, always present regardless of modal mode */}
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
          {cfg.clock}
        </div>
      </div>
    </div>
  )
}

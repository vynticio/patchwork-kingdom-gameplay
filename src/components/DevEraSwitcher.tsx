import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { DEV_ERA_SWITCHER_ENABLED } from '../utils/devMode'

/**
 * DEV-ONLY floating era switcher. Gated by {@link DEV_ERA_SWITCHER_ENABLED} — never
 * rendered in a production build unless VITE_DEV_ERA_SWITCHER='true' is set.
 *
 * Jumps straight to any era's intro (dispatch DEV_JUMP_TO_ERA), reconstructing the
 * accumulated world (patches / metrics / widgets) from all prior eras so the target
 * era looks like a real playthrough arrived there. Unscored.
 */
export function DevEraSwitcher() {
  const { state, dispatch, eraList, loc } = useGame()
  const [open, setOpen] = useState(true)

  if (!DEV_ERA_SWITCHER_ENABLED) return null

  return (
    <div
      dir="ltr"
      // z-20: above normal screen content but BELOW every overlay/popup (z-30+),
      // so modals and walkthroughs always sit on top of this dev-only panel.
      className="fixed bottom-3 start-3 z-20 font-mono text-[11px] select-none"
      style={{ maxWidth: '15rem' }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 rounded-t bg-fuchsia-600/90 px-2.5 py-1 font-bold uppercase tracking-widest text-white shadow-lg"
        style={{ letterSpacing: '.16em' }}
        title="Dev era switcher (VITE_DEV_ERA_SWITCHER)"
      >
        <span>⚙ DEV · ERAS</span>
        <span className="opacity-70">{open ? '▾' : '▸'}</span>
      </button>

      {open && (
        <div className="rounded-b border border-fuchsia-600/60 bg-ink-950/95 p-1.5 shadow-xl backdrop-blur">
          <div className="grid gap-1">
            {eraList.map((era, i) => {
              const active = i === state.currentEraIndex
              return (
                <button
                  key={era.id}
                  onClick={() => dispatch({ type: 'DEV_JUMP_TO_ERA', eraIndex: i })}
                  className={`flex items-baseline gap-2 rounded px-2 py-1 text-start transition-colors ${
                    active
                      ? 'bg-fuchsia-500/25 text-fuchsia-200'
                      : 'text-ink-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="w-4 shrink-0 text-fuchsia-400">{i + 1}</span>
                  <span className="flex-1 truncate">{loc(era.name)}</span>
                  <span className="shrink-0 text-[9px] text-ink-500">{era.years}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-1 px-2 pt-1 text-[9px] leading-tight text-ink-500">
            jumps to era intro · unscored · prior patches applied
          </p>
        </div>
      )}
    </div>
  )
}

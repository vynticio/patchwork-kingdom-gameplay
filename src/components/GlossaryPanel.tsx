import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { gameData } from '../data/gameData'
import { glossaryTermUnlockEra } from '../data/glossary'
import { selectUnlockedGlossaryTermIds } from '../engine/selectors'
import { eraThemeVars } from '../data/eraThemes'
import type { TermState } from '../types'

const BADGE: Record<'new' | TermState, { mark: string; cls: string }> = {
  new:        { mark: '○', cls: 'text-[color-mix(in_srgb,var(--pk-ink)_45%,transparent)]' },
  understood: { mark: '●', cls: 'text-amber-400' },
  mastered:   { mark: '◆', cls: 'text-emerald-400' },
}

/**
 * The Lexicon — per-player comprehension tracker. Terms grouped by the era that
 * introduces them (era-gated, no spoilers), each showing its ladder state, with a
 * per-era "understood" progress ribbon.
 */
export function GlossaryPanel() {
  const { state, dispatch, t, loc, actions, currentVoter, eraList } = useGame()
  const [search, setSearch] = useState('')

  const activePlayerId = currentVoter?.id ?? state.players[0]?.id ?? null
  const activePlayer = state.players.find(p => p.id === activePlayerId)
  const termStates = activePlayer?.termStates ?? {}

  const unlockedIds = selectUnlockedGlossaryTermIds(state)
  const q = search.trim().toLowerCase()

  // Group unlocked terms by their introducing era, in era order.
  const groups: { eraIdx: number; ids: string[] }[] = []
  for (let eraIdx = 0; eraIdx < eraList.length; eraIdx++) {
    const ids = Object.keys(gameData.glossary.clickable_terms).filter(id =>
      unlockedIds.has(id) &&
      (glossaryTermUnlockEra[id] ?? 0) === eraIdx &&
      (!q || loc(gameData.glossary.clickable_terms[id].term).toLowerCase().includes(q)),
    )
    if (ids.length) groups.push({ eraIdx, ids })
  }

  const understoodCount = Object.keys(termStates).length

  useScrollLock(state.glossaryPanelOpen)   // freeze the page behind the drawer

  // Same fix as Layout.tsx/TimelineFooter.tsx: this panel is a persistent,
  // globally-mounted overlay (App.tsx) that was hardcoded dark regardless of
  // era, which clashed with light mediums (e.g. ACA's "modern" theme). Follow
  // whichever era's dashboard is currently being viewed (viewingEraIndex),
  // same era the header/footer reflect when reviewing a past era.
  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex
  const themeVars = eraThemeVars(eraList[viewingIdx]?.id ?? eraList[0].id)

  return (
    <div
      className={`fixed top-0 end-0 h-full w-full sm:w-80 z-40 flex flex-col transition-transform duration-300 ${
        state.glossaryPanelOpen ? 'translate-x-0' : state.language === 'he' ? '-translate-x-full' : 'translate-x-full'
      }`}
      dir={state.language === 'he' ? 'rtl' : 'ltr'}
      style={{
        ...themeVars,
        background: 'var(--pk-surface)',
        borderInlineStart: '1px solid color-mix(in srgb, var(--pk-ink) 20%, transparent)',
        color: 'var(--pk-ink)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)' }}
      >
        <span
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)' }}
        >{t('lexicon_title')}</span>
        <button onClick={() => actions.toggleGlossaryPanel()}
          className="font-mono text-xs transition-colors hover:opacity-70"
          style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}>✕</button>
      </div>

      {/* Active player */}
      {activePlayer && (
        <div
          className="px-4 py-2 border-b"
          style={{ borderColor: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)' }}
        >
          <span className="font-mono text-xs" style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}>{t('glossary_collecting_for')}</span>{' '}
          <span className="font-mono text-xs font-bold" style={{ color: activePlayer.color }}>{activePlayer.name}</span>
          <span className="font-mono text-xs ms-2" style={{ color: 'color-mix(in srgb, var(--pk-ink) 35%, transparent)' }}>
            ({understoodCount} {t('lexicon_ribbon')})
          </span>
        </div>
      )}

      {/* Search */}
      <div
        className="px-4 py-3 border-b"
        style={{ borderColor: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)' }}
      >
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder={t('glossary_search_placeholder')}
          className="w-full font-mono text-xs px-3 py-2 outline-none focus:border-amber-500 transition-colors border"
          style={{
            background: 'color-mix(in srgb, var(--pk-ink) 6%, var(--pk-surface))',
            borderColor: 'color-mix(in srgb, var(--pk-ink) 25%, transparent)',
            color: 'var(--pk-ink)',
          }} />
      </div>

      {/* Grouped term list */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        {groups.map(({ eraIdx, ids }) => {
          const era = eraList[eraIdx]
          const known = ids.filter(id => termStates[id]).length
          return (
            <div key={eraIdx}>
              {/* Era header + ribbon */}
              <div
                className="px-4 pt-3 pb-1.5 sticky top-0"
                style={{ background: 'color-mix(in srgb, var(--pk-ink) 6%, var(--pk-surface))' }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'color-mix(in srgb, var(--pk-ink) 45%, transparent)' }}>{loc(era.name)}</span>
                  <span className="font-mono text-[10px]" style={{ color: 'color-mix(in srgb, var(--pk-ink) 35%, transparent)' }}>{known}/{ids.length} {t('lexicon_ribbon')}</span>
                </div>
                <div
                  className="h-0.5 rounded-full overflow-hidden"
                  style={{ background: 'color-mix(in srgb, var(--pk-ink) 15%, transparent)' }}
                >
                  <div className="h-full bg-amber-600 rounded-full transition-all duration-500"
                    style={{ width: `${ids.length ? (known / ids.length) * 100 : 0}%` }} />
                </div>
              </div>
              {/* Terms */}
              {ids.map(termId => {
                const st = (termStates[termId] ?? 'new') as 'new' | TermState
                const isNew = st === 'new'
                const b = BADGE[st]
                return (
                  <button key={termId} onClick={() => dispatch({ type: 'OPEN_GLOSSARY', termId })}
                    className="w-full flex items-center justify-between px-4 py-2.5 border-b transition-colors text-start hover:opacity-80"
                    style={{ borderColor: 'color-mix(in srgb, var(--pk-ink) 15%, transparent)' }}>
                    <span
                      className={`font-mono text-xs ${st === 'mastered' ? 'text-emerald-300' : isNew ? '' : 'text-amber-400'}`}
                      style={isNew ? { color: 'color-mix(in srgb, var(--pk-ink) 70%, transparent)' } : undefined}
                    >
                      {loc(gameData.glossary.clickable_terms[termId].term)}
                    </span>
                    <span className={`font-mono text-xs ${b.cls}`}>{b.mark}</span>
                  </button>
                )
              })}
            </div>
          )
        })}
        {groups.length === 0 && (
          <div className="px-4 py-6 font-mono text-xs text-center" style={{ color: 'color-mix(in srgb, var(--pk-ink) 35%, transparent)' }}>{t('glossary_no_results')}</div>
        )}
      </div>
    </div>
  )
}

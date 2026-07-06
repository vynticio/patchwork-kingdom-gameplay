import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { gameData } from '../data/gameData'
import { glossaryTermUnlockEra } from '../data/glossary'
import { selectUnlockedGlossaryTermIds } from '../engine/selectors'
import type { TermState } from '../types'

const BADGE: Record<'new' | TermState, { mark: string; cls: string }> = {
  new:        { mark: '○', cls: 'text-ink-500' },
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

  return (
    <div
      className={`fixed top-0 end-0 h-full w-full sm:w-80 bg-ink-900 border-s border-ink-700 z-40 flex flex-col transition-transform duration-300 ${
        state.glossaryPanelOpen ? 'translate-x-0' : state.language === 'he' ? '-translate-x-full' : 'translate-x-full'
      }`}
      dir={state.language === 'he' ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink-700">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-400">{t('lexicon_title')}</span>
        <button onClick={() => actions.toggleGlossaryPanel()}
          className="font-mono text-xs text-ink-500 hover:text-ink-300 transition-colors">✕</button>
      </div>

      {/* Active player */}
      {activePlayer && (
        <div className="px-4 py-2 border-b border-ink-700">
          <span className="font-mono text-xs text-ink-500">{t('glossary_collecting_for')}</span>{' '}
          <span className="font-mono text-xs font-bold" style={{ color: activePlayer.color }}>{activePlayer.name}</span>
          <span className="font-mono text-xs text-ink-600 ms-2">
            ({understoodCount} {t('lexicon_ribbon')})
          </span>
        </div>
      )}

      {/* Search */}
      <div className="px-4 py-3 border-b border-ink-700">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder={t('glossary_search_placeholder')}
          className="w-full bg-ink-800 border border-ink-600 text-ink-200 font-mono text-xs px-3 py-2 outline-none focus:border-amber-500 transition-colors placeholder-ink-600" />
      </div>

      {/* Grouped term list */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        {groups.map(({ eraIdx, ids }) => {
          const era = eraList[eraIdx]
          const known = ids.filter(id => termStates[id]).length
          return (
            <div key={eraIdx}>
              {/* Era header + ribbon */}
              <div className="px-4 pt-3 pb-1.5 bg-ink-950/40 sticky top-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-500">{loc(era.name)}</span>
                  <span className="font-mono text-[10px] text-ink-600">{known}/{ids.length} {t('lexicon_ribbon')}</span>
                </div>
                <div className="h-0.5 bg-ink-800 rounded-full overflow-hidden">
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
                    className="w-full flex items-center justify-between px-4 py-2.5 border-b border-ink-800 hover:bg-ink-800 transition-colors text-start">
                    <span className={`font-mono text-xs ${isNew ? 'text-ink-300' : st === 'mastered' ? 'text-emerald-300' : 'text-amber-400'}`}>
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
          <div className="px-4 py-6 font-mono text-xs text-ink-600 text-center">{t('glossary_no_results')}</div>
        )}
      </div>
    </div>
  )
}

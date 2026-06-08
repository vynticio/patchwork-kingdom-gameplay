import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { gameData } from '../data/gameData'
import { selectUnlockedGlossaryTermIds } from '../engine/selectors'

export function GlossaryPanel() {
  const { state, dispatch, t, loc, actions, currentVoter } = useGame()
  const [search, setSearch] = useState('')

  // Spoiler guard: only terms whose concept is active by the current era.
  const unlockedIds = selectUnlockedGlossaryTermIds(state)
  const allTerms = Object.entries(gameData.glossary.clickable_terms)
    .filter(([id]) => unlockedIds.has(id))
  const filtered = search.trim()
    ? allTerms.filter(([, gt]) =>
        loc(gt.term).toLowerCase().includes(search.toLowerCase())
      )
    : allTerms

  const activePlayerId = currentVoter?.id ?? state.players[0]?.id ?? null
  const activePlayer = state.players.find(p => p.id === activePlayerId)

  return (
    <div
      className={`fixed top-0 end-0 h-full w-80 bg-ink-900 border-s border-ink-700 z-40 flex flex-col transition-transform duration-300 ${
        state.glossaryPanelOpen ? 'translate-x-0' : state.language === 'he' ? '-translate-x-full' : 'translate-x-full'
      }`}
      dir={state.language === 'he' ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink-700">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-400">
          {t('glossary_panel_title')}
        </span>
        <button
          onClick={() => actions.toggleGlossaryPanel()}
          className="font-mono text-xs text-ink-500 hover:text-ink-300 transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Active player indicator */}
      {activePlayer && (
        <div className="px-4 py-2 border-b border-ink-700">
          <span className="font-mono text-xs text-ink-500">
            {t('glossary_collecting_for')}
          </span>{' '}
          <span className="font-mono text-xs font-bold" style={{ color: activePlayer.color }}>
            {activePlayer.name}
          </span>
          <span className="font-mono text-xs text-ink-600 ms-2">
            ({activePlayer.collectedTermIds.length} {t('glossary_terms_collected')})
          </span>
        </div>
      )}

      {/* Search */}
      <div className="px-4 py-3 border-b border-ink-700">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={t('glossary_search_placeholder')}
          className="w-full bg-ink-800 border border-ink-600 text-ink-200 font-mono text-xs px-3 py-2 outline-none focus:border-amber-500 transition-colors placeholder-ink-600"
        />
      </div>

      {/* Term list */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map(([termId, gt]) => {
          const isCollected = activePlayer?.collectedTermIds.includes(termId) ?? false
          return (
            <button
              key={termId}
              onClick={() => dispatch({ type: 'OPEN_GLOSSARY', termId })}
              className="w-full flex items-center justify-between px-4 py-2.5 border-b border-ink-800 hover:bg-ink-800 transition-colors text-start"
            >
              <span className={`font-mono text-xs ${isCollected ? 'text-amber-400' : 'text-ink-300'}`}>
                {loc(gt.term)}
              </span>
              {isCollected && (
                <span className="font-mono text-xs text-amber-600">✓</span>
              )}
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div className="px-4 py-6 font-mono text-xs text-ink-600 text-center">
            {t('glossary_no_results')}
          </div>
        )}
      </div>
    </div>
  )
}

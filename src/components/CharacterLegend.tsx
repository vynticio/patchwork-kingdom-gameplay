import { useState } from 'react'
import { useGame } from '../store/GameContext'

export function CharacterLegend() {
  const { revealedIndividualCharacters, loc } = useGame()
  const [expanded, setExpanded] = useState<string | null>(null)

  if (revealedIndividualCharacters.length === 0) return null

  return (
    <div className="mb-4">
      <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
        Actors
      </div>
      <div className="flex flex-wrap gap-2">
        {revealedIndividualCharacters.map(char => {
          const isOpen = expanded === char.characterId
          return (
            <button
              key={char.characterId}
              onClick={() => setExpanded(isOpen ? null : char.characterId)}
              className={`flex items-center gap-1.5 border font-mono text-xs px-2 py-1 transition-colors ${
                isOpen
                  ? 'border-amber-500 bg-amber-950 text-amber-300'
                  : 'border-ink-700 text-ink-300 hover:border-amber-600 hover:text-amber-400'
              }`}
            >
              <span>{char.avatarEmoji}</span>
              <span>{loc(char.displayedName)}</span>
            </button>
          )
        })}
      </div>
      {expanded && (() => {
        const char = revealedIndividualCharacters.find(c => c.characterId === expanded)
        if (!char) return null
        return (
          <div className="mt-2 border border-ink-700 bg-ink-900 px-3 py-2">
            <div className="font-mono text-xs text-amber-400 mb-0.5">
              {char.avatarEmoji} {loc(char.displayedName)}
            </div>
            <div className="font-mono text-xs text-ink-400 italic">
              {loc(char.metaVibe)}
            </div>
          </div>
        )
      })()}
    </div>
  )
}

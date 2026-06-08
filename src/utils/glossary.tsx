import { gameData } from '../data/gameData'
import { useGame } from '../store/GameContext'
import { selectUnlockedGlossaryTermIds } from '../engine/selectors'

export function GlossaryText({ text }: { text: string }) {
  const { state, dispatch } = useGame()
  const terms = gameData.glossary.clickable_terms
  const lang = state.language

  // Only highlight terms whose concept is active by the current era (no spoilers).
  const unlockedIds = selectUnlockedGlossaryTermIds(state)
  const termMap: Record<string, string> = {}
  for (const [id, gt] of Object.entries(terms)) {
    if (!unlockedIds.has(id)) continue
    const termStr = typeof gt.term === 'object' ? gt.term[lang] : gt.term
    termMap[termStr.toLowerCase()] = id
  }

  if (Object.keys(termMap).length === 0) return <>{text}</>

  const escaped = Object.keys(termMap).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, i) => {
        const termId = termMap[part.toLowerCase()]
        if (termId) {
          return (
            <span
              key={i}
              className="text-amber-400 underline decoration-dotted cursor-pointer hover:text-amber-300 transition-colors"
              onClick={() => dispatch({ type: 'OPEN_GLOSSARY', termId })}
            >
              {part}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

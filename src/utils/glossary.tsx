import { gameData } from '../data/gameData'
import { useGame } from '../store/GameContext'
import { selectUnlockedGlossaryTermIds } from '../engine/selectors'

/** Terms whose draw-in telegraph has already played this session (once per term). */
const animatedTerms = new Set<string>()

export function GlossaryText({ text }: { text: string }) {
  const { state, dispatch, currentVoter } = useGame()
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

  // Lexicon state for the player whose turn it is (or P1 outside a turn).
  const activePlayer = currentVoter ?? state.players[0]
  const termStates = activePlayer?.termStates ?? {}

  const escaped = Object.keys(termMap).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = text.split(pattern)

  return (
    <>
      {parts.map((part, i) => {
        const termId = termMap[part.toLowerCase()]
        if (!termId) return <span key={i}>{part}</span>

        const st = termStates[termId]              // undefined | 'understood' | 'mastered'
        const isNew = !st

        // Telegraph the draw-in once per term per session.
        let drawClass = ''
        if (isNew && !animatedTerms.has(termId)) {
          animatedTerms.add(termId)
          drawClass = ' pk-term-new'
        }

        const color =
          st === 'mastered'  ? 'text-emerald-300 hover:text-emerald-200'
          : st === 'understood' ? 'text-amber-300/80 hover:text-amber-200'
          : 'text-amber-400 hover:text-amber-300'

        return (
          <span
            key={i}
            className={`${color} underline decoration-dotted cursor-pointer transition-colors${drawClass}`}
            onClick={() => dispatch({ type: 'OPEN_GLOSSARY', termId })}
          >
            {part}
            {isNew && (
              <sup className="text-[0.6em] text-amber-500 ms-0.5 align-super select-none">✦</sup>
            )}
          </span>
        )
      })}
    </>
  )
}

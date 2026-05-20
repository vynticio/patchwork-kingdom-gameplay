import { useGame } from '../../store/GameContext'
import type { DashboardWidget } from '../../types'
import { gameData } from '../../data/gameData'

export function CharacterCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc } = useGame()
  const { characterData } = widget
  if (!characterData) return null

  const character = gameData.registry.characters[characterData.characterId]
  const evolution = character?.evolution_history[characterData.eraId]
  if (!character || !evolution) return null

  const entityTypeLabel: Record<string, string> = {
    individual: 'Individual',
    organization: 'Organization',
    political_party: 'Political Party',
  }

  return (
    <div className="h-full flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{evolution.avatar_emoji}</span>
        <div>
          <div className="font-mono text-xs font-bold text-white">{loc(evolution.displayed_name)}</div>
          <div className="font-mono text-xs text-ink-500">{entityTypeLabel[character.entity_type]}</div>
        </div>
      </div>
      <div className="font-mono text-xs text-amber-400 italic">{loc(evolution.meta_vibe)}</div>
      <p className="font-mono text-xs text-ink-400 leading-relaxed">{loc(evolution.symptom_hint)}</p>
    </div>
  )
}

import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'
import { institutionalEntities } from '../../data/orgs'

/** Kind → i18n translation key. */
const KIND_KEY = {
  organization:    'entity_kind_organization',
  interest_group:  'entity_kind_interest_group',
  politician:      'entity_kind_politician',
  law:             'entity_kind_law',
} as const

export function OrgCardWidget({ widget }: { widget: DashboardWidget }) {
  const { loc, t } = useGame()
  const { orgData } = widget
  if (!orgData) return null

  const entity = institutionalEntities[orgData.entityId]
  const presence = entity?.presence[orgData.eraId]

  return (
    <div className="h-full flex flex-col gap-2">
      {/* Emoji + kind badge row */}
      <div className="flex items-center gap-2">
        <span className="text-xl leading-none flex-shrink-0" aria-hidden="true">
          {orgData.emoji}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400 border border-amber-500/40 px-1.5 py-0.5">
          {t(KIND_KEY[orgData.kind])}
        </span>
      </div>

      {/* Era role */}
      {presence && (
        <p className="font-mono text-xs font-bold text-white leading-snug">
          {loc(presence.role)}
        </p>
      )}

      {/* Blurb (== widget.description, already era-scoped by the reducer) */}
      <p className="font-mono text-xs text-ink-300 leading-relaxed flex-1 min-h-0 overflow-hidden">
        {loc(widget.description)}
      </p>
    </div>
  )
}

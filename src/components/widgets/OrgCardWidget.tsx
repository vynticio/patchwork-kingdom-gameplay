import type { DashboardWidget } from '../../types'
import { useGame } from '../../store/GameContext'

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
      <p className="font-mono text-xs font-bold leading-snug" style={{ color: 'var(--pk-ink, #ffffff)' }}>
        {loc(orgData.role)}
      </p>

      {/* Blurb (== widget.description, already era-scoped by the reducer) */}
      <p className="font-mono text-xs leading-relaxed flex-1 min-h-0 overflow-hidden" style={{ color: 'var(--pk-ink, #d6d3d1)', opacity: 0.85 }}>
        {loc(widget.description)}
      </p>
    </div>
  )
}

import { useGame } from '../store/GameContext'
import { parties } from '../data/playerConfig'

const PARTY_BADGE_PHASES = new Set([
  'PARTY_PICK', 'PARTY_DEDUCTION', 'PARTY_VOTE', 'DILEMMA_REVEAL',
])

export function Layout({ children }: { children: React.ReactNode }) {
  const { state, dispatch, t, loc, currentEra } = useGame()
  const dir = state.language === 'he' ? 'rtl' : 'ltr'
  const showPartyBadge = PARTY_BADGE_PHASES.has(state.phase)

  return (
    // Fixed-viewport shell: the outer element is exactly one screen tall and never
    // scrolls itself, so <main> below is the SINGLE scroll region. min-h-screen here
    // (with an unbounded main) let main grow past the viewport, which made the document
    // scroll to reveal main AND main scroll internally — that was the double scrollbar.
    <div dir={dir} className="h-[100dvh] overflow-hidden bg-ink-950 flex flex-col">
      <header className="border-b border-ink-700 bg-ink-900 px-4 py-2 flex items-center gap-4 flex-shrink-0">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="font-mono text-amber-500 text-xs font-bold tracking-widest hidden sm:block">
            ◈ PATCHWORK KINGDOM
          </span>
          <span className="font-mono text-ink-500 text-xs hidden sm:block">|</span>
          <span className="font-mono text-xs truncate" style={{ color: 'var(--era-accent)' }}>{loc(currentEra.name)}</span>
          <span className="font-mono text-ink-600 text-xs">{currentEra.years}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink min-w-0 overflow-x-auto">
          {state.players.map(p => {
            const choiceId = state.dilemmaPartyChoices[p.id]
            const party = showPartyBadge && choiceId ? parties.find(party => party.id === choiceId) : null
            return (
              <div key={p.id} className="flex items-center gap-1.5 flex-shrink-0">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                <span className="font-mono text-xs text-ink-400 hidden md:block">{p.name}</span>
                {party && (
                  <span className="font-mono text-xs" title={loc(party.name)}>
                    {party.icon}
                  </span>
                )}
                <span className="font-mono text-xs font-bold" style={{ color: p.color }}>
                  {p.score}
                </span>
              </div>
            )
          })}
        </div>

        <button
          onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
          className="font-mono text-xs text-ink-400 border border-ink-700 px-2 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors flex-shrink-0"
        >
          {t('lang_toggle')}
        </button>
      </header>

      {/* min-h-0 is essential: without it a flex child's min-height is `auto` (its
          content size), so overflow-auto never bounds it. With it, main is capped to
          the leftover space under the header and becomes the one true scroll region.
          pb-14 clears the fixed TimelineFooter so the last content isn't hidden behind it. */}
      <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain pb-14 flex flex-col">
        {children}
      </main>
    </div>
  )
}

import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { GlossaryText } from '../utils/glossary'
import { parties } from '../data/playerConfig'
import type { PartyId } from '../types'

export function PartyPick() {
  const { state, currentDilemma, dispatch, t, loc } = useGame()
  const player = state.players[state.votingPlayerIndex]
  const [selected, setSelected] = useState<PartyId | null>(null)
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  if (!player || !currentDilemma) return null

  if (state.showPassScreen) {
    return (
      <div
        dir={dir}
        className="fixed inset-0 z-10 flex flex-col items-center justify-center"
        // Near-opaque scrim over the parallax backdrop — keeps the scene as ambience
        // while making the pass-device prompt unambiguous.
        style={{ backgroundColor: 'rgba(8, 24, 45, 0.92)', backdropFilter: 'blur(2px)' }}
      >
        <div
          className="font-mono text-xs text-ink-200 uppercase tracking-widest mb-4"
          style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
        >
          {t('pass_device_to')}
        </div>
        <div className="font-mono text-3xl font-bold mb-6" style={{ color: player.color }}>
          {player.name}
        </div>
        <button
          onClick={() => dispatch({ type: 'PASS_CONFIRMED' })}
          className="bg-amber-500 text-ink-950 font-mono font-bold px-8 py-3 tracking-wider uppercase"
        >
          {t('pass_ready')}
        </button>
      </div>
    )
  }

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4 pb-24">
      <div className="w-full max-w-3xl">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-2">
          {t('party_pick_step')} — <span style={{ color: player.color }}>{player.name}</span>
        </div>
        <h1 className="font-mono text-2xl font-bold text-white mb-2">{loc(currentDilemma.topic)}</h1>
        <p className="font-mono text-sm text-ink-400 mb-6"><GlossaryText text={loc(currentDilemma.the_historical_dilemma)} /></p>

        {currentDilemma.priming_metric && (
          <div className="border border-violet-700 bg-violet-950/30 p-4 mb-6">
            <div className="font-mono text-xs text-violet-400 uppercase mb-1">
              {t('priming_metric_label')}: {loc(currentDilemma.priming_metric.label)}
            </div>
            <div className="font-mono text-2xl font-bold text-white">
              {currentDilemma.priming_metric.value}
            </div>
            <div className="font-mono text-xs text-ink-400 mt-1">
              {loc(currentDilemma.priming_metric.explanation)}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {parties.map(p => (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className={`text-start border p-4 transition-colors ${
                selected === p.id
                  ? 'border-amber-500 bg-amber-950/20'
                  : 'border-ink-700 bg-ink-900 hover:border-ink-500'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                {p.svg ? (
                  <img
                    src={p.svg}
                    alt=""
                    className="w-10 h-10"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                ) : (
                  <span className="text-3xl">{p.icon}</span>
                )}
                <div className="font-mono font-bold text-sm" style={{ color: p.color }}>
                  {loc(p.name)}
                </div>
              </div>
              <div className="font-mono text-xs text-ink-300 leading-relaxed">{loc(p.description)}</div>
            </button>
          ))}
        </div>

        <button
          onClick={() => selected && dispatch({ type: 'SELECT_PARTY_FOR_DILEMMA', playerId: player.id, partyId: selected })}
          disabled={!selected}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase"
        >
          {t('party_pick_confirm')}
        </button>
      </div>
    </div>
  )
}

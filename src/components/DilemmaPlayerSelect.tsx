import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { Layout } from './Layout'

const PLAYER_OPTIONS = [
  { count: 1, labelKey: 'player_count_solo' as const, description: 'Just you, making history alone.' },
  { count: 2, labelKey: 'player_count_two' as const,  description: 'Two perspectives on the same moment.' },
  { count: 3, labelKey: 'player_count_three' as const, description: 'Three voices, one verdict.' },
]

export function DilemmaPlayerSelect() {
  const { actions, t, currentDilemma, state } = useGame()
  const [selected, setSelected] = useState<number | null>(null)

  const dilemmaNumber = state.currentDilemmaIndex + 1
  const totalDilemmas = state.currentDilemmaKeys.length

  return (
    <Layout>
      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mb-1">
          Dilemma {dilemmaNumber} / {totalDilemmas}
          {currentDilemma && (
            <span className="text-amber-600 ml-2">— {currentDilemma.topic}</span>
          )}
        </div>

        <h1 className="font-mono text-2xl font-bold text-white mb-2">
          {t('dilemma_player_select_title')}
        </h1>
        <p className="font-mono text-sm text-ink-400 mb-8">
          {t('dilemma_player_select_subtitle')}
        </p>

        <div className="space-y-3 mb-8">
          {PLAYER_OPTIONS.map(opt => (
            <button
              key={opt.count}
              onClick={() => setSelected(opt.count)}
              className={`w-full flex items-center gap-5 p-5 border text-left transition-colors ${
                selected === opt.count
                  ? 'border-amber-500 bg-amber-950'
                  : 'border-ink-700 bg-ink-900 hover:border-ink-500'
              }`}
            >
              <span className="font-mono text-3xl font-bold text-amber-500 w-8 text-center flex-shrink-0">
                {opt.count}
              </span>
              <div>
                <div className="font-mono text-sm font-bold text-white">{t(opt.labelKey)}</div>
                <div className="font-mono text-xs text-ink-400 mt-0.5">{opt.description}</div>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => selected !== null && actions.selectPlayerCount(selected)}
          disabled={selected === null}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
        >
          {t('proceed_to_characters')} →
        </button>
      </div>
    </Layout>
  )
}

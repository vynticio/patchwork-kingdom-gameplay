import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { maxPlayers, minPlayers, playerColors } from '../data/playerConfig'

export function PlayerSetup() {
  const { state, dispatch, t } = useGame()
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  const defaultNames = ['Player 1', 'Player 2', 'Player 3']
  const [names, setNames] = useState<string[]>(['', '', ''])
  const [count, setCount]  = useState(3)

  const activePlayers = names.slice(0, count)

  const handleChange = (i: number, value: string) => {
    setNames(prev => { const n = [...prev]; n[i] = value; return n })
  }

  const addPlayer = () => {
    if (count < maxPlayers) setCount(c => c + 1)
  }

  const removePlayer = () => {
    if (count > minPlayers) setCount(c => c - 1)
  }

  const handleStart = () => {
    const playerNames = activePlayers.map(
      (name, i) => name.trim() || defaultNames[i] || `Player ${i + 1}`
    )
    dispatch({ type: 'CONFIRM_SETUP', playerNames, playerCount: count })
  }

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex flex-col">
      {/* Language toggle */}
      <div className="flex justify-end p-4">
        <button
          onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
          className="font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors"
        >
          {t('lang_toggle')}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-12">
        <div className="w-full max-w-xl">

          {/* Branding */}
          <div className="mb-10 text-center">
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-3">
              ◈ {t('game_title')} ◈
            </div>
            <div className="font-mono text-ink-500 text-xs uppercase tracking-widest mb-8">
              {t('setup_tagline')}
            </div>
            <div className="border border-ink-800 bg-ink-900 p-6 text-start space-y-4">
              <p className="font-mono text-sm font-bold text-white leading-relaxed">
                {t('setup_pitch_1')}
              </p>
              <p className="font-mono text-xs text-ink-400 leading-relaxed">
                {t('setup_pitch_2')}
              </p>
              <p className="font-mono text-xs text-ink-500 leading-relaxed">
                {t('setup_pitch_3')}
              </p>
            </div>
          </div>

          {/* Player list */}
          <div className="mb-6">
            <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-4">
              {t('setup_players_label')}
            </div>

            <div className="space-y-2 mb-3">
              {activePlayers.map((name, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: playerColors[i] }}
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={e => handleChange(i, e.target.value)}
                    placeholder={defaultNames[i]}
                    maxLength={24}
                    className="flex-1 bg-ink-900 border border-ink-700 text-white font-mono text-sm px-4 py-2.5 placeholder:text-ink-600 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  {count > minPlayers && i === count - 1 && (
                    <button
                      onClick={removePlayer}
                      className="font-mono text-xs text-ink-500 hover:text-rose-400 transition-colors px-2 py-2.5 border border-ink-800 hover:border-rose-800"
                    >
                      {t('setup_remove_player')}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {count < maxPlayers && (
              <button
                onClick={addPlayer}
                className="font-mono text-xs text-ink-500 hover:text-amber-400 transition-colors border border-dashed border-ink-700 hover:border-amber-600 w-full py-2.5 tracking-wider"
              >
                {t('setup_add_player')}
              </button>
            )}
          </div>

          {/* Begin */}
          <button
            onClick={handleStart}
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3.5 tracking-wider uppercase transition-colors"
          >
            {t('start_game')}
          </button>

        </div>
      </div>
    </div>
  )
}

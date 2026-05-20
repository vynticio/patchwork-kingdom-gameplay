import { useEffect, useState } from 'react'
import { GameProvider, useGame } from './store/GameContext'
import { PlayerSetup }           from './components/PlayerSetup'
import { EraIntro }              from './components/EraIntro'
import { PartySelect }           from './components/PartySelect'
import { CatalystGate }          from './components/CatalystGate'
import { Dashboard }             from './components/Dashboard'
import { DilemmaPlayerSelect }   from './components/DilemmaPlayerSelect'
import { CharacterRegistry }     from './components/CharacterRegistry'
import { DilemmaModal }          from './components/DilemmaModal'
import { ScoreBoard }            from './components/ScoreBoard'
import { GameOver }              from './components/GameOver'
import { GlossaryQuiz }          from './components/GlossaryQuiz'
import { GlossaryPanel }         from './components/GlossaryPanel'
import { WalkthroughModal }      from './components/WalkthroughModal'
import type { GamePhase }        from './types'

function GlossaryToggleButton() {
  const { state, actions, t } = useGame()
  // Suppress during vote to protect secrecy
  if (state.phase === 'DILEMMA_VOTE') return null

  return (
    <button
      onClick={() => actions.toggleGlossaryPanel()}
      className="fixed bottom-4 end-4 z-30 bg-ink-800 border border-ink-700 hover:border-amber-500 hover:text-amber-400 text-ink-400 font-mono text-xs px-3 py-2 transition-colors flex items-center gap-1.5"
    >
      <span>📖</span>
      <span className="hidden sm:inline">{t('glossary_panel_toggle')}</span>
    </button>
  )
}

function GameRouter() {
  const { state, actions } = useGame()
  const [visible, setVisible]           = useState(true)
  const [renderedPhase, setRenderedPhase] = useState<GamePhase>(state.phase)
  const [showWalkthrough, setShowWalkthrough] = useState(() => {
    return localStorage.getItem('pk_walkthrough_seen') !== 'true'
  })

  const dismissWalkthrough = () => {
    localStorage.setItem('pk_walkthrough_seen', 'true')
    setShowWalkthrough(false)
  }

  useEffect(() => {
    if (state.phase !== renderedPhase) {
      setVisible(false)
      const timer = setTimeout(() => {
        setRenderedPhase(state.phase)
        setVisible(true)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [state.phase, renderedPhase])

  const phase = renderedPhase

  return (
    <>
      {showWalkthrough && <WalkthroughModal onDone={dismissWalkthrough} />}
      <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease-in-out' }}>
        {state.activeGlossaryTerm && <GlossaryQuiz />}
        {phase === 'SETUP'                  && <PlayerSetup />}
        {phase === 'ERA_INTRO'              && <EraIntro />}
        {phase === 'PARTY_SELECT'           && <PartySelect />}
        {phase === 'CATALYST_GATE'          && <CatalystGate />}
        {phase === 'DASHBOARD'              && <Dashboard />}
        {phase === 'DILEMMA_PLAYER_SELECT'  && <DilemmaPlayerSelect />}
        {phase === 'CHARACTER_DETECTIVE'    && <CharacterRegistry />}
        {(phase === 'DILEMMA_VOTE' || phase === 'DILEMMA_REVEAL') && <DilemmaModal />}
        {phase === 'ERA_SCORE_BOARD'     && <ScoreBoard />}
        {phase === 'GAME_OVER'           && <GameOver />}
      </div>
      {/* Glossary overlay — click-outside-to-close backdrop */}
      {state.glossaryPanelOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink-950/50"
          onClick={() => actions.toggleGlossaryPanel()}
        />
      )}
      <GlossaryPanel />
      <GlossaryToggleButton />
    </>
  )
}

export default function App() {
  return (
    <GameProvider>
      <GameRouter />
    </GameProvider>
  )
}

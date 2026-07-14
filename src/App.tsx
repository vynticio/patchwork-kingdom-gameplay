import { useEffect, useState } from 'react'
import { GameProvider, useGame } from './store/GameContext'
import { eraMeta } from './data/eraMeta'
import { useEraTheme } from './hooks/useEraTheme'
import { ParallaxScene } from './remotion/ParallaxScene'
import { SCENE_DATA } from './remotion/sceneData'
import { PlayerSetup }           from './components/PlayerSetup'
import { EraIntro }              from './components/EraIntro'
import { CatalystGate }          from './components/CatalystGate'
import { Dashboard }             from './components/Dashboard'

import { DilemmaModal }          from './components/DilemmaModal'
import { ScoreBoard }            from './components/ScoreBoard'
import { GameOver }              from './components/GameOver'
import { GlossaryQuiz }          from './components/GlossaryQuiz'
import { GlossaryPanel }         from './components/GlossaryPanel'
import { CaseBoard }             from './components/CaseBoard'
import { WalkthroughModal }      from './components/WalkthroughModal'
import { DashboardWalkthrough }  from './components/DashboardWalkthrough'
import { WidgetWalkthroughOverlay } from './components/WidgetWalkthroughOverlay'
import { PartyPick }             from './components/PartyPick'
import { PartyDeduction }        from './components/PartyDeduction'
import { PartyVote }             from './components/PartyVote'
import { TimelineFooter }        from './components/TimelineFooter'
import { DevEraSwitcher }        from './components/DevEraSwitcher'
import type { GamePhase }        from './types'


function GameRouter() {
  const { state, actions, currentEra } = useGame()
  const eraMeta_ = eraMeta[currentEra.id] ?? eraMeta['E_GILDED']
  useEraTheme(eraMeta_.visualIdentity)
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

  const hasScene = Boolean(SCENE_DATA[currentEra.id])
  const showBackdrop = hasScene && phase !== 'SETUP' && phase !== 'GAME_OVER'

  return (
    <>
      {/* Persistent animated era backdrop — fixed at z-0, survives phase transitions */}
      {showBackdrop && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <ParallaxScene key={currentEra.id} eraId={currentEra.id} introMode={phase === 'ERA_INTRO'} />
          {/* Dim veil for non-cinematic phases — keeps scene ambient but not distracting */}
          {phase !== 'ERA_INTRO' && (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.62)' }} />
          )}
        </div>
      )}

      {showWalkthrough && <WalkthroughModal onDone={dismissWalkthrough} />}
      <div style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease-in-out', position: 'relative', zIndex: 1 }}>
        {state.activeGlossaryTerm && <GlossaryQuiz />}
        {phase === 'SETUP'                  && <PlayerSetup />}
        {phase === 'ERA_INTRO'              && <EraIntro />}
        {phase === 'CATALYST_GATE'          && <CatalystGate />}
        {phase === 'DASHBOARD'              && <Dashboard />}
        {phase === 'DASHBOARD_WALKTHROUGH'  && <DashboardWalkthrough />}
        {phase === 'PARTY_PICK'             && <PartyPick />}
        {phase === 'PARTY_DEDUCTION'        && <PartyDeduction />}
        {phase === 'PARTY_VOTE'             && <PartyVote />}
        {phase === 'DILEMMA_REVEAL'         && <DilemmaModal />}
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
      <CaseBoard />
      <WidgetWalkthroughOverlay />
      <TimelineFooter />
      <DevEraSwitcher />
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

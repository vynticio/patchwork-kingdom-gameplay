import React, { createContext, useContext, useReducer } from 'react';
import type { GameState, LS, EntityNode, EntityEdge } from '../types';
import type { Era, Dilemma, Player, CatalystEvent, GlossaryTerm } from '../types';
import { gameData } from '../data/gameData';
import { gameReducer, initialState } from './gameReducer';
import type { GameAction } from './gameReducer';
import { useT } from '../i18n';
import type { TranslationKey } from '../i18n';
import {
  selectCurrentEra,
  selectCurrentDilemma,
  selectCurrentCatalyst,
  selectCurrentVoter,
  selectNextVoter,
  selectSortedPlayers,
  selectActivePatchDetails,
  selectCharactersForCurrentEra,
  selectIsLastDilemma,
  selectIsLastEra,
  selectEntityGraph,
  selectViewingEra,
  selectEraList,
  selectRevealedTimelineEvents,
  selectTimelineChartSeries,
  selectOrgEntityGraph,
  selectRevealedIndividualCharacters,
  type PatchDetail,
  type CharacterWithEvolution,
  type EraListItem,
  type TimelineEvent,
  type TimelineChartSeries,
  type RevealedCharacter,
} from '../engine/selectors';

interface GameContextValue {
  // Core
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  loc: (s: LS | string) => string;

  // Derived — never recompute in components
  currentEra: Era;
  viewingEra: Era;
  currentDilemma: Dilemma | null;
  currentCatalyst: CatalystEvent | null;
  currentVoter: Player | null;
  nextVoter: Player | null;
  sortedPlayers: Player[];
  activePatchDetails: PatchDetail[];
  charactersForEra: CharacterWithEvolution[];
  isLastDilemma: boolean;
  isLastEra: boolean;
  activeGlossaryTermData: GlossaryTerm | null;
  entityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  eraList: EraListItem[];
  revealedTimelineEvents: TimelineEvent[];
  timelineChartSeries: TimelineChartSeries[];
  orgEntityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  revealedIndividualCharacters: RevealedCharacter[];

  // Action helpers — call these instead of raw dispatch
  actions: {
    dismissCatalyst: () => void;
    advanceFromReveal: () => void;
    toggleGlossaryPanel: () => void;
    collectGlossaryTerm: (playerId: string, termId: string) => void;
    closeGlossaryWithCollection: (termId: string | null, wasCorrect: boolean, awardToPlayerId?: string) => void;
    toggleMiniDashboard: () => void;
  };
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const stateRef = React.useRef(state);
  React.useEffect(() => { stateRef.current = state; }, [state]);
  const t = useT(state.language);
  const loc = (s: LS | string): string =>
    typeof s === 'string' ? s : s[state.language];

  const actions = {
    dismissCatalyst() {
      dispatch({ type: 'DISMISS_CATALYST' });
    },
    advanceFromReveal() {
      dispatch({ type: 'APPLY_DILEMMA_OUTCOME' });
    },
    toggleGlossaryPanel() {
      dispatch({ type: 'TOGGLE_GLOSSARY_PANEL' });
    },
    toggleMiniDashboard() {
      dispatch({ type: 'TOGGLE_MINI_DASHBOARD' });
    },
    collectGlossaryTerm(playerId: string, termId: string) {
      dispatch({ type: 'COLLECT_GLOSSARY_TERM', playerId, termId });
    },
    closeGlossaryWithCollection(termId: string | null, wasCorrect: boolean, awardToPlayerId?: string) {
      dispatch({ type: 'CLOSE_GLOSSARY', playerId: awardToPlayerId, correct: wasCorrect });
      if (wasCorrect && termId) {
        const playerCount = stateRef.current.defaultPlayerCount;
        stateRef.current.players.slice(0, playerCount).forEach(p => {
          dispatch({ type: 'COLLECT_GLOSSARY_TERM', playerId: p.id, termId });
        });
      }
    },
  };

  const value: GameContextValue = {
    state,
    dispatch,
    t,
    loc,
    currentEra: selectCurrentEra(state),
    viewingEra: selectViewingEra(state),
    currentDilemma: selectCurrentDilemma(state),
    currentCatalyst: selectCurrentCatalyst(state),
    currentVoter: selectCurrentVoter(state),
    nextVoter: selectNextVoter(state),
    sortedPlayers: selectSortedPlayers(state),
    activePatchDetails: selectActivePatchDetails(state),
    charactersForEra: selectCharactersForCurrentEra(state),
    isLastDilemma: selectIsLastDilemma(state),
    isLastEra: selectIsLastEra(state),
    activeGlossaryTermData: state.activeGlossaryTerm
      ? (gameData.glossary.clickable_terms[state.activeGlossaryTerm] ?? null)
      : null,
    entityGraph: selectEntityGraph(state),
    eraList: selectEraList(state),
    revealedTimelineEvents: selectRevealedTimelineEvents(state),
    timelineChartSeries: selectTimelineChartSeries(state),
    orgEntityGraph: selectOrgEntityGraph(state),
    revealedIndividualCharacters: selectRevealedIndividualCharacters(state),
    actions,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

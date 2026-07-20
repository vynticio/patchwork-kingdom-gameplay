import React, { createContext, useContext, useReducer } from 'react';
import type { GameState, LS, EntityNode, EntityEdge, InstitutionalEntity, PartyId, DashboardWidget } from '../types';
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
  selectIsLastDilemma,
  selectIsLastEra,
  selectViewingEra,
  selectEraList,
  selectRevealedTimelineEvents,
  selectTimelineChartSeries,
  selectOrgEntityGraph,
  selectAllPartyDossiers,
  selectOrgsForCurrentEra,
  selectRelevantDashboardWidgets,
  selectCatalystChainNodes,
  selectPatchNameById,
  selectMetricTrajectory,
  selectEraDilemmaDocket,
  selectEraVerdicts,
  type MetricTrajectoryPoint,
  type DocketEntry,
  type EraVerdictEntry,
  type PatchDetail,
  type EraListItem,
  type TimelineEvent,
  type TimelineChartSeries,
  type CatalystChainNode,
  type PartyDossierEntry,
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
  isLastDilemma: boolean;
  isLastEra: boolean;
  activeGlossaryTermData: GlossaryTerm | null;
  eraList: EraListItem[];
  revealedTimelineEvents: TimelineEvent[];
  timelineChartSeries: TimelineChartSeries[];
  orgEntityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  partyDossiers: Record<PartyId, PartyDossierEntry[]>;
  orgsForEra: InstitutionalEntity[];
  /** `state.dashboardWidgets` filtered to what's still relevant to `viewingEra` — use this
   *  (not `state.dashboardWidgets`) when rendering the Dashboard masonry grid. */
  relevantDashboardWidgets: DashboardWidget[];
  catalystChainNodes: CatalystChainNode[];
  patchNameById: Record<string, LS>;
  metricTrajectory: MetricTrajectoryPoint[];
  eraDocket: DocketEntry[];
  /** The current era's resolved dilemmas as Verdict Dossier case-sheet entries. */
  eraVerdicts: EraVerdictEntry[];

  // Action helpers — call these instead of raw dispatch
  actions: {
    dismissCatalyst: () => void;
    advanceFromReveal: () => void;
    toggleGlossaryPanel: () => void;
    /** Advance a term up the Lexicon ladder for one player; forward-only, awards points on transition. */
    advanceTerm: (playerId: string, termId: string, to: 'understood' | 'mastered', points: number) => void;
    /** Durably flag that a player answered a term's inference quiz wrong (kills the first-try reward across modal close/reopen). */
    recordLexiconWrong: (playerId: string, termId: string) => void;
    closeGlossary: () => void;
    toggleMiniDashboard: () => void;
    /** Toggle the fullscreen Case Board overlay (cork-board patch chain). */
    toggleCaseBoard: () => void;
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
    toggleCaseBoard() {
      dispatch({ type: 'TOGGLE_CASE_BOARD' });
    },
    advanceTerm(playerId: string, termId: string, to: 'understood' | 'mastered', points: number) {
      dispatch({ type: 'ADVANCE_TERM', playerId, termId, to, points });
    },
    recordLexiconWrong(playerId: string, termId: string) {
      dispatch({ type: 'RECORD_LEXICON_WRONG', playerId, termId });
    },
    closeGlossary() {
      dispatch({ type: 'CLOSE_GLOSSARY' });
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
    isLastDilemma: selectIsLastDilemma(state),
    isLastEra: selectIsLastEra(state),
    activeGlossaryTermData: state.activeGlossaryTerm
      ? (gameData.glossary.clickable_terms[state.activeGlossaryTerm] ?? null)
      : null,
    eraList: selectEraList(state),
    revealedTimelineEvents: selectRevealedTimelineEvents(state),
    timelineChartSeries: selectTimelineChartSeries(state),
    orgEntityGraph: selectOrgEntityGraph(state),
    partyDossiers: selectAllPartyDossiers(state),
    orgsForEra: selectOrgsForCurrentEra(state),
    relevantDashboardWidgets: selectRelevantDashboardWidgets(state),
    metricTrajectory: selectMetricTrajectory(state),
    eraDocket: selectEraDilemmaDocket(state),
    eraVerdicts: selectEraVerdicts(state),
    // Static — derived from game data, no state dependency; stable across renders
    catalystChainNodes: React.useMemo(() => selectCatalystChainNodes(), []),
    patchNameById: React.useMemo(() => selectPatchNameById(), []),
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

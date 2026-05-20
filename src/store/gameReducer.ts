import type { GameState, Player, PlayerVote, MacroMetrics, MetricModifiers, DashboardWidget, PartyId } from '../types';
import { gameData, eraOrder as defaultEraOrder } from '../data/gameData';
import { playerColors } from '../data/playerConfig';
import { scoreVote, scoreDeduction } from '../engine/scoring';

// ─── Helpers (must be above initialState) ────────────────────────────────────
function applyMetrics(current: MacroMetrics, mods: MetricModifiers): MacroMetrics {
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  return {
    royal_treasury_or_federal_power:
      clamp(current.royal_treasury_or_federal_power + (mods.royal_treasury_or_federal_power ?? 0)),
    social_cohesion_or_labor_protection:
      clamp(current.social_cohesion_or_labor_protection + (mods.social_cohesion_or_labor_protection ?? 0)),
    market_capitalization_private:
      clamp(current.market_capitalization_private + (mods.market_capitalization_private ?? 0)),
    institutional_debt_index:
      clamp(current.institutional_debt_index + (mods.institutional_debt_index ?? 0)),
  };
}

function addPoints(players: Player[], playerId: string, delta: number): Player[] {
  return players.map(p =>
    p.id === playerId ? { ...p, score: Math.max(0, p.score + delta) } : p
  );
}

function initChartData(eraId: string): Record<string, Array<{ year: number; us_value: number; global_value: number }>> {
  const era = gameData.timeline.eras[eraId];
  const result: Record<string, Array<{ year: number; us_value: number; global_value: number }>> = {};
  for (const [chartId, chart] of Object.entries(era.era_dashboard.historical_charts)) {
    result[chartId] = Object.entries(chart.historical_data_up_to_now).map(([yr, vals]) => ({
      year: Number(yr),
      us_value: vals.us_value,
      global_value: vals.global_value,
    }));
  }
  return result;
}

// ─── Initial State — auto-starts at ERA_INTRO, no setup screen ───────────────
const firstEraId = defaultEraOrder[0];
const firstEra = gameData.timeline.eras[firstEraId];

export const initialState: GameState = {
  phase: 'SETUP',
  language: 'en',
  players: [
    { id: 'P1', name: 'Player 1', score: 0, color: playerColors[0], partyId: null, collectedTermIds: [] },
    { id: 'P2', name: 'Player 2', score: 0, color: playerColors[1], partyId: null, collectedTermIds: [] },
    { id: 'P3', name: 'Player 3', score: 0, color: playerColors[2], partyId: null, collectedTermIds: [] },
  ],
  eraOrder: [...defaultEraOrder],
  currentEraIndex: 0,
  currentCatalystKeys: Object.keys(firstEra.catalyst_events),
  currentCatalystIndex: 0,
  currentDilemmaKeys: Object.keys(firstEra.dilemmas),
  currentDilemmaIndex: 0,
  defaultPlayerCount: 2,
  currentDilemmaPlayerCount: 2,
  deductionPlayerIndex: 0,
  activePatchIds: [],
  dashboardWidgets: [
    // The metric panel is always pinned from game start
    {
      id: 'widget_metric_panel',
      type: 'metric_panel' as const,
      title: { en: 'National Health System Metrics', he: 'מדדי מערכת הבריאות הלאומית' },
      description: { en: 'Live macro-level indicators tracking the structural state of the system.', he: 'מדדי מאקרו חיים שעוקבים אחר המצב המבני של המערכת.' },
      sourceId: 'system',
      sourceType: 'system' as const,
      unlockedAtEraIndex: 0,
      size: 'medium' as const,
    },
    // Entity graph — always present, populates as entities emerge
    {
      id: 'widget_entity_graph',
      type: 'entity_graph' as const,
      title: { en: 'Causal Entity Graph', he: 'גרף ישויות סיבתי' },
      description: { en: 'Every entity emerging from the game — actors, patches, events — and their causal relationships.', he: 'כל ישות שצמחה מהמשחק — שחקנים, טלאים, אירועים — והקשרים הסיבתיים ביניהם.' },
      sourceId: 'system',
      sourceType: 'system' as const,
      unlockedAtEraIndex: 0,
      size: 'large' as const,
    },
  ],
  macroMetrics: {
    royal_treasury_or_federal_power: 50,
    social_cohesion_or_labor_protection: 50,
    market_capitalization_private: 50,
    institutional_debt_index: 0,
  },
  chartData: initChartData(firstEraId),
  currentVotes: [],
  votingPlayerIndex: 0,
  showPassScreen: false,
  characterAnswers: {},
  selectedStateCode: null,
  activeGlossaryTerm: null,
  glossaryPanelOpen: false,
  miniDashboardOpen: false,
  entityGraph: { nodes: [], edges: [] },
};

// ─── Action Types ──────────────────────────────────────────────────────────────
export type GameAction =
  | { type: 'SET_LANGUAGE'; lang: 'en' | 'he' }
  | { type: 'CONFIRM_SETUP'; playerNames: string[]; playerCount: number } // SETUP → ERA_INTRO
  | { type: 'ADVANCE_FROM_ERA_INTRO' }        // → PARTY_SELECT (first era) or CATALYST_GATE or DASHBOARD
  | { type: 'SET_DEFAULT_PLAYER_COUNT'; count: number }
  | { type: 'SELECT_PARTY'; playerId: string; partyId: PartyId }
  | { type: 'CONFIRM_PARTY_SELECTIONS' }      // PARTY_SELECT → ERA_INTRO
  | { type: 'DISMISS_CATALYST' }
  | { type: 'OPEN_DASHBOARD' }
  | { type: 'GO_TO_DILEMMA_SETUP' }           // Dashboard CTA → DILEMMA_PLAYER_SELECT
  | { type: 'SET_DILEMMA_PLAYER_COUNT'; count: number }  // updates currentDilemmaPlayerCount (no phase change)
  | { type: 'CONFIRM_DILEMMA_PLAYER_COUNT' }             // DILEMMA_PLAYER_SELECT → CHARACTER_DETECTIVE
  | { type: 'SUBMIT_CHARACTER_ANSWER'; characterId: string; optionId: string }
  | { type: 'ADVANCE_DEDUCTION_PLAYER' }      // move to next player in deduction hot-seat
  | { type: 'START_DILEMMA' }                 // CHARACTER_DETECTIVE CTA → DILEMMA_VOTE
  | { type: 'CAST_VOTE'; playerId: string; choiceId: string }
  | { type: 'CONFIRM_VOTE' }
  | { type: 'PASS_CONFIRMED' }
  | { type: 'REVEAL_DILEMMA' }
  | { type: 'APPLY_DILEMMA_OUTCOME' }
  | { type: 'NEXT_DILEMMA' }                  // alias for APPLY_DILEMMA_OUTCOME
  | { type: 'NEXT_ERA' }
  | { type: 'SELECT_STATE'; code: string | null }
  | { type: 'OPEN_GLOSSARY'; termId: string }
  | { type: 'CLOSE_GLOSSARY'; playerId?: string; correct?: boolean }
  | { type: 'TOGGLE_GLOSSARY_PANEL' }
  | { type: 'COLLECT_GLOSSARY_TERM'; playerId: string; termId: string }
  | { type: 'TOGGLE_MINI_DASHBOARD' }
  | { type: 'RESTART_GAME' };

// ─── Reducer ───────────────────────────────────────────────────────────────────
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    case 'SET_LANGUAGE':
      return { ...state, language: action.lang };

    case 'CONFIRM_SETUP': {
      const players = action.playerNames.map((name, i) => ({
        id: `P${i + 1}`,
        name: name.trim() || `Player ${i + 1}`,
        score: 0,
        color: playerColors[i],
        partyId: null as PartyId | null,
        collectedTermIds: [] as string[],
      }));
      return { ...state, players, defaultPlayerCount: action.playerCount, phase: 'ERA_INTRO' };
    }

    case 'ADVANCE_FROM_ERA_INTRO': {
      const hasCatalysts = state.currentCatalystKeys.length > 0;
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];

      // Spawn chart widgets for each chart in the era's historical_charts
      const chartWidgets: DashboardWidget[] = Object.entries(era.era_dashboard.historical_charts)
        .map(([chartId, chart]) => ({
          id: `widget_chart_${eraId}_${chartId}`,
          type: 'stat_chart' as const,
          title: chart.chart_title,
          description: chart.axis_y_label,
          sourceId: chartId,
          sourceType: 'chart' as const,
          unlockedAtEraIndex: state.currentEraIndex,
          size: 'large' as const,
          chartData: { chartId, eraId },
        }))
        .filter(w => !state.dashboardWidgets.some(existing => existing.id === w.id))

      // Spawn character widgets for all characters involved in this era's dilemmas
      const characterIds = [...new Set(
        Object.values(era.dilemmas).flatMap(d => d.characters_involved)
      )]
      const characterWidgets: DashboardWidget[] = characterIds.flatMap(charId => {
        const character = gameData.registry.characters[charId]
        const evolution = character?.evolution_history[eraId]
        if (!character || !evolution) return []
        const widgetId = `widget_char_${charId}_${eraId}`
        if (state.dashboardWidgets.some(w => w.id === widgetId)) return []
        return [{
          id: widgetId,
          type: 'character_card' as const,
          title: evolution.displayed_name,
          description: evolution.meta_vibe,
          sourceId: charId,
          sourceType: 'character' as const,
          unlockedAtEraIndex: state.currentEraIndex,
          size: 'small' as const,
          characterData: {
            characterId: charId,
            eraId,
            entity_type: character.entity_type,
            avatar_emoji: evolution.avatar_emoji,
          },
        }]
      })

      // On first era, route through PARTY_SELECT if any player hasn't chosen a party
      const needsPartySelect =
        state.currentEraIndex === 0 &&
        state.players.slice(0, state.defaultPlayerCount).some(p => p.partyId === null)

      return {
        ...state,
        currentDilemmaPlayerCount: state.defaultPlayerCount,
        dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets, ...characterWidgets],
        phase: needsPartySelect ? 'PARTY_SELECT' : hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD',
      };
    }

    case 'DISMISS_CATALYST': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];
      const catalystKey = state.currentCatalystKeys[state.currentCatalystIndex];
      const catalyst = era.catalyst_events[catalystKey];

      let newChartData = { ...state.chartData };
      if (catalyst?.graph_progression_update) {
        const { target_chart_id, new_data_points } = catalyst.graph_progression_update;
        const existing = newChartData[target_chart_id] ?? [];
        newChartData = { ...newChartData, [target_chart_id]: [...existing, ...new_data_points] };
      }

      // Spawn a catalyst_card widget from the dismissed catalyst
      let newDashboardWidgets = state.dashboardWidgets;
      if (catalyst) {
        const catalystWidget: DashboardWidget = {
          id: `widget_catalyst_${catalyst.id}`,
          type: 'catalyst_card',
          title: catalyst.title,
          description: catalyst.narrative_context,
          sourceId: catalyst.id,
          sourceType: 'catalyst',
          unlockedAtEraIndex: state.currentEraIndex,
          size: 'small',
          catalystData: { year: catalyst.year },
        }
        if (!newDashboardWidgets.some(w => w.id === catalystWidget.id)) {
          newDashboardWidgets = [...newDashboardWidgets, catalystWidget]
        }
      }

      const nextCatalystIndex = state.currentCatalystIndex + 1;
      const hasMoreCatalysts = nextCatalystIndex < state.currentCatalystKeys.length;

      return {
        ...state,
        chartData: newChartData,
        dashboardWidgets: newDashboardWidgets,
        currentCatalystIndex: nextCatalystIndex,
        phase: hasMoreCatalysts ? 'CATALYST_GATE' : 'DASHBOARD',
      };
    }

    case 'OPEN_DASHBOARD':
      return { ...state, phase: 'DASHBOARD' };

    // Dashboard CTA → player count picker for first dilemma
    case 'GO_TO_DILEMMA_SETUP':
      return {
        ...state,
        currentDilemmaPlayerCount: state.defaultPlayerCount,
        characterAnswers: {},
        phase: 'DILEMMA_PLAYER_SELECT',
      };

    // Stepper adjusts count without navigating
    case 'SET_DILEMMA_PLAYER_COUNT':
      return {
        ...state,
        currentDilemmaPlayerCount: action.count,
      };

    // Confirm count → navigate to CHARACTER_DETECTIVE
    case 'CONFIRM_DILEMMA_PLAYER_COUNT':
      return {
        ...state,
        deductionPlayerIndex: 0,
        phase: 'CHARACTER_DETECTIVE',
      };

    case 'SUBMIT_CHARACTER_ANSWER': {
      const { characterId, optionId } = action;
      const eraId = state.eraOrder[state.currentEraIndex];
      const char = gameData.registry.characters[characterId];
      const evolution = char?.evolution_history[eraId];
      if (!evolution) return state;

      const challenge = evolution.deduction_challenge;
      const selected = challenge.options.find(o => o.thesis_id === optionId);
      const isCorrect = scoreDeduction(selected, state.activePatchIds);

      // Award to the active players for this dilemma (first N by index)
      let players = state.players;
      if (isCorrect) {
        const activePlayers = state.players.slice(0, state.currentDilemmaPlayerCount);
        for (const p of activePlayers) {
          players = addPoints(players, p.id, challenge.points_value);
        }
      }

      return {
        ...state,
        players,
        characterAnswers: { ...state.characterAnswers, [characterId]: optionId },
      };
    }

    // CHARACTER_DETECTIVE CTA → start the hot-seat vote
    case 'START_DILEMMA':
      return {
        ...state,
        phase: 'DILEMMA_VOTE',
        currentVotes: [],
        votingPlayerIndex: 0,
        showPassScreen: false,
        deductionPlayerIndex: 0,
      };

    case 'CAST_VOTE': {
      const vote: PlayerVote = { playerId: action.playerId, choiceId: action.choiceId };
      return {
        ...state,
        currentVotes: [...state.currentVotes.filter(v => v.playerId !== action.playerId), vote],
      };
    }

    case 'CONFIRM_VOTE': {
      const nextVoterIndex = state.votingPlayerIndex + 1;
      // Use per-dilemma player count, not total players
      const allVoted = nextVoterIndex >= state.currentDilemmaPlayerCount;
      if (allVoted) {
        return { ...state, showPassScreen: false, phase: 'DILEMMA_REVEAL' };
      }
      return { ...state, votingPlayerIndex: nextVoterIndex, showPassScreen: true };
    }

    case 'PASS_CONFIRMED':
      return { ...state, showPassScreen: false };

    case 'REVEAL_DILEMMA':
      return { ...state, phase: 'DILEMMA_REVEAL' };

    case 'APPLY_DILEMMA_OUTCOME':
    case 'NEXT_DILEMMA': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];
      const dilemmaKey = state.currentDilemmaKeys[state.currentDilemmaIndex];
      const dilemma = era.dilemmas[dilemmaKey];
      const truth = dilemma?.historical_truth_node;

      let macroMetrics = state.macroMetrics;
      let activePatchIds = state.activePatchIds;
      let players = state.players;
      let dashboardWidgets = state.dashboardWidgets;

      if (truth) {
        const debt = truth.structural_debt_generated;
        macroMetrics = applyMetrics(macroMetrics, debt.metrics_modifiers);
        if (!activePatchIds.includes(debt.patch_id)) {
          activePatchIds = [...activePatchIds, debt.patch_id];
        }
        for (const vote of state.currentVotes) {
          const delta = scoreVote(vote, truth);
          players = addPoints(players, vote.playerId, delta);
        }
        // Spawn a patch_card widget for this resolved dilemma
        const patchWidget: DashboardWidget = {
          id: `widget_patch_${debt.patch_id}`,
          type: 'patch_card',
          title: debt.patch_name,
          description: truth.narrative_reveal,
          sourceId: debt.patch_id,
          sourceType: 'patch',
          unlockedAtEraIndex: state.currentEraIndex,
          size: 'medium',
          patchData: {
            patch_id: debt.patch_id,
            metrics_modifiers: debt.metrics_modifiers,
            penalty_points: debt.penalty_points,
          },
        }
        if (!dashboardWidgets.some(w => w.id === patchWidget.id)) {
          dashboardWidgets = [...dashboardWidgets, patchWidget]
        }
      }

      const nextDilemmaIndex = state.currentDilemmaIndex + 1;
      const hasMoreDilemmas = nextDilemmaIndex < state.currentDilemmaKeys.length;

      return {
        ...state,
        macroMetrics,
        activePatchIds,
        players,
        dashboardWidgets,
        currentDilemmaIndex: nextDilemmaIndex,
        currentDilemmaPlayerCount: state.defaultPlayerCount,
        currentVotes: [],
        votingPlayerIndex: 0,
        showPassScreen: false,
        deductionPlayerIndex: 0,
        characterAnswers: {},
        // Each new dilemma gets its own player count selection
        phase: hasMoreDilemmas ? 'DILEMMA_PLAYER_SELECT' : 'ERA_SCORE_BOARD',
      };
    }

    case 'NEXT_ERA': {
      const nextEraIndex = state.currentEraIndex + 1;
      const isGameOver = nextEraIndex >= state.eraOrder.length;
      if (isGameOver) return { ...state, phase: 'GAME_OVER' };

      const nextEraId = state.eraOrder[nextEraIndex];
      const nextEra = gameData.timeline.eras[nextEraId];

      return {
        ...state,
        currentEraIndex: nextEraIndex,
        currentCatalystKeys: Object.keys(nextEra.catalyst_events),
        currentCatalystIndex: 0,
        currentDilemmaKeys: Object.keys(nextEra.dilemmas),
        currentDilemmaIndex: 0,
        currentDilemmaPlayerCount: state.defaultPlayerCount,
        deductionPlayerIndex: 0,
        chartData: { ...state.chartData, ...initChartData(nextEraId) },
        currentVotes: [],
        votingPlayerIndex: 0,
        characterAnswers: {},
        phase: 'ERA_INTRO',
      };
    }

    case 'SET_DEFAULT_PLAYER_COUNT':
      return { ...state, defaultPlayerCount: action.count };

    case 'SELECT_PARTY':
      return {
        ...state,
        players: state.players.map(p =>
          p.id === action.playerId ? { ...p, partyId: action.partyId } : p
        ),
      };

    case 'CONFIRM_PARTY_SELECTIONS': {
      const hasCatalysts = state.currentCatalystKeys.length > 0;
      return { ...state, phase: hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD' };
    }

    case 'ADVANCE_DEDUCTION_PLAYER': {
      const next = state.deductionPlayerIndex + 1;
      if (next >= state.currentDilemmaPlayerCount) {
        return { ...state, deductionPlayerIndex: 0, phase: 'DILEMMA_VOTE' };
      }
      return { ...state, deductionPlayerIndex: next };
    }

    case 'SELECT_STATE':
      return { ...state, selectedStateCode: action.code };

    case 'OPEN_GLOSSARY':
      return { ...state, activeGlossaryTerm: action.termId };

    case 'CLOSE_GLOSSARY': {
      let players = state.players;
      if (action.correct && action.playerId) {
        players = addPoints(players, action.playerId, 10);
      }
      return { ...state, activeGlossaryTerm: null, players };
    }

    case 'TOGGLE_GLOSSARY_PANEL':
      return { ...state, glossaryPanelOpen: !state.glossaryPanelOpen };

    case 'TOGGLE_MINI_DASHBOARD':
      return { ...state, miniDashboardOpen: !state.miniDashboardOpen };

    case 'COLLECT_GLOSSARY_TERM': {
      const players = state.players.map(p =>
        p.id === action.playerId && !p.collectedTermIds.includes(action.termId)
          ? { ...p, collectedTermIds: [...p.collectedTermIds, action.termId] }
          : p
      );
      return { ...state, players };
    }

    case 'RESTART_GAME':
      return { ...initialState, language: state.language };

    default:
      return state;
  }
}

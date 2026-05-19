import type { GameState, Player, PlayerVote, MacroMetrics, MetricModifiers } from '../types';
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
    { id: 'P1', name: 'Player 1', score: 0, color: playerColors[0] },
    { id: 'P2', name: 'Player 2', score: 0, color: playerColors[1] },
    { id: 'P3', name: 'Player 3', score: 0, color: playerColors[2] },
  ],
  eraOrder: [...defaultEraOrder],
  currentEraIndex: 0,
  currentCatalystKeys: Object.keys(firstEra.catalyst_events),
  currentCatalystIndex: 0,
  currentDilemmaKeys: Object.keys(firstEra.dilemmas),
  currentDilemmaIndex: 0,
  currentDilemmaPlayerCount: 1,
  activePatchIds: [],
  unlockedWidgets: [],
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
};

// ─── Action Types ──────────────────────────────────────────────────────────────
export type GameAction =
  | { type: 'SET_LANGUAGE'; lang: 'en' | 'he' }
  | { type: 'CONFIRM_SETUP'; playerNames: string[] } // SETUP → ERA_INTRO
  | { type: 'ADVANCE_FROM_ERA_INTRO' }        // → CATALYST_GATE or DASHBOARD
  | { type: 'DISMISS_CATALYST' }
  | { type: 'OPEN_DASHBOARD' }
  | { type: 'GO_TO_DILEMMA_SETUP' }           // Dashboard CTA → DILEMMA_PLAYER_SELECT
  | { type: 'SET_DILEMMA_PLAYER_COUNT'; count: number }  // → CHARACTER_DETECTIVE
  | { type: 'SUBMIT_CHARACTER_ANSWER'; characterId: string; optionId: string }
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
      }));
      return { ...state, players, phase: 'ERA_INTRO' };
    }

    case 'ADVANCE_FROM_ERA_INTRO': {
      const hasCatalysts = state.currentCatalystKeys.length > 0;
      return { ...state, phase: hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD' };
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

      const newWidgets = catalyst?.widget_unlock
        ? [...state.unlockedWidgets, catalyst.widget_unlock]
        : state.unlockedWidgets;

      const nextCatalystIndex = state.currentCatalystIndex + 1;
      const hasMoreCatalysts = nextCatalystIndex < state.currentCatalystKeys.length;

      return {
        ...state,
        chartData: newChartData,
        unlockedWidgets: newWidgets,
        currentCatalystIndex: nextCatalystIndex,
        phase: hasMoreCatalysts ? 'CATALYST_GATE' : 'DASHBOARD',
      };
    }

    case 'OPEN_DASHBOARD':
      return { ...state, phase: 'DASHBOARD' };

    // Dashboard CTA → player count picker for first dilemma
    case 'GO_TO_DILEMMA_SETUP':
      return { ...state, phase: 'DILEMMA_PLAYER_SELECT', characterAnswers: {} };

    // Player picks 1–3 → show characters for this dilemma
    case 'SET_DILEMMA_PLAYER_COUNT':
      return {
        ...state,
        currentDilemmaPlayerCount: action.count,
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
      }

      const nextDilemmaIndex = state.currentDilemmaIndex + 1;
      const hasMoreDilemmas = nextDilemmaIndex < state.currentDilemmaKeys.length;

      return {
        ...state,
        macroMetrics,
        activePatchIds,
        players,
        currentDilemmaIndex: nextDilemmaIndex,
        currentVotes: [],
        votingPlayerIndex: 0,
        showPassScreen: false,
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
        currentDilemmaPlayerCount: 1,
        chartData: { ...state.chartData, ...initChartData(nextEraId) },
        currentVotes: [],
        votingPlayerIndex: 0,
        characterAnswers: {},
        phase: 'ERA_INTRO',
      };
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

    case 'RESTART_GAME':
      return { ...initialState, language: state.language };

    default:
      return state;
  }
}

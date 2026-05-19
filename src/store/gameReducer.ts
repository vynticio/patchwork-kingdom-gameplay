import type { GameState, Player, PlayerVote, MacroMetrics, MetricModifiers } from '../types';
import { GAME_DATA, ERA_ORDER, PLAYER_COLORS } from '../data/gameData';

// ─── Initial State ─────────────────────────────────────────────────────────────
export const INITIAL_STATE: GameState = {
  phase: 'SETUP',
  language: 'en',
  players: [],
  eraOrder: [...ERA_ORDER],
  currentEraIndex: 0,
  currentCatalystKeys: [],
  currentCatalystIndex: 0,
  currentDilemmaKeys: [],
  currentDilemmaIndex: 0,
  activePatchIds: [],
  unlockedWidgets: [],
  macroMetrics: {
    royal_treasury_or_federal_power: 50,
    social_cohesion_or_labor_protection: 50,
    market_capitalization_private: 50,
    institutional_debt_index: 0,
  },
  chartData: {},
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
  | { type: 'SETUP_PLAYERS'; players: Array<{ name: string }> }
  | { type: 'START_ERA' }
  | { type: 'ADVANCE_FROM_ERA_INTRO' }   // goes to CATALYST_GATE or DASHBOARD
  | { type: 'TRIGGER_CATALYST' }
  | { type: 'DISMISS_CATALYST' }
  | { type: 'OPEN_DASHBOARD' }
  | { type: 'GO_TO_CHARACTERS' }
  | { type: 'SUBMIT_CHARACTER_ANSWER'; characterId: string; optionId: string }
  | { type: 'START_DILEMMA' }
  | { type: 'CAST_VOTE'; playerId: string; choiceId: string }
  | { type: 'CONFIRM_VOTE' }          // moves to pass screen or resolution
  | { type: 'PASS_CONFIRMED' }         // pass screen dismissed, next player votes
  | { type: 'REVEAL_DILEMMA' }
  | { type: 'NEXT_DILEMMA' }
  | { type: 'END_ERA' }
  | { type: 'NEXT_ERA' }
  | { type: 'SELECT_STATE'; code: string | null }
  | { type: 'OPEN_GLOSSARY'; termId: string }
  | { type: 'CLOSE_GLOSSARY'; playerId?: string; correct?: boolean }
  | { type: 'RESTART_GAME' };

// ─── Helpers ───────────────────────────────────────────────────────────────────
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
  const era = GAME_DATA.timeline.eras[eraId];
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

// ─── Reducer ───────────────────────────────────────────────────────────────────
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    case 'SET_LANGUAGE':
      return { ...state, language: action.lang };

    case 'SETUP_PLAYERS': {
      const players: Player[] = action.players.map((p, i) => ({
        id: `P${i}`,
        name: p.name,
        score: 0,
        color: PLAYER_COLORS[i] ?? '#94a3b8',
      }));
      // Also initialize era 0 data
      const eraId = state.eraOrder[0];
      const era = GAME_DATA.timeline.eras[eraId];
      return {
        ...state,
        players,
        currentCatalystKeys: Object.keys(era.catalyst_events),
        currentCatalystIndex: 0,
        currentDilemmaKeys: Object.keys(era.dilemmas),
        currentDilemmaIndex: 0,
        chartData: initChartData(eraId),
        phase: 'ERA_INTRO',
      };
    }

    case 'ADVANCE_FROM_ERA_INTRO': {
      const hasCatalysts = state.currentCatalystKeys.length > 0;
      return { ...state, phase: hasCatalysts ? 'CATALYST_GATE' : 'DASHBOARD' };
    }

    case 'START_ERA': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = GAME_DATA.timeline.eras[eraId];
      const catalystKeys = Object.keys(era.catalyst_events);
      const dilemmaKeys = Object.keys(era.dilemmas);
      const chartData = initChartData(eraId);
      return {
        ...state,
        currentCatalystKeys: catalystKeys,
        currentCatalystIndex: 0,
        currentDilemmaKeys: dilemmaKeys,
        currentDilemmaIndex: 0,
        chartData,
        currentVotes: [],
        votingPlayerIndex: 0,
        characterAnswers: {},
        phase: 'ERA_INTRO',
      };
    }

    case 'TRIGGER_CATALYST': {
      return { ...state, phase: 'CATALYST_GATE' };
    }

    case 'DISMISS_CATALYST': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = GAME_DATA.timeline.eras[eraId];
      const catalystKey = state.currentCatalystKeys[state.currentCatalystIndex];
      const catalyst = era.catalyst_events[catalystKey];

      let newChartData = { ...state.chartData };
      if (catalyst?.graph_progression_update) {
        const { target_chart_id, new_data_points } = catalyst.graph_progression_update;
        const existing = newChartData[target_chart_id] ?? [];
        newChartData = {
          ...newChartData,
          [target_chart_id]: [...existing, ...new_data_points],
        };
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

    case 'GO_TO_CHARACTERS':
      return { ...state, phase: 'CHARACTER_DETECTIVE' };

    case 'SUBMIT_CHARACTER_ANSWER': {
      const { characterId, optionId } = action;
      const eraId = state.eraOrder[state.currentEraIndex];
      const char = GAME_DATA.registry.characters[characterId];
      const evolution = char?.evolution_history[eraId];
      if (!evolution) return state;

      const challenge = evolution.deduction_challenge;
      const selected = challenge.options.find(o => o.thesis_id === optionId);
      const isCorrect =
        selected?.is_correct_if_patch_present != null &&
        state.activePatchIds.includes(selected.is_correct_if_patch_present);

      // Award to ALL players who answered this correctly (single answer for group in hot-seat)
      let players = state.players;
      if (isCorrect) {
        for (const p of state.players) {
          players = addPoints(players, p.id, challenge.points_value);
        }
      }

      return {
        ...state,
        players,
        characterAnswers: { ...state.characterAnswers, [characterId]: optionId },
      };
    }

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
      const allVoted = nextVoterIndex >= state.players.length;
      if (allVoted) {
        return { ...state, showPassScreen: false, phase: 'DILEMMA_REVEAL' };
      }
      return { ...state, votingPlayerIndex: nextVoterIndex, showPassScreen: true };
    }

    case 'PASS_CONFIRMED':
      return { ...state, showPassScreen: false };

    case 'REVEAL_DILEMMA': {
      return { ...state, phase: 'DILEMMA_REVEAL' };
    }

    case 'NEXT_DILEMMA': {
      // Apply the structural debt from the revealed dilemma
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = GAME_DATA.timeline.eras[eraId];
      const dilemmaKey = state.currentDilemmaKeys[state.currentDilemmaIndex];
      const dilemma = era.dilemmas[dilemmaKey];
      const truth = dilemma?.historical_truth_node;

      let macroMetrics = state.macroMetrics;
      let activePatchIds = state.activePatchIds;
      let players = state.players;

      if (truth) {
        // Apply patch
        const debt = truth.structural_debt_generated;
        macroMetrics = applyMetrics(macroMetrics, debt.metrics_modifiers);
        if (!activePatchIds.includes(debt.patch_id)) {
          activePatchIds = [...activePatchIds, debt.patch_id];
        }

        // Score players based on their votes
        for (const vote of state.currentVotes) {
          const correct = vote.choiceId === truth.historical_choice_id;
          if (correct) {
            players = addPoints(players, vote.playerId, 20);
          } else {
            players = addPoints(players, vote.playerId, -debt.penalty_points);
          }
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
        phase: hasMoreDilemmas ? 'DILEMMA_VOTE' : 'ERA_SCORE_BOARD',
      };
    }

    case 'END_ERA': {
      // Apply patch from the LAST dilemma if we haven't yet
      return { ...state, phase: 'ERA_SCORE_BOARD' };
    }

    case 'NEXT_ERA': {
      const nextEraIndex = state.currentEraIndex + 1;
      const isGameOver = nextEraIndex >= state.eraOrder.length;
      if (isGameOver) {
        return { ...state, phase: 'GAME_OVER' };
      }

      const nextEraId = state.eraOrder[nextEraIndex];
      const nextEra = GAME_DATA.timeline.eras[nextEraId];
      const catalystKeys = Object.keys(nextEra.catalyst_events);
      const dilemmaKeys = Object.keys(nextEra.dilemmas);

      // Merge chart data from next era's baseline
      const nextChartData = initChartData(nextEraId);
      // Preserve previous chart data for charts that continue
      const mergedChartData = { ...state.chartData, ...nextChartData };

      return {
        ...state,
        currentEraIndex: nextEraIndex,
        currentCatalystKeys: catalystKeys,
        currentCatalystIndex: 0,
        currentDilemmaKeys: dilemmaKeys,
        currentDilemmaIndex: 0,
        chartData: mergedChartData,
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
      return { ...INITIAL_STATE };

    default:
      return state;
  }
}

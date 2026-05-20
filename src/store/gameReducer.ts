import type { GameState, GamePhase, Player, PlayerVote, MacroMetrics, MetricModifiers, DashboardWidget, PartyId, EraEventRef } from '../types';
import { gameData, eraOrder as defaultEraOrder } from '../data/gameData';
import { playerColors } from '../data/playerConfig';
import { scoreVote, scorePartyVote, scoreDeduction } from '../engine/scoring';
import { registerMetric } from '../data/metrics';

// ─── Helpers (must be above initialState) ────────────────────────────────────
function applyMetrics(current: MacroMetrics, mods: MetricModifiers): MacroMetrics {
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const out: MacroMetrics = { ...current };
  for (const [key, delta] of Object.entries(mods)) {
    if (delta === undefined) continue;
    out[key] = clamp((out[key] ?? 0) + delta);
  }
  return out;
}

function addPoints(players: Player[], playerId: string, delta: number): Player[] {
  return players.map(p =>
    p.id === playerId ? { ...p, score: Math.max(0, p.score + delta) } : p
  );
}

function initFullChartData(): Record<string, Array<{ year: number; us_value: number; global_value: number }>> {
  const result: Record<string, Array<{ year: number; us_value: number; global_value: number }>> = {};
  for (const eraId of defaultEraOrder) {
    const era = gameData.timeline.eras[eraId];
    for (const [chartId, chart] of Object.entries(era.era_dashboard.historical_charts)) {
      const incoming = Object.entries(chart.historical_data_up_to_now).map(([yr, vals]) => ({
        year: Number(yr),
        us_value: vals.us_value,
        global_value: vals.global_value,
      }));
      const existing = result[chartId] ?? [];
      const byYear = new Map<number, { year: number; us_value: number; global_value: number }>();
      [...existing, ...incoming].forEach(p => byYear.set(p.year, p));
      result[chartId] = Array.from(byYear.values()).sort((a, b) => a.year - b.year);
    }
  }
  return result;
}

function buildEraEvents(eraId: string): EraEventRef[] {
  const era = gameData.timeline.eras[eraId];
  const catalysts: EraEventRef[] = Object.entries(era.catalyst_events).map(
    ([key, c]) => ({ kind: 'catalyst', key, year: c.year })
  );
  const dilemmas: EraEventRef[] = Object.entries(era.dilemmas).map(
    ([key, d]) => ({ kind: 'dilemma', key, year: d.year })
  );
  return [...catalysts, ...dilemmas].sort((a, b) => a.year - b.year);
}

// ─── Initial State — auto-starts at ERA_INTRO, no setup screen ───────────────
const firstEraId = defaultEraOrder[0];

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
  currentEraEvents: buildEraEvents(firstEraId),
  currentEraEventIndex: 0,
  viewingEraIndex: null,
  walkthroughTargetMetricId: null,
  defaultPlayerCount: 2,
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
  chartData: initFullChartData(),
  currentVotes: [],
  votingPlayerIndex: 0,
  showPassScreen: false,
  characterAnswers: {},
  selectedStateCode: null,
  activeGlossaryTerm: null,
  glossaryPanelOpen: false,
  miniDashboardOpen: false,
  entityGraph: { nodes: [], edges: [] },
  dilemmaPartyChoices: {},
  replayHistory: [],
  replayingPlayerId: null,
};

// ─── Action Types ──────────────────────────────────────────────────────────────
export type GameAction =
  | { type: 'SET_LANGUAGE'; lang: 'en' | 'he' }
  | { type: 'CONFIRM_SETUP'; playerNames: string[]; playerCount: number } // SETUP → ERA_INTRO
  | { type: 'ADVANCE_FROM_ERA_INTRO' }        // → PARTY_SELECT (first era) or CATALYST_GATE or DASHBOARD
  | { type: 'DISMISS_CATALYST' }
  | { type: 'OPEN_DASHBOARD' }
  | { type: 'OPEN_CHARACTER_DETECTIVE' }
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
  | { type: 'JUMP_TO_ERA_REVIEW'; eraIndex: number }
  | { type: 'EXIT_ERA_REVIEW' }
  | { type: 'DISMISS_WALKTHROUGH' }
  | { type: 'START_PARTY_PICK' }
  | { type: 'SELECT_PARTY_FOR_DILEMMA'; playerId: string; partyId: PartyId }
  | { type: 'SUBMIT_PARTY_DEDUCTION'; playerId: string; partyId: PartyId; optionId: string }
  | { type: 'CAST_PARTY_VOTE'; playerId: string; choiceId: string }
  | { type: 'SKIP_PARTY_VOTE'; playerId: string }
  | { type: 'ADVANCE_TO_NEXT_PARTY_VOTER' }
  | { type: 'REPLAY_DILEMMA_AS_PARTY'; playerId: string; partyId: PartyId }
  | { type: 'SKIP_GATED_DILEMMA' }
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
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];
      const firstEvent = state.currentEraEvents[0];

      // Spawn ONE chart widget per chartId across the whole game (era-agnostic)
      const chartWidgets: DashboardWidget[] = Object.entries(era.era_dashboard.historical_charts)
        .map(([chartId, chart]) => ({
          id: `widget_chart_${chartId}`,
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

      const nextPhase =
        firstEvent?.kind === 'catalyst' ? 'CATALYST_GATE' : 'DASHBOARD';

      return {
        ...state,
        currentEraEventIndex: 0,
        dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets, ...characterWidgets],
        phase: nextPhase,
      };
    }

    case 'DISMISS_CATALYST': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];
      const currentEvt = state.currentEraEvents[state.currentEraEventIndex];
      const catalystKey = currentEvt?.kind === 'catalyst' ? currentEvt.key : '';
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

      let newMacroMetrics = state.macroMetrics;
      let walkthroughTargetMetricId: string | null = null;

      if (catalyst?.metric_introduced) {
        const { metric_id, baseline_value, label, explanation, color } = catalyst.metric_introduced;
        if (!(metric_id in newMacroMetrics)) {
          newMacroMetrics = { ...newMacroMetrics, [metric_id]: baseline_value };
          registerMetric({ id: metric_id, label, description: explanation, color: color ?? '#fbbf24' });
          walkthroughTargetMetricId = metric_id;
        }
      }

      const nextEventIndex = state.currentEraEventIndex + 1;
      const nextEvent = state.currentEraEvents[nextEventIndex];

      let nextPhase: GamePhase;
      if (walkthroughTargetMetricId) {
        nextPhase = 'DASHBOARD_WALKTHROUGH';
      } else if (!nextEvent) {
        nextPhase = 'ERA_SCORE_BOARD';
      } else if (nextEvent.kind === 'catalyst') {
        nextPhase = 'CATALYST_GATE';
      } else {
        nextPhase = 'DASHBOARD';
      }

      return {
        ...state,
        chartData: newChartData,
        dashboardWidgets: newDashboardWidgets,
        macroMetrics: newMacroMetrics,
        walkthroughTargetMetricId,
        currentEraEventIndex: nextEventIndex,
        phase: nextPhase,
      };
    }

    case 'OPEN_DASHBOARD':
      return { ...state, phase: 'DASHBOARD' };

    case 'OPEN_CHARACTER_DETECTIVE':
      return {
        ...state,
        characterAnswers: {},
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
        const activePlayers = state.players.slice(0, state.defaultPlayerCount);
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
      const allVoted = nextVoterIndex >= state.defaultPlayerCount;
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
      const currentEvt = state.currentEraEvents[state.currentEraEventIndex];
      const dilemmaKey = currentEvt?.kind === 'dilemma' ? currentEvt.key : '';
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
          const partyId = state.dilemmaPartyChoices[vote.playerId];
          const partyPos = partyId ? dilemma.party_positions?.[partyId] : undefined;
          // Party-vote flow: score against party position; fallback to legacy truth-vote
          const delta = partyPos != null
            ? scorePartyVote(vote, partyPos, debt)
            : scoreVote(vote, truth);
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

      const nextEventIndex = state.currentEraEventIndex + 1;
      const nextEvent = state.currentEraEvents[nextEventIndex];
      const nextPhase =
        !nextEvent ? 'ERA_SCORE_BOARD'
        : nextEvent.kind === 'catalyst' ? 'CATALYST_GATE'
        : 'DASHBOARD';

      return {
        ...state,
        macroMetrics,
        activePatchIds,
        players,
        dashboardWidgets,
        currentEraEventIndex: nextEventIndex,
        currentVotes: [],
        votingPlayerIndex: 0,
        showPassScreen: false,
        deductionPlayerIndex: 0,
        characterAnswers: {},
        dilemmaPartyChoices: {},
        replayingPlayerId: null,
        phase: nextPhase,
      };
    }

    case 'NEXT_ERA': {
      const nextEraIndex = state.currentEraIndex + 1;
      const isGameOver = nextEraIndex >= state.eraOrder.length;
      if (isGameOver) return { ...state, phase: 'GAME_OVER' };

      const nextEraId = state.eraOrder[nextEraIndex];

      return {
        ...state,
        currentEraIndex: nextEraIndex,
        currentEraEvents: buildEraEvents(nextEraId),
        currentEraEventIndex: 0,
        deductionPlayerIndex: 0,
        currentVotes: [],
        votingPlayerIndex: 0,
        characterAnswers: {},
        phase: 'ERA_INTRO',
      };
    }

    case 'ADVANCE_DEDUCTION_PLAYER': {
      const next = state.deductionPlayerIndex + 1;
      if (next >= state.defaultPlayerCount) {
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

    case 'DISMISS_WALKTHROUGH': {
      // From dilemma priming: resume PARTY_DEDUCTION for the current player
      const evt = state.currentEraEvents[state.currentEraEventIndex];
      const fromDilemma = evt?.kind === 'dilemma' && Object.keys(state.dilemmaPartyChoices).length > 0;
      if (fromDilemma) {
        return { ...state, walkthroughTargetMetricId: null, phase: 'PARTY_DEDUCTION' };
      }
      const nextPhase: GamePhase = !evt ? 'ERA_SCORE_BOARD' : evt.kind === 'catalyst' ? 'CATALYST_GATE' : 'DASHBOARD';
      return { ...state, walkthroughTargetMetricId: null, phase: nextPhase };
    }

    case 'START_PARTY_PICK':
      return { ...state, phase: 'PARTY_PICK', votingPlayerIndex: 0, dilemmaPartyChoices: {}, showPassScreen: false };

    case 'SELECT_PARTY_FOR_DILEMMA': {
      const selEvt = state.currentEraEvents[state.currentEraEventIndex];
      if (!selEvt || selEvt.kind !== 'dilemma') return state;
      const selEraId = state.eraOrder[state.currentEraIndex];
      const selDilemma = gameData.timeline.eras[selEraId].dilemmas[selEvt.key];
      let selMetrics = state.macroMetrics;
      let selWalkthrough: string | null = state.walkthroughTargetMetricId;
      if (selDilemma?.priming_metric && !(selDilemma.priming_metric.metric_id in selMetrics)) {
        selMetrics = { ...selMetrics, [selDilemma.priming_metric.metric_id]: selDilemma.priming_metric.value };
        registerMetric({
          id: selDilemma.priming_metric.metric_id,
          label: selDilemma.priming_metric.label,
          description: selDilemma.priming_metric.explanation,
          color: '#a78bfa',
        });
        selWalkthrough = selDilemma.priming_metric.metric_id;
      }
      return {
        ...state,
        macroMetrics: selMetrics,
        walkthroughTargetMetricId: selWalkthrough,
        dilemmaPartyChoices: { ...state.dilemmaPartyChoices, [action.playerId]: action.partyId },
        phase: selWalkthrough ? 'DASHBOARD_WALKTHROUGH' : 'PARTY_DEDUCTION',
      };
    }

    case 'SUBMIT_PARTY_DEDUCTION': {
      const subEraId = state.eraOrder[state.currentEraIndex];
      const subEvt = state.currentEraEvents[state.currentEraEventIndex];
      if (!subEvt || subEvt.kind !== 'dilemma') return state;
      const subDilemma = gameData.timeline.eras[subEraId].dilemmas[subEvt.key];
      const challenge = subDilemma?.party_deductions?.[action.partyId];
      if (!challenge) return { ...state, phase: 'PARTY_VOTE' };
      const selected = challenge.options.find(o => o.thesis_id === action.optionId);
      const isCorrect = scoreDeduction(selected, state.activePatchIds);
      let players = state.players;
      if (isCorrect && state.replayingPlayerId == null) {
        players = addPoints(players, action.playerId, challenge.points_value);
      }
      return { ...state, players, characterAnswers: { ...state.characterAnswers, [action.playerId]: action.optionId }, phase: 'PARTY_VOTE' };
    }

    case 'CAST_PARTY_VOTE': {
      const partyVote: PlayerVote = { playerId: action.playerId, choiceId: action.choiceId };
      return { ...state, currentVotes: [...state.currentVotes.filter(v => v.playerId !== action.playerId), partyVote] };
    }

    case 'SKIP_PARTY_VOTE': {
      if (state.defaultPlayerCount < 2) return state;
      const skipVote: PlayerVote = { playerId: action.playerId, choiceId: '__SKIP__' };
      return { ...state, currentVotes: [...state.currentVotes.filter(v => v.playerId !== action.playerId), skipVote] };
    }

    case 'ADVANCE_TO_NEXT_PARTY_VOTER': {
      const nextVoterIndex = state.votingPlayerIndex + 1;
      const allVoted = nextVoterIndex >= state.defaultPlayerCount;
      if (allVoted) return { ...state, phase: 'DILEMMA_REVEAL', showPassScreen: false };
      const showPass = state.defaultPlayerCount > 1;
      return { ...state, votingPlayerIndex: nextVoterIndex, showPassScreen: showPass, phase: 'PARTY_PICK' };
    }

    case 'REPLAY_DILEMMA_AS_PARTY': {
      return {
        ...state,
        dilemmaPartyChoices: { ...state.dilemmaPartyChoices, [action.playerId]: action.partyId },
        votingPlayerIndex: state.players.findIndex(p => p.id === action.playerId),
        replayingPlayerId: action.playerId,
        phase: 'PARTY_DEDUCTION',
      };
    }

    case 'SKIP_GATED_DILEMMA': {
      const skipNextIdx = state.currentEraEventIndex + 1;
      const skipNext = state.currentEraEvents[skipNextIdx];
      const skipPhase: GamePhase =
        !skipNext ? 'ERA_SCORE_BOARD'
        : skipNext.kind === 'catalyst' ? 'CATALYST_GATE'
        : 'DASHBOARD';
      return { ...state, currentEraEventIndex: skipNextIdx, phase: skipPhase };
    }

    case 'JUMP_TO_ERA_REVIEW': {
      if (action.eraIndex > state.currentEraIndex) return state; // future eras locked
      return { ...state, viewingEraIndex: action.eraIndex, phase: 'DASHBOARD' };
    }
    case 'EXIT_ERA_REVIEW':
      return { ...state, viewingEraIndex: null };

    case 'RESTART_GAME':
      return { ...initialState, language: state.language };

    default:
      return state;
  }
}

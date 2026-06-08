import type { GameState, GamePhase, PlayerVote, DashboardWidget, PartyId } from '../types';
import { gameData } from '../data/gameData';
import { playerColors } from '../data/playerConfig';
import { scoreVote, scorePartyVote, scoreDeduction } from '../engine/scoring';
import { registerMetric } from '../data/metrics';
import { applyMetrics, addPoints } from './reducerHelpers';
import { initialState, buildEraEvents } from './initialState';

export { initialState };

// ─── Action Types ──────────────────────────────────────────────────────────────
export type GameAction =
  | { type: 'SET_LANGUAGE'; lang: 'en' | 'he' }
  | { type: 'CONFIRM_SETUP'; playerNames: string[]; playerCount: number }
  | { type: 'ADVANCE_FROM_ERA_INTRO' }
  | { type: 'DISMISS_CATALYST' }
  | { type: 'OPEN_DASHBOARD' }
  | { type: 'PASS_CONFIRMED' }
  | { type: 'APPLY_DILEMMA_OUTCOME' }
  | { type: 'NEXT_ERA' }
  | { type: 'SELECT_STATE'; code: string | null }
  | { type: 'OPEN_GLOSSARY'; termId: string }
  | { type: 'CLOSE_GLOSSARY' }
  | { type: 'TOGGLE_GLOSSARY_PANEL' }
  /** Advance a term up the Lexicon ladder for one player. Forward-only; awards `points` only on a real transition. */
  | { type: 'ADVANCE_TERM'; playerId: string; termId: string; to: 'understood' | 'mastered'; points: number }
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
        termStates: {} as Record<string, 'understood' | 'mastered'>,
      }));
      return { ...state, players, defaultPlayerCount: action.playerCount, phase: 'ERA_INTRO' };
    }

    case 'ADVANCE_FROM_ERA_INTRO': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];
      const firstEvent = state.currentEraEvents[0];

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

    case 'PASS_CONFIRMED':
      return { ...state, showPassScreen: false };

    case 'APPLY_DILEMMA_OUTCOME': {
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
        // NOTE: vote points are scored at reveal-entry (ADVANCE_TO_NEXT_PARTY_VOTER),
        // so the reveal header matches its own breakdown. Patch/metrics apply here, on advance.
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
        // Snapshot pre-patch values so the dashboard can animate the shift.
        macroMetricsPrev: truth ? state.macroMetrics : state.macroMetricsPrev,
        activePatchIds,
        players,
        dashboardWidgets,
        currentEraEventIndex: nextEventIndex,
        currentVotes: [],
        votingPlayerIndex: 0,
        showPassScreen: false,
        characterAnswers: {},
        deductionResults: {},
        dilemmaPartyChoices: {},
        replayingPlayerId: null,
        votesScored: false,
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
        currentVotes: [],
        votingPlayerIndex: 0,
        votesScored: false,
        characterAnswers: {},
        deductionResults: {},
        phase: 'ERA_INTRO',
      };
    }

    case 'SELECT_STATE':
      return { ...state, selectedStateCode: action.code };

    case 'OPEN_GLOSSARY':
      return { ...state, activeGlossaryTerm: action.termId };

    case 'CLOSE_GLOSSARY':
      return { ...state, activeGlossaryTerm: null };

    case 'TOGGLE_GLOSSARY_PANEL':
      return { ...state, glossaryPanelOpen: !state.glossaryPanelOpen };

    case 'TOGGLE_MINI_DASHBOARD':
      return { ...state, miniDashboardOpen: !state.miniDashboardOpen };

    case 'ADVANCE_TERM': {
      const rank = { understood: 1, mastered: 2 } as const;
      const players = state.players.map(p => {
        if (p.id !== action.playerId) return p;
        const cur = p.termStates[action.termId];
        const curRank = cur ? rank[cur] : 0;
        if (rank[action.to] <= curRank) return p;   // forward-only; never re-award
        return {
          ...p,
          score: p.score + action.points,
          termStates: { ...p.termStates, [action.termId]: action.to },
        };
      });
      return { ...state, players };
    }

    case 'DISMISS_WALKTHROUGH': {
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

      // Per CLAUDE.md constraint: deductions must only be solvable with patches from
      // prior eras — not patches introduced earlier in the current era. Compute a scoped
      // patch set by stripping current-era patch IDs from activePatchIds.
      const subEraData = gameData.timeline.eras[subEraId];
      const currentEraPatchIds = new Set(
        state.currentEraEvents
          .slice(0, state.currentEraEventIndex)
          .filter((e): e is { kind: 'dilemma'; key: string; year: number } => e.kind === 'dilemma')
          .map(e => subEraData.dilemmas[e.key]?.historical_truth_node?.structural_debt_generated?.patch_id)
          .filter((id): id is string => !!id)
      );
      const priorEraPatchIds = state.activePatchIds.filter(id => !currentEraPatchIds.has(id));

      const selected = challenge.options.find(o => o.thesis_id === action.optionId);
      const isCorrect = scoreDeduction(selected, priorEraPatchIds);
      const correctOption = challenge.options.find(o => scoreDeduction(o, priorEraPatchIds)) ?? null;
      const isReplay = state.replayingPlayerId != null;
      let players = state.players;
      if (isCorrect && !isReplay) {
        players = addPoints(players, action.playerId, challenge.points_value);
      }
      // Record the outcome so the reveal can decompose deduction vs vote (replays unscored/untracked).
      const deductionResults = isReplay ? state.deductionResults : {
        ...state.deductionResults,
        [action.playerId]: {
          partyId: action.partyId,
          optionId: action.optionId,
          correct: isCorrect,
          correctOptionId: correctOption?.thesis_id ?? null,
          points: isCorrect ? challenge.points_value : 0,
        },
      };
      return { ...state, players, deductionResults, characterAnswers: { ...state.characterAnswers, [action.playerId]: action.optionId }, phase: 'PARTY_VOTE' };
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
      if (state.replayingPlayerId) {
        const replayEvt = state.currentEraEvents[state.currentEraEventIndex];
        const replayEraId = state.eraOrder[state.currentEraIndex];
        const replayDilemma = replayEvt?.kind === 'dilemma'
          ? gameData.timeline.eras[replayEraId].dilemmas[replayEvt.key]
          : null;
        const replayVote = state.currentVotes.find(v => v.playerId === state.replayingPlayerId);
        const replayPartyId = state.dilemmaPartyChoices[state.replayingPlayerId];
        const replayPartyPos = replayDilemma?.party_positions?.[replayPartyId];
        const replayVoteCorrect = replayVote && replayPartyPos
          ? replayVote.choiceId === replayPartyPos.advocated_option_id
          : false;
        return {
          ...state,
          replayingPlayerId: null,
          replayHistory: replayDilemma ? [
            ...state.replayHistory,
            {
              dilemmaId: replayDilemma.id,
              playerId: state.replayingPlayerId,
              partyId: replayPartyId,
              voteCorrect: replayVoteCorrect,
              deductionCorrect: false,
            },
          ] : state.replayHistory,
          phase: 'DILEMMA_REVEAL',
          showPassScreen: false,
        };
      }
      const nextVoterIndex = state.votingPlayerIndex + 1;
      const allVoted = nextVoterIndex >= state.defaultPlayerCount;
      if (allVoted) {
        // Score votes here (once) so the reveal header reflects deduction + vote together,
        // matching the per-player breakdown shown on the same screen. Patch/metrics still
        // apply later on APPLY_DILEMMA_OUTCOME. Guarded so replays don't re-score.
        let players = state.players;
        if (!state.votesScored) {
          const eraId = state.eraOrder[state.currentEraIndex];
          const evt = state.currentEraEvents[state.currentEraEventIndex];
          const dilemma = evt?.kind === 'dilemma' ? gameData.timeline.eras[eraId].dilemmas[evt.key] : null;
          const truth = dilemma?.historical_truth_node;
          if (truth) {
            const debt = truth.structural_debt_generated;
            for (const vote of state.currentVotes) {
              const partyId = state.dilemmaPartyChoices[vote.playerId];
              const partyPos = partyId ? dilemma!.party_positions?.[partyId] : undefined;
              const delta = partyPos != null ? scorePartyVote(vote, partyPos, debt) : scoreVote(vote, truth);
              players = addPoints(players, vote.playerId, delta);
            }
          }
        }
        return { ...state, players, votesScored: true, phase: 'DILEMMA_REVEAL', showPassScreen: false };
      }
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
      if (action.eraIndex > state.currentEraIndex) return state;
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

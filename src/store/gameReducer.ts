import type { GameState, GamePhase, PlayerVote, DashboardWidget, Dilemma, PartyId, StakeLevel, Checkpoint, HistoricalChart } from '../types';
import { gameData } from '../data/gameData';
import { institutionalEntities } from '../data/orgs';
import { playerColors } from '../data/playerConfig';
import { scoreVote, scorePartyVote, scoreDeduction } from '../engine/scoring';
import { applyMetrics, addPoints } from './reducerHelpers';
import { widgetHasWalkthrough } from '../utils/widgetWalkthrough';
import { initialState, buildEraEvents } from './initialState';

export { initialState };

// ─── Dashboard-entry helpers ─────────────────────────────────────────────────────
/** Build the single-figure analytical widget defined by a dilemma's priming_widget. */
function buildPrimingWidget(
  pw: NonNullable<Dilemma['priming_widget']>,
  eraIndex: number,
): DashboardWidget {
  return {
    id: pw.widget_id,
    type: 'stat_figure',
    title: pw.title,
    description: pw.description,
    sourceId: pw.widget_id,
    sourceType: 'chart',
    unlockedAtEraIndex: eraIndex,
    size: 'small',
    walkthrough: pw.walkthrough,
    statFigureData: { value: pw.value, unit: pw.unit },
  };
}

/** Build the stat_chart widget for one `historical_charts` entry. Shared by era-start
 *  creation (ungated charts) and catalyst-triggered creation (a chart whose reveal is
 *  gated behind a `graph_progression_update` — see ADVANCE_FROM_ERA_INTRO / DISMISS_CATALYST). */
function buildChartWidget(chartId: string, chart: HistoricalChart, eraId: string, eraIndex: number): DashboardWidget {
  return {
    id: `widget_chart_${chartId}`,
    type: 'stat_chart',
    title: chart.chart_title,
    description: chart.axis_y_label,
    sourceId: chartId,
    sourceType: 'chart',
    unlockedAtEraIndex: eraIndex,
    size: 'large',
    chartData: { chartId, eraId },
  };
}

/** Compute the result of landing on the dashboard for the event at `eventIndex`.
 *  If that event is a dilemma with a priming widget, the widget is injected FIRST (so it is
 *  visible before the player engages the dilemma). Any analytical widgets present whose
 *  walkthrough hasn't been seen are queued, routing to DASHBOARD_WALKTHROUGH when non-empty. */
function landOnDashboard(
  state: GameState,
  eventIndex: number,
): { dashboardWidgets: DashboardWidget[]; walkthroughQueue: string[]; walkthroughBatchTotal: number; phase: GamePhase } {
  const evt = state.currentEraEvents[eventIndex];
  let widgets = state.dashboardWidgets;
  if (evt?.kind === 'dilemma') {
    const eraId = state.eraOrder[state.currentEraIndex];
    const dilemma = gameData.timeline.eras[eraId].dilemmas[evt.key];
    const pw = dilemma?.priming_widget;
    if (pw && !widgets.some(w => w.id === pw.widget_id)) {
      widgets = [...widgets, buildPrimingWidget(pw, state.currentEraIndex)];
    }
  }
  const pending = widgets
    .filter(w => widgetHasWalkthrough(w) && !state.walkthroughSeenIds.includes(w.id))
    .map(w => w.id);
  return {
    dashboardWidgets: widgets,
    walkthroughQueue: pending,
    walkthroughBatchTotal: pending.length,
    phase: pending.length ? 'DASHBOARD_WALKTHROUGH' : 'DASHBOARD',
  };
}

// ─── Checkpoint helpers ───────────────────────────────────────────────────────
function snapshotCheckpoint(s: GameState): Checkpoint {
  return {
    currentEraIndex: s.currentEraIndex,
    currentEraEvents: [...s.currentEraEvents],
    currentEraEventIndex: s.currentEraEventIndex,
    macroMetrics: { ...s.macroMetrics },
    macroMetricsPrev: { ...s.macroMetricsPrev },
    activePatchIds: [...s.activePatchIds],
    dashboardWidgets: [...s.dashboardWidgets],
    chartData: Object.fromEntries(Object.entries(s.chartData).map(([k, v]) => [k, [...v]])),
    players: s.players.map(p => ({ ...p, termStates: { ...p.termStates }, lexiconWrongTermIds: [...p.lexiconWrongTermIds] })),
    walkthroughSeenIds: [...s.walkthroughSeenIds],
  };
}

/** Record a checkpoint keyed by the catalyst id the player is about to see (first time only).
 *  `eventIndex` is the index into `baseState.currentEraEvents` for the catalyst gate. */
function withCatalystCheckpoint(baseState: GameState, eventIndex: number): GameState {
  const evt = baseState.currentEraEvents[eventIndex];
  if (evt?.kind !== 'catalyst') return baseState;
  if (baseState.checkpoints[evt.key]) return baseState;   // first encounter only
  const snap = snapshotCheckpoint({ ...baseState, currentEraEventIndex: eventIndex });
  return { ...baseState, checkpoints: { ...baseState.checkpoints, [evt.key]: snap } };
}

// ─── Dev era-jump reconstruction ─────────────────────────────────────────────
/** Rebuild the accumulated world (metrics, patches, dashboard widgets, chart data)
 *  as it would stand on arriving at `targetEraIndex`, by replaying the *historical*
 *  outcome of every era strictly before it. Used only by DEV_JUMP_TO_ERA — it does
 *  not score players (dev jumps are unscored). Widgets for the target era itself are
 *  intentionally left out so the normal ADVANCE_FROM_ERA_INTRO flow adds them. */
function reconstructWorldUpToEra(state: GameState, targetEraIndex: number) {
  let macroMetrics = { ...initialState.macroMetrics };
  let activePatchIds: string[] = [];
  const dashboardWidgets: DashboardWidget[] = [...initialState.dashboardWidgets];
  const chartData: GameState['chartData'] = Object.fromEntries(
    Object.entries(state.chartData).map(([k, v]) => [k, [...v]]),
  );
  const addWidget = (w: DashboardWidget) => {
    if (!dashboardWidgets.some(x => x.id === w.id)) dashboardWidgets.push(w);
  };

  for (let eraIndex = 0; eraIndex < targetEraIndex; eraIndex++) {
    const eraId = state.eraOrder[eraIndex];
    const era = gameData.timeline.eras[eraId];
    if (!era) continue;

    for (const [chartId, chart] of Object.entries(era.era_dashboard.historical_charts)) {
      addWidget(buildChartWidget(chartId, chart, eraId, eraIndex));
    }
    for (const ent of Object.values(institutionalEntities)) {
      const presence = ent.presence[eraId];
      if (!presence) continue;
      addWidget({
        id: `widget_org_${ent.id}_${eraId}`, type: 'org_card', title: ent.name,
        description: presence.blurb, sourceId: ent.id, sourceType: 'character',
        unlockedAtEraIndex: eraIndex, size: 'medium',
        orgData: { entityId: ent.id, eraId, kind: ent.kind, emoji: ent.emoji, role: presence.role },
      });
    }
    for (const catalyst of Object.values(era.catalyst_events)) {
      addWidget({
        id: `widget_catalyst_${catalyst.id}`, type: 'catalyst_card', title: catalyst.title,
        description: catalyst.narrative_context, sourceId: catalyst.id, sourceType: 'catalyst',
        unlockedAtEraIndex: eraIndex, size: 'medium',
        catalystData: { year: catalyst.year, catalystId: catalyst.id },
      });
      if (catalyst.graph_progression_update) {
        const { target_chart_id, new_data_points } = catalyst.graph_progression_update;
        chartData[target_chart_id] = [...(chartData[target_chart_id] ?? []), ...new_data_points];
      }
    }
    for (const dilemma of Object.values(era.dilemmas)) {
      const truth = dilemma.historical_truth_node;
      if (!truth) continue;
      const debt = truth.structural_debt_generated;
      macroMetrics = applyMetrics(macroMetrics, debt.metrics_modifiers);
      if (!activePatchIds.includes(debt.patch_id)) activePatchIds.push(debt.patch_id);
      addWidget({
        id: `widget_patch_${debt.patch_id}`, type: 'patch_card', title: debt.patch_name,
        description: truth.narrative_reveal, sourceId: debt.patch_id, sourceType: 'patch',
        unlockedAtEraIndex: eraIndex, size: 'medium',
        patchData: {
          patch_id: debt.patch_id, metrics_modifiers: debt.metrics_modifiers,
          penalty_points: debt.penalty_points,
        },
      });
    }
  }
  return { macroMetrics, activePatchIds, dashboardWidgets, chartData };
}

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
  /** Durably record that a player answered a term's structural-inference quiz incorrectly (kills the first-try reward, survives modal close/reopen). */
  | { type: 'RECORD_LEXICON_WRONG'; playerId: string; termId: string }
  | { type: 'TOGGLE_MINI_DASHBOARD' }
  | { type: 'TOGGLE_CASE_BOARD' }
  | { type: 'JUMP_TO_ERA_REVIEW'; eraIndex: number }
  | { type: 'EXIT_ERA_REVIEW' }
  | { type: 'DISMISS_WALKTHROUGH' }
  | { type: 'OPEN_WIDGET_WALKTHROUGH'; widgetId: string }
  | { type: 'CLOSE_WIDGET_WALKTHROUGH' }
  | { type: 'START_PARTY_PICK' }
  | { type: 'SELECT_PARTY_FOR_DILEMMA'; playerId: string; partyId: PartyId }
  | { type: 'SUBMIT_PARTY_DEDUCTION'; playerId: string; partyId: PartyId; optionId: string }
  | { type: 'CAST_PARTY_VOTE'; playerId: string; choiceId: string; confidence?: StakeLevel }
  | { type: 'SKIP_PARTY_VOTE'; playerId: string }
  | { type: 'ADVANCE_TO_NEXT_PARTY_VOTER' }
  | { type: 'REPLAY_DILEMMA_AS_PARTY'; playerId: string; partyId: PartyId }
  | { type: 'SKIP_GATED_DILEMMA' }
  | { type: 'RESTART_GAME' }
  | { type: 'OPEN_CATALYST' }
  | { type: 'REWIND_TO_CATALYST'; catalystId: string }
  /** DEV-ONLY (gated by DEV_ERA_SWITCHER_ENABLED): jump straight to an era's intro,
   *  reconstructing the accumulated world (patches, metrics, widgets) from all prior eras. */
  | { type: 'DEV_JUMP_TO_ERA'; eraIndex: number };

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
        lexiconWrongTermIds: [] as string[],
      }));
      return { ...state, players, defaultPlayerCount: action.playerCount, phase: 'ERA_INTRO' };
    }

    case 'ADVANCE_FROM_ERA_INTRO': {
      const eraId = state.eraOrder[state.currentEraIndex];
      const era = gameData.timeline.eras[eraId];
      const firstEvent = state.currentEraEvents[0];

      // A chart that some catalyst in this era reveals via graph_progression_update is
      // gated: its widget is created in DISMISS_CATALYST when that catalyst actually
      // fires, not here. Charts with no such catalyst have nothing to gate on and stay
      // immediately visible, same as before.
      const gatedChartIds = new Set(
        Object.values(era.catalyst_events)
          .map(c => c.graph_progression_update?.target_chart_id)
          .filter((id): id is string => id != null)
      );

      const chartWidgets: DashboardWidget[] = Object.entries(era.era_dashboard.historical_charts)
        .filter(([chartId]) => !gatedChartIds.has(chartId))
        .map(([chartId, chart]) => buildChartWidget(chartId, chart, eraId, state.currentEraIndex))
        .filter(w => !state.dashboardWidgets.some(existing => existing.id === w.id))

      const orgWidgets: DashboardWidget[] = Object.values(institutionalEntities)
        .filter(e => e.presence[eraId])
        .map(e => ({
          id: `widget_org_${e.id}_${eraId}`,
          type: 'org_card' as const,
          title: e.name,
          description: e.presence[eraId].blurb,
          sourceId: e.id,
          sourceType: 'character' as const,   // reuse amber accent colour
          unlockedAtEraIndex: state.currentEraIndex,
          size: 'medium' as const,
          orgData: { entityId: e.id, eraId, kind: e.kind, emoji: e.emoji, role: e.presence[eraId].role },
        }))
        .filter(w => !state.dashboardWidgets.some(x => x.id === w.id));

      const baseState: GameState = {
        ...state,
        currentEraEventIndex: 0,
        dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets, ...orgWidgets],
      };

      // Always land on the dashboard first so the player surveys the era (charts, orgs, patch
      // chain) BEFORE the opening event. If the first event is a catalyst, the dashboard shows a
      // "Continue" CTA (OPEN_CATALYST) to proceed into it — the catalyst checkpoint is recorded
      // there, not here. If it's a dilemma, the usual dilemma CTA applies.
      void firstEvent;
      return { ...baseState, ...landOnDashboard(baseState, 0) };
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
          size: 'medium',
          catalystData: { year: catalyst.year, catalystId: catalyst.id },
        }
        if (!newDashboardWidgets.some(w => w.id === catalystWidget.id)) {
          newDashboardWidgets = [...newDashboardWidgets, catalystWidget]
        }

        // Reveal the chart widget this catalyst gates (see ADVANCE_FROM_ERA_INTRO, which
        // deliberately omitted it at era start). Guarded so a second catalyst targeting the
        // same chart later in the era just appends data, never recreates the widget.
        const targetChartId = catalyst.graph_progression_update?.target_chart_id;
        if (targetChartId) {
          const chartWidgetId = `widget_chart_${targetChartId}`;
          const chart = era.era_dashboard.historical_charts[targetChartId];
          if (chart && !newDashboardWidgets.some(w => w.id === chartWidgetId)) {
            newDashboardWidgets = [...newDashboardWidgets, buildChartWidget(targetChartId, chart, eraId, state.currentEraIndex)];
          }
        }
      }

      const nextEventIndex = state.currentEraEventIndex + 1;
      const nextEvent = state.currentEraEvents[nextEventIndex];

      const baseState: GameState = {
        ...state,
        chartData: newChartData,
        dashboardWidgets: newDashboardWidgets,
        currentEraEventIndex: nextEventIndex,
      };

      if (!nextEvent) return { ...baseState, walkthroughQueue: [], phase: 'ERA_SCORE_BOARD' };
      if (nextEvent.kind === 'catalyst') {
        const gated = withCatalystCheckpoint(baseState, nextEventIndex);
        return { ...gated, walkthroughQueue: [], phase: 'CATALYST_GATE' };
      }
      return { ...baseState, ...landOnDashboard(baseState, nextEventIndex) };
    }

    case 'OPEN_DASHBOARD':
      return { ...state, phase: 'DASHBOARD' };

    case 'OPEN_CATALYST': {
      // Proceed from the dashboard into the current catalyst's gate (used at era start, where
      // the dashboard is surveyed first). Records the rewind checkpoint as the gate is entered.
      const evt = state.currentEraEvents[state.currentEraEventIndex];
      if (evt?.kind !== 'catalyst') return state;
      const gated = withCatalystCheckpoint(state, state.currentEraEventIndex);
      return { ...gated, phase: 'CATALYST_GATE' };
    }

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

      const baseState: GameState = {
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
      };

      if (!nextEvent) return { ...baseState, walkthroughQueue: [], phase: 'ERA_SCORE_BOARD' };
      if (nextEvent.kind === 'catalyst') {
        const gated = withCatalystCheckpoint(baseState, nextEventIndex);
        return { ...gated, walkthroughQueue: [], phase: 'CATALYST_GATE' };
      }
      return { ...baseState, ...landOnDashboard(baseState, nextEventIndex) };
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

    case 'TOGGLE_CASE_BOARD':
      return { ...state, caseBoardOpen: !state.caseBoardOpen };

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

    case 'RECORD_LEXICON_WRONG': {
      const players = state.players.map(p => {
        if (p.id !== action.playerId || p.lexiconWrongTermIds.includes(action.termId)) return p;
        return { ...p, lexiconWrongTermIds: [...p.lexiconWrongTermIds, action.termId] };
      });
      return { ...state, players };
    }

    case 'DISMISS_WALKTHROUGH': {
      // Advance the auto-walkthrough queue one step. Each dismissed widget is marked seen so it
      // never re-fires; when the queue empties, drop the player onto the dashboard.
      const [head, ...rest] = state.walkthroughQueue;
      const walkthroughSeenIds = head && !state.walkthroughSeenIds.includes(head)
        ? [...state.walkthroughSeenIds, head]
        : state.walkthroughSeenIds;
      return {
        ...state,
        walkthroughSeenIds,
        walkthroughQueue: rest,
        phase: rest.length ? 'DASHBOARD_WALKTHROUGH' : 'DASHBOARD',
      };
    }

    case 'OPEN_WIDGET_WALKTHROUGH':
      return { ...state, activeWidgetWalkthroughId: action.widgetId };

    case 'CLOSE_WIDGET_WALKTHROUGH':
      return { ...state, activeWidgetWalkthroughId: null };

    case 'START_PARTY_PICK':
      return { ...state, phase: 'PARTY_PICK', votingPlayerIndex: 0, dilemmaPartyChoices: {}, showPassScreen: false };

    case 'SELECT_PARTY_FOR_DILEMMA': {
      // Priming/analytical widgets are surfaced (and walked through) before the dilemma begins,
      // so party selection routes straight to the deduction.
      return {
        ...state,
        dilemmaPartyChoices: { ...state.dilemmaPartyChoices, [action.playerId]: action.partyId },
        phase: 'PARTY_DEDUCTION',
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
      const partyVote: PlayerVote = { playerId: action.playerId, choiceId: action.choiceId, confidence: action.confidence ?? 'commit' };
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
              // Stake (vote.confidence) and the era's mastery curve (currentEraIndex) scale the delta.
              const delta = partyPos != null
                ? scorePartyVote(vote, partyPos, debt, state.currentEraIndex)
                : scoreVote(vote, truth, state.currentEraIndex);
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
      const baseState: GameState = { ...state, currentEraEventIndex: skipNextIdx };
      if (!skipNext) return { ...baseState, walkthroughQueue: [], phase: 'ERA_SCORE_BOARD' };
      if (skipNext.kind === 'catalyst') {
        const gated = withCatalystCheckpoint(baseState, skipNextIdx);
        return { ...gated, walkthroughQueue: [], phase: 'CATALYST_GATE' };
      }
      return { ...baseState, ...landOnDashboard(baseState, skipNextIdx) };
    }

    case 'JUMP_TO_ERA_REVIEW': {
      if (action.eraIndex > state.currentEraIndex) return state;
      return { ...state, viewingEraIndex: action.eraIndex, phase: 'DASHBOARD' };
    }

    case 'EXIT_ERA_REVIEW':
      return { ...state, viewingEraIndex: null };

    case 'REWIND_TO_CATALYST': {
      const cp = state.checkpoints[action.catalystId];
      if (!cp) return state;
      return {
        ...state,
        currentEraIndex: cp.currentEraIndex,
        currentEraEvents: cp.currentEraEvents,
        currentEraEventIndex: cp.currentEraEventIndex,
        macroMetrics: cp.macroMetrics,
        macroMetricsPrev: cp.macroMetricsPrev,
        activePatchIds: cp.activePatchIds,
        dashboardWidgets: cp.dashboardWidgets,
        chartData: cp.chartData,
        players: cp.players,
        walkthroughSeenIds: cp.walkthroughSeenIds,
        viewingEraIndex: null,
        walkthroughQueue: [],
        walkthroughBatchTotal: 0,
        activeWidgetWalkthroughId: null,
        currentVotes: [],
        votingPlayerIndex: 0,
        votesScored: false,
        showPassScreen: false,
        characterAnswers: {},
        deductionResults: {},
        dilemmaPartyChoices: {},
        replayingPlayerId: null,
        phase: 'CATALYST_GATE',
        // checkpoints map intentionally preserved (can rewind again)
      };
    }

    case 'DEV_JUMP_TO_ERA': {
      const target = Math.max(0, Math.min(action.eraIndex, state.eraOrder.length - 1));
      const players = state.players.length
        ? state.players
        : ['Dev A', 'Dev B'].map((name, i) => ({
            id: `P${i + 1}`,
            name,
            score: 0,
            color: playerColors[i],
            termStates: {} as Record<string, 'understood' | 'mastered'>,
            lexiconWrongTermIds: [] as string[],
          }));
      const world = reconstructWorldUpToEra(state, target);
      return {
        ...state,
        ...world,
        macroMetricsPrev: {},
        players,
        currentEraIndex: target,
        currentEraEvents: buildEraEvents(state.eraOrder[target]),
        currentEraEventIndex: 0,
        viewingEraIndex: null,
        walkthroughQueue: [],
        walkthroughBatchTotal: 0,
        activeWidgetWalkthroughId: null,
        currentVotes: [],
        votingPlayerIndex: 0,
        votesScored: false,
        showPassScreen: false,
        characterAnswers: {},
        deductionResults: {},
        dilemmaPartyChoices: {},
        replayingPlayerId: null,
        phase: 'ERA_INTRO',
      };
    }

    case 'RESTART_GAME':
      return { ...initialState, language: state.language };

    default:
      return state;
  }
}

import type { GameState, EraEventRef } from '../types';
import { gameData, eraOrder as defaultEraOrder } from '../data/gameData';
import { playerColors } from '../data/playerConfig';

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

export function buildEraEvents(eraId: string): EraEventRef[] {
  const era = gameData.timeline.eras[eraId];
  const catalysts: EraEventRef[] = Object.entries(era.catalyst_events).map(
    ([key, c]) => ({ kind: 'catalyst', key, year: c.year })
  );
  const dilemmas: EraEventRef[] = Object.entries(era.dilemmas).map(
    ([key, d]) => ({ kind: 'dilemma', key, year: d.year })
  );
  return [...catalysts, ...dilemmas].sort((a, b) => a.year - b.year);
}

const firstEraId = defaultEraOrder[0];

export const initialState: GameState = {
  phase: 'SETUP',
  language: 'en',
  players: [],  // populated by CONFIRM_SETUP; nothing should read this before setup completes
  eraOrder: [...defaultEraOrder],
  currentEraIndex: 0,
  currentEraEvents: buildEraEvents(firstEraId),
  currentEraEventIndex: 0,
  viewingEraIndex: null,
  walkthroughQueue: [],
  walkthroughBatchTotal: 0,
  walkthroughSeenIds: [],
  activeWidgetWalkthroughId: null,
  defaultPlayerCount: 2,

  activePatchIds: [],
  dashboardWidgets: [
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
  chartData: initFullChartData(),
  currentVotes: [],
  votingPlayerIndex: 0,
  votesScored: false,
  showPassScreen: false,
  characterAnswers: {},
  deductionResults: {},
  selectedStateCode: null,
  activeGlossaryTerm: null,
  glossaryPanelOpen: false,
  caseBoardOpen: false,
  entityGraph: { nodes: [], edges: [] },
  dilemmaPartyChoices: {},
  replayHistory: [],
  replayingPlayerId: null,
  checkpoints: {},
};

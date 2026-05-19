// ─── Player ───────────────────────────────────────────────────────────────────
export interface Player {
  id: string;
  name: string;
  score: number;
  color: string;
}

// ─── Metrics ──────────────────────────────────────────────────────────────────
export interface MetricModifiers {
  royal_treasury_or_federal_power?: number;
  social_cohesion_or_labor_protection?: number;
  market_capitalization_private?: number;
  institutional_debt_index?: number;
}

export interface MacroMetrics {
  royal_treasury_or_federal_power: number;
  social_cohesion_or_labor_protection: number;
  market_capitalization_private: number;
  institutional_debt_index: number;
}

// ─── Patches ──────────────────────────────────────────────────────────────────
export interface StructuralDebt {
  patch_id: string;
  patch_name: string;
  penalty_points: number;
  metrics_modifiers: MetricModifiers;
}

// ─── Characters ───────────────────────────────────────────────────────────────
export interface DeductionOption {
  thesis_id: string;
  text: string;
  is_correct_if_patch_present?: string;
}

export interface DeductionChallenge {
  question: string;
  options: DeductionOption[];
  points_value: number;
}

export interface CharacterEvolution {
  displayed_name: string;
  meta_vibe: string;
  symptom_hint: string;
  avatar_emoji: string;
  deduction_challenge: DeductionChallenge;
}

export interface Character {
  id: string;
  name: string;
  entity_type: 'individual' | 'organization' | 'political_party';
  evolution_history: Record<string, CharacterEvolution>;
}

// ─── Glossary ─────────────────────────────────────────────────────────────────
export interface GlossaryQuizOption {
  text: string;
  is_correct: boolean;
}

export interface GlossaryTerm {
  term: string;
  quiz: {
    question: string;
    options: GlossaryQuizOption[];
  };
}

// ─── Dilemmas ─────────────────────────────────────────────────────────────────
export interface DilemmaOption {
  title: string;
  represented_interest: string;
}

export interface HistoricalTruthNode {
  historical_choice_id: string;
  narrative_reveal: string;
  structural_debt_generated: StructuralDebt;
}

export interface Dilemma {
  id: string;
  topic: string;
  characters_involved: string[];
  the_historical_dilemma: string;
  options: Record<string, DilemmaOption>;
  historical_truth_node: HistoricalTruthNode;
}

// ─── Catalyst Events ──────────────────────────────────────────────────────────
export interface WidgetUnlock {
  widget_id: string;
  type: string;
  title: string;
  title_he?: string;
  description: string;
}

export interface DataPoint {
  year: number;
  us_value: number;
  global_value: number;
  note?: string;
}

export interface CatalystEvent {
  id: string;
  title: string;
  year: number;
  narrative_context: string;
  widget_unlock: WidgetUnlock;
  graph_progression_update: {
    target_chart_id: string;
    new_data_points: DataPoint[];
  };
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export interface HistoricalChart {
  chart_title: string;
  axis_x_label: string;
  axis_y_label: string;
  historical_data_up_to_now: Record<number, { us_value: number; global_value: number }>;
}

export interface LocalRegulation {
  reg_id: string;
  title: string;
  impact_description: string;
}

export interface StateInfo {
  state_name: string;
  political_control: 'DEM' | 'REP' | 'MIX';
  fill_color_hex: string;
  active_local_regulations: LocalRegulation[];
}

export interface MapMarker {
  marker_id: string;
  location_name: string;
  marker_type: string;
  title: string;
  description: string;
}

export interface EraDashboard {
  demographics: {
    infant_mortality_rate: string;
    life_expectancy_us: string;
  };
  historical_charts: Record<string, HistoricalChart>;
  geo_distribution: {
    state_political_geography: Record<string, StateInfo>;
    map_markers: MapMarker[];
  };
}

// ─── Era ──────────────────────────────────────────────────────────────────────
export interface Era {
  id: string;
  name: string;
  years: string;
  theme_description: string;
  era_dashboard: EraDashboard;
  catalyst_events: Record<string, CatalystEvent>;
  dilemmas: Record<string, Dilemma>;
}

// ─── Full Game Data ───────────────────────────────────────────────────────────
export interface GameData {
  registry: {
    characters: Record<string, Character>;
  };
  timeline: {
    eras: Record<string, Era>;
  };
  glossary: {
    clickable_terms: Record<string, GlossaryTerm>;
  };
}

// ─── Game Engine State ────────────────────────────────────────────────────────
export type GamePhase =
  | 'SETUP'
  | 'ERA_INTRO'
  | 'CATALYST_GATE'
  | 'DASHBOARD'
  | 'DILEMMA_PLAYER_SELECT'
  | 'CHARACTER_DETECTIVE'
  | 'DILEMMA_VOTE'
  | 'DILEMMA_REVEAL'
  | 'ERA_SCORE_BOARD'
  | 'GAME_OVER';

export type Language = 'en' | 'he';

export interface PlayerVote {
  playerId: string;
  choiceId: string;
}

export interface GameState {
  phase: GamePhase;
  language: Language;
  players: Player[];
  eraOrder: string[];          // ordered era IDs
  currentEraIndex: number;
  currentCatalystKeys: string[]; // keys of catalysts in current era
  currentCatalystIndex: number;
  currentDilemmaKeys: string[];  // keys of dilemmas in current era
  currentDilemmaIndex: number;
  currentDilemmaPlayerCount: number; // 1–3 players voting this dilemma
  activePatchIds: string[];
  unlockedWidgets: WidgetUnlock[];
  macroMetrics: MacroMetrics;
  chartData: Record<string, DataPoint[]>;
  currentVotes: PlayerVote[];
  votingPlayerIndex: number;     // for hot-seat sequential voting
  showPassScreen: boolean;       // "pass device to next player"
  characterAnswers: Record<string, string>; // characterId -> optionId
  selectedStateCode: string | null;
  activeGlossaryTerm: string | null;
}

// ─── Localised String ─────────────────────────────────────────────────────────
export type LS = { en: string; he: string };

// ─── Party ────────────────────────────────────────────────────────────────────
export type PartyId = 'labor_consumer' | 'medical_profession' | 'private_industry' | 'public_health'

export interface Party {
  id: PartyId
  name: LS
  /** Short constituency sub-label, e.g. "Workers & Patients" (cinematic party cards). */
  subLabel: LS
  description: LS
  /** Neutral structural-interest phrase for the "On this dilemma →" hint.
   *  Deliberately NOT the party's advocated option — that would spoil the vote. */
  interestHint: LS
  color: string
  icon: string
  svg?: string   // path under /public, e.g. '/assets/parties/labor_consumer.svg'
}

// ─── Player ───────────────────────────────────────────────────────────────────
/** A term's progress on the Lexicon comprehension ladder, per player.
 *  Absent ⇒ 'new' (rungs 1–2). 'understood' = gloss read (rung 3). 'mastered' = inference correct (rung 4). */
export type TermState = 'understood' | 'mastered';

export interface Player {
  id: string;
  name: string;
  score: number;
  color: string;
  /** Lexicon ladder state per glossary term. Forward-only; points award on transition. */
  termStates: Record<string, TermState>;
  /**
   * Glossary terms whose structural-inference quiz this player has ever answered
   * incorrectly. Durable (survives closing/reopening the modal), so the first-try
   * inference reward is never re-earnable after a wrong answer — see scoreLexicon
   * guard in GlossaryQuiz. A wrong answer never advances `termStates` (the term
   * stays 'understood'), so this is the only record that a wrong attempt happened.
   */
  lexiconWrongTermIds: string[];
}

// ─── Metrics ──────────────────────────────────────────────────────────────────
/** Dynamic metric map. Values clamped 0–100. New metrics may be introduced by catalysts/dilemmas. */
export type MacroMetrics = Record<string, number>;
export type MetricModifiers = Partial<Record<string, number>>;

/** String-literal union of the four metrics that exist at game start. */
export type FounderMetricId =
  | 'royal_treasury_or_federal_power'
  | 'social_cohesion_or_labor_protection'
  | 'market_capitalization_private'
  | 'institutional_debt_index';

// ─── Patches ──────────────────────────────────────────────────────────────────
export interface StructuralDebt {
  patch_id: string;
  patch_name: LS;
  penalty_points: number;
  metrics_modifiers: MetricModifiers;
}

// ─── Characters ───────────────────────────────────────────────────────────────
export interface DeductionOption {
  thesis_id: string;
  text: LS;
  /** Correct when NO patch condition is set (`is_correct_if_patch_present` and
   *  `trap_patch_id` are both absent). When either patch condition is present, the
   *  engine uses ONLY that condition and IGNORES this field (see scoreDeduction() in
   *  engine/scoring.ts) — do NOT also set `is_correct: true` on a patch-gated option;
   *  the gate should be the sole, honest determinant of the intended answer. */
  is_correct?: boolean;
  /** Correct only when this patch is active from a PRIOR era (CLAUDE.md sequencing rule).
   *  When set, this takes precedence over `is_correct`. */
  is_correct_if_patch_present?: string;
  /** A DISTRACTOR trap: this option scores correct ONLY if this patch is present.
   *  Author it to cite a SAME-ERA or LATER patch, so at deduction time the patch is
   *  always absent and the option correctly scores WRONG — but a player who hasn't
   *  tracked which patches exist yet is tempted. This is the ONLY construction that
   *  makes the patch chain mechanically load-bearing under unconditional resolution. */
  trap_patch_id?: string;
}

export interface DeductionChallenge {
  question: LS;
  options: DeductionOption[];
  points_value: number;
}

/** Outcome of one player's party-deduction answer, kept until the dilemma resolves. */
export interface DeductionResult {
  partyId: string;
  optionId: string;
  correct: boolean;
  /** The option that was actually correct given prior-era patches (null if none). */
  correctOptionId: string | null;
  points: number;
}

export interface CharacterEvolution {
  displayed_name: LS;
  meta_vibe: LS;
  symptom_hint: LS;
  avatar_emoji: string;
}

export interface Character {
  id: string;
  name: string;
  entity_type: 'individual' | 'organization' | 'political_party';
  evolution_history: Record<string, CharacterEvolution>;
}

// ─── Glossary ─────────────────────────────────────────────────────────────────
export interface GlossaryQuizOption {
  text: LS;
  is_correct: boolean;
}

/** One paraphrase in the "Read the Room" guess-from-context step (rung 2). */
export interface ContextGuessOption {
  text: LS;
  is_plausible_reading: boolean;   // the reading the sentence actually supports
}

export interface GlossaryTerm {
  term: LS;
  /** Rung 3 line 1 — one-sentence plain meaning, no jargon. */
  gloss?: LS;
  /** Rung 3 line 2 — why it's in your Lexicon: its function in the patch chain. */
  structural_role?: LS;
  /** Rung 2 — guess meaning from context. Absent ⇒ term skips straight to the free gloss. */
  context_guess?: {
    options: ContextGuessOption[];
  };
  /** Rung 4 — structural-inference challenge (scored). */
  quiz: {
    question: LS;
    options: GlossaryQuizOption[];
  };
}

// ─── World Comparison ─────────────────────────────────────────────────────────
export interface WorldComparisonEntry {
  country_name: LS;
  country_flag: string;        // emoji flag
  years: string;               // comparable historical moment e.g. "1911–1920"
  structural_choice: LS;       // what they chose (parallel to the US dilemma)
  outcome_summary: LS;         // what it produced — 1 sentence
  key_metric?: {
    label: LS;
    us_value: string;          // US metric at comparable time
    their_value: string;       // their metric at comparable time
  };
}

export interface WorldComparison {
  framing: LS;                           // intro sentence above the comparison cards
  entries: WorldComparisonEntry[];       // 2–3 countries
}

// ─── Dilemmas ─────────────────────────────────────────────────────────────────
export interface DilemmaOption {
  title: LS;
  represented_interest: LS;
}

export interface HistoricalTruthNode {
  historical_choice_id: string;
  narrative_reveal: LS;
  structural_debt_generated: StructuralDebt;
  world_comparison?: WorldComparison;    // optional international comparison panel
}

export interface PartyPosition {
  advocated_option_id: string;
  rationale: LS;
}

export interface Dilemma {
  id: string;
  year: number;
  topic: LS;
  characters_involved: string[];
  the_historical_dilemma: LS;
  options: Record<string, DilemmaOption>;
  historical_truth_node: HistoricalTruthNode;

  // Optional — only present for fully-authored eras; gating UI checks presence
  party_positions?: Record<PartyId, PartyPosition>;
  party_deductions?: Record<PartyId, DeductionChallenge>;
  /** An analytical widget surfaced on the dashboard BEFORE this dilemma, to help the
   *  player read the environment they are about to make a prediction about. Rendered as
   *  a single-figure stat widget and walked through automatically on first appearance. */
  priming_widget?: {
    widget_id: string;
    title: LS;
    value: number;
    unit?: LS;
    description: LS;
    walkthrough: WidgetWalkthrough;
  };
  /** Relationships between entities revealed when this dilemma resolves. Surfaced on
   *  the entity graph as typed edges connecting characters, orgs, and other nodes. */
  revealed_relationships?: EntityRelationship[];
}

// ─── Dashboard Widget System ──────────────────────────────────────────────────
// ─── Institutional Entities ──────────────────────────────────────────────────
export type InstitutionalEntityKind = 'organization' | 'interest_group' | 'politician' | 'law';

export interface InstitutionalEntity {
  id: string;                         // e.g. 'ORG_AMA', 'POL_LBJ', 'LAW_HIPAA'
  kind: InstitutionalEntityKind;
  name: LS;
  emoji: string;
  /** One-line constant structural interest — what this entity's position is served by,
   *  independent of era. Shown as the entity-graph node's sublabel. */
  interest: LS;
  /** Eras in which this entity is shown on the dashboard, with a short era-specific blurb. */
  presence: Record<string, { role: LS; blurb: LS }>;   // keyed by eraId
  /** For laws: the patch this statute produced, to link cards to the structural-debt chain. */
  related_patch_id?: string;
}

export type DashboardWidgetType =
  | 'metric_panel'
  | 'patch_card'
  | 'catalyst_card'
  | 'stat_chart'
  | 'stat_figure'     // single-figure analytical stat (e.g. railroad fatality rate)
  | 'entity_graph'    // reserved for Plan 11
  | 'world_compare'   // reserved for Plan 12
  | 'org_card'        // authored institutional entity (org / interest group / politician / law)

export type DashboardWidgetSize = 'small' | 'medium' | 'large'

/** Per-widget explanation surfaced when an analytical widget first appears (and reopenable
 *  via the widget's ⓘ button). Tells the player why it appeared now, how to use it to read
 *  the structural state, and what its axes / figures mean. */
export interface WidgetWalkthrough {
  why: LS;          // why this widget appeared at this point
  how: LS;          // how to read it to analyze the structural change
  axes?: LS;        // what the axes / figure mean (auto-derived for charts when omitted)
}

export interface DashboardWidget {
  id: string
  type: DashboardWidgetType
  title: LS
  description: LS
  sourceId: string              // patchId, characterId, catalystId, chartId
  sourceType: 'patch' | 'character' | 'catalyst' | 'chart' | 'system'
  unlockedAtEraIndex: number
  size: DashboardWidgetSize
  /** Present on analytical widgets (stat figures, charts) — drives the auto-walkthrough
   *  and the reopenable ⓘ explainer. Absent on patch/character/catalyst cards. */
  walkthrough?: WidgetWalkthrough
  // Payload union — only the relevant field is set per widget type
  patchData?: {
    patch_id: string
    metrics_modifiers: MetricModifiers
    penalty_points: number
  }
  catalystData?: {
    year: number
    catalystId: string
  }
  chartData?: {
    chartId: string
    eraId: string
  }
  statFigureData?: {
    value: number
    unit?: LS
  }
  orgData?: {
    entityId: string
    eraId: string
    kind: InstitutionalEntityKind
    emoji: string
    role: LS
  }
}

// ─── Entity Graph ─────────────────────────────────────────────────────────────
export type EntityNodeType = 'character' | 'organization' | 'patch' | 'catalyst' | 'era' | 'party'

export interface EntityNode {
  id: string
  type: EntityNodeType
  label: LS
  sublabel?: LS
  emoji?: string
  color: string
  eraIndex: number        // which era this entity first appeared in
  x?: number
  y?: number
  vx?: number
  vy?: number
  fx?: number | null      // fixed position (null = not fixed)
  fy?: number | null
}

export type RelationType =
  | 'supported' | 'opposed' | 'enacted'
  | 'affiliated' | 'profited_from' | 'blocked';

export interface EntityRelationship {
  from: string;   // 'C_*' (registry character) | 'ORG_*|IG_*|POL_*|LAW_*' (orgs.ts) | 'PARTY_*' (PartyId, uppercased)
  to: string;
  type: RelationType;
  label?: LS;      // optional override; else the type's i18n label is used
}

export type EntityEdgeType =
  | 'character_in_era'
  | 'patch_enables_patch'
  | 'catalyst_in_era'
  | 'character_involved_in_dilemma'
  | 'entity_relationship'

export interface EntityEdge {
  id: string
  source: string          // EntityNode.id
  target: string          // EntityNode.id
  type: EntityEdgeType
  weight: number          // visual thickness 1–3
  relationType?: RelationType
}

// ─── Catalyst Events ──────────────────────────────────────────────────────────
export interface WidgetUnlock {
  widget_id: string;
  type: string;
  title: LS;
  description: LS;
}

export interface DataPoint {
  year: number;
  us_value: number;
  global_value: number;
  note?: string;
}

export interface CatalystEvent {
  id: string;
  title: LS;
  year: number;
  narrative_context: LS;
  widget_unlock: WidgetUnlock;
  graph_progression_update: {
    target_chart_id: string;
    new_data_points: DataPoint[];
  };
  /** Patch IDs generated by the dilemma(s) this catalyst precipitates.
   *  Only reference patch IDs from src/data/patches.ts. */
  connected_patch_ids?: string[];
}

// ─── Chart sources & dots ──────────────────────────────────────────────────────
/** Credibility of a source for THIS series. A = official producer … D = weak/derivative.
 *  Rubric: .claude/skills/add-stat-chart/references/data-sourcing.md */
export type SourceTier = 'A' | 'B' | 'C' | 'D';

export interface DataSourceRef {
  citation: LS;
  url?: string;
  tier: SourceTier;
}

/** A direction-change marker: the event/decision that bent the line at `year`. */
export interface DataDot {
  year: number;
  kind: 'catalyst' | 'dilemma';
  ref: string;          // real catalyst/dilemma id, for the popup title
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export interface HistoricalChart {
  chart_title: LS;
  axis_x_label: LS;
  axis_y_label: LS;
  /** Optional authored why/how copy for this chart's dashboard widget. When omitted, a
   *  generic structural-reading walkthrough is derived from the title and axis labels. */
  walkthrough?: { why: LS; how: LS };
  /** @deprecated superseded by data_sources — migrate then remove. */
  data_source?: { citation: LS; url?: string };
  /** THREE independent sources, each tiered. Shown ONLY in the info (i) popup. */
  data_sources?: DataSourceRef[];
  /** Direction-change dots — the decisions that changed the line's trajectory. */
  data_dots?: DataDot[];
  historical_data_up_to_now: Record<number, { us_value: number; global_value: number; note?: string }>;
}

export interface LocalRegulation {
  reg_id: string;
  title: LS;
  impact_description: LS;
}

export interface StateInfo {
  state_name: LS;
  political_control: 'DEM' | 'REP' | 'MIX';
  fill_color_hex: string;
  active_local_regulations: LocalRegulation[];
}

export interface MapMarker {
  marker_id: string;
  location_name: LS;
  marker_type: string;
  title: LS;
  description: LS;
}

export interface EraDashboard {
  demographics: {
    infant_mortality_rate: LS;
    life_expectancy_us: LS;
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
  name: LS;
  years: string;
  theme_description: LS;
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

// ─── Checkpoint ───────────────────────────────────────────────────────────────
/** A snapshot of all gameplay-mutating state taken the first time a catalyst gate
 *  is entered. Used by REWIND_TO_CATALYST to restore the game to that exact moment. */
export interface Checkpoint {
  currentEraIndex: number;
  currentEraEvents: EraEventRef[];
  currentEraEventIndex: number;
  macroMetrics: MacroMetrics;
  macroMetricsPrev: MacroMetrics;
  activePatchIds: string[];
  dashboardWidgets: DashboardWidget[];
  chartData: Record<string, DataPoint[]>;
  players: Player[];                 // scores reset on rewind
  walkthroughSeenIds: string[];
}

// ─── Game Engine State ────────────────────────────────────────────────────────
export type EraEventRef =
  | { kind: 'catalyst'; key: string; year: number }
  | { kind: 'dilemma';  key: string; year: number };

export type GamePhase =
  | 'SETUP'
  | 'ERA_INTRO'
  | 'CATALYST_GATE'
  | 'DASHBOARD'
  | 'DASHBOARD_WALKTHROUGH'
  | 'PARTY_PICK'
  | 'PARTY_DEDUCTION'
  | 'PARTY_VOTE'
  | 'DILEMMA_REVEAL'
  | 'ERA_SCORE_BOARD'
  | 'GAME_OVER';

export type Language = 'en' | 'he';

/** How much credibility a player stakes on a prediction (Engagement Layer · Instrument 1).
 *  A confident bet on a wrong structural read costs more than a hedged one. */
export type StakeLevel = 'hedge' | 'commit' | 'allin';

export interface PlayerVote {
  playerId: string;
  choiceId: string;
  /** Credibility staked on this prediction. Absent ⇒ 'commit' (backward-compatible default). */
  confidence?: StakeLevel;
}

export interface GameState {
  phase: GamePhase;
  language: Language;
  players: Player[];
  eraOrder: string[];          // ordered era IDs
  currentEraIndex: number;
  currentEraEvents: EraEventRef[];
  currentEraEventIndex: number;
  viewingEraIndex: number | null;   // null = view current era; number = read-only review of past era
  /** Widget IDs awaiting the auto-walkthrough modal (front of list shown first). Populated
   *  when the player lands on the dashboard with unseen analytical widgets present. */
  walkthroughQueue: string[];
  /** Size of the current walkthrough batch when it began — drives the "step n of total" label. */
  walkthroughBatchTotal: number;
  /** Widget IDs whose walkthrough has already been shown — so each fires at most once. */
  walkthroughSeenIds: string[];
  /** Widget the player has reopened the walkthrough for via the ⓘ button (overlay, any phase). */
  activeWidgetWalkthroughId: string | null;
  defaultPlayerCount: number;    // set at game start; used as default for each dilemma
  activePatchIds: string[];
  dashboardWidgets: DashboardWidget[];
  macroMetrics: MacroMetrics;
  /** Metric values before the most recent patch — drives the delta animation on the
   *  dashboard so players SEE the system shift. Empty until the first patch applies. */
  macroMetricsPrev: MacroMetrics;
  chartData: Record<string, DataPoint[]>;
  currentVotes: PlayerVote[];
  votingPlayerIndex: number;     // for hot-seat sequential voting
  /** Guards vote scoring to once per dilemma — votes are scored at reveal-entry, and replays must not re-score. */
  votesScored: boolean;
  showPassScreen: boolean;       // "pass device to next player"
  characterAnswers: Record<string, string>; // characterId -> optionId
  /** Per-dilemma deduction outcomes, playerId → result. Cleared with characterAnswers. */
  deductionResults: Record<string, DeductionResult>;
  selectedStateCode: string | null;
  activeGlossaryTerm: string | null;
  glossaryPanelOpen: boolean;
  miniDashboardOpen: boolean;
  /** Case Board overlay — fullscreen cork-board view of the patch chain, togglable from any phase. */
  caseBoardOpen: boolean;
  entityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  /** Per-dilemma: which party each player chose. Cleared on APPLY_DILEMMA_OUTCOME. */
  dilemmaPartyChoices: Record<string, PartyId>;
  replayHistory: Array<{
    dilemmaId: string;
    playerId: string;
    partyId: PartyId;
    voteCorrect: boolean;
    deductionCorrect: boolean;
  }>;
  replayingPlayerId: string | null;
  /** Keyed by catalyst id. Snapshot of gameplay state taken the first time each catalyst
   *  gate is entered — so the player can rewind and replay from that point. */
  checkpoints: Record<string, Checkpoint>;
}

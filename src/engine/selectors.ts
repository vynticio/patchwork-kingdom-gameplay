import type { GameState, LS, EntityNode, EntityEdge, EraEventRef, InstitutionalEntity, RelationType, PartyId, PartyPosition, WorldComparison, DashboardWidget } from '../types';
import type { Era, Dilemma, Player, CatalystEvent } from '../types';
import { gameData } from '../data/gameData';
import { institutionalEntities } from '../data/orgs';
import { parties } from '../data/playerConfig';
import { glossaryTermUnlockEra } from '../data/glossary';
import { PATCH_DEPENDENCIES } from '../data/patches';
import { parseEraYears } from '../utils/eraYears';

/**
 * Glossary term IDs whose concept is historically active by the current era.
 * Hides future-era terms (Medicare, HMO, ERISA…) during earlier eras — same
 * spoiler-prevention principle as the chart reveal horizon. During era review
 * (viewingEraIndex set) the bound is the furthest era the player has reached.
 */
export function selectUnlockedGlossaryTermIds(state: GameState): Set<string> {
  const maxEra = Math.max(state.currentEraIndex, state.viewingEraIndex ?? 0);
  const unlocked = new Set<string>();
  for (const termId of Object.keys(gameData.glossary.clickable_terms)) {
    const unlockAt = glossaryTermUnlockEra[termId] ?? 0;
    if (unlockAt <= maxEra) unlocked.add(termId);
  }
  return unlocked;
}

/**
 * The last year of history the player is allowed to see.
 * Anything after the current era's end year is a spoiler — the metric
 * trajectories ARE the answers the game asks players to predict.
 */
export function selectRevealHorizonYear(state: GameState): number {
  const eraId = state.eraOrder[state.currentEraIndex];
  const era = gameData.timeline.eras[eraId];
  const { end } = parseEraYears(era?.years ?? '');
  return end ?? Number.MAX_SAFE_INTEGER;
}

export function selectCurrentEra(state: GameState): Era {
  const eraId = state.eraOrder[state.currentEraIndex];
  return gameData.timeline.eras[eraId];
}

export function selectCurrentEraId(state: GameState): string {
  return state.eraOrder[state.currentEraIndex];
}

export function selectCurrentEvent(state: GameState): EraEventRef | undefined {
  return state.currentEraEvents[state.currentEraEventIndex];
}

export function selectCurrentDilemma(state: GameState): Dilemma | null {
  const evt = selectCurrentEvent(state);
  if (!evt || evt.kind !== 'dilemma') return null;
  const eraId = state.eraOrder[state.currentEraIndex];
  return gameData.timeline.eras[eraId].dilemmas[evt.key] ?? null;
}

export function selectCurrentCatalyst(state: GameState): CatalystEvent | null {
  const evt = selectCurrentEvent(state);
  if (!evt || evt.kind !== 'catalyst') return null;
  const eraId = state.eraOrder[state.currentEraIndex];
  return gameData.timeline.eras[eraId].catalyst_events[evt.key] ?? null;
}

export function selectCurrentDilemmaOrdinal(state: GameState): { ordinal: number; total: number } {
  const dilemmaEvents = state.currentEraEvents.filter(e => e.kind === 'dilemma');
  const evt = selectCurrentEvent(state);
  const currentKey = evt?.kind === 'dilemma' ? evt.key : null;
  const ordinal = currentKey
    ? dilemmaEvents.findIndex(e => e.key === currentKey) + 1
    : 0;
  return { ordinal, total: dilemmaEvents.length };
}

export function selectCurrentVoter(state: GameState): Player | null {
  return state.players[state.votingPlayerIndex] ?? null;
}

export function selectNextVoter(state: GameState): Player | null {
  return state.players[state.votingPlayerIndex + 1] ?? null;
}

export function selectSortedPlayers(state: GameState): Player[] {
  return [...state.players].sort((a, b) => b.score - a.score);
}

export interface PatchDetail {
  id: string;
  name: LS;
  eraId: string;
  modifiers: Record<string, number>;
}

export function selectActivePatchDetails(state: GameState): PatchDetail[] {
  const details: PatchDetail[] = [];
  for (const patchId of state.activePatchIds) {
    outer: for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
      for (const dilemma of Object.values(era.dilemmas)) {
        const debt = dilemma.historical_truth_node.structural_debt_generated;
        if (debt.patch_id === patchId) {
          details.push({
            id: patchId,
            name: debt.patch_name,
            eraId,
            modifiers: debt.metrics_modifiers as Record<string, number>,
          });
          break outer;
        }
      }
    }
  }
  return details;
}

export function selectIsLastDilemma(state: GameState): boolean {
  const dilemmaEvents = state.currentEraEvents.filter(e => e.kind === 'dilemma');
  const evt = selectCurrentEvent(state);
  if (!evt || evt.kind !== 'dilemma') return false;
  const idx = dilemmaEvents.findIndex(e => e.key === evt.key);
  return idx === dilemmaEvents.length - 1;
}

export function selectIsLastEra(state: GameState): boolean {
  return state.currentEraIndex + 1 >= state.eraOrder.length;
}

export function selectViewingEra(state: GameState): Era {
  const idx = state.viewingEraIndex ?? state.currentEraIndex;
  return gameData.timeline.eras[state.eraOrder[idx]];
}

export interface EraListItem {
  id: string;
  name: LS;
  years: string;
}

export function selectEraList(state: GameState): EraListItem[] {
  return state.eraOrder.map(id => {
    const era = gameData.timeline.eras[id];
    return { id, name: era.name, years: era.years };
  });
}

export interface CatalystRef {
  id: string;
  year: number;
  title: LS;
  eraId: string;
}

export function selectAllCatalystRefs(): CatalystRef[] {
  return Object.entries(gameData.timeline.eras).flatMap(([eraId, era]) =>
    Object.values(era.catalyst_events).map(c => ({
      id: c.id,
      year: c.year,
      title: c.title,
      eraId,
    }))
  );
}

// ─── Catalyst Chain Nodes (for PatchChain DAG) ────────────────────────────────

export interface CatalystChainNode {
  id: string;
  year: number;
  eraId: string;
  /** Short display title (EN) — used as the node label in the DAG. */
  titleEn: string;
  /** Bilingual title — used where the node label must localise (e.g. the Case Board). */
  title: LS;
  connectedPatchIds: string[];
}

/**
 * Returns every catalyst that has at least one connected_patch_id.
 * Used by PatchChain to render catalyst nodes in the DAG.
 * No state dependency — derived purely from static game data.
 */
export function selectCatalystChainNodes(): CatalystChainNode[] {
  return Object.entries(gameData.timeline.eras).flatMap(([eraId, era]) =>
    Object.values(era.catalyst_events)
      .filter(c => c.connected_patch_ids && c.connected_patch_ids.length > 0)
      .map(c => ({
        id: c.id,
        year: c.year,
        eraId,
        titleEn: c.title.en,
        title: c.title,
        connectedPatchIds: c.connected_patch_ids!,
      }))
  );
}

/**
 * Returns a map of patch_id → patch_name (bilingual LS).
 * Seeded from PATCH_DEPENDENCIES labels so static-chain nodes that no dilemma
 * generates (e.g. P_BLUECROSS_BIRTH, P_MEDICARE_MEDICAID) still resolve to a
 * real name. Then overridden with each dilemma's bilingual patch_name where
 * available (richer, fully-localised). Used by CatalystCardWidget.
 * Stable reference — call once and memoize in context.
 */
export function selectPatchNameById(): Record<string, LS> {
  const map: Record<string, LS> = {};
  // (a) seed every static-chain node with its label; use the Hebrew label where authored,
  //     else fall back to the English label (PATCH_DEPENDENCIES labels are otherwise EN-only)
  for (const [patchId, node] of Object.entries(PATCH_DEPENDENCIES)) {
    map[patchId] = { en: node.label, he: node.label_he ?? node.label };
  }
  // (b) override with dilemma-authored bilingual names where present
  for (const era of Object.values(gameData.timeline.eras)) {
    for (const dilemma of Object.values(era.dilemmas)) {
      const debt = dilemma.historical_truth_node.structural_debt_generated;
      if (debt.patch_id && debt.patch_name) {
        map[debt.patch_id] = debt.patch_name;
      }
    }
  }
  return map;
}

export interface PartyDossierEntry {
  eraId: string
  dilemmaId: string
  topic: LS
  chosenOptionId: string
  ownOptionId: string
  won: boolean
  allies: PartyId[]
  opponents: PartyId[]
}

/**
 * Per-party track record across every resolved dilemma with `party_positions` — who this
 * party allied with or opposed, dilemma by dilemma. This is where "evolution across eras"
 * lives; the main graph stays cumulative and does not carry these as permanent edges.
 */
export function selectAllPartyDossiers(state: GameState): Record<PartyId, PartyDossierEntry[]> {
  const result: Record<PartyId, PartyDossierEntry[]> = {
    labor_consumer: [],
    medical_profession: [],
    private_industry: [],
    public_health: [],
  }
  const active = new Set(state.activePatchIds)

  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    for (const dilemma of Object.values(era.dilemmas)) {
      if (!active.has(dilemma.historical_truth_node.structural_debt_generated.patch_id)) continue
      if (!dilemma.party_positions) continue

      const chosenId = dilemma.historical_truth_node.historical_choice_id
      const entries = Object.entries(dilemma.party_positions) as [PartyId, PartyPosition][]

      for (const [partyId, pos] of entries) {
        const allies = entries
          .filter(([pid, p]) => pid !== partyId && p.advocated_option_id === pos.advocated_option_id)
          .map(([pid]) => pid)
        const opponents = entries
          .filter(([pid, p]) => pid !== partyId && p.advocated_option_id !== pos.advocated_option_id)
          .map(([pid]) => pid)
        result[partyId].push({
          eraId,
          dilemmaId: dilemma.id,
          topic: dilemma.topic,
          chosenOptionId: chosenId,
          ownOptionId: pos.advocated_option_id,
          won: pos.advocated_option_id === chosenId,
          allies,
          opponents,
        })
      }
    }
  }

  return result
}

// ─── Timeline Events ──────────────────────────────────────────────────────────

export interface TimelineEvent {
  id: string
  year: number
  title: LS
  type: 'catalyst' | 'dilemma'
  eraId: string
}

/**
 * Returns every catalyst and resolved dilemma that has been revealed
 * during this play session (derived from dashboardWidgets).
 * Used by TimelineFooter to draw event dots.
 */
export function selectRevealedTimelineEvents(state: GameState): TimelineEvent[] {
  const events: TimelineEvent[] = []

  for (const widget of state.dashboardWidgets) {
    if (widget.type === 'catalyst_card' && widget.catalystData) {
      const eraId = state.eraOrder[widget.unlockedAtEraIndex] ?? ''
      events.push({
        id: widget.sourceId,
        year: widget.catalystData.year,
        title: widget.title,
        type: 'catalyst',
        eraId,
      })
    }

    if (widget.type === 'patch_card' && widget.patchData) {
      const patchId = widget.patchData.patch_id
      outer: for (let i = 0; i <= state.currentEraIndex; i++) {
        const eraId = state.eraOrder[i]
        const era = gameData.timeline.eras[eraId]
        if (!era) continue
        for (const dilemma of Object.values(era.dilemmas)) {
          if (dilemma.historical_truth_node.structural_debt_generated.patch_id === patchId) {
            events.push({
              id: widget.sourceId,
              year: dilemma.year,
              title: widget.title,
              type: 'dilemma',
              eraId,
            })
            break outer
          }
        }
      }
    }
  }

  return events.sort((a, b) => a.year - b.year)
}

// ─── Timeline Chart Series ─────────────────────────────────────────────────────

export interface TimelineChartSeries {
  chartId: string
  label: LS
  /** Normalised data points (value already scaled 0–100). */
  points: Array<{ year: number; value: number }>
  color: string
  /** 'us' | 'global' — which column of the underlying DataPoint is used */
  column: 'us_value' | 'global_value'
}

/**
 * Returns every chart series currently in state.chartData, normalised to
 * a shared 0–100 Y scale so they all render on one axis in the timeline.
 *
 * Infant mortality is INVERTED before normalisation so that the
 * "healthier = higher" visual convention holds for every series.
 *
 * Only series that have ≥ 2 data points are included.
 */
export function selectTimelineChartSeries(state: GameState): TimelineChartSeries[] {
  // Only include series whose chart widget has been unlocked via dashboardWidgets.
  const unlockedChartIds = new Set(
    state.dashboardWidgets
      .filter(w => w.type === 'stat_chart' && w.chartData)
      .map(w => w.chartData!.chartId)
  )

  // Chart IDs must match keys in era_dashboard.historical_charts across era data files.
  const SERIES_CONFIG: Array<{
    chartId: string
    column: 'us_value' | 'global_value'
    color: string
    labelSuffix: string
    invert?: boolean
  }> = [
    { chartId: 'CHART_LIFE_EXP',    column: 'us_value',     color: '#f59e0b', labelSuffix: ' (US)' },
    { chartId: 'CHART_LIFE_EXP',    column: 'global_value', color: '#6b7280', labelSuffix: ' (Global)' },
    { chartId: 'CHART_INFANT_MORT', column: 'us_value',     color: '#f43f5e', labelSuffix: ' (US)', invert: true },
  ]

  const results: TimelineChartSeries[] = []

  const horizonYear = selectRevealHorizonYear(state)

  for (const cfg of SERIES_CONFIG) {
    if (!unlockedChartIds.has(cfg.chartId)) continue
    const raw = (state.chartData[cfg.chartId] ?? []).filter(p => p.year <= horizonYear)
    if (!raw || raw.length < 2) continue

    const values = raw.map(p => p[cfg.column])
    const min = Math.min(...values)
    const max = Math.max(...values)
    const range = max - min || 1

    const points = raw.map(p => {
      const rawVal = p[cfg.column]
      const norm = ((rawVal - min) / range) * 80 + 10   // 10–90 band
      return { year: p.year, value: cfg.invert ? 100 - norm : norm }
    }).sort((a, b) => a.year - b.year)

    let label: LS = { en: cfg.chartId + cfg.labelSuffix, he: cfg.chartId + cfg.labelSuffix }
    for (const era of Object.values(gameData.timeline.eras)) {
      const chart = era.era_dashboard.historical_charts[cfg.chartId]
      if (chart) {
        label = {
          en: chart.axis_y_label.en + cfg.labelSuffix,
          he: chart.axis_y_label.he + cfg.labelSuffix,
        }
        break
      }
    }

    results.push({ chartId: cfg.chartId, label, points, color: cfg.color, column: cfg.column })
  }

  // Additional unlocked charts (anything in chartData not in the SERIES_CONFIG defaults)
  const defaultChartIds = new Set(SERIES_CONFIG.map(c => c.chartId))
  const extraColors = ['#8b5cf6', '#06b6d4', '#10b981', '#a3e635']
  let colorIdx = 0

  for (const [chartId, allPoints] of Object.entries(state.chartData)) {
    if (defaultChartIds.has(chartId) || !unlockedChartIds.has(chartId)) continue
    const rawPoints = (allPoints ?? []).filter(p => p.year <= horizonYear)
    if (rawPoints.length < 2) continue

    const values = rawPoints.map(p => p.us_value)
    const min = Math.min(...values)
    const max = Math.max(...values)
    const range = max - min || 1

    const points = rawPoints.map(p => ({
      year: p.year,
      value: ((p.us_value - min) / range) * 80 + 10,
    })).sort((a, b) => a.year - b.year)

    let label: LS = { en: chartId, he: chartId }
    for (const era of Object.values(gameData.timeline.eras)) {
      const chart = era.era_dashboard.historical_charts[chartId]
      if (chart) { label = chart.chart_title; break }
    }

    results.push({
      chartId,
      label,
      points,
      color: extraColors[colorIdx++ % extraColors.length],
      column: 'us_value',
    })
  }

  return results
}

// ─── Metric Trajectory (Era Trajectory chart) ─────────────────────────────────

export interface MetricTrajectoryPoint {
  /** Era id, or null for the pre-history baseline point. */
  eraId: string | null
  eraLabel: LS
  /** Era end year (baseline uses the first era's start year). */
  year: number
  federal: number
  labor: number
  market: number
  debt: number
}

/**
 * Reconstructs the four macro metrics' values at the END of each elapsed era
 * (baseline → current) by replaying the `metrics_modifiers` of the patches
 * actually in `state.activePatchIds`, in era order. Starts from the initial
 * metric values (50/50/50/0) and clamps 0..100 exactly like `applyMetrics`.
 * Spoiler-safe by construction: only patches already on record contribute,
 * and no point beyond the current era is emitted.
 */
export function selectMetricTrajectory(state: GameState): MetricTrajectoryPoint[] {
  const clamp = (v: number) => Math.max(0, Math.min(100, v))
  const active = new Set(state.activePatchIds)

  // Mirrors initialState.macroMetrics
  let federal = 50, labor = 50, market = 50, debt = 0

  const points: MetricTrajectoryPoint[] = []
  const firstEra = gameData.timeline.eras[state.eraOrder[0]]
  const { start: baselineYear } = parseEraYears(firstEra?.years ?? '')
  points.push({
    eraId: null,
    eraLabel: { en: 'Baseline', he: 'קו בסיס' },
    year: baselineYear ?? 0,
    federal, labor, market, debt,
  })

  for (let i = 0; i <= state.currentEraIndex && i < state.eraOrder.length; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    const dilemmas = Object.values(era.dilemmas).sort((a, b) => a.year - b.year)
    for (const dilemma of dilemmas) {
      const generated = dilemma.historical_truth_node.structural_debt_generated
      if (!active.has(generated.patch_id)) continue
      const mods = generated.metrics_modifiers as Record<string, number | undefined>
      federal = clamp(federal + (mods.royal_treasury_or_federal_power ?? 0))
      labor   = clamp(labor   + (mods.social_cohesion_or_labor_protection ?? 0))
      market  = clamp(market  + (mods.market_capitalization_private ?? 0))
      debt    = clamp(debt    + (mods.institutional_debt_index ?? 0))
    }

    const { end } = parseEraYears(era.years)
    points.push({ eraId, eraLabel: era.name, year: end ?? 0, federal, labor, market, debt })
  }

  return points
}

// ─── Case Docket ──────────────────────────────────────────────────────────────

export interface DocketEntry {
  key: string
  year: number
  topic: LS
  status: 'on_record' | 'next' | 'sealed'
}

/**
 * The current era's dilemma files for the dashboard Case Docket:
 * dilemmas already resolved are ON RECORD, the next un-played one is NEXT UP,
 * later ones are SEALED. Derived from `state.currentEraEvents` (dilemma refs
 * only) against the event cursor.
 */
export function selectEraDilemmaDocket(state: GameState): DocketEntry[] {
  const eraId = state.eraOrder[state.currentEraIndex]
  const era = gameData.timeline.eras[eraId]
  if (!era) return []

  const entries: DocketEntry[] = []
  let nextAssigned = false
  state.currentEraEvents.forEach((evt, idx) => {
    if (evt.kind !== 'dilemma') return
    const dilemma = era.dilemmas[evt.key]
    if (!dilemma) return
    let status: DocketEntry['status']
    if (idx < state.currentEraEventIndex) {
      status = 'on_record'
    } else if (!nextAssigned) {
      status = 'next'
      nextAssigned = true
    } else {
      status = 'sealed'
    }
    entries.push({ key: evt.key, year: evt.year, topic: dilemma.topic, status })
  })
  return entries
}

// ─── Era Verdicts (Verdict Dossier / ERA_SCORE_BOARD) ─────────────────────────

export interface EraVerdictPosition {
  partyId: PartyId
  partyName: LS
  partyColor: string
  partyIcon: string
  optionTitle: LS
  enacted: boolean
}

export interface EraVerdictEntry {
  dilemmaId: string
  year: number
  topic: LS
  enactedOptionTitle: LS
  /** All four parties' advocated options; empty for gated dilemmas without party_positions. */
  positions: EraVerdictPosition[]
  patchId: string
  patchName: LS
  penaltyPoints: number
  modifiers: Record<string, number>
  worldComparison?: WorldComparison
}

/**
 * The current era's RESOLVED dilemmas as filed case-sheet entries for the
 * Verdict Dossier: each party's position on the record, the enacted option
 * (the ENACTED stamp target), and the structural debt incurred. A dilemma is
 * resolved iff its patch is in `state.activePatchIds` — skipped gated dilemmas
 * never applied their patch, so gated eras can legitimately return [].
 */
export function selectEraVerdicts(state: GameState): EraVerdictEntry[] {
  const eraId = state.eraOrder[state.currentEraIndex]
  const era = gameData.timeline.eras[eraId]
  if (!era) return []
  const active = new Set(state.activePatchIds)

  return Object.values(era.dilemmas)
    .filter(d => active.has(d.historical_truth_node.structural_debt_generated.patch_id))
    .sort((a, b) => a.year - b.year)
    .map(d => {
      const truth = d.historical_truth_node
      const debt = truth.structural_debt_generated
      const positions: EraVerdictPosition[] = d.party_positions
        ? parties.flatMap(p => {
            const pos = d.party_positions![p.id]
            if (!pos) return []
            const opt = d.options[pos.advocated_option_id]
            return [{
              partyId: p.id,
              partyName: p.name,
              partyColor: p.color,
              partyIcon: p.icon,
              optionTitle: opt?.title ?? { en: pos.advocated_option_id, he: pos.advocated_option_id },
              enacted: pos.advocated_option_id === truth.historical_choice_id,
            }]
          })
        : []
      return {
        dilemmaId: d.id,
        year: d.year,
        topic: d.topic,
        enactedOptionTitle:
          d.options[truth.historical_choice_id]?.title
          ?? { en: truth.historical_choice_id, he: truth.historical_choice_id },
        positions,
        patchId: debt.patch_id,
        patchName: debt.patch_name,
        penaltyPoints: debt.penalty_points,
        modifiers: debt.metrics_modifiers as Record<string, number>,
        worldComparison: truth.world_comparison,
      }
    })
}

// ─── Institutional Entities ───────────────────────────────────────────────────

/**
 * Returns all institutional entities (orgs, interest groups, politicians, laws)
 * that have a presence entry for the current era.
 */
export function selectOrgsForCurrentEra(state: GameState): InstitutionalEntity[] {
  // Respect era-review mode so a past-era view shows that era's entities (matches selectViewingEra).
  const eraId = state.eraOrder[state.viewingEraIndex ?? state.currentEraIndex];
  return Object.values(institutionalEntities).filter(e => e.presence[eraId]);
}

/**
 * Dashboard-widget subset still relevant to `viewingEra`. `dashboardWidgets` accumulates
 * forever (one org_card per era an org has presence in, one stat_chart per chart ever
 * introduced), so without this filter the masonry grid keeps every era-bound widget on
 * screen for the rest of the game — e.g. the Gilded Age railroad-fatality chart would still
 * clutter the ACA-era dashboard. A widget drops off once the era it belongs to is behind
 * the viewing era, UNLESS its underlying chart is still declared in the viewing era's own
 * `historical_charts` (the ongoing metrics, e.g. life expectancy, stay visible for as long
 * as they keep being tracked). Patch/catalyst/metric/entity-graph cards are permanent by
 * design (the Patch Ledger persists on purpose) and pass through unfiltered.
 */
export function selectRelevantDashboardWidgets(state: GameState): DashboardWidget[] {
  const viewingEraIndex = state.viewingEraIndex ?? state.currentEraIndex;
  const viewingEraId = state.eraOrder[viewingEraIndex];
  const viewingEra = gameData.timeline.eras[viewingEraId];
  const chartIdsInViewingEra = new Set(Object.keys(viewingEra?.era_dashboard.historical_charts ?? {}));

  return state.dashboardWidgets.filter(w => {
    if (w.type === 'org_card') return w.orgData?.eraId === viewingEraId;
    if (w.type === 'stat_chart') return w.chartData ? chartIdsInViewingEra.has(w.chartData.chartId) : true;
    if (w.type === 'stat_figure') return w.unlockedAtEraIndex === viewingEraIndex;
    return true;
  });
}

// ─── Org-Only Entity Graph ─────────────────────────────────────────────────────

export const RELATION_COLORS: Record<RelationType, string> = {
  supported:    '#10b981',
  opposed:      '#f43f5e',
  enacted:      '#3b82f6',
  affiliated:   '#6b7280',
  profited_from:'#8b5cf6',
  blocked:      '#f59e0b',
}

function resolveEntityNode(id: string, eraId: string, eraIndex: number): EntityNode | null {
  if (id.startsWith('PARTY_')) {
    return buildPartyNode(id.slice('PARTY_'.length).toLowerCase() as PartyId)
  }
  if (id.startsWith('C_')) {
    const char = gameData.registry.characters[id]
    if (!char) return null
    const evo = char.evolution_history[eraId]
    // A missing era entry means this character has been retired for this era — never fall back to an earlier era's identity.
    if (!evo) return null
    const isOrg = char.entity_type === 'organization' || char.entity_type === 'political_party'
    return {
      id: `char_${id}`,
      type: isOrg ? 'organization' : 'character',
      label: evo.displayed_name,
      sublabel: evo.meta_vibe,
      emoji: evo.avatar_emoji,
      color: isOrg ? '#3b82f6' : '#f59e0b',
      eraIndex,
    }
  }
  const ent = institutionalEntities[id]
  if (!ent) return null
  const color = ent.kind === 'politician' ? '#10b981' : ent.kind === 'law' ? '#94a3b8' : '#3b82f6'
  return {
    id: `org_${id}`,
    type: 'organization',
    label: ent.name,
    sublabel: ent.interest,
    emoji: ent.emoji,
    color,
    eraIndex,
  }
}

function buildPartyNode(partyId: PartyId): EntityNode {
  const party = parties.find(p => p.id === partyId)!
  return {
    id: `party_${partyId}`,
    type: 'party',
    label: party.name,
    sublabel: party.description,
    emoji: party.icon,
    color: party.color,
    eraIndex: 0,
  }
}

/** Finds the law node (if any) revealed alongside a dilemma's relationships — the "what
 *  actually got enacted" anchor for deriving party support/opposition edges. */
function findLawNodeId(rels: { from: string; to: string }[]): string | null {
  for (const r of rels) {
    if (r.from.startsWith('LAW_')) return `org_${r.from}`
    if (r.to.startsWith('LAW_')) return `org_${r.to}`
  }
  return null
}

/**
 * The "Causal Entity Graph" widget feed: nodes and typed edges drawn from
 * `revealed_relationships` on each dilemma. A relationship (and both its
 * endpoint nodes) is surfaced only after the dilemma's structural-debt patch
 * is active — no spoilers. Supports C_ character IDs and ORG/IG/POL/LAW prefixed
 * institutional IDs. Edges carry a relationType for colour-coding in the widget.
 */
export function selectOrgEntityGraph(state: GameState): { nodes: EntityNode[]; edges: EntityEdge[] } {
  const nodes: EntityNode[] = []
  const edges: EntityEdge[] = []
  const nodeSet = new Set<string>()
  const edgeSet = new Set<string>()
  const active = new Set(state.activePatchIds)
  let partiesAdded = false

  const add = (n: EntityNode | null) => {
    if (n && !nodeSet.has(n.id)) { nodes.push(n); nodeSet.add(n.id) }
  }

  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    for (const dilemma of Object.values(era.dilemmas)) {
      if (!active.has(dilemma.historical_truth_node.structural_debt_generated.patch_id)) continue

      const revealedRels = dilemma.revealed_relationships ?? []
      for (const rel of revealedRels) {
        const a = resolveEntityNode(rel.from, eraId, i)
        const b = resolveEntityNode(rel.to, eraId, i)
        if (!a || !b) continue
        add(a); add(b)
        const edgeId = `rel_${rel.from}_${rel.to}_${rel.type}`
        if (edgeSet.has(edgeId)) continue
        edgeSet.add(edgeId)
        edges.push({
          id: edgeId,
          source: a.id,
          target: b.id,
          type: 'entity_relationship',
          relationType: rel.type,
          weight: 1.5,
        })
      }

      // Party spine: the 4 parties are always-present once any dilemma has taken a position —
      // not edge-driven like the org/law satellites. See the "spine vs satellite" appearance
      // rule in docs/plans/2026-07-01-entity-graph-recap-intent.md.
      if (dilemma.party_positions && !partiesAdded) {
        for (const p of parties) add(buildPartyNode(p.id))
        partiesAdded = true
      }

      // Derived party -> law edges: which parties backed the option that actually became law.
      // Only fires for dilemmas that reveal a LAW_* relationship this same pass.
      if (dilemma.party_positions) {
        const lawNodeId = findLawNodeId(revealedRels)
        if (lawNodeId && nodeSet.has(lawNodeId)) {
          const chosenId = dilemma.historical_truth_node.historical_choice_id
          for (const [partyId, pos] of Object.entries(dilemma.party_positions) as [PartyId, PartyPosition][]) {
            const relType: RelationType = pos.advocated_option_id === chosenId ? 'supported' : 'opposed'
            const partyNodeId = `party_${partyId}`
            const edgeId = `partylaw_${partyId}_${lawNodeId}`
            if (edgeSet.has(edgeId)) continue
            edgeSet.add(edgeId)
            edges.push({
              id: edgeId,
              source: partyNodeId,
              target: lawNodeId,
              type: 'entity_relationship',
              relationType: relType,
              weight: 1.5,
            })
          }
        }
      }
    }
  }

  return { nodes, edges }
}

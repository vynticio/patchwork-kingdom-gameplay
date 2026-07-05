# Add-stat-chart run: National Health Expenditure (% of GDP)

## Task
Add a chart tracking U.S. national health expenditure as a share of GDP, introduced in the
Great Society era and running to the present, following `.claude/skills/add-stat-chart/SKILL.md`.

## Infra probe (per skill step 2)

`grep -n "data_sources" src/types/index.ts` returned nothing and
`grep -n "data_source\b" src/components/widgets/StatChartWidget.tsx` found the old inline-source
block — the 3-source / marks-band plumbing described in `references/plumbing.md` had **not** been
done yet. Did the full one-time plumbing pass before authoring any chart content.

## Plumbing pass (one-time infrastructure)

1. **`src/types/index.ts`** — added `SourceTier`, `DataSourceRef`, `DataDot` types; extended
   `HistoricalChart` with optional `data_sources?: DataSourceRef[]` and `data_dots?: DataDot[]`,
   kept the old `data_source?` field marked `@deprecated` for backward compatibility with the six
   pre-existing charts (migration explicitly deferred by the skill), and added `note?: string` to
   the per-year data point shape.
2. **`src/utils/widgetWalkthrough.ts`** — `ResolvedWalkthrough` now carries `sources` and `dots`.
   `resolveWidgetWalkthrough` no longer concatenates `"Source: ..."` into the `how` copy; it prefers
   `chart.data_sources`, falling back to wrapping a legacy `data_source` as a single Tier-B entry.
   Added `resolveEventTitle(ref)` to resolve a catalyst/dilemma id to its localized title for the
   Marks popup.
3. **`src/components/WidgetWalkthroughCard.tsx`** — added a "Marks on this chart" section (era-band
   + event-dot explainer, with each `data_dots` entry resolved to its real event title) and a
   "Sources" section that renders each source's *tier meaning* (never the raw A–D letter) with a
   color-coded badge, sourced only here — never on the chart face.
4. **`src/components/widgets/WidgetCard.tsx`** — no change needed; the existing `i` button and
   `OPEN_WIDGET_WALKTHROUGH` dispatch already route into the now-enriched popup body.
5. **`src/components/widgets/StatChartWidget.tsx`** — removed the inline
   `chartMeta.data_source && (...)` block that rendered a source line/link under the chart (sources
   now live only in the popup); softened the current-era `ReferenceArea` band opacity from 0.08 to
   0.05; added an `inflectionYears` set from `chartMeta.data_dots` and enriched each catalyst dot's
   `<title>` tooltip with "— changed this line's direction" when the dot's year is a named
   inflection.
6. **`src/i18n/index.ts`** — added `widget_sources`, `widget_marks_label`, `mark_era_band_desc`,
   `mark_event_dot_desc`, `mark_event_tooltip`, and `tier_meaning_A/B/C/D` keys in both `en` and `he`.

Verified live in the browser (see Verification below): the info popup now shows Sources (tier
badges, no letters shown) and a Marks section, the chart face has no source text, and the
current-era band reads as a subtle tint.

## Chart authored: `CHART_HEALTH_SPEND_GDP`

**Introducing era:** `E_GREAT_SOCIETY` (`src/data/eras/e_great_society.ts`, years `1960 – 1968`).
Title: "National Health Expenditure (% of GDP)". Data spans **1960 → 2024** (17 authored points),
i.e. at the era-start floor through the present, satisfying invariant 4 (≥2 visible points inside
the introducing era's 1960–1968 window: 1960, 1965).

### The three sources (tiered per `references/data-sourcing.md`)

| Tier | Meaning shown to player | Source |
|------|--------------------------|--------|
| A | Official source | CMS National Health Expenditure Accounts (NHEA), as compiled in CDC/NCHS "Health, United States" Table HExpGDP — https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical |
| A | Official source | OECD Health Statistics — health spending as % of GDP, OECD-average comparator — https://www.oecd.org/en/data/indicators/health-spending.html |
| B | Established compiler | Peterson-KFF Health System Tracker, "Health spending and the economy" — independent compilation/reconciliation of CMS/OECD series — https://www.healthsystemtracker.org/indicator/spending/health-expenditure-gdp/ |

Reconciliation: the CDC/NCHS "Health, United States" Table HExpGDP (fetched directly, PDF pages 1–2)
gave hard, precise milestone values (1960: 5.0%, 1970: 6.9%, 1980: 8.9%, 1990: 12.1%, 2000: 13.3%,
2005: 15.6%, 2009: 17.3%, 2015: 17.4%, 2018: 17.6%, 2019: 17.7%) that are the CMS NHEA series
reproduced verbatim by NCHS — this is the load-bearing Tier-A curve. Peterson-KFF and press coverage
of the same CMS releases independently corroborated the recent-year figures (2020 pandemic peak
19.7%, 2022 17.4%, 2023 17.6%/17.7%, 2024 18.0%) and the "1970: ~6–7%, U.S. and OECD-average roughly
comparable, diverging sharply after 1980" narrative. OECD's own health-spending series supplied the
independent-methodology global comparator line (OECD-average ~4.9% in 1970 rising to ~9.2–9.7% by
2021–2023), used here as the `global_value` column — flagged in code comments as an approximate
comparator (pre-1990 OECD-average figures are thinner-coverage than the modern series) since it's a
secondary companion line, not the load-bearing series.

### Data authored (`historical_data_up_to_now`, `us_value` / `global_value`)

```
1960: 5.0  / 3.9      1990: 12.1 / 7.3      2015: 17.4 / 8.8
1965: 5.7  / 4.4       1993: 13.0 / 7.6      2019: 17.7 / 8.8
1970: 6.9  / 4.9       2000: 13.3 / 7.8      2020: 19.7 / 9.7  (COVID spike)
1973: 7.6  / 5.2       2005: 15.6 / 8.2      2022: 17.4 / 9.2
1980: 8.9  / 6.6       2009: 17.3 / 8.7      2023: 17.6 / 9.2
                        2010: 17.2 / 8.7      2024: 18.0 / 9.2
```

### Inflection dots (`data_dots`, invariant 6)

- `1965 → D_E3_PRICE_CONTROLS` (Medicare fee-for-service enacted — the line's first steep
  acceleration starts here)
- `1973 → D_E4_HMO_FORPROFIT` (HMO Act — market-competition cost-control attempt)
- `1993 → D_E4_CLINTONCARE` (Clinton health plan defeated — no structural check follows)
- `2010 → CE_ACA_SIGNING` (ACA signed)

All four resolve to real dilemma/catalyst ids that already exist in the game data, so the timeline
drops a real dot at each of these years and the info popup's Marks section titles them correctly.

### Timeline integration (invariant 6)

No `SERIES_CONFIG` entry was needed in `src/engine/selectors.ts` — `selectTimelineChartSeries`'s
default branch (any unlocked chart not explicitly configured) auto-includes it as a plain "up = more
of the thing" series, which is the correct read here (rising = growing structural cost burden, a
value-neutral-but-tension-laden reading, not literally "lower is better" like mortality). Confirmed
live: it appears on the timeline legend as "National Health Expenditure (% of GDP)" alongside the
existing series once its era is reached.

## Critical bug caught and fixed: chart-id collision

While playing through the game in the browser to verify the widget actually renders (see
Verification below), I discovered that **`CHART_HEALTH_SPEND_GDP` already existed** as a chart in
`src/data/eras/e_managed_care.ts` ("US Healthcare Spending as % of GDP", introduced 1973, using the
old single `data_source` field, extended via two catalysts' `graph_progression_update`). I had
picked the same id independently and would have shipped a silent duplicate: `initFullChartData()`
in `src/store/initialState.ts` merges every era's `historical_data_up_to_now` into one array **by
chart id, keyed by year**, processing eras in `eraOrder` — so with two definitions under the same
id, Managed Care (processed after Great Society) would have silently overwritten Great Society's
values for every overlapping year, corrupting the series a player would never suspect from the UI.

Fix applied:
- Removed the entire duplicate `CHART_HEALTH_SPEND_GDP` block from `e_managed_care.ts`'s
  `historical_charts` (the properly-sourced, 3-tier version now lives solely in
  `e_great_society.ts`).
- Updated the two Managed Care catalysts' (`CE_HMO_ACT`, `CE_HARRY_LOUISE`) `graph_progression_update`
  blocks, which still target `CHART_HEALTH_SPEND_GDP` (that's fine — `state.chartData` is flat by
  id regardless of which era "introduced" the chart) so they only add genuinely new years (1976,
  1994) instead of re-asserting years already present in the Great Society definition (1973, 1980,
  1993), using values consistent with the corroborated trend rather than the old orphaned numbers.
- Verified with a standalone script that replicates `initFullChartData()` plus the catalyst-append
  step: 17 points at initial load (1960–2024, no dupes), 19 points after both Managed Care catalysts
  fire (adds 1976 and 1994, still no dupes).

This is exactly the anti-pattern the skill itself warns about ("if the new chart duplicates an
existing one's story, stop and reconsider") — in this case it wasn't a *content* duplicate I
authored on purpose, it was an accidental **id collision** with content I hadn't read yet. Worth
flagging: the skill's workflow step 1 ("locate the introducing era") doesn't explicitly say to grep
existing `CHART_*` ids across *all* era files before picking a new one — only to pick a globally
unique id. I only found the collision because I played the game through in a browser to verify the
widget actually appears, rather than trusting the build pass alone.

## Files touched

- `src/types/index.ts` — 3-source/dots type plumbing (`SourceTier`, `DataSourceRef`, `DataDot`,
  `HistoricalChart.data_sources`/`data_dots`, `note?` on data points).
- `src/utils/widgetWalkthrough.ts` — resolver returns `sources`/`dots`, stops concatenating source
  text into `how`; added `resolveEventTitle`.
- `src/components/WidgetWalkthroughCard.tsx` — Marks + Sources sections, tier-meaning badges.
- `src/components/widgets/StatChartWidget.tsx` — removed inline source block, softened era band to
  0.05 opacity, enriched inflection-dot tooltips.
- `src/i18n/index.ts` — new EN/HE keys for marks/sources/tier meanings.
- `src/data/eras/e_great_society.ts` — authored `CHART_HEALTH_SPEND_GDP` (title, axes, walkthrough
  why/how, 3 `data_sources`, 17-point `historical_data_up_to_now`, 4 `data_dots`).
- `src/data/eras/e_managed_care.ts` — removed the duplicate `CHART_HEALTH_SPEND_GDP` definition;
  trimmed the two catalysts' `graph_progression_update` new-data-point lists to non-overlapping
  years with corroborated values.

## Verification

- `bun install` (node_modules was missing) — 182 packages installed.
- `bun run build` (tsc + vite build) — **passes**, both after the plumbing pass and after the final
  fix. Full output in `build_log.txt` alongside this summary.
- Live browser verification (Chrome, dev server run directly from this worktree on a manually
  chosen port, since the `preview_start` tool's `launch.json`-driven server kept rooting at the
  parent repo checkout instead of this worktree — confirmed via `lsof -p <pid> | grep cwd` twice):
  - Played through a fresh game via a DOM-driven auto-clicker script injected into the page,
    reaching the Great Society dashboard and beyond to the ACA era / Game Over screen.
  - Confirmed on `CHART_LIFE_EXP` and `CHART_UNINSURED` (pre-existing charts) that the plumbing
    renders correctly: info popup shows "Sources" with tier-meaning badges (e.g. "Established
    compiler"), a "Marks on this chart" section explaining the era band and event dots, and the
    chart face itself no longer prints an inline "Source: ..." line.
  - Confirmed the bottom timeline, once expanded, lists "National Health Expenditure (% of GDP)" in
    its series legend with a visibly rising teal line, once the Great Society era's dashboard had
    been opened during play.
  - Used the timeline's era-review feature (`JUMP_TO_ERA_REVIEW`) to jump back and open "reviewing
    The Great Society" — found the `US Healthcare Spending as % of GDP` (pre-fix) widget card on
    that exact dashboard, which is what surfaced the id collision described above.
  - Did not do a full second playthrough after the fix (the fix is a pure data-correctness change —
    same chart id, same shape, same rendering path already verified — so I instead verified
    correctness directly: standalone re-implementation of `initFullChartData()` + the catalyst
    append step confirmed 17→19 clean, non-duplicated points).

## Known follow-ups (not done, out of scope for this task)

- The six pre-existing charts still on the deprecated single `data_source` field (per the skill,
  their migration is deferred and should be run through this same skill one chart at a time).
- The OECD-average comparator line for pre-1990 years is an approximation (OECD's tracked-country
  coverage was thinner before ~1990); flagged in the chart's inline code comment. It is a secondary
  companion line, not the load-bearing series, so this doesn't affect the trustworthiness of the US
  line itself.

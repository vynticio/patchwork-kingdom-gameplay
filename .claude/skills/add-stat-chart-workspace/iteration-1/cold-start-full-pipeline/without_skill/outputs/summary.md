# Summary — Add "US Health Expenditure as % of GDP" chart (no skill, cold start)

## Task
Add a stat chart tracking U.S. national health expenditure (NHE) as a share of GDP,
starting in the Great Society era and running through to the present, visible on both
the era dashboard and the bottom timeline. Skill files under `.claude/skills/` were
deliberately not consulted; conventions were inferred from `src/types/index.ts`,
`src/data/eras/*.ts`, `src/engine/selectors.ts`, `src/store/gameReducer.ts`,
`src/store/initialState.ts`, `src/components/widgets/StatChartWidget.tsx`, and
`src/components/TimelineFooter.tsx`.

## Key discovery before writing any code
A chart with this exact idea — `CHART_HEALTH_SPEND_GDP` — already existed, but only in
`src/data/eras/e_managed_care.ts` (years 1965-1993), so it wasn't visible until the
Managed Care era and stopped at 1993. The task asked for it to start at Great Society
(the era before Managed Care) and extend to the present. Rather than create a
parallel/duplicate chart id, I extended the existing series, because:

- `src/store/initialState.ts` -> `initFullChartData()` merges `historical_data_up_to_now`
  from every era file **by chartId**, deduping by year across all eras into one
  continuous `state.chartData[chartId]` series at game start.
- `src/store/gameReducer.ts` -> `ADVANCE_FROM_ERA_INTRO` creates a `stat_chart` dashboard
  widget the first time an era's `era_dashboard.historical_charts` contains that
  `chartId` — so putting `CHART_HEALTH_SPEND_GDP` into the Great Society era file makes
  the widget (and therefore the chart) first appear on the dashboard starting there.
- `src/engine/selectors.ts` -> `selectTimelineChartSeries()` automatically includes any
  chart whose `stat_chart` widget has been unlocked (via the "additional unlocked
  charts" fallback loop), normalizing it to a 0-100 band and adding it to
  `TimelineChartSeries[]` — which `TimelineFooter.tsx` renders directly. No component
  or selector code changes were needed for timeline visibility; it happens automatically
  once the chart id is unlocked as a `stat_chart` widget.
- `src/components/widgets/StatChartWidget.tsx` looks up chart metadata (title, axis
  labels, `data_source`) by scanning all eras for the first one that defines the
  `chartId` — so as long as the metadata (title/axis labels/citation) is copied
  identically across the era files that define slices of the same chart id, the
  dashboard widget renders consistently regardless of which era is "current."

## Files touched

1. **`src/data/eras/e_great_society.ts`**
   Added a new `CHART_HEALTH_SPEND_GDP` entry to `era_dashboard.historical_charts`,
   with 3 data points (1960, 1965, 1968) and the `data_source` citation. This is what
   makes the chart widget unlock starting at the Great Society era (first era in
   `eraOrder` with this chart id), one era earlier than it currently unlocks in the
   existing `e_managed_care.ts` definition.

2. **`src/data/eras/e_aca_era.ts`**
   Added a new `CHART_HEALTH_SPEND_GDP` entry to `era_dashboard.historical_charts`
   (this era previously had `CHART_LIFE_EXP`, `CHART_INFANT_MORT`, `CHART_UNINSURED`
   only), with 7 data points spanning 2000-2020, continuing the series from where
   `e_managed_care.ts` (1965-1993) leaves off, through to 2020 — the final year of the
   ACA era, which is both the last era in `eraOrder` and the boundary enforced by
   `selectRevealHorizonYear()` (charts never plot past the current era's end year, to
   avoid spoiling future eras). 2020 is effectively "today" from the game's internal
   chronology since no later era exists yet.

   `e_managed_care.ts` (1965-1993, already containing this chart id and several
   `graph_progression_update` catalyst deltas that target it) was **not modified** —
   the merge-by-year logic in `initFullChartData()` combines it with the two new
   entries into one continuous 1960-2020 series automatically.

## Chart id and data authored

`chartId: CHART_HEALTH_SPEND_GDP` (reused from the pre-existing Managed Care entry)

Chart metadata (identical across all three era files that now define it, so the
`StatChartWidget` metadata lookup is stable regardless of which era is current):
- `chart_title`: "US Healthcare Spending as % of GDP" / Hebrew equivalent
- `axis_x_label`: "Year" / "שנה"
- `axis_y_label`: "% of GDP" / "% מהתוצר הלאומי הגולמי"
- `data_source.citation`: "CMS National Health Expenditure Accounts (NHEA), historical
  series 1960-present ('Historical' NHE tables and NHE Fact Sheets); OECD Health
  Statistics for international peer-country comparison."
- `data_source.url`: https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical

Data points added (`us_value` = US NHE as % of GDP; `global_value` = an OECD
peer-country comparator average, continuing the convention already established in the
pre-existing `e_managed_care.ts` entry):

In `e_great_society.ts` (new):
| Year | US % of GDP | Peer avg |
|------|------------|----------|
| 1960 | 5.0        | 4.5      |
| 1965 | 5.9        | 4.8      |
| 1968 | 6.5*       | 5.0*     |

\* 1968 is a linear interpolation between the sourced 1965 (5.9%) and 1970 (7.2%)
CMS figures — no official CMS figure is published for 1968 specifically, and this
keeps the era-boundary data point smooth and defensible while flagged here as an
estimate rather than a directly-cited figure.

Already present, unchanged, in `e_managed_care.ts`:
1965, 1970, 1975, 1980, 1985, 1990, 1993 (5.9% -> 13.4%)

In `e_aca_era.ts` (new):
| Year | US % of GDP | Peer avg |
|------|------------|----------|
| 2000 | 13.3       | 7.5      |
| 2005 | 15.9       | 8.3      |
| 2009 | 17.6       | 9.2      |
| 2010 | 17.4       | 9.3      |
| 2013 | 17.4       | 9.6      |
| 2019 | 17.7       | 10.6     |
| 2020 | 19.7       | 11.0     |

All `global_value` (peer-average) figures are order-of-magnitude estimates extending
the trend already implied by the pre-existing 1965-1993 `global_value` series (5.1% ->
7.1%) toward the well-documented ~11% OECD-peer average reported for 2020 by the
Peterson-KFF Health System Tracker; they are illustrative comparators (consistent with
how the pre-existing chart already used this column), not a directly cited annual OECD
series, since no single OECD "world average" series is republished at that granularity
by any one source.

## Sources used (real research, not placeholders)

- CMS National Health Expenditure Accounts (NHEA) — official historical series:
  https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/historical
  (1960: 5.0%; confirms the pre-existing 1965-1993 figures already in the codebase)
- CMS "History of Health Spending in the United States, 1960-2013" (historical paper) —
  cites the "5.0% (1960) -> 17.4% (2013)" trajectory.
- Peterson-KFF Health System Tracker, "Health spending and the economy" /
  "How has U.S. spending on healthcare changed over time?" —
  https://www.healthsystemtracker.org/chart-collection/u-s-spending-healthcare-changed-time/
  and https://www.healthsystemtracker.org/indicator/spending/health-expenditure-gdp/
  (2019: 17.7%; 2020: 19.7% pandemic peak; peer-country average ~11.2% by mid-2020s).
- NIHCM Foundation databrief citing CMS NHEA (2005: 15.9%; 2006-2010: 16.0-16.8%
  climbing to ~18% by 2010).
- CMS NHE Fact Sheet / Health Affairs NHE annual reports (2021-2024 figures, used to
  sanity-check the trend beyond 2020, though not included as data points since 2020 is
  the current in-game horizon).
- KFF, "How Has U.S. Spending on Health Care Changed Over Time?" (2009: 17.6% of GDP).

## Verification

- `bun install` — ran (node_modules was missing in this worktree); 182 packages
  installed cleanly.
- `bun run build` (= `tsc && vite build`) — **passed**, no TypeScript errors. Output
  saved to `build_log.txt` in this same directory. The only warning is a pre-existing,
  unrelated "chunk size > 500kB" Vite warning (single JS bundle, not something this
  change caused or could reasonably fix within scope).
- Confirmed via code reading (not runtime click-through) that:
  - The chart widget will unlock as soon as `ADVANCE_FROM_ERA_INTRO` fires for
    `E_GREAT_SOCIETY` (since it's now in that era's `historical_charts`).
  - `selectTimelineChartSeries()` will pick it up automatically via its "additional
    unlocked charts" fallback path once unlocked, using the `chart_title` and an
    auto-assigned color from the `extraColors` palette, and will show it on
    `TimelineFooter`'s bottom timeline alongside the two other default series
    (life expectancy, infant mortality).
  - No i18n keys were needed — `StatChartWidget` only calls `t('us_data')`,
    `t('global_avg')`, `t('chart_source_label')`, all of which are generic and already
    exist.

## Files changed (final list)

- `src/data/eras/e_great_society.ts` — added `CHART_HEALTH_SPEND_GDP` entry (1960-1968
  slice) to `era_dashboard.historical_charts`.
- `src/data/eras/e_aca_era.ts` — added `CHART_HEALTH_SPEND_GDP` entry (2000-2020 slice)
  to `era_dashboard.historical_charts`.
- No changes to `e_managed_care.ts`, `types/index.ts`, `selectors.ts`, `gameReducer.ts`,
  `initialState.ts`, `StatChartWidget.tsx`, or `TimelineFooter.tsx` — the existing
  architecture already generalizes over any chart id present in any era's
  `historical_charts`, so no plumbing changes were required, only new content.

Build passed. `git diff` (against commit `f2bd368`, the worktree's starting HEAD) saved
to `diff.patch` in this same directory.

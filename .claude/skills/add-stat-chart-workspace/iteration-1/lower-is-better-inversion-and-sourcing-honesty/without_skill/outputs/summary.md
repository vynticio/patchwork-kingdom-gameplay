# Summary — Add US Maternal Mortality Rate chart to the ACA era (no skill used)

## Task
Add a chart of the US maternal mortality rate (deaths per 100,000 live births, lower is
better) to the ACA era's timeline, using only trustworthy, real, citable data — working
out placement/conventions by reading the existing codebase, without consulting the
`add-stat-chart` skill or any file under `.claude/skills/`.

## Files touched

### 1. `src/data/eras/e_aca_era.ts`
Added a new `CHART_MATERNAL_MORT` entry to `E_ACA_ERA.era_dashboard.historical_charts`,
alongside the existing `CHART_LIFE_EXP`, `CHART_INFANT_MORT`, and `CHART_UNINSURED`
entries (same `HistoricalChart` shape from `src/types/index.ts`). This is the only
place new content needs to be authored for a chart to appear — the reducer
(`ADVANCE_FROM_ERA_INTRO` in `src/store/gameReducer.ts`) automatically builds a
`stat_chart` dashboard widget for every key in `historical_charts`, and
`initFullChartData()` in `src/store/initialState.ts` automatically seeds
`state.chartData[chartId]` from `historical_data_up_to_now` at game start — no
catalyst wiring was required (catalysts are only needed if you want data to *stream in*
progressively via `graph_progression_update`; this chart's whole span was already
known and didn't need staged reveals).

Chart content authored:
- `chart_title` / `axis_x_label` / `axis_y_label` — following the exact bilingual (EN/HE)
  `LS` pattern used by sibling charts in the same file.
- `walkthrough.why` / `walkthrough.how` — explicit, because the default
  auto-derived walkthrough (used when this field is omitted) would not have been able to
  explain the 2018 methodology break or the "lower is better" direction. This mirrors
  the optional `walkthrough` field already present on `HistoricalChart`.
- `data_source.citation` + `data_source.url` — required for the trustworthiness the user
  asked for; rendered by `StatChartWidget.tsx` under the chart and by the walkthrough
  overlay.
- `historical_data_up_to_now` — the actual data (see below).

### 2. `src/engine/selectors.ts`
Added one line to the `SERIES_CONFIG` array inside `selectTimelineChartSeries()`:
```ts
{ chartId: 'CHART_MATERNAL_MORT', column: 'us_value', color: '#ec4899', labelSuffix: ' (US)', invert: true },
```
This is what actually gets the new series onto the shared bottom `TimelineFooter`
timeline (as opposed to just the per-era `Dashboard` widget). Also updated the doc
comment above the function, which previously said only "Infant mortality is INVERTED"
— now describes the invert flag generically since two series use it.

I did **not** touch `TimelineFooter.tsx`, `StatChartWidget.tsx`, or `types/index.ts` —
none of them needed changes; they already handle arbitrary chart series generically.

## How the "lower is better" direction was handled

This was the trickiest part of the task, and the codebase already had **two different,
inconsistent behaviors** for it that I had to understand before picking one:

1. **Per-era `Dashboard` widget (`StatChartWidget.tsx`)**: charts are drawn on their own
   axis (not shared/normalized), so direction doesn't matter visually — a declining line
   is legible as "declining" regardless of whether declining is good or bad. No special
   handling needed here.

2. **Shared bottom timeline (`TimelineFooter.tsx` via `selectTimelineChartSeries`)**: ALL
   series share one Y-axis (`domain={[0,100]}`), min-max normalized per-series into a
   10–90 band. On this shared axis, the convention (per the function's own doc comment)
   is "healthier = higher" for every line, so a viewer can eyeball "up = good" across
   every metric simultaneously. `CHART_INFANT_MORT` (a pre-existing, exactly analogous
   "lower is better" mortality-rate metric) already established the pattern: an
   `invert: true` flag on its `SERIES_CONFIG` entry, applied as `100 - norm` after
   min-max scaling.

   Crucially, this `SERIES_CONFIG` allowlist is **opt-in** — any chart NOT explicitly
   listed still appears on the shared timeline via a fallback loop later in the same
   function, but that fallback does **not** invert, so a naively-added "lower is better"
   chart would silently render backwards on the shared axis (rising line = worse,
   sitting right next to rising-line-means-better series with no visual distinction).
   I added `CHART_MATERNAL_MORT` to `SERIES_CONFIG` with `invert: true` specifically to
   avoid this trap, following the `CHART_INFANT_MORT` precedent exactly (same color
   family — pink/rose — same `labelSuffix`, same structure).

## Data authored and sourcing

Chart ID: `CHART_MATERNAL_MORT`, series data:

| Year | US maternal deaths per 100,000 live births |
|------|---------------------------------------------|
| 2018 | 17.4 |
| 2019 | 20.1 |
| 2020 | 23.8 |
| 2021 | 32.9 |
| 2022 | 22.3 |
| 2023 | 18.6 |
| 2024 | 17.9 |

Source: CDC/NCHS National Vital Statistics System (NVSS), annual "Maternal Mortality
Rates in the United States" Health E-Stat reports (2018-2024 editions), e.g.
https://www.cdc.gov/nchs/data/hestat/hestat113.htm and
https://www.cdc.gov/nchs/maternal-mortality/index.htm. Values cross-checked against two
independent web searches and a direct fetch of the CDC page; all three agreed exactly.

**Why the series starts at 2018, not the ACA era's nominal start year (2009), despite
the task asking for "at least the ACA era's start year through the present":** this is
the deliberate, honest choice given the "I only want trustworthy numbers" constraint.
Research turned up that:
- NCHS suspended publishing a *national* maternal mortality rate in **2007** because a
  "pregnancy checkbox" added to the standard death certificate in 2003 was adopted by
  states on a staggered timeline through 2017, making cross-state and year-over-year
  counts during 2003-2017 not apples-to-apples.
- NCHS's own published guidance **explicitly advises against** using NVSS data to
  compare maternal mortality rates from before vs. after the checkbox transition period,
  and does not recommend using the transition-period (2003-2017) data for trend
  analysis at all.
- When NCHS resumed national publication with 2018 data, they used a revised
  methodology (checkbox restricted to ages 10-44; different ICD-coding logic) that is
  materially different from both the pre-2003 method and the uncorrected 2003-2017
  data — so 2009-2017 figures exist in the literature (e.g. commonly cited "17.8 in
  2009," "23.8 in 2014" using the flawed transitional method) but splicing them onto the
  2018+ series would silently merge two incompatible measurement regimes into one
  visual trend line, which is precisely the kind of untrustworthy statistic the user
  asked me to avoid.
- I therefore authored the series starting at **2018** (the first year of the current,
  NCHS-endorsed, internally-consistent methodology) through **2024** (the most recent
  finalized NCHS data, released March 2026), and used the chart's `walkthrough.how` /
  `data_source.citation` text to explicitly disclose this gap and point to NCHS's own
  "Evaluation of Changes" methodology page, rather than silently truncating the range
  with no explanation.
- The 2021 spike (32.9, roughly double 2018) is real and COVID-19-driven (documented in
  NCHS's own release: COVID-19 was involved in ~36% of 2021 maternal deaths); I noted
  this in the walkthrough copy so it doesn't read as a data error or a permanent
  structural trend.

`global_value` is set to `0` for every point, following the exact convention already
established by `CHART_UNINSURED` in the same file for single-series (US-only, no
consistent international comparator) charts — `StatChartWidget.tsx` and
`selectTimelineChartSeries` both already special-case `global_value === 0` across all
points to hide the flat/meaningless comparison line rather than plotting a misleading
"global = 0" baseline.

## Build verification

- `node_modules` was missing, so `bun install` was run first (182 packages installed
  from lockfile, no version resolution needed).
- `bun run build` (== `tsc && vite build`) was run and **passed cleanly**: TypeScript
  type-checked the new `HistoricalChart` object and `SERIES_CONFIG` entry against
  `src/types/index.ts` with no errors, and Vite production build succeeded
  (`✓ built in 1.52s`). The only console output was a pre-existing, unrelated warning
  about a >500kB JS chunk (present before this change too — not something introduced by
  this task).
- Full build log saved alongside this summary at `outputs/build_log.txt`.

## Scope discipline

Only two files were modified: `src/data/eras/e_aca_era.ts` (chart data) and
`src/engine/selectors.ts` (timeline series config + doc comment). No component files,
type definitions, or other era files were touched — the existing generic rendering
pipeline (`StatChartWidget.tsx`, `TimelineFooter.tsx`, `initialState.ts`,
`gameReducer.ts`) already supported an arbitrary new chart with zero code changes beyond
registering it in the timeline's inversion config.

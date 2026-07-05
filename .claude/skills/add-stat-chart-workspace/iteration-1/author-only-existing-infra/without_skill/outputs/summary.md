# Summary — physician-to-population ratio chart, Managed Care era

## Constraint compliance

Per the task's explicit instruction, I did not read, invoke, or consult any file under
`.claude/skills/` (including any "add-stat-chart" skill) and did not call the Skill tool.
All conclusions below come from reading the actual source files in `src/`.

## What I found when checking the actual infra state (the task's claims were partly false)

The task description asserted a "three-source model" and a "chart source popup" were
"already wired up." I verified this directly against the code and found it is **not
accurate**:

- `src/types/index.ts` — `HistoricalChart.data_source` is a single optional field:
  `{ citation: LS; url?: string }`. There is no array of sources, no credibility-tier
  concept, and no popup type anywhere in the type system.
- `src/components/widgets/StatChartWidget.tsx` (lines 101-117) — the source is rendered
  as a single small inline line of text at the bottom of the chart widget (a plain link
  if `url` is present, plain text otherwise). It is not a popup/modal — there's no click
  handler, no `(i)` info button, no dialog. This is the *only* place `data_source` is
  consumed.
- There is no `src/data/stats/` directory (CLAUDE.md mentions one but it doesn't exist),
  and no "three-source" or "source tier" pattern exists anywhere in `src/`.

So the actual state of the infra is: **one optional citation field per chart, shown as
plain inline text**. I built against that reality rather than the task's inaccurate
premise, and did not invent a three-source/popup UI since that would have been unrequested
scope creep on top of a false premise — I flagged the discrepancy instead of silently
"fixing" it into something the task described but the codebase doesn't have.

## How the existing pipeline actually works (relevant for why zero code changes were needed)

- Every entry under `Era.era_dashboard.historical_charts` is automatically:
  1. Loaded into `state.chartData` at startup via `initFullChartData()`
     (`src/store/initialState.ts`), which unions data points by year across all eras
     sharing the same `chartId`.
  2. Turned into a `stat_chart` `DashboardWidget` when the player advances past that
     era's intro (`ADVANCE_FROM_ERA_INTRO` in `src/store/gameReducer.ts`, lines 144-156).
  3. Picked up by the bottom timeline automatically: `selectTimelineChartSeries` in
     `src/engine/selectors.ts` (lines 495-528) has a fallback loop that includes *any*
     unlocked chart not already in its hardcoded `SERIES_CONFIG` list, assigning it a
     color from a small rotating palette. So a brand-new chart ID shows up on the bottom
     timeline with zero selector changes required.
- Because of this, adding a new statistic is a **pure data change** — no component,
  reducer, selector, or type change was necessary.

## Files touched and why

- `src/data/eras/e_managed_care.ts` — added a new `CHART_PHYSICIAN_RATIO` entry to
  `era_dashboard.historical_charts`, scoped to the era's own span (1970–1993, matching
  how `CHART_LIFE_EXP`/`CHART_INFANT_MORT` include a pre-era anchor year for context).
  This is the era the task asked for ("Managed Care era dashboard").
- `src/data/eras/e_aca_era.ts` — added the same `chart_title`/`axis_x_label`/
  `axis_y_label`/`data_source` block for `CHART_PHYSICIAN_RATIO` with data continuing
  2000–2022, so the series runs through to the present. This follows the exact existing
  pattern of `CHART_LIFE_EXP` and `CHART_INFANT_MORT`, which are also defined in both
  `e_managed_care.ts` and `e_aca_era.ts` with the later era's `historical_data_up_to_now`
  extending the timeline further. The widget itself is only created once (dedup by
  `id: widget_chart_${chartId}` in the reducer), and `initFullChartData()` merges both
  eras' data points by year at load time — so the merged series is continuous even
  though it's split across two files.

No component, type, selector, or reducer files were modified.

## Exact chart ID and data authored

`chartId: CHART_PHYSICIAN_RATIO`

Title: "US Physicians per 1,000 Population" (EN) / Hebrew equivalent.

This is a **single-series (US-only)** chart — `global_value` is 0 throughout, which is
the existing convention (`StatChartWidget` hides the global line when every point is 0,
same pattern used by `CHART_UNINSURED`). I deliberately did not fabricate a "global
average" comparison line: the World Bank's world-average series for this indicator only
has data at 1990, 2000, 2010, and 2022, and splicing sparse real points against `0`
filler for the other in-between years would draw a misleading line that dips to zero and
spikes back up. Rather than fake interpolated global values, I left it single-series,
consistent with how the codebase already handles other single-series stats.

Data points (`us_value`, physicians per 1,000 population):

In `e_managed_care.ts` (era-scoped 1970–1993):
```
1970: 1.2
1975: 1.3
1980: 1.5
1986: 1.7
1990: 1.8
1993: 1.9
```

In `e_aca_era.ts` (continues the series 2000–2022, i.e. through "the present" as
required by the task):
```
2000: 2.6
2004: 2.71
2018: 2.55
2019: 3.48
2020: 3.52
2021: 3.58
2022: 3.68
```

I did not fabricate data points for years the source doesn't cover — the World Bank
series for the US has a real reporting gap from 2005–2017 (it is not reported annually
for every country), so I left that gap rather than inventing an interpolated value, the
same way the existing `CHART_UNINSURED` series already skips non-consecutive years
(2008, 2010, 2013, 2014, 2016, 2017, 2019, 2020).

## Sources used

Primary and only source: **World Bank World Development Indicators, "Physicians (per
1,000 people)"** (indicator code `SH.MED.PHYS.ZS`), which itself compiles from WHO
Global Health Workforce Statistics and OECD Health Statistics. Pulled directly from the
World Bank's public API (`https://api.worldbank.org/v2/country/USA/indicator/SH.MED.PHYS.ZS`)
so every value is traceable to a specific, citable, reproducible query rather than a
scraped summary number. Cited in-game at:
`https://data.worldbank.org/indicator/SH.MED.PHYS.ZS?locations=US`

**Important data-quality finding I verified and disclosed rather than hid:** the World
Bank's US series jumps from 2.548 (2018) to 3.482 (2019) — a ~37% one-year "increase"
that is not a real supply shock. I cross-checked this against a secondary source
(TheGlobalEconomy.com, also OECD-sourced) which shows a *continuous* series of 2.61
(2018) to 2.64 (2019) under the "practicing physicians" OECD definition — confirming the
World Bank's 2019 US jump is a **reporting-definition break** (WHO broadened the
underlying definition from clinically active to all professionally active physicians for
that data point), not an actual one-year surge. Rather than either (a) silently splicing
in the other source's numbers to paper over the discontinuity, or (b) presenting the raw
jump without comment, I kept the single authoritative World Bank series (so the citation
and the numbers match exactly what's at the cited URL) and added an explicit note in both
the English and Hebrew `data_source.citation` text explaining the break, so a player
looking at the chart isn't misled into thinking 2019 physician supply spiked overnight.

## Build verification

- `node_modules` was missing; ran `bun install` first (182 packages installed).
- `bun run build` (`tsc && vite build`) exit code: **0 — passed**.
- No new TypeScript errors, no new build warnings beyond the pre-existing chunk-size
  warning (unrelated to this change, present before my edits too).
- Full build log saved alongside this summary in `build_log.txt`.

## Diff scope

Only two files changed: `src/data/eras/e_managed_care.ts` and
`src/data/eras/e_aca_era.ts`. Full diff saved in `diff.patch` in this same directory.

# Task: Add US Maternal Mortality Rate chart to the ACA Era timeline

Followed `.claude/skills/add-stat-chart/SKILL.md` end-to-end, including the one-time plumbing
pass (the repo had never run it -- `data_sources` was absent from `HistoricalChart`), then
researched real sourcing and authored the chart. Working directory was the worktree at
`.claude/worktrees/agent-a9eab3ab2377e9493`.

## Plumbing pass (one-time infra, `references/plumbing.md`)

`grep -n "data_sources" src/types/index.ts` returned nothing, so the 3-source / marks-popup
infrastructure did not exist yet. Applied it exactly as specified, idempotently, keeping the
deprecated `data_source` field/fallback so the 6 existing charts keep type-checking:

- `src/types/index.ts` -- added `SourceTier`, `DataSourceRef`, `DataDot` types; extended
  `HistoricalChart` with optional `data_sources`, `data_dots`; added optional `note?` to
  `historical_data_up_to_now` point values.
- `src/utils/widgetWalkthrough.ts` -- `ResolvedWalkthrough` now carries `sources`/`dots`
  (previously the `how` string had the source citation string-concatenated into it -- removed
  that). Added `resolveEventTitle()` to resolve a catalyst/dilemma id to its localized display
  title for the popup's dot list.
- `src/components/WidgetWalkthroughCard.tsx` -- added a **Marks on this chart** section (era-band
  + event-dot explanation, with dot list resolved to real event titles) and a **Sources** section
  (each source shown with its tier's *meaning*, e.g. "Official source", never the raw A-D letter).
  Added `tierMeaningKey()` / `tierClass()` helpers.
- `src/components/widgets/StatChartWidget.tsx` -- removed the inline source-link block that used
  to render under the chart face (invariant 3: sources only in the popup); softened the
  current-era `ReferenceArea` band opacity from 0.08 -> 0.05 (invariant 5, "subtle band, never a
  playhead dot"); enriched each catalyst dot's `<title>` tooltip to say "changed this line's
  direction" when the dot's year is also named in a chart's `data_dots`.
- `src/i18n/index.ts` -- added `widget_sources`, `widget_marks_label`, `mark_era_band_desc`,
  `mark_event_dot_desc`, `mark_event_tooltip`, `tier_meaning_A..D` in both `en` and `he`.

Deferred (per the skill, explicitly out of scope for this task): migrating the 6 pre-existing
single-source charts to the 3-source model. They still render via the Tier-B fallback branch.

## Research: US maternal mortality rate (deaths per 100,000 live births)

Found **three genuinely independent, well-tiered sources** -- no fabrication needed:

1. **CDC/NCHS National Vital Statistics System (NVSS)**, "Maternal Mortality Rates in the United
   States" annual reports -- Tier **A** (official producer of the measurement).
   https://www.cdc.gov/nchs/maternal-mortality/index.htm
2. **WHO, UNICEF, UNFPA, World Bank Group & UNDESA** (UN Maternal Mortality Estimation
   Inter-Agency Group / MMEIG) modeled estimates, via World Bank Open Data -- Tier **A**
   (a different international body, different modeling methodology from CDC's death-certificate
   count). https://data.worldbank.org/indicator/SH.STA.MMRT?locations=US
3. **Commonwealth Fund**, "Insights into the U.S. Maternal Mortality Crisis: An International
   Comparison" (2024) -- Tier **C** (independent cross-national compilation that corroborates the
   CDC figures and adds international context). https://www.commonwealthfund.org/publications/issue-briefs/2024/jun/insights-us-maternal-mortality-crisis-international-comparison

No honesty gap here -- three real, independent sources were found and used (an A + A + C trio).
The one thing worth flagging as a genuine **data-quality caveat** (not a sourcing failure): CDC/NCHS
itself warns that its own **pre-2018 national series is not directly comparable** to 2018+ data,
because the "pregnancy checkbox" on death certificates was rolled out state-by-state from
2003-2017 -- a measurement-methodology change, not a real mortality change. To avoid fabricating a
smooth pre-2018 CDC line the NCHS itself disclaims, I spliced the series: **WHO/MMEIG modeled
estimates for 2000-2017** (a single consistent international methodology, used only for lead-in
context before the ACA era) and **CDC/NCHS NVSS official rate from 2018 onward** (the first
"final," fully state-comparable year). This splice is disclosed to the player in the chart's
`walkthrough.how` text and in the source citations -- not hidden.

## Authored chart: `CHART_MATERNAL_MORT`

Added to `src/data/eras/e_aca_era.ts` -> `era_dashboard.historical_charts` (ACA era starts 2009,
`years: '2009 - 2020'`):

- `chart_title` / axis labels bilingual EN/HE.
- `walkthrough.why` / `walkthrough.how` -- structural framing (read the slope, not a single year;
  explicitly names the 2019->2021 COVID-driven spike and the pre/post-2018 methodology break),
  never trivia.
- `data_sources`: the 3-source trio above, each with bilingual citation + url + tier.
- `historical_data_up_to_now`: 2000, 2005, 2009, 2010, 2014, 2017 (WHO/MMEIG, `note` per point) ->
  2018, 2019, 2020, 2021, 2022, 2023, 2024 (CDC/NCHS NVSS final data -- 17.4, 20.1, 23.8, 32.9,
  22.3, 18.6, 17.9). Runs from before the era start through the most recent final CDC year
  (2024; "today" in this environment is 2026-07-01, and 2024 is the latest *final* NVSS year --
  2025 has no final report yet). >=2 points fall inside the ACA era's 2009-2020 visible window.
- `data_dots`: `{ year: 2010, kind: 'catalyst', ref: 'CE_ACA_SIGNING' }` and
  `{ year: 2017, kind: 'catalyst', ref: 'CE_MANDATE_ZEROED' }` -- both real, already-modeled
  catalysts in this era.

## Lower-is-better inversion on the shared timeline

Added a `SERIES_CONFIG` entry in `selectTimelineChartSeries` (`src/engine/selectors.ts`):

```ts
{ chartId: 'CHART_MATERNAL_MORT', column: 'us_value', color: '#ec4899', labelSuffix: ' (US)', invert: true }
```

Mirrors the existing `CHART_INFANT_MORT` entry -- `invert: true` makes a *falling* raw death rate
render as an *upward* (improving) line on the shared 0-100 normalized timeline scale, matching
the game's "up = better" visual convention across all series.

## Inflection-dot alignment (invariant 6) -- an honest gap I'm flagging, not silently fixing

The ACA era's only modeled events are at 2009 (dilemma), 2010 (catalyst: ACA signed), 2012
(dilemma: Medicaid expansion), and 2017 (catalyst: mandate zeroed + dilemma). The maternal
mortality line's two real slope changes I could anchor are covered:

- **2010** (line begins rising) -> `CE_ACA_SIGNING` dot. Reasonable: pre-ACA baseline.
- **2017-2018** (line accelerates upward into 2021) -> `CE_MANDATE_ZEROED` dot, whose own
  narrative already references COVID-era coverage loss in 2020.

**However**, the line's single sharpest inflection -- the 2021 COVID-driven peak (32.9) and the
2022-2024 decline back down -- has **no dedicated catalyst or dilemma at 2020/2021** in this era's
data. There is no existing modeled event to honestly attach a dot to at that exact point, and
per the skill and the task instructions I am not silently fabricating one or inventing a
catalyst/dilemma to paper over it (that's a larger content decision -- a new catalyst about the
COVID-19 maternal-health shock -- than this task's scope). Instead I folded the slope explanation
into the `walkthrough.how` text itself, naming the COVID spike explicitly as context so the
player isn't shown an unexplained bend with no narrative account of it, and I did not add a
`data_dots` entry that would falsely claim a modeled decision exists at 2021. **Flagging this
explicitly**: if the game wants a dot at the 2021 peak, that requires authoring a new COVID-era
catalyst/dilemma in `E_ACA_ERA`, which is out of scope for "add a chart."

## Verification

- `bun install` -- ran first (no `node_modules` in the worktree); 182 packages installed cleanly.
- `bun run build` (tsc + vite build) -- **passed**, both immediately after the plumbing pass and
  again after authoring the chart. Full output saved to `outputs/build_log.txt`.
- Visual verification: the shared preview-server pool kept resolving to an unrelated,
  already-running dev server rooted in the **parent repo checkout** (not this worktree) regardless
  of which `.claude/launch.json` config name was requested -- confirmed via `lsof`/cwd inspection.
  Worked around this by running `bun run dev --port 4177` directly in the worktree via Bash and
  driving it with the `claude-in-chrome` MCP tools instead. Confirmed, live, on the ACA-era
  dashboard:
  - The new "US Maternal Mortality Rate" card renders with no source text on the chart face.
  - The current-era band renders as a subtle tinted span (not a dot) over 2009-2020.
  - Two amber event dots sit at 2010 and 2017, matching `data_dots`.
  - The auto-walkthrough and the reopenable `i`-button popup both show: Why/How copy, a **Marks
    on this chart** section listing "2010 -- BULLETIN: The ACA Is Signed..." and "2017 -- BULLETIN:
    Individual Mandate Penalty Zeroed Out" (titles resolved via `resolveEventTitle`, not raw ids),
    and a **Sources** section with three entries labelled "Official source" / "Official source" /
    "Reputable estimate" (tier meanings, never the raw A/B/C letters), each linking out.
  - The legacy single-source `CHART_UNINSURED` and `CHART_LIFE_EXP` widgets still render correctly
    via the deprecated-field fallback path (tier B, "Established compiler"), confirming the
    plumbing pass didn't break existing content.
  - All temporary debug edits used for this verification (`src/store/initialState.ts` jumping
    straight to the ACA era, `.claude/launch.json` extra port entry) were reverted before
    finishing; `git status` confirms only the 7 intended files are modified.

## Files touched

- `src/types/index.ts` -- plumbing: `SourceTier`, `DataSourceRef`, `DataDot` types;
  `HistoricalChart.data_sources` / `.data_dots`; `note?` on data points.
- `src/utils/widgetWalkthrough.ts` -- plumbing: structured `sources`/`dots` in
  `ResolvedWalkthrough`; new `resolveEventTitle()`.
- `src/components/WidgetWalkthroughCard.tsx` -- plumbing: Marks + Sources popup sections, tier
  helpers.
- `src/components/widgets/StatChartWidget.tsx` -- plumbing: removed inline source block, softened
  era-band opacity, enriched dot tooltips.
- `src/i18n/index.ts` -- plumbing: new EN/HE translation keys.
- `src/data/eras/e_aca_era.ts` -- content: authored `CHART_MATERNAL_MORT` (title, axes,
  walkthrough, 3 tiered sources, 2000-2024 data, 2 data dots).
- `src/engine/selectors.ts` -- content: `SERIES_CONFIG` entry for `CHART_MATERNAL_MORT` with
  `invert: true` for the lower-is-better shared timeline scale.

## Build status: PASSED

`bun run build` (tsc + vite build) completed with no errors both before and after authoring the
chart. Full log in `outputs/build_log.txt`.

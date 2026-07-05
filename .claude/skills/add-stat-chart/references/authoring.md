# Authoring the HistoricalChart

This is the content step: write one `HistoricalChart` object and drop it into the introducing
era's `era_dashboard.historical_charts`. Assumes the plumbing pass (`references/plumbing.md`) has
run so the type carries `data_sources` and `data_dots`.

## Where it goes

`src/data/eras/e_<era>.ts` → the era object → `era_dashboard.historical_charts` → new key
`CHART_<SHORTNAME>` (uppercase, underscore, e.g. `CHART_HEALTH_SPEND`). Ids must be globally
unique across all eras — the engine merges every era's charts into one `state.chartData` by id
(`src/store/initialState.ts`).

## The shape (post-plumbing)

```typescript
CHART_HEALTH_SPEND: {
  chart_title:  { en: 'National Health Spending (% of GDP)', he: '…' },
  axis_x_label: { en: 'Year', he: 'שנה' },
  axis_y_label: { en: '% of GDP', he: '% מהתמ"ג' },

  // Structural walkthrough copy — read-the-slope framing, NEVER trivia. Shown in the info (i) popup.
  walkthrough: {
    why: { en: 'Why this line matters structurally at this point…', he: '…' },
    how: { en: 'What to watch: the slope, the gap, the inflection at each event dot…', he: '…' },
  },

  // THREE independent sources, each tiered. Sources render ONLY in the info (i) popup.
  data_sources: [
    { citation: { en: 'CMS National Health Expenditure Accounts (NHEA)', he: '…' },
      url: 'https://www.cms.gov/…', tier: 'A' },
    { citation: { en: 'OECD Health Statistics, health spending series', he: '…' },
      url: 'https://www.oecd.org/…', tier: 'A' },
    { citation: { en: 'Our World in Data, healthcare expenditure', he: '…' },
      url: 'https://ourworldindata.org/…', tier: 'B' },
  ],

  // Year-keyed values. global_value: 0 ⇒ single-series chart (the flat global line is hidden).
  historical_data_up_to_now: {
    1960: { us_value: 5.0,  global_value: 3.8 },
    1970: { us_value: 6.9,  global_value: 4.5, note: 'Medicare/Medicaid ramp' },
    // … every point from the era-start floor to the present …
    2022: { us_value: 17.3, global_value: 9.2 },
  },

  // Direction-change markers (invariant 6). Each names the event that bent the line at that year.
  // Optional if a catalyst/dilemma already sits on every inflection year — see below.
  data_dots: [
    { year: 1965, kind: 'dilemma',  ref: 'D_MEDICARE_1965' },
    { year: 1983, kind: 'catalyst', ref: 'CAT_DRG_1983' },
  ],
}
```

> If you only see the old single `data_source` field in the type, the plumbing pass has not run.
> Stop and do `references/plumbing.md` first — do not author against the old shape.

## Year-coverage math (invariant 4)

Let `eraStart` = the introducing era's start year (parse its `years` string, e.g. `"1965 – 1980"` →
1965) and `presentEnd` = the **final** era's end year (the last entry in `eraOrder`; open-ended
ranges resolve to the current year via `parseEraYears`).

- **Start:** first data year **≤ eraStart**. Including 1–3 points *before* eraStart gives the line
  slope context when it first appears — good, as long as you never start *after* eraStart.
- **End:** last data year **= presentEnd** (or as close as real data allows). The series must run
  to today so it stays live on the timeline through every later era.
- **Visible-window density:** the display is clipped to the current era's end year
  (`selectRevealHorizonYear`). There must be **≥2 points at or below eraEnd** or Recharts draws
  nothing when the chart debuts. Space points ~5–10 years apart; denser around inflections.

Why the full run even though it's clipped: the reveal-horizon guard shows only up to the player's
current era, so as they advance, more of the *same authored line* is revealed. Author once, all the
way to the present; the engine handles progressive disclosure. (See `CHART_UNINSURED` in
`e_aca_era.ts` for a chart introduced late that still runs to the present.)

## Timeline normalization decision (invariant 6, "make sense in scales")

Every timeline series is squeezed into a shared **0–100 band** by `selectTimelineChartSeries`
(`src/engine/selectors.ts`) so unlike-unit lines coexist on one axis. Decide how yours normalizes:

- **Default (no code):** an unlocked chart not named in `SERIES_CONFIG` is auto-included using its
  `us_value`, normalized min→max into a 10–90 band, colour auto-assigned. Correct when "up = more of
  the thing" reads intuitively (spending, coverage, life expectancy).
- **Invert (lower = better):** if a *rising* raw value is *bad* (mortality, uninsured rate,
  fatalities), a naive normalization makes "worse" look like "up". Add a `SERIES_CONFIG` entry with
  `invert: true` so the timeline shows improvement as up. `CHART_INFANT_MORT` does this.
- **Add a global companion line:** if the global comparison matters on the timeline too, add a
  second `SERIES_CONFIG` entry for the `global_value` column (dashed, grey). `CHART_LIFE_EXP` shows
  both US and global.

To add a `SERIES_CONFIG` entry, edit the array in `selectTimelineChartSeries`:

```typescript
const SERIES_CONFIG = [
  // …existing…
  { chartId: 'CHART_HEALTH_SPEND', column: 'us_value', color: '#8b5cf6', labelSuffix: ' (US)' },
  // add invert: true for lower-is-better series
]
```

## Marks: points vs. periods (invariants 5 & 6)

Two visual primitives, kept strictly separate so a player can read them at a glance:

- **A point in time → a dot.** An event/decision that bent a line is an **amber dot ringed in white**
  (the existing catalyst/event dots), and it carries a hover tooltip naming the event. Dots are for
  single years.
- **A span of time → a subtle band.** The current era (the "you are here" period), or any long stretch
  a chart needs to highlight, is a **low-opacity band** — the current-era band uses the era's accent
  colour at ~5% opacity (`fillOpacity` 0.04–0.06). It's a shaded span, not a dot.

What separates the two is *shape*, not colour: a band is a shaded span, a dot is a solid point, so
they stay readable even when both sit in the era accent. Do not use a dot to mean "current position":
the game advances era by era, so the player's "now" is a *period*, which is a band. The plumbing pass
sets the current-era band up this way; when a chart needs to call out an *additional* span (a war, a
policy window), reuse the same subtle low-opacity band treatment — never a dot.

## Inflection dots (invariant 6)

The timeline drops a dot at each catalyst and dilemma year (`revealedTimelineEvents`). The intent is
that **dots mark the events/decisions that changed a line's direction**. So the authoring invariant:

> Every year where your line *visibly changes slope* must coincide with a catalyst or dilemma that
> plausibly *caused* that change.

For each inflection in your data:

1. Is there already a catalyst/dilemma at that year? → a dot is already drawn; add a matching entry
   to `data_dots` so the info (i) popup can explain it.
2. No event there, but a real historical decision caused the bend? → add the catalyst (see
   `CatalystEvent` in `src/types/index.ts` and existing `catalyst_events`) or the dilemma, then
   reference it in `data_dots`. Adding a catalyst also lets you feed later points via
   `graph_progression_update` if you want the line to *extend* when the player hits that event.
3. The bend is just noise / gradual drift, not a decision? → smooth the data or drop the
   intermediate point. A dot with no decision behind it teaches the wrong lesson (that lines move on
   their own), which is exactly the structural-debt thesis inverted.

`data_dots[].ref` should be a real catalyst or dilemma id so the popup can title the dot with the
event name.

## Bilingual (`LS`) discipline

Every `LS` needs `en` and `he`. Hebrew is RTL — the game handles layout, but the *text* must be real
Hebrew, not a placeholder. If you can't produce accurate Hebrew for a citation or narrative, write
the English and explicitly flag the `he` fields as needing a native pass rather than shipping
machine sludge. Numerals and years stay as-is.

## Worked example (single-series, introduced mid-game)

Adding "Share Without Health Insurance (%)" to `E_ACA_ERA` (starts 2010), lower-is-better:

1. `eraStart = 2010`, `presentEnd` = final era end (~today). Author points from ~2008 (context
   lead-in) to the present.
2. Three sources: Census CPS ASEC (**A**), KFF/NHIS analysis (**B**), CBO coverage tables (**A**).
   Reconcile — CPS and NHIS differ by definition; note it, take CPS as primary.
3. Author `CHART_UNINSURED` with `global_value: 0` (single series), `data_sources` = the trio,
   `historical_data_up_to_now` 2008→present.
4. It's lower-is-better → add a `SERIES_CONFIG` entry with `invert: true` so the timeline shows the
   post-2013 drop as an *up* (improvement) move.
5. The 2013→2016 drop is the ACA coverage expansion → ensure a dilemma/catalyst sits at 2013–2014
   and add it to `data_dots`.
6. `bun run build`, then eyeball the ACA dashboard + expanded timeline.

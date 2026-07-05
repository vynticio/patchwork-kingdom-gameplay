---
name: add-stat-chart
description: >-
  Add a new statistical time-series chart to Patchwork Kingdom game content. Use this
  whenever the user wants to introduce, add, author, or wire up a new stat chart, metric
  line, data series, or timeline graph into the game — e.g. "add a chart for national
  health spending", "introduce a new time series", "put the uninsured rate on the dashboard",
  "add a metric graph", "new statistic on the timeline". It runs the whole pipeline: sourcing
  the data from THREE independent references (each with a credibility tier), authoring the
  HistoricalChart entry, moving sources behind the info (i) popup, marking the current era as a
  subtle accent band, and integrating the series into the bottom primary timeline at a shared scale.
  Trigger this even when the user only says "add a graph" or names a specific statistic without
  saying the word "chart".
---

# Adding a Stat Chart to Patchwork Kingdom

A stat chart is a historical time-series (US line + optional global line) that renders as a
dashboard `stat_chart` widget **and** as a normalized line on the bottom primary timeline.
Charts are pure data: you author one `HistoricalChart` object and the engine wires the widget,
the `state.chartData` merge, and the timeline series automatically.

This skill exists because a *correct* chart in this game is not just "some data" — it must obey
six invariants that the game's pedagogy and UX depend on. Author the data wrong and you either
spoil future eras, break the shared timeline scale, or present numbers a player can't trust.

## The six invariants (each maps to a hard requirement — do not skip any)

1. **One chart = one `HistoricalChart`** added to the *introducing era's*
   `era_dashboard.historical_charts` in `src/data/eras/e_*.ts`, keyed by a new `CHART_*` id.
   The engine does the rest (widget at era entry, `chartData` merge, timeline inclusion).

2. **Every series is corroborated by THREE independent sources, each with a credibility tier
   A–D.** The three must agree (be *relayable* to one another) within reason — you are stating
   the same series three ways so a player can trust it. Do **not** invent sources or use three
   pages of one org. Tier rubric and independence rules: `references/data-sourcing.md`.

3. **Sources live ONLY in the info popup.** No source text on the chart face, no source appended
   into the walkthrough "how" copy. The `i` (info) button already on the chart card header opens
   one popup that consolidates: the widget intro (why/how/axes), an explanation of the *marks* on
   the graph (the amber event dots and the current-era band), and the three sources labelled by tier
   meaning (never the raw A–D letter).

4. **Data spans from (at the latest) the introducing era through the present.** The series must
   start **no later than** the introducing era's start year and extend to the **final era's end
   (today)**. The reveal-horizon guard clips the *display* to the player's current era, so the
   full authored line reveals progressively as they advance. There must be **≥2 visible points**
   inside the introducing era's window or the line won't render when it first appears.

5. **The player's current position is a period, not a point — mark it as a band, not a dot.** The
   game advances by *era*, so "you are here" is a whole era. Render it as a **subtle band in the
   era's accent colour** (low opacity) spanning the current era (see the marks vocabulary below for
   why dots are reserved for events). The info popup explains both the current-era band and the
   event dots, and each event dot carries a hover tooltip.

6. **The series joins the bottom timeline at a sensible shared scale.** Every timeline series is
   normalized into one 0–100 band, so a new series must declare how it normalizes (which column;
   invert if lower-is-better, like mortality). The dots the timeline draws over the lines are the
   **events/decisions that changed a line's direction** (inflection points) — so every visible
   slope change in your data must line up with a catalyst or dilemma year.

**Marks vocabulary — points vs. periods (do not mix these).** A *point in time* — an event or
decision that bent a line — is a **dot** (amber, ringed in white). A *span of time* — the current
era, or any long period a chart needs to highlight — is a **subtle band** (a low-opacity fill; the
current-era band uses the era's accent colour). What separates them is *shape*, not colour: a band is
a shaded span, a dot is a solid point — so even when both sit in the era accent, a dot says "a
decision happened *here*" and a band says "you are inside *this stretch* of time". Never use a dot for
a period or a band for a point.

## Before you author: is the infrastructure there yet?

The current codebase supports single-source *inline* charts. Invariants **2, 3** (three tiered
sources, popup-only sourcing), the current-era band of **5**, and the marks explanation in the info
popup need one-time plumbing. **Check first, plumb only what's missing, then author every chart on top.**

Quick probe:

```bash
grep -n "data_sources" src/types/index.ts        # present ⇒ 3-source model already plumbed
grep -n "data_source\b" src/components/widgets/StatChartWidget.tsx   # present ⇒ inline source NOT yet removed
```

- If `data_sources` is **absent** → the type still uses the old single `data_source`. Do the
  plumbing pass in `references/plumbing.md` (type change + info-popup Sources & Marks sections +
  current-era band + inline-source removal) **once**, then continue.
- If `data_sources` is **present** → infra is done; skip to authoring.

## Workflow

Work in this order. Steps 1–2 are structural; step 3 is statistical. Do **not** gather statistics
before you know the chart is needed and what dimension it captures — the parent framework's Phase 5
rule (see the repo's `CLAUDE.md`): *each series must make visible something no other series does.*
If the new chart duplicates an existing one's story, stop and reconsider.

1. **Locate the introducing era.** Which era's dashboard should this chart first appear on? That
   determines the start-year floor (invariant 4) and the file to edit (`src/data/eras/e_*.ts`).
   The era order and year ranges are in `src/data/gameData.ts` / each era's `years` string.

2. **Confirm the infra** (section above). Plumb if needed via `references/plumbing.md`.

3. **Research the data and its three sources.** Follow `references/data-sourcing.md`: find three
   independent authoritative series, reconcile them, assign each a tier A–D, and record the
   values year-by-year from the era-start floor to the present.

4. **Author the `HistoricalChart`.** Use the template and coverage/inflection rules in
   `references/authoring.md`. Add it to the era file, keyed `CHART_<SHORTNAME>`. Write bilingual
   EN/HE for every `LS` field (titles, axis labels, why/how, source citations).

5. **Decide the timeline normalization.** If the series is fine as a single US line that reads
   "up = more of the thing", the auto-inclusion branch handles it. If it needs inversion
   (lower = better) or a global companion line on the timeline, add a `SERIES_CONFIG` entry in
   `selectTimelineChartSeries` (`src/engine/selectors.ts`) — see `references/authoring.md`.

6. **Align inflection dots (invariant 6).** For each year where your line visibly changes
   direction, ensure a catalyst or dilemma exists at that year so the timeline drops a dot there.
   If the causing event isn't modeled yet, either add the catalyst or tag the data point — see
   `references/authoring.md`.

7. **Verify.** Run the self-check below, then `bun run build` (this is the type-check — it will
   surface any shape mismatch). If the dev server is running, open the introducing era's dashboard
   and confirm: chart renders, `i` opens the popup with the three sources (labelled by tier meaning,
   no A–D letters) + a marks explanation, no source text on the chart face, the current era shows as a
   subtle accent-colour band, and the series appears on the expanded bottom timeline.

## Self-check before declaring done

- [ ] Chart added to the correct era's `historical_charts`, unique `CHART_*` id.
- [ ] Exactly three sources, each independent, each with a tier A–D; they reconcile.
- [ ] Every `LS` field has both `en` and `he`.
- [ ] Data starts ≤ introducing era's start year, ends at the final era's end (present).
- [ ] ≥2 data points fall inside the introducing era's visible window.
- [ ] No source text renders on the chart face; sources appear only in the `i` info popup.
- [ ] Popup shows: why/how/axes + a marks explanation + sources labelled by tier *meaning* (no A–D letters); inflection refs resolve to real event titles.
- [ ] The current era is marked as a subtle accent-colour band (not a dot); event dots stay amber-ringed-white and carry a hover tooltip.
- [ ] Series shows on the bottom timeline; scale reads sensibly (inverted if lower-is-better).
- [ ] Each visible slope change lines up with a catalyst/dilemma year (inflection dot present).
- [ ] `bun run build` passes.

## Anti-patterns

- **Do not** reward or reference *what happened* in chart copy — walkthrough text is structural
  ("read the slope / the gap"), never trivia. This is the framework's core learning-loop rule.
- **Do not** author data past the introducing era without the full run to the present — a series
  that stops mid-history breaks the progressive reveal and the timeline.
- **Do not** fabricate a third source to hit the count. If you genuinely can only find two, say so
  and let the user decide; a padded citation is worse than an honest gap.
- **Do not** put the info popup behind a component that bypasses `WidgetCard`'s header (the metric
  panel has its own path) — stat charts render through `WidgetCard`, so the `i` button lives there.

## Reference files

- `references/plumbing.md` — one-time code changes: 3-source type, info-popup Sources & Marks
  sections, current-era subtle accent band, inline-source removal, event-dot tooltip, i18n keys.
  Read when `data_sources` is absent from `src/types/index.ts`.
- `references/data-sourcing.md` — the three-source discipline: independence, reconciliation, and
  the A–D credibility tier rubric with worked assignments.
- `references/authoring.md` — the `HistoricalChart` authoring template, year-coverage math, the
  timeline normalization/inversion decision, inflection-dot alignment, and a full worked example.

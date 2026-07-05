# One-time plumbing

Do this pass **once**, when `grep -n "data_sources" src/types/index.ts` returns nothing. It upgrades
the chart system from single inline source → three tiered sources behind the existing info (`i`)
popup, adds a **Marks** explainer to that popup, softens the current-era highlight to a subtle
accent-colour band, and stops sources leaking onto the chart face. After this, every chart is pure content
(`references/authoring.md`). Apply the changes idempotently; if a piece already exists, leave it.

**Marks vocabulary this pass enforces:** a *point in time* (event/decision that bent a line) is a
**dot** — amber, ringed in white (the existing catalyst dots). A *span of time* (the current era) is
a **subtle band in the era's accent colour** (low opacity). Shape distinguishes them — a band is a
shaded span, a dot is a solid point. No playhead dot: "you are here" is an era, i.e. a period, so it
is a band, not a point.

All line numbers are approximate — match on the surrounding code, not the number.

---

## 1. Types (`src/types/index.ts`)

Add the source-tier and dot types, and extend `HistoricalChart`. Keep the old `data_source` field
present but deprecated so existing charts still type-check until migrated.

```typescript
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
```

Then in `HistoricalChart`:

```typescript
export interface HistoricalChart {
  chart_title: LS;
  axis_x_label: LS;
  axis_y_label: LS;
  walkthrough?: { why: LS; how: LS };
  /** @deprecated superseded by data_sources — migrate then remove. */
  data_source?: { citation: LS; url?: string };
  /** THREE independent sources, each tiered. Shown ONLY in the info (i) popup. */
  data_sources?: DataSourceRef[];
  /** Direction-change dots — the decisions that changed the line's trajectory. */
  data_dots?: DataDot[];
  historical_data_up_to_now: Record<number, { us_value: number; global_value: number; note?: string }>;
}
```

> `data_sources` is optional in the type only so the migration below can be incremental. The skill's
> invariant is that every *new* chart ships exactly three — enforce that in authoring, not the type.

---

## 2. Walkthrough resolver (`src/utils/widgetWalkthrough.ts`)

The resolver currently **appends the source into the `how` string**. Remove that (sources must live
in their own popup section, not the how-copy) and expose structured `sources` + `dots` instead.

Extend `ResolvedWalkthrough`:

```typescript
export interface ResolvedWalkthrough {
  why: LS
  how: LS
  axes: LS | null
  sources: DataSourceRef[]      // NEW — empty array if none
  dots: DataDot[]               // NEW — empty array if none
}
```

In `resolveWidgetWalkthrough`, for the `stat_chart` branch: stop concatenating the source onto
`how`, and return the structured fields instead. Prefer `data_sources`; fall back to wrapping a
legacy `data_source` as a single Tier-`B` entry so un-migrated charts still show something.

```typescript
if (widget.type === 'stat_chart' && widget.chartData) {
  const chart = findChart(widget.chartData.chartId)
  if (!chart) return null
  const axes = widget.walkthrough?.axes ?? combineAxes(chart.axis_x_label, chart.axis_y_label)
  const how  = widget.walkthrough?.how ?? chart.walkthrough?.how ?? DEFAULT_CHART_HOW  // no source append
  const sources: DataSourceRef[] = chart.data_sources
    ?? (chart.data_source ? [{ citation: chart.data_source.citation, url: chart.data_source.url, tier: 'B' }] : [])
  return {
    why: widget.walkthrough?.why ?? chart.walkthrough?.why ?? DEFAULT_CHART_WHY,
    how,
    axes,
    sources,
    dots: chart.data_dots ?? [],
  }
}
```

Return `sources: [], dots: []` in the other two return paths of the function too (the authored-
walkthrough branch and the final `return null` stays null). Import `DataSourceRef`, `DataDot`.

---

## 3. The info popup body (`src/components/WidgetWalkthroughCard.tsx`)

Add two sections below axes: **Marks on this chart** (explaining the amber event dots + the
current-era band) and **Sources**. This card is shared by the auto-walkthrough modal and the
reopenable overlay, so doing it here covers both. Two things to get right per the design decisions:
inflection entries resolve their `ref` to the **real event title** (not the raw id), and each source
shows the **meaning of its tier** — the A–D letter is internal to authoring and is never shown.

```tsx
<Section heading={t('widget_why')} body={loc(content.why)} />
<Section heading={t('widget_how')} body={loc(content.how)} />
{content.axes && <Section heading={t('widget_axes')} body={loc(content.axes)} />}

{/* Marks explanation — invariants 5 & 6. The current-era band (a period) + the amber
    event dots (points where a decision bent the line). Each dot resolves to its event's
    real title via resolveEventTitle (step below). */}
{widget.type === 'stat_chart' && (
  <div className="mb-3">
    <div className="font-mono text-xs text-amber-400/80 uppercase tracking-widest mb-1">
      {t('widget_marks_label')}
    </div>
    <div className="font-mono text-sm text-ink-300 leading-relaxed">{t('mark_era_band_desc')}</div>
    <div className="font-mono text-sm text-ink-300 leading-relaxed mt-1">{t('mark_event_dot_desc')}</div>
    {content.dots.length > 0 && (
      <ul className="mt-1 space-y-0.5">
        {content.dots.map(d => {
          const title = resolveEventTitle(d.ref)
          return (
            <li key={d.year} className="font-mono text-xs text-ink-400">
              • {d.year} — {title ? loc(title) : d.ref}
            </li>
          )
        })}
      </ul>
    )}
  </div>
)}

{/* Sources — invariants 2 & 3. Three sources, ONLY here. Show the tier's MEANING, not the letter. */}
{content.sources.length > 0 && (
  <div className="mb-1">
    <div className="font-mono text-xs text-amber-400/80 uppercase tracking-widest mb-1">
      {t('widget_sources')}
    </div>
    <ul className="space-y-1">
      {content.sources.map((s, i) => (
        <li key={i} className="font-mono text-xs text-ink-300 flex items-start gap-2">
          <span className={`px-1 border text-[10px] leading-tight whitespace-nowrap ${tierClass(s.tier)}`}>
            {t(tierMeaningKey(s.tier))}
          </span>
          {s.url
            ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 underline decoration-dotted">{loc(s.citation)}</a>
            : <span>{loc(s.citation)}</span>}
        </li>
      ))}
    </ul>
  </div>
)}
```

Add two small helpers in the same file. `tierMeaningKey` maps the internal letter to a translation
key (so the badge reads e.g. "Official source", never "A"); `tierClass` keeps the colour coding so a
reader can still scan credibility at a glance without a letter:

```tsx
function tierMeaningKey(tier: string) {
  return ({ A: 'tier_meaning_A', B: 'tier_meaning_B', C: 'tier_meaning_C', D: 'tier_meaning_D' }[tier]
    ?? 'tier_meaning_D') as TranslationKey
}

function tierClass(tier: string) {
  return {
    A: 'border-emerald-600 text-emerald-400',
    B: 'border-amber-600 text-amber-400',
    C: 'border-orange-700 text-orange-400',
    D: 'border-rose-700 text-rose-400',
  }[tier] ?? 'border-ink-600 text-ink-400'
}
```

`resolveEventTitle` (decision 4) looks a catalyst/dilemma id up to its localised label. Add it to
`src/utils/widgetWalkthrough.ts` (it already imports `gameData`) and import it into the card:

```tsx
export function resolveEventTitle(ref: string): LS | null {
  for (const era of Object.values(gameData.timeline.eras)) {
    if (era.catalyst_events[ref]) return era.catalyst_events[ref].title
    if (era.dilemmas[ref]) return era.dilemmas[ref].topic   // dilemmas carry `topic`, catalysts `title`
  }
  return null
}
```

---

## 4. Card header button — leave the `i` as-is (`src/components/widgets/WidgetCard.tsx`)

**No change.** The header already renders the `i` info button gated by `widgetHasWalkthrough`, and it
already dispatches `OPEN_WIDGET_WALKTHROUGH` to open the popup. Because step 3 added the Sources +
Marks sections to that popup's shared body, the existing `i` button now opens the consolidated info
popup for stat charts automatically. Keep the `i` glyph — do not rename it to `?`.

---

## 5. StatChartWidget (`src/components/widgets/StatChartWidget.tsx`)

Three changes: **remove the inline source block** (invariant 3), **soften the current-era band**
(invariant 5), and **add a hover tooltip to the event dots** (see 5c). Do **not** add a playhead dot
— the current position is a period, so it's a band.

**5a. Delete** the trailing `{chartMeta.data_source && ( … )}` block (the `<a>`/`<div>` that renders
`chart_source_label`). Sources now live only in the popup.

**5b. Soften the current-era band.** The `<ReferenceArea>` for the era band already exists and fills
with the era `accentColor` at `fillOpacity={0.08}`. Keep the era accent colour (it carries the era's
visual identity) but drop the opacity so it reads as a *subtle* shaded span — a period highlight, not
a loud coloured block:

```tsx
{/* Current-era band — a PERIOD highlight in the era's accent colour, kept subtle. The game
    moves era by era, so "now" is a whole period → a band, never a dot. A band is a shaded
    span; the event dots are solid points — shape is what tells them apart. Explained in the
    info popup. */}
{eraStart && eraEnd && (
  <ReferenceArea
    x1={eraStart}
    x2={eraEnd}
    fill={accentColor}
    fillOpacity={0.05}     // subtler than the old 0.08 — tune by eye in the preview
    ifOverflow="visible"
  />
)}
```

`accentColor` is already in scope. `0.05` is a starting point — tune it live in the preview (0.04–0.06
is the useful range). The amber catalyst dots (r=4, white ring) stay exactly as they are: a band is a
*shaded span* (a period), a dot is a *solid point* (an event), and their different shapes keep them
readable even though both use the era accent colour.

**5c. Give the event dots a hover tooltip.** Inflections stay author-driven (a dot only appears where
a real decision sits — no auto slope-detection), but each dot should say *what* it was on hover. The
catalyst dots already render a `<title>` with the event name; enrich it so an inflection year (one the
current chart names in `data_dots`) also says the line changed direction there. Build a set of the
chart's inflection years and extend the dot's `<title>`:

```tsx
// near the top of the component, after `sorted` / `chartMeta` are known:
const inflectionYears = new Set((chartMeta.data_dots ?? []).map(d => d.year))

// inside the catalyst-dots .map(...), replace the <title> child:
<title>
  {loc(c.title)} ({c.year}){inflectionYears.has(c.year) ? ` — ${t('mark_event_tooltip')}` : ''}
</title>
```

`<title>` is the native SVG tooltip Recharts already uses here, so this needs no new component — it
just makes the hover text explain the inflection. (`mark_event_tooltip` is added in step 7.)

---

## 6. Timeline inflection dots (`src/components/TimelineFooter.tsx`) — light touch

The timeline already drops a `ReferenceDot` at every catalyst and dilemma year
(`revealedTimelineEvents`). Once the authoring invariant holds (every slope change coincides with an
event — `references/authoring.md`), those dots **already are** the direction-change markers the
requirement asks for. So the mandatory work is in authoring, not here.

Optional emphasis: if you want dots that a chart explicitly names in `data_dots` to stand out, build a
set of `${chartId}:${year}` from unlocked charts' `data_dots` and bump `r` (3 → 4) for matching
event years. Keep it subtle; the point is legibility, not decoration. Skip this unless the user asks.

---

## 7. i18n (`src/i18n/index.ts`)

Add to **both** the `en` and `he` objects (TypeScript infers `TranslationKey`, so a missing key in
either fails the build):

```typescript
// en
widget_sources: 'Sources',
widget_marks_label: 'Marks on this chart',
mark_era_band_desc: 'The tinted band marks the era you are in now — the game moves era by era, so "now" is a whole period, not a single year.',
mark_event_dot_desc: 'Each amber dot ringed in white marks a decision or event that changed this line\'s direction.',
mark_event_tooltip: 'changed this line\'s direction',
// Source-tier MEANINGS — the A–D letters are internal to authoring and never shown to players.
tier_meaning_A: 'Official source',
tier_meaning_B: 'Established compiler',
tier_meaning_C: 'Reputable estimate',
tier_meaning_D: 'Weak source',
```

```typescript
// he
widget_sources: 'מקורות',
widget_marks_label: 'סימונים על התרשים',
mark_era_band_desc: 'הרצועה הצבועה מסמנת את העידן שבו אתם נמצאים כעת — המשחק מתקדם עידן אחר עידן, ולכן ה"עכשיו" הוא תקופה שלמה, לא שנה בודדת.',
mark_event_dot_desc: 'כל נקודה כתומה מוקפת בלבן מסמנת החלטה או אירוע ששינו את כיוון הקו.',
mark_event_tooltip: 'שינה את כיוון הקו',
// משמעות דרגות המקור — האותיות A–D פנימיות לכתיבה ואינן מוצגות לשחקן.
tier_meaning_A: 'מקור רשמי',
tier_meaning_B: 'מקור משני מבוסס',
tier_meaning_C: 'הערכה אמינה',
tier_meaning_D: 'מקור חלש',
```

The existing `chart_source_label` key becomes unused once the inline block is deleted — leave it or
remove it, but don't reintroduce an on-face source line.

---

## 8. Migrate existing charts — deferred, run as an end-to-end test of this skill

The six existing charts still use the deprecated single `data_source`. They render fine (via the
Tier-`B` fallback in step 2) but show only one source, so the game is inconsistent with invariant 2
until they're migrated. **Do not do this migration inline with the plumbing** — leave it for the end
and run it *through this skill*, one chart at a time, as a real dogfooding test: it exercises the
three-source sourcing discipline, the tier-meaning UI, and the popup on already-shipped content, and
whatever the skill gets wrong on those six is the most honest feedback you'll get.

Each existing chart becomes: keep its data, replace `data_source` with a `data_sources` trio built per
`references/data-sourcing.md` (its current citation is usually one good source already — find two
independent corroborators and tier all three), and add `data_dots` for its real inflection years.
When all six are migrated, delete the deprecated `data_source` field and its fallback branch.

---

## Verify the plumbing

```bash
bun run build     # type-check the whole change
```

Then, with the dev server up, open any era dashboard: the chart card header still shows the `i`
button, clicking it opens the popup with a **Sources** section (each labelled by tier *meaning*, no
A–D letters) and a **Marks on this chart** section, the chart face has **no** source text, and the
current era shows as a faint accent-colour band (no playhead dot). The amber event dots remain as the
point markers and show their event name on hover.

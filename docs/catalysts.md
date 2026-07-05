# Catalysts — Concept & Display

How a **catalyst event** is modeled, moved through the state machine, and rendered.
Read this before authoring a new catalyst or touching the patch-chain / catalyst-gate UI.

> **In one line:** a catalyst is the *historical shock that opens a dilemma* — the news
> bulletin that makes a decision unavoidable. It never scores the player; it sets the scene,
> nudges a chart, and drops a clue onto the evidence board.

---

## 1. The concept

In the [Historical Public Policy Investigation Framework](../../CLAUDE.md), an **Era** ends when
"the critical event that ended this era and opened the next" fires. A **catalyst** is that event,
rendered as an in-game artifact. It sits *between* the abstract layers:

| Framework layer | In the game | Scored? |
|-----------------|-------------|---------|
| Era | `Era` object | — |
| **Catalyst** | **`CatalystEvent`** — the shock that precipitates a decision | **No** |
| Dilemma | `Dilemma` — the contested choice the catalyst forces | Yes (prediction) |
| Patch | structural residue the dilemma leaves behind | — |

A catalyst does three jobs, and **only** these three:

1. **Frames a moment** — a full-screen "breaking news" bulletin (`CatalystGate`) that primes the
   player before a dilemma.
2. **Moves the world** — optionally appends data points to a chart (`graph_progression_update`)
   and/or unlocks a dashboard metric.
3. **Leaves a clue** — records itself as a collectible artifact linked, via `connected_patch_ids`,
   to the structural debt it will eventually produce.

Catalysts are **never** a quiz. Per the framework's mechanic warning, nothing about a catalyst
rewards factual recall — it is pure scene-setting and forensic breadcrumb. See the
[collection instinct](../../CLAUDE.md#instrument-4--anchor-in-more-than-one-human-instinct-psychological-motivators)
(the "Patch Album") for why the clue matters.

---

## 2. The data shape

Defined in [`src/types/index.ts`](../src/types/index.ts) (`CatalystEvent`, ~L321):

```typescript
interface CatalystEvent {
  id: string;
  title: LS;                       // LS = { en, he } localized string
  year: number;                    // drives chronological ordering within an era
  narrative_context: LS;           // the bulletin body (supports <GlossaryText> terms)
  widget_unlock: WidgetUnlock;     // metric/chart this catalyst reveals on the dashboard
  graph_progression_update: {
    target_chart_id: string;
    new_data_points: DataPoint[];  // appended to the chart on dismiss
  };
  /** Patch IDs the dilemma(s) this catalyst precipitates will generate.
   *  MUST reference IDs that exist in src/data/patches.ts. */
  connected_patch_ids?: string[];
}
```

Catalysts live inside their era: `Era.catalyst_events` is a `Record<eventKey, CatalystEvent>`
(an empty `{}` means the era has no catalysts). One file per era under
[`src/data/eras/`](../src/data/eras/).

### `connected_patch_ids` — the causal link

This is the only field that ties a catalyst to a patch. **Invariant:** every ID must resolve to a
patch in [`src/data/patches.ts`](../src/data/patches.ts), and by convention those patches are in the
**same era** as the catalyst (a catalyst precipitates debt in its own era, not a future one).

```typescript
// e_gilded.ts
CE_PATENT_MED_BOOM: {
  id: 'CE_PATENT_MED_BOOM',
  year: 1880,
  connected_patch_ids: ['P_PATENT_MED_VOID'],   // → the debt this shock will create
  // …
}
```

The derived selector [`selectCatalystChainNodes()`](../src/engine/selectors.ts) filters to
**only catalysts that have at least one `connected_patch_id`** and flattens them into
`CatalystChainNode { id, year, eraId, titleEn, connectedPatchIds }` — this is what the patch chain
consumes. A catalyst with no connected patch is still shown in the gate but does **not** appear on
the evidence board.

---

## 3. Lifecycle — how a catalyst moves through the machine

Catalysts and dilemmas interleave chronologically. At era start,
[`buildEraEvents()`](../src/store/initialState.ts) turns each catalyst into an
`EraEventRef { kind: 'catalyst', key, year }` and sorts the era's events by `year`.
`state.currentEraEventIndex` walks that list.

```
┌─ era start: buildEraEvents() sorts catalysts + dilemmas by year ─┐
│                                                                  │
│   event is a catalyst?                                           │
│         │                                                        │
│         ▼                                                        │
│   CATALYST_GATE ──── DISMISS_CATALYST ──┐                        │
│   (full-screen        │                 │                        │
│    bulletin)          │  side effects:  │                        │
│                       │  • append chart points                   │
│                       │  • create catalyst_card widget           │
│                       │  • (checkpoint already taken on entry)   │
│                       ▼                                           │
│              next event? ── catalyst → CATALYST_GATE             │
│                          ── dilemma  → DASHBOARD                 │
│                          ── none     → ERA_SCORE_BOARD           │
└──────────────────────────────────────────────────────────────────┘
```

Key handlers in [`src/store/gameReducer.ts`](../src/store/gameReducer.ts):

- **`OPEN_CATALYST`** (~L240) — from the dashboard "Continue →" CTA at era start, enters the gate.
- **`DISMISS_CATALYST`** (~L187) — the workhorse. On dismiss it:
  1. Appends `graph_progression_update.new_data_points` to `chartData[target_chart_id]`.
  2. Builds a `catalyst_card` `DashboardWidget` with id **`widget_catalyst_${catalyst.id}`**
     (idempotent — skipped if one already exists). This id is the contract the patch chain uses to
     know whether the player has *reached* a catalyst.
  3. Advances `currentEraEventIndex` and routes to the next gate / dashboard / scoreboard.
- **`REWIND_TO_CATALYST`** (~L554) — restores the full checkpoint snapshot taken the first time the
  player entered this catalyst's gate (`state.checkpoints[catalystId]`, keyed by catalyst id), then
  re-enters `CATALYST_GATE`. The checkpoints map is preserved so the player can rewind again.

The checkpoint is recorded by `withCatalystCheckpoint()` (~L79) on gate *entry*, not dismiss — so a
rewind lands you *before* the catalyst's side effects were applied.

---

## 4. Display — two surfaces

A catalyst appears in exactly two places. It does **not** get its own card in the dashboard widget
grid (that was removed — see the note below).

### 4a. The Catalyst Gate — the cinematic bulletin

[`src/components/CatalystGate.tsx`](../src/components/CatalystGate.tsx), phase `CATALYST_GATE`.

A full-screen scrim over the era backdrop with a staged fade-in (`year → title → narrative →
ready`, ~900ms apart). The dismiss button is disabled until the `ready` stage so the player can't
skip past the reveal. Content:

- **Year** — huge (`text-7xl md:text-9xl`).
- **Title** — prefixed `◆ BREAKING NEWS · {year}` in rose.
- **Narrative** — `narrative_context`, run through `<GlossaryText>` so lexicon terms are clickable.

### 4b. The Structural Patch Chain — the evidence board

[`src/components/PatchChain.tsx`](../src/components/PatchChain.tsx), rendered on the `DASHBOARD`.

The chain is styled as a **detective's corkboard**. Catalysts render as **torn ticket stubs pinned
directly above the patch they connect to** (anchored via `connectedPatchIds[0]`), joined to that
patch's pushpin by violet twine. A patch is a pinned case-file card; confirmed patch→patch links
are red yarn, potential ones are faint dotted thread.

**Interaction — click the pin to open the dossier:**

- A catalyst stub is **clickable only once the player has actually reached it** — the guard is
  `state.dashboardWidgets.some(w => w.id === 'widget_catalyst_${cat.id}')` (i.e. `DISMISS_CATALYST`
  has run for it). Unreached catalysts render dimmed and inert.
- A reached stub is a `role="button"`, keyboard-focusable (Enter / Space), with hover-lift and a
  pointer cursor.
- Clicking toggles a **dossier card** below the board (`selectedCatalystId` local state) with a
  pin-drop entrance animation (`.pk-dossier`). The dossier reuses
  [`CatalystCardWidget`](../src/components/widgets/CatalystCardWidget.tsx), which shows the year,
  narrative, the `→ connects to debt: {patchName}` links, and the **Rewind here ↺** control (when a
  checkpoint exists → dispatches `REWIND_TO_CATALYST`).

Color language on the board: **violet = catalyst**, **rose = active/confirmed**, **warm tan =
pending/potential**, and each era column is tinted with its own accent from
[`eraMeta`](../src/data/eraMeta.ts).

> **Design note — catalyst cards are no longer in the dashboard grid.**
> [`Dashboard.tsx`](../src/components/Dashboard.tsx) filters `catalyst_card` out of the widget grid
> (`otherWidgets`), so the *only* place to open a catalyst on the dashboard is its pin on the patch
> chain. The `catalyst_card` widget still exists in `state.dashboardWidgets` — it is the "have I
> reached this?" flag and the data source for the dossier — it just isn't rendered as a grid tile.

---

## 5. Adding a catalyst — checklist

1. **Author it** in the era file under [`src/data/eras/`](../src/data/eras/), inside that era's
   `catalyst_events`. Provide bilingual `title` / `narrative_context`, a `year` (drives ordering),
   and — if it precipitates a dilemma with structural debt — `connected_patch_ids` pointing at
   patches already defined in [`patches.ts`](../src/data/patches.ts).
2. **Keep the link same-era.** Every id in `connected_patch_ids` should be a patch whose `era`
   matches this catalyst's era. (A catalyst that references a future-era patch will draw a
   cross-column string and break the "debt is born in its own era" reading.)
3. **Wire the chart, if any.** Set `graph_progression_update.target_chart_id` to a real chart and
   supply `new_data_points`; set `widget_unlock` if it reveals a new metric (this triggers a
   `DASHBOARD_WALKTHROUGH` before the dashboard).
4. **No new UI needed.** The gate and the patch-chain pin are fully data-driven — a well-formed
   `CatalystEvent` shows up in both automatically.
5. **Type-check:** `bun run build`. TypeScript will catch shape mismatches; a dangling
   `connected_patch_id` will silently draw no string, so verify the ids by eye.

---

## Related

- [`CLAUDE.md`](../CLAUDE.md) — project architecture, GL-8 rule, full state machine.
- [Parent `CLAUDE.md`](../../CLAUDE.md) — the framework: eras, dilemmas, patches, engagement layer.
- [`docs/vault/patches/patch_index.md`](vault/patches/patch_index.md) — the patch chain reasoning
  catalysts link into.

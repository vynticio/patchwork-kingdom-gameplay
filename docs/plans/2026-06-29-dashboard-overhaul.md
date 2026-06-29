# Dashboard Overhaul Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Execute with Sonnet subagents (superpowers:subagent-driven-development), one task per subagent, reviewing between tasks. **Work on the `main` branch — no worktrees.**

**Goal:** Restructure the dashboard around catalysts → structural debt: remove character cards, replace them with an authored organizations/interest-groups/politicians/laws dataset, add cited+validated chart sources, make catalysts rewindable checkpoints, connect catalysts to the patch chain, and make the Structural Patch Chain DAG text larger and readable.

**Architecture:** The dashboard is a widget grid built in `gameReducer.ts` (`ADVANCE_FROM_ERA_INTRO`, `DISMISS_CATALYST`, `APPLY_DILEMMA_OUTCOME`) and rendered through `WidgetCard.tsx`. Game state lives in a single `useReducer` (`GameState`), all content flows through `useGame()` (the GL-8 rule — components never import `gameData`). The Structural Patch Chain is a pure SVG component (`PatchChain.tsx`) driven by the static `PATCH_DEPENDENCIES` graph in `data/patches.ts`.

**Tech Stack:** React 18 + TypeScript 5.3 + Tailwind 3.4 + Recharts 2.10 + Vite 5, `bun` package manager, bilingual EN/HE (`LS` type, `i18n/index.ts`).

**No unit-test runner is configured.** Verify every task with `bun run build` (this runs `tsc` — the type-check) and, where behavior is observable, the browser preview. The one piece of pure non-UI logic (checkpoint rewind, Task 5) is verified with a throwaway `bun` script that is deleted before commit.

**Decisions locked with the user (2026-06-29):**
1. Catalyst replay = **true checkpoint rewind** (resets metrics, patches, scores to that point, replay forward).
2. Org cards = **new authored dataset** (`src/data/orgs.ts`).
3. Entity scope = organizations + interest groups + politicians **and** landmark laws.
4. Chart validation = **cite + spot-check, fix clear errors** (not point-by-point).

**Execution order & dependencies:**
- Task 1 (remove char cards) → unblocks Task 3.
- Task 2 (chart sources) independent.
- Task 4 (DAG text) → precedes Task 6.
- Task 3 (org cards) after Task 1.
- Task 5 (rewind) touches reducer + catalyst card.
- Task 6 (catalyst→debt in DAG) after Task 4 + Task 5.
Run sequentially (single branch `main`, no parallel file conflicts). Commit after each task.

---

## Task 1: Remove character cards from the dashboard

**Files:**
- Modify: `src/store/gameReducer.ts` (`ADVANCE_FROM_ERA_INTRO`, ~lines 59–114)
- Modify: `src/components/widgets/WidgetCard.tsx` (remove `character_card` dispatch + import)
- Modify: `src/types/index.ts` (`DashboardWidgetType`, `DashboardWidget.characterData`)
- Delete: `src/components/widgets/CharacterCardWidget.tsx`

**Note:** Characters remain fully used by the dilemma flow (PartyPick, deductions, DilemmaModal) and the entity-graph selectors. This task only removes the **dashboard widget** representation.

**Step 1: Remove character widget creation in the reducer**

In `ADVANCE_FROM_ERA_INTRO`, delete the `characterIds` and `characterWidgets` blocks and drop `...characterWidgets` from the merged array:

```typescript
const baseState: GameState = {
  ...state,
  currentEraEventIndex: 0,
  dashboardWidgets: [...state.dashboardWidgets, ...chartWidgets],   // characterWidgets removed
};
```

**Step 2: Remove the renderer dispatch + import**

In `WidgetCard.tsx`, delete `import { CharacterCardWidget } ...` and the line:
```typescript
{widget.type === 'character_card' && <CharacterCardWidget widget={widget} />}
```

**Step 3: Remove the type members**

In `types/index.ts`, remove `| 'character_card'` from `DashboardWidgetType` and delete the `characterData?: { ... }` block from `DashboardWidget`. Also remove `'character'` from `sourceType` only if no longer referenced (check first — `sourceColors` in WidgetCard maps it; leave the `sourceType` union and the color entry intact to avoid churn, just stop producing character widgets).

**Step 4: Delete the component file**

```bash
git rm src/components/widgets/CharacterCardWidget.tsx
```

**Step 5: Verify**

Run: `bun run build`
Expected: PASS (tsc clean — any lingering `character_card`/`characterData` reference will surface as a compile error; fix it).

**Step 6: Commit**

```bash
git add -A && git commit -m "refactor(dashboard): remove character cards from widget grid"
```

---

## Task 2: Add cited, validated sources to the metric charts

**Files:**
- Modify: `src/types/index.ts` (`HistoricalChart`)
- Modify: each era file under `src/data/eras/` that defines a chart (see table)
- Modify: `src/components/widgets/StatChartWidget.tsx` (render source footer)
- Modify: `src/utils/widgetWalkthrough.ts` (surface source in the chart walkthrough)
- Modify: `src/i18n/index.ts` (add `chart_source_label`)
- Reference: `docs/vault/sources/academic_sources.md`, `docs/vault/sources/web_sources.md`

**Charts to source (chartId → era file → measures):**
| chartId | era file | measures |
|---|---|---|
| `CHART_LIFE_EXP` | e_gilded.ts | US vs global life expectancy (yrs) |
| `CHART_INFANT_MORT` | e_gilded.ts | infant mortality /1,000 |
| `CHART_MED_SCHOOLS` | e_progressive.ts | US medical schools |
| `CHART_INSURED_RATE` | e_new_deal.ts | % insured |
| `CHART_MEDICARE_COST` | e_great_society.ts | Medicare $B actual vs projection |
| `CHART_HEALTH_SPEND_GDP` | e_managed_care.ts | health spend % GDP |
| `CHART_UNINSURED` | e_aca_era.ts | % uninsured |

**Step 1: Extend the type**

In `types/index.ts`, add to `HistoricalChart`:
```typescript
export interface HistoricalChart {
  chart_title: LS;
  axis_x_label: LS;
  axis_y_label: LS;
  walkthrough?: { why: LS; how: LS };
  /** Authoritative source for the series — shown on the chart widget and in its walkthrough. */
  data_source?: { citation: LS; url?: string };
  historical_data_up_to_now: Record<number, { us_value: number; global_value: number }>;
}
```

**Step 2: Research + validate, one chart at a time (subagent: web research)**

For EACH chart, the executing subagent must:
1. Web-search the authoritative source for that series (prefer: CDC/NCHS, US Census/Historical Statistics of the United States, OECD Health Statistics, CMS/Medicare Trustees, Kaiser Family Foundation, Flexner Report 1910 for med schools).
2. Compare the existing `historical_data_up_to_now` and any catalyst `graph_progression_update` points against the source.
3. **Spot-check** the endpoints and one or two midpoints. If a value is clearly wrong (off by more than rounding/source variance), correct it and note the correction in the commit message.
4. Add `data_source` with a concise bilingual `citation` and a `url`.

Example (CHART_INFANT_MORT, e_gilded.ts):
```typescript
data_source: {
  citation: {
    en: 'US: NCHS / Historical Statistics of the United States; global: Our World in Data.',
    he: 'ארה"ב: NCHS / הסטטיסטיקה ההיסטורית של ארה"ב; עולמי: Our World in Data.',
  },
  url: 'https://www.cdc.gov/nchs/',
},
```

Do not invent precise citations — only cite a source the subagent actually located. If a series cannot be sourced confidently, cite the closest authoritative aggregate and say so in the citation.

**Step 3: Render the source on the chart widget**

In `StatChartWidget.tsx`, after the legend row, add (only when `chartMeta.data_source` exists):
```tsx
{chartMeta.data_source && (
  <div className="font-mono text-[10px] text-ink-600 truncate" title={loc(chartMeta.data_source.citation)}>
    {t('chart_source_label')}: {loc(chartMeta.data_source.citation)}
  </div>
)}
```

**Step 4: Surface the source in the walkthrough**

In `widgetWalkthrough.ts` `resolveWidgetWalkthrough`, for the `stat_chart` branch, append the citation to the `how` text or add it to the `axes` line so the reopenable walkthrough also shows provenance. Keep it minimal — append `\n\n` + citation to the resolved `how` LS for both `en`/`he` when `chart.data_source` exists.

**Step 5: i18n**

Add to `en` and `he` in `i18n/index.ts`:
```typescript
chart_source_label: 'Source',   // he: 'מקור'
```

**Step 6: Verify**

Run: `bun run build` → PASS.
Preview: open the dashboard at era 1, confirm the two Gilded charts show a "Source: …" footer; reopen a chart walkthrough via ⓘ and confirm the citation appears.

**Step 7: Commit**

```bash
git add -A && git commit -m "feat(charts): cite + validate metric chart sources"
```

---

## Task 3: Authored organizations / interest-groups / politicians / laws cards

**Files:**
- Create: `src/data/orgs.ts` (new dataset + registry)
- Modify: `src/types/index.ts` (`InstitutionalEntity` type, `DashboardWidgetType` adds `'org_card'`, `DashboardWidget.orgData`)
- Create: `src/components/widgets/OrgCardWidget.tsx`
- Modify: `src/components/widgets/WidgetCard.tsx` (dispatch `org_card`, add accent color)
- Modify: `src/store/gameReducer.ts` (`ADVANCE_FROM_ERA_INTRO` adds org cards for the era)
- Modify: `src/store/GameContext.tsx` + `src/engine/selectors.ts` (expose `orgsForEra` if a selector is cleaner than reducer-side lookup — follow GL-8: add selector first)
- Modify: `src/i18n/index.ts` (entity-kind labels)
- Reference: `docs/vault/players/` (AMA, insurance industry, labor profiles), `docs/vault/sources/`

**Step 1: Define the type**

In `types/index.ts`:
```typescript
export type InstitutionalEntityKind = 'organization' | 'interest_group' | 'politician' | 'law';

export interface InstitutionalEntity {
  id: string;                         // e.g. 'ORG_AMA', 'POL_LBJ', 'LAW_HIPAA'
  kind: InstitutionalEntityKind;
  name: LS;
  emoji: string;
  /** Eras in which this entity is shown on the dashboard, with a short era-specific blurb. */
  presence: Record<string, { role: LS; blurb: LS }>;   // keyed by eraId
  /** For laws: the patch this statute produced, to link cards to the structural-debt chain. */
  related_patch_id?: string;
}
```

Add to `DashboardWidgetType`: `| 'org_card'`. Add to `DashboardWidget`:
```typescript
orgData?: { entityId: string; eraId: string; kind: InstitutionalEntityKind; emoji: string };
```

**Step 2: Author the dataset (subagent: use `writer` + `world-builder` skills)**

Create `src/data/orgs.ts` exporting `export const institutionalEntities: Record<string, InstitutionalEntity>`. Authoring constraints:
- **Historically accurate**, grounded in `docs/vault/players/` and `docs/vault/sources/`. No invented quotes or dates.
- **Bilingual EN/HE** for every `LS` field.
- **Structural framing, not moral** (per parent CLAUDE.md): describe each entity by the structural interest its position serves in that era.
- 3–5 cards per era max (the dashboard previously showed ~2–3 character cards — keep the grid uncluttered).

Entities to cover (author per era presence; this is the target set — adjust to what the eras actually reference):
- Organizations: `ORG_AMA` (American Medical Association), `ORG_BLUE_CROSS` (Blue Cross/Blue Shield), `ORG_PRIVATE_INSURERS`, `ORG_HOSPITAL_CHAINS` (HCA/Columbia), `ORG_PATENT_MED` (patent-medicine industry), `ORG_RAILROADS`.
- Interest groups: `IG_LABOR` (AFL / AFL-CIO), `IG_BUSINESS` (NAM / US Chamber of Commerce).
- Politicians (only those referenced in era/dilemma text — verify against `src/data/eras/*.ts` narrative before adding): e.g. `POL_FDR`, `POL_TRUMAN`, `POL_LBJ`, `POL_NIXON`, `POL_REAGAN`, `POL_CLINTON`, `POL_OBAMA`.
- Laws: `LAW_PURE_FOOD_DRUG` (1906), `LAW_SSA` (1935), `LAW_MEDICARE` (1965), `LAW_HMO_ACT` (1973), `LAW_HIPAA` (1996), `LAW_ACA` (2010) — each with `related_patch_id` where a matching patch exists in `data/patches.ts`.

**Fully-worked bilingual example** (the executor follows this shape for every entity):
```typescript
ORG_AMA: {
  id: 'ORG_AMA',
  kind: 'organization',
  name: { en: 'American Medical Association', he: 'ההסתדרות הרפואית האמריקאית' },
  emoji: '🏥',
  presence: {
    E_PROGRESSIVE: {
      role: { en: 'Gatekeeper of the profession', he: 'שומר הסף של המקצוע' },
      blurb: {
        en: 'After the Flexner Report (1910) the AMA controls medical-school accreditation, shrinking supply and cementing physician authority over who may practice.',
        he: 'אחרי דוח פלקסנר (1910) ה-AMA שולטת באקרדיטציה של בתי הספר לרפואה, מצמצמת היצע ומבססת את סמכות הרופאים על מי שמורשה לעסוק.',
      },
    },
    E_GREAT_SOCIETY: {
      role: { en: 'Opponent of public insurance', he: 'מתנגדת לביטוח ציבורי' },
      blurb: {
        en: 'Runs "Operation Coffee Cup" against Medicare, framing public insurance as socialized medicine.',
        he: 'מנהלת את "מבצע ספל הקפה" נגד מדיקייר, וממסגרת ביטוח ציבורי כרפואה סוציאליסטית.',
      },
    },
  },
},
```

**Step 3: Add a selector (GL-8)**

In `selectors.ts`, add `selectOrgsForCurrentEra(state): InstitutionalEntity[]` returning entities whose `presence[currentEraId]` is defined. Expose via `GameContext.tsx` as `orgsForEra`.

**Step 4: Build org card widgets in the reducer**

In `ADVANCE_FROM_ERA_INTRO`, after `chartWidgets`, add (mirroring the old character-widget shape, deduped by id):
```typescript
const orgWidgets: DashboardWidget[] = Object.values(institutionalEntities)
  .filter(e => e.presence[eraId])
  .map(e => ({
    id: `widget_org_${e.id}_${eraId}`,
    type: 'org_card' as const,
    title: e.name,
    description: e.presence[eraId].blurb,
    sourceId: e.id,
    sourceType: 'character' as const,   // reuse amber accent; or add 'org' to sourceColors
    unlockedAtEraIndex: state.currentEraIndex,
    size: 'small' as const,
    orgData: { entityId: e.id, eraId, kind: e.kind, emoji: e.emoji },
  }))
  .filter(w => !state.dashboardWidgets.some(x => x.id === w.id));
```
Append `...orgWidgets` to the merged `dashboardWidgets`.

**Step 5: Render the card**

Create `OrgCardWidget.tsx` (model on the deleted CharacterCardWidget): emoji + name + a kind badge (use i18n labels `entity_kind_organization` / `_interest_group` / `_politician` / `_law`) + the era role + blurb. For `kind === 'law'` with `related_patch_id`, show a small "→ structural debt" link line referencing the patch name.

Register in `WidgetCard.tsx`:
```tsx
{widget.type === 'org_card' && <OrgCardWidget widget={widget} />}
```

**Step 6: i18n**

Add `entity_kind_organization`, `entity_kind_interest_group`, `entity_kind_politician`, `entity_kind_law` to both locales.

**Step 7: Verify**

Run: `bun run build` → PASS.
Preview: walk to each era's dashboard; confirm org/interest-group/politician/law cards appear instead of character cards, with bilingual text (toggle EN/HE) and correct kind badges.

**Step 8: Commit**

```bash
git add -A && git commit -m "feat(dashboard): authored organizations/interest-groups/politicians/laws cards"
```

---

## Task 4: Make the Structural Patch Chain DAG text larger and readable

**Files:**
- Modify: `src/components/PatchChain.tsx`

**Problem:** Each box is `142×38` with label `fontSize="7"` and patch-id `fontSize="6"`, truncated at 28 chars — illegible.

**Step 1: Enlarge boxes and grid**

Replace the layout constants:
```typescript
const COL_W = 220
const ROW_H  = 84
const PAD    = 28
const BOX_W  = 196
const BOX_H  = 64
```

**Step 2: Wrap the label across two lines instead of truncating**

Replace the single truncated `<text>` label with a wrapped version. Add a helper inside the component:
```typescript
// Split a label into up to 2 lines of <= ~24 chars on word boundaries.
function wrapLabel(label: string, max = 24): string[] {
  const words = label.split(' ');
  const lines: string[] = [''];
  for (const w of words) {
    const i = lines.length - 1;
    if ((lines[i] + ' ' + w).trim().length <= max) lines[i] = (lines[i] + ' ' + w).trim();
    else lines.push(w);
  }
  return lines.slice(0, 2);
}
```
Render:
```tsx
{/* patch ID */}
<text x={8} y={16} fontSize="9" fill={isActive ? '#f43f5e80' : '#475569'}>{patchId}</text>
{/* wrapped label */}
{wrapLabel(node.label).map((line, i) => (
  <text key={i} x={8} y={34 + i * 15} fontSize="12" fontWeight="bold"
        fill={isActive ? '#e2e8f0' : '#64748b'}>{line}</text>
))}
```

**Step 3: Bump the era headers and arrow geometry**

Era column header `fontSize="8"` → `"11"`. Keep the cubic-bezier edge math but recompute from the new `BOX_W/BOX_H`. Ensure the SVG `viewBox`/computed `svgW`/`svgH` use the new constants so nothing clips (they are derived from COL_W/ROW_H/PAD — verify the derivation still holds after the constant change).

**Step 4: Verify**

Run: `bun run build` → PASS.
Preview: open the dashboard, scroll to "Structural Patch Chain"; confirm each box shows a readable two-line label and the patch id, with arrows still connecting correctly and no clipping. Capture a screenshot.

**Step 5: Commit**

```bash
git add -A && git commit -m "fix(patchchain): larger, wrapped, readable DAG box text"
```

---

## Task 5: Catalyst checkpoint rewind

**Files:**
- Modify: `src/types/index.ts` (`Checkpoint` type, `GameState.checkpoints`, `DashboardWidget.catalystData.catalystId`)
- Modify: `src/store/initialState.ts` (`checkpoints: {}`)
- Modify: `src/store/gameReducer.ts` (snapshot on entering a catalyst gate; `REWIND_TO_CATALYST` action; `catalystId` on the catalyst widget)
- Modify: `src/components/widgets/CatalystCardWidget.tsx` (two-step "Rewind here" button)
- Modify: `src/i18n/index.ts` (`rewind_here`, `rewind_confirm`, `rewind_cancel`)
- Create (temporary): `scripts/verify-rewind.ts` (deleted before commit)

**Design:** A checkpoint is a deep copy of the gameplay-mutating fields, captured the moment the game transitions **into** a catalyst gate, keyed by the catalyst id. Rewinding restores those fields and returns to that catalyst gate, then the player replays forward. Constant/UI fields are NOT snapshotted.

**Step 1: Type the checkpoint**

In `types/index.ts`:
```typescript
export interface Checkpoint {
  currentEraIndex: number;
  currentEraEvents: EraEventRef[];
  currentEraEventIndex: number;
  macroMetrics: MacroMetrics;
  macroMetricsPrev: MacroMetrics;
  activePatchIds: string[];
  dashboardWidgets: DashboardWidget[];
  chartData: Record<string, DataPoint[]>;
  players: Player[];                 // scores reset on rewind
  walkthroughSeenIds: string[];
}
```
Add `checkpoints: Record<string, Checkpoint>` to `GameState`. Add `catalystId: string` to `DashboardWidget.catalystData`.

**Step 2: Snapshot helper + capture on gate entry**

In `gameReducer.ts`:
```typescript
function snapshotCheckpoint(s: GameState): Checkpoint {
  return {
    currentEraIndex: s.currentEraIndex,
    currentEraEvents: s.currentEraEvents,
    currentEraEventIndex: s.currentEraEventIndex,
    macroMetrics: { ...s.macroMetrics },
    macroMetricsPrev: { ...s.macroMetricsPrev },
    activePatchIds: [...s.activePatchIds],
    dashboardWidgets: [...s.dashboardWidgets],
    chartData: structuredCloneSafe(s.chartData),
    players: s.players.map(p => ({ ...p, termStates: { ...p.termStates } })),
    walkthroughSeenIds: [...s.walkthroughSeenIds],
  };
}
```
(Use a small manual clone for `chartData` — arrays of point objects — rather than relying on `structuredClone`; define `structuredCloneSafe` as a shallow-per-array copy.)

Every transition that sets `phase: 'CATALYST_GATE'` (in `ADVANCE_FROM_ERA_INTRO`, `DISMISS_CATALYST`, `APPLY_DILEMMA_OUTCOME`, `SKIP_GATED_DILEMMA`) must, when the next event is a catalyst, record a checkpoint keyed by that catalyst's id **before** the catalyst is dismissed. Add a helper:
```typescript
function withCatalystCheckpoint(baseState: GameState, eventIndex: number): GameState {
  const evt = baseState.currentEraEvents[eventIndex];
  if (evt?.kind !== 'catalyst') return baseState;
  if (baseState.checkpoints[evt.key]) return baseState;     // first time only
  const snap = { ...baseState, currentEraEventIndex: eventIndex };
  return { ...baseState, checkpoints: { ...baseState.checkpoints, [evt.key]: snapshotCheckpoint(snap) } };
}
```
Wrap the four CATALYST_GATE returns so the checkpoint is stored. (The catalyst `key` equals the catalyst id in era data — verify in the era files; if not, map key→id.)

**Step 3: Put `catalystId` on the catalyst widget**

In `DISMISS_CATALYST`, set `catalystData: { year: catalyst.year, catalystId: catalyst.id }`.

**Step 4: `REWIND_TO_CATALYST` action**

Action type: `| { type: 'REWIND_TO_CATALYST'; catalystId: string }`. Reducer:
```typescript
case 'REWIND_TO_CATALYST': {
  const cp = state.checkpoints[action.catalystId];
  if (!cp) return state;
  return {
    ...state,
    ...cp,                                  // restore snapshotted gameplay fields
    viewingEraIndex: null,
    walkthroughQueue: [],
    walkthroughBatchTotal: 0,
    activeWidgetWalkthroughId: null,
    currentVotes: [],
    votingPlayerIndex: 0,
    votesScored: false,
    characterAnswers: {},
    deductionResults: {},
    dilemmaPartyChoices: {},
    replayingPlayerId: null,
    showPassScreen: false,
    phase: 'CATALYST_GATE',
    // checkpoints map intentionally preserved so the player can rewind again
  };
}
```

**Step 5: Two-step rewind button on the catalyst card**

In `CatalystCardWidget.tsx`, add local `const [confirm, setConfirm] = useState(false)`. Render a small button: first click → "Confirm rewind?" (warns it discards progress after this point); second click → `dispatch({ type: 'REWIND_TO_CATALYST', catalystId: catalystData.catalystId })`. Only show when `catalystData?.catalystId` and a checkpoint exists (the card can't read `checkpoints` directly per GL-8 — expose `state.checkpoints` through `useGame()` `state`, which is allowed, and gate on `state.checkpoints[id]`).

**Step 6: Verify the pure logic with a throwaway bun script**

Create `scripts/verify-rewind.ts`:
```typescript
import { gameReducer, initialState } from '../src/store/gameReducer';
// 1) set up players, advance into a catalyst gate, assert a checkpoint exists
// 2) dismiss catalyst, play a dilemma to APPLY_DILEMMA_OUTCOME (patch added, score changed, metrics moved)
// 3) dispatch REWIND_TO_CATALYST, assert: activePatchIds back to pre-segment, players scores reset,
//    macroMetrics restored, currentEraEventIndex back at the catalyst, phase === 'CATALYST_GATE'
// Log 'PASS'/'FAIL: <reason>' and process.exit(1) on failure.
```
Run: `bun scripts/verify-rewind.ts` → Expected: `PASS`.
Then delete it: `git rm -f scripts/verify-rewind.ts` (or `rm` since untracked).

**Step 7: Verify in the preview**

Play into era 1 past the 1887 catalyst and through the railroad dilemma (patch applied, scores changed). Return to the dashboard, click the 1887 catalyst card's "Rewind here" → confirm → assert the metric panel, patch chain, and scores reset to the pre-catalyst state and you're back at the catalyst gate.

**Step 8: Commit**

```bash
git add -A && git commit -m "feat(dashboard): rewindable catalyst checkpoints"
```

---

## Task 6: Connect catalysts to structural debt in the Patch Chain DAG

**Files:**
- Modify: `src/types/index.ts` (`CatalystEvent.connected_patch_ids?: string[]`)
- Modify: `src/data/eras/*.ts` (author `connected_patch_ids` per catalyst)
- Modify: `src/components/PatchChain.tsx` (render catalyst nodes + edges into patches)
- Modify: `src/components/widgets/CatalystCardWidget.tsx` (show "→ structural debt: <patch name>" link)
- Reference: `docs/vault/patches/patch_index.md`

**Step 1: Type + author the links**

Add `connected_patch_ids?: string[]` to `CatalystEvent`. For each catalyst, author the patch id(s) it precipitated (the structural debt generated by the dilemma(s) it gated). Validate each link against `docs/vault/patches/patch_index.md` — a catalyst connects to a patch only if there is a real causal/temporal precedence. Examples:
- `CE_RAILROAD_ACCIDENT` → `['P_EMPLOYER_TIE']`
- `CE_PATENT_MED_BOOM` → `['P_PATENT_MED_VOID']`

**Step 2: Render catalyst nodes in the DAG**

In `PatchChain.tsx`, draw a catalyst row above the patch rows in each era column: a small distinct node (use the catalyst accent, e.g. violet `#8b5cf6`, with a ⚡/◆ glyph and the year). The component needs the catalyst list — pass it in as a prop from `Dashboard.tsx` (which has `useGame()`), OR add a selector `selectCatalystChainNodes(state)` exposed via context (GL-8). Draw an edge from each catalyst node to each `connected_patch_ids` patch box (reuse the existing bezier-edge + arrow-marker code). Active styling when the catalyst has been seen and the patch is active.

**Step 3: Card link**

In `CatalystCardWidget.tsx`, if the catalyst has `connected_patch_ids`, render a line like `→ {t('connects_to_debt')}: <patch name>` (resolve patch names from the patch graph via a context-exposed lookup, not a direct `gameData` import).

**Step 4: i18n**

Add `connects_to_debt` to both locales.

**Step 5: Verify**

Run: `bun run build` → PASS.
Preview: confirm the patch chain shows catalyst nodes wired to their patches, and catalyst cards display the structural-debt link. Screenshot the DAG.

**Step 6: Commit**

```bash
git add -A && git commit -m "feat(dashboard): connect catalysts to structural debt (DAG + card links)"
```

---

## Final verification

1. `bun run build` → clean.
2. Full preview playthrough of era 1: org/law/politician cards present (no character cards); chart sources visible + cited; DAG text readable with catalyst→patch links; rewind a catalyst and confirm state resets.
3. Toggle EN ⇄ HE on the dashboard — all new strings localized, RTL intact.
4. Update `patchwork-kingdom/CLAUDE.md` "Known Issues"/architecture notes if any item is now stale (e.g. character-card references).

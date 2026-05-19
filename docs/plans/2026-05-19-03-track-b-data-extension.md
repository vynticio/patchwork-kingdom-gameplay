# Track B — Data Extension Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Extend the game from 2 playable eras to 6 by ingesting user-supplied JSON data files and restructuring the data layer to support them.

**Architecture:** Break the monolithic `src/data/gameData.ts` into per-era modules assembled by `src/data/index.ts`. All statistical data lives in `src/data/stats/`. New eras are added as separate files in `src/data/eras/`. A patch dependency graph in `src/data/patches.ts` drives a visual DAG widget in the Dashboard.

**Tech Stack:** Same as Track A. No new dependencies needed. All data is supplied by the user as JSON files — dropped into the project's parent folder, then moved and converted.

**Prerequisite:** Track A must be complete and the 20-step game loop verified.

**Data handoff protocol:**
- JSON data files are **not tracked in git** (covered by `.gitignore`).
- Reference examples live in `docs/data-examples/*.example.json` — these ARE tracked and show the exact required structure.
- The user places real JSON files directly at the target paths listed in each task.
- TypeScript stat wrappers (`src/data/stats/*.ts`) compile safely with empty arrays by default. Activating a dataset = uncommenting one import line.
- Era TypeScript wrappers (`src/data/eras/*.ts`) follow the same pattern.

---

## Task B-1: Refactor data layer — split gameData.ts into modules

**Context:** `src/data/gameData.ts` currently holds everything. Before adding new eras, split it into focused modules so each era can be a separate file.

**Files:**
- Create: `src/data/eras/e_gilded.ts`
- Create: `src/data/eras/e_progressive.ts`
- Modify: `src/data/gameData.ts` → becomes `src/data/index.ts` (re-exports assembled GAME_DATA)
- Update all imports in consuming files

**Step 1: Read current gameData.ts structure**

Open `src/data/gameData.ts`. Identify:
- `PLAYER_COLORS` constant
- `ERA_ORDER` constant
- `GAME_DATA` object with `registry`, `timeline`, `glossary`

**Step 2: Create src/data/eras/e_gilded.ts**

Extract the `E_GILDED` era object from `GAME_DATA.timeline.eras` and export it:
```typescript
import type { Era } from '../../types'
export const E_GILDED: Era = { /* copy exactly from gameData.ts */ }
```

**Step 3: Create src/data/eras/e_progressive.ts**

Same pattern for `E_PROGRESSIVE`.

**Step 4: Create src/data/index.ts**

```typescript
import type { GameData } from '../types'
import { E_GILDED }      from './eras/e_gilded'
import { E_PROGRESSIVE } from './eras/e_progressive'

// Re-export constants that consumers already import from gameData
export { PLAYER_COLORS, ERA_ORDER } from './gameData'

// Characters and glossary stay in gameData for now
import { GAME_DATA as _GD } from './gameData'

export const GAME_DATA: GameData = {
  ..._GD,
  timeline: {
    eras: {
      E_GILDED,
      E_PROGRESSIVE,
    },
  },
}
```

> **Note:** Keep `src/data/gameData.ts` intact for now — `index.ts` imports from it. After all eras are extracted, `gameData.ts` will contain only characters + glossary.

**Step 5: Update imports across the codebase**

All files import from `'../data/gameData'`. After creating `index.ts`, update those imports to `'../data/index'` (or `'../data'`). Files to update:
- `src/store/gameReducer.ts`
- All component files

Run: `grep -r "from.*gameData" src/ --include="*.ts" --include="*.tsx"`

**Step 6: Type-check and verify**

```bash
npx tsc --noEmit
npm run dev
```

Expected: App works identically to before. Nothing visible has changed — this is a pure refactor.

**Step 7: Commit**

```bash
git add src/data/eras/ src/data/index.ts
git commit -m "refactor: split gameData into per-era modules"
```

---

## Task B-2: Ingest stat files — Life Expectancy and Infant Mortality

**Prerequisite data files** (user places these at the exact paths listed):
- `src/data/stats/lifeExpectancy.json`
- `src/data/stats/infantMortality.json`

**Reference examples** (show the required structure):
- `docs/data-examples/lifeExpectancy.example.json`
- `docs/data-examples/infantMortality.example.json`

**Files to create:**
- `src/data/stats/lifeExpectancy.ts`
- `src/data/stats/infantMortality.ts`

**Step 1: Verify data files are in place**

```bash
ls src/data/stats/
# Expected: lifeExpectancy.json  infantMortality.json  (plus .gitkeep)
```

If files are missing, the user must place them before continuing. Reference `docs/data-examples/*.example.json` for the exact structure required.

**Step 2: Create typed TypeScript wrappers**

`src/data/stats/lifeExpectancy.ts`:
```typescript
export interface LifeExpDataPoint {
  year: number;
  us_total: number;
  us_white: number;
  us_black: number | null;
  oecd_avg: number | null;
}

// Uncomment after placing src/data/stats/lifeExpectancy.json:
// import raw from './lifeExpectancy.json'
// export const LIFE_EXPECTANCY: LifeExpDataPoint[] = raw as LifeExpDataPoint[]

export const LIFE_EXPECTANCY: LifeExpDataPoint[] = []
```

Once the JSON file is in place, replace the last line's empty array with the import:
```typescript
import raw from './lifeExpectancy.json'
export const LIFE_EXPECTANCY: LifeExpDataPoint[] = raw as LifeExpDataPoint[]
```

`src/data/stats/infantMortality.ts` (same pattern):
```typescript
export interface InfantMortDataPoint {
  year: number;
  us_per_1000: number;
  global_per_1000: number | null;
  us_black_per_1000: number | null;
  us_white_per_1000: number | null;
}

import raw from './infantMortality.json'
export const INFANT_MORTALITY: InfantMortDataPoint[] = raw as InfantMortDataPoint[]
```

**Step 3: Enable JSON imports in tsconfig.json**

Add `"resolveJsonModule": true` to `tsconfig.json` compilerOptions if not present.

**Step 4: Wire into Dashboard Overview tab**

In `src/components/Dashboard.tsx`, import `LIFE_EXPECTANCY` and `INFANT_MORTALITY` and render them as Recharts `AreaChart` components beneath the demographic cards. Show `us_total` vs `oecd_avg` on life expectancy, and `us_per_1000` vs `global_per_1000` on infant mortality.

Mark data gaps (`null` values) visually with a dashed line and a small note: `"(data unavailable before vital statistics system)"`.

**Step 5: Type-check and verify**

```bash
npx tsc --noEmit
npm run dev
```

Expected: Overview tab shows two additional charts below the demographic stats.

**Step 6: Commit**

```bash
git add src/data/stats/ src/components/Dashboard.tsx tsconfig.json
git commit -m "feat: add life expectancy and infant mortality stat charts"
```

---

## Task B-3: Add E_NEW_DEAL era (1929–1945)

**Prerequisite:** user places `src/data/eras/e_new_deal.json` — a full `Era` object conforming to `src/types/index.ts`.
**Reference:** `docs/data-examples/e_new_deal.example.json`.

**Required structure** (must pass TypeScript type check against `Era`):
```json
{
  "id": "E_NEW_DEAL",
  "name": "The New Deal Era",
  "years": "1929–1945",
  "theme_description": "...",
  "era_dashboard": {
    "demographics": { "infant_mortality_rate": "...", "life_expectancy_us": "..." },
    "historical_charts": { ... },
    "geo_distribution": { "state_political_geography": { ... }, "map_markers": [] }
  },
  "catalyst_events": {
    "CE_BLUECROSS": { ... }
  },
  "dilemmas": {
    "D_SOCIAL_SEC": { ... },
    "D_EMPLOYER_TAX": { ... }
  }
}
```

**Characters to include:** `D_SOCIAL_SEC` and `D_EMPLOYER_TAX` must reference character IDs (`C_PATENT_DOC`, `C_LABOR_LEADER`, `C_RAILROAD_CORP`). The `GAME_DATA.registry.characters` entries for these must have `evolution_history.E_NEW_DEAL` entries (see Task B-7).

**Files:**
- Create: `src/data/eras/e_new_deal.ts`
- Modify: `src/data/index.ts` — add E_NEW_DEAL to eras map and ERA_ORDER

**Step 1: Verify JSON is in place**

```bash
ls src/data/eras/e_new_deal.json
```

If missing, user must place it before continuing.

**Step 2: Create typed era file**

`src/data/eras/e_new_deal.ts`:
```typescript
import type { Era } from '../../types'
import raw from './e_new_deal.json'
export const E_NEW_DEAL: Era = raw as Era
```

**Step 3: Register in index.ts**

In `src/data/index.ts`, add:
```typescript
import { E_NEW_DEAL } from './eras/e_new_deal'
```

Add `E_NEW_DEAL` to the `timeline.eras` map. Update `ERA_ORDER` (defined in `gameData.ts`) to include `'E_NEW_DEAL'` after `'E_PROGRESSIVE'`.

Also add `E_NEW_DEAL` to the `ERA_ICONS` map in `EraIntro.tsx` (e.g., `'E_NEW_DEAL': '🏛️'`).

**Step 4: Type-check and full loop test**

```bash
npx tsc --noEmit
npm run dev
```

Play through Era 0 and Era 1, then verify:
- ScoreBoard after Era 1 → "Proceed to Next Era" → Era 2 intro (The New Deal Era)
- Catalyst gate fires (CE_BLUECROSS)
- Dashboard shows new era data
- Both dilemmas play through
- ERA_SCORE_BOARD → NEXT_ERA → GAME_OVER (since no Era 3 yet)

**Step 5: Commit**

```bash
git add src/data/eras/e_new_deal.ts src/data/eras/e_new_deal.json src/data/index.ts src/components/EraIntro.tsx
git commit -m "feat: add E_NEW_DEAL era (1929-1945)"
```

---

## Task B-4: Add E_GREAT_SOCIETY era (1960–1968)

Same pattern as Task B-3. Prerequisite: user places `src/data/eras/e_great_society.json`. Reference: `docs/data-examples/e_great_society.example.json`.

**Dilemmas:** D_MEDICARE_FEES, D_MEDICAID_ADMIN, D_DRUG_COVERAGE  
**Catalyst:** CE_MEDICARE_SIGNED (LBJ signs Medicare, July 30 1965)  
**Patches:** P_MEDICARE_MEDICAID, P_FEE_FOR_SERVICE, P_DUAL_SYSTEM

After adding, test that playing through E_NEW_DEAL → E_GREAT_SOCIETY works. ERA_SCORE_BOARD → NEXT_ERA → ERA_INTRO for Great Society.

**Commit:**
```bash
git commit -m "feat: add E_GREAT_SOCIETY era (1960-1968)"
```

---

## Task B-5: Add E_MANAGED_CARE era (1973–1993)

Prerequisite: user places `src/data/eras/e_managed_care.json`. Reference: `docs/data-examples/e_managed_care.example.json`.

**Dilemmas:** D_HMO_ACT, D_ERISA, D_CLINTONCARE  
**Catalyst events (2):** CE_AIDS_CRISIS (1981), CE_CLINTONCARE_INTRO (1993)  
**Patches:** P_HMO_ACT, P_ERISA_PREEMPTION, P_HOSPITAL_CORP, P_CLINTONCARE_FAIL

Two catalyst events in one era — the reducer already supports cycling through `currentCatalystKeys` so this works without code changes.

After adding, test that AIDS catalyst fires first → dashboard widget unlocks → second catalyst fires → dashboard updates again.

**Commit:**
```bash
git commit -m "feat: add E_MANAGED_CARE era (1973-1993) with two catalyst events"
```

---

## Task B-6: Add E_ACA_ERA era (2009–2020)

Prerequisite: user places `src/data/eras/e_aca_era.json`. Reference: `docs/data-examples/e_aca_era.example.json`.

**Dilemmas:** D_PUBLIC_OPTION, D_MANDATE_FIGHT, D_MEDICAID_GAP  
**Catalyst:** CE_ACA_SIGNED (March 23, 2010)  
**Patches:** P_ACA_PASSED, P_MANDATE_GUTTED, P_MEDICAID_GAP, P_COVID_EXPOSED

After adding, verify full 6-era game loop completes to GAME_OVER without crash.

**Commit:**
```bash
git commit -m "feat: add E_ACA_ERA era (2009-2020) — all 6 eras now playable"
```

---

## Task B-7: Extend character evolution_history for Eras 3–6

**Prerequisite:** user places `src/data/characters_extended.json`.
**Reference:** `docs/data-examples/characters_extended.example.json` — shows all 3 characters with evolution entries for Eras 3–6, including deduction challenges that reference patch IDs from prior eras.

**Step 1: Verify file is in place**

```bash
ls src/data/characters_extended.json
```

**Step 2: Merge into existing character registry**

In `src/data/gameData.ts` (or extract to `src/data/characters.ts`), import and merge:
```typescript
import extended from './characters_extended.json'
// For each character, merge evolution_history
for (const [charId, newEvos] of Object.entries(extended)) {
  if (GAME_DATA.registry.characters[charId]) {
    GAME_DATA.registry.characters[charId].evolution_history = {
      ...GAME_DATA.registry.characters[charId].evolution_history,
      ...(newEvos as Record<string, CharacterEvolution>),
    }
  }
}
```

Or, more cleanly, do the merge statically in TypeScript.

**Step 3: Add character deduction dependency verification**

For Eras 3–6, character deductions can reference patches from PREVIOUS eras (e.g., Era 3 deduction might require `P_NHI_DEFEAT` from Era 1). Verify the game data is internally consistent:

- `is_correct_if_patch_present` references must be patch IDs from eras BEFORE the current era
- Check this manually by reading the JSON and cross-referencing with the patches added per era

**Step 4: Type-check and verify all 6 eras**

```bash
npx tsc --noEmit
npm run dev
```

Play through all 6 eras. Verify character cards appear in CharacterRegistry for each era with the correct evolution state.

**Step 5: Commit**

```bash
git add src/data/characters_extended.json src/data/gameData.ts
git commit -m "feat: extend character evolution history through all 6 eras"
```

---

## Task B-8: Add remaining stat datasets

**Prerequisite:** user places these files at the exact paths:
- `src/data/stats/healthcareGDP.json`
- `src/data/stats/uninsuredRate.json`
- `src/data/stats/physiciansPerCapita.json`
- `src/data/stats/medSchools.json`
- `src/data/stats/oopCosts.json`

**References** (exact structure): `docs/data-examples/*.example.json` for each dataset.

**Each file follows this shape:**
```json
[{ "year": 1929, "us_value": 2.5, "global_value": 2.0 }]
```

Where `global_value` may be the OECD average or a comparison country, as appropriate.

**Files to create:**
- `src/data/stats/healthcareGDP.ts`
- `src/data/stats/uninsuredRate.ts`
- `src/data/stats/physiciansPerCapita.ts`
- `src/data/stats/medSchools.ts`
- `src/data/stats/oopCosts.ts`

**Step 1: Verify all files are in place**

```bash
ls src/data/stats/
# Expected: healthcareGDP.json  uninsuredRate.json  physiciansPerCapita.json  medSchools.json  oopCosts.json
```

**Step 2: Create typed TS wrappers** (same pattern as Task B-2)

Each file:
```typescript
import raw from './<name>.json'
export const <CONSTANT>: Array<{ year: number; us_value: number; global_value: number }> = raw as any
```

**Step 3: Wire into Dashboard Charts tab**

The Dashboard Charts tab currently renders charts from `state.chartData` (which comes from the era's `historical_charts` field). Add a secondary section below for "System-Wide Historical Data" that shows all stat datasets as small Recharts `LineChart` components, visible from any era.

These charts are educational/contextual — they don't change with game events. Mark projected data (post-2023) with a dashed line style and a `"Projected"` label.

**Step 4: Type-check and verify**

```bash
npx tsc --noEmit
npm run dev
```

Dashboard Charts tab should show both era-specific charts AND the system-wide stat charts.

**Step 5: Commit**

```bash
git add src/data/stats/ src/components/Dashboard.tsx
git commit -m "feat: add all 7 stat datasets to Dashboard charts"
```

---

## Task B-9: Patch dependency DAG — data structure

**Files:**
- Create: `src/data/patches.ts`

**Step 1: Create the file**

```typescript
export interface PatchNode {
  label: string;
  era: string;
  requires?: string[];
  enables?: string[];
  blocks?: string[];
}

export const PATCH_DEPENDENCIES: Record<string, PatchNode> = {
  P_VAX_MANDATE: {
    label: 'Compulsory Vaccination Precedent (1882)',
    era: 'E_GILDED',
    enables: ['P_FLEXNER_MONOPOLY'],
  },
  P_EMPLOYER_TIE: {
    label: 'Employment-Tied Healthcare (1887)',
    era: 'E_GILDED',
    enables: ['P_WAGE_FREEZE_TAX', 'P_ERISA_PREEMPTION', 'P_CLINTONCARE_FAIL'],
  },
  P_PATENT_MED_VOID: {
    label: 'Patent Medicine Regulatory Void (1891)',
    era: 'E_GILDED',
    enables: ['P_FLEXNER_MONOPOLY'],
  },
  P_FLEXNER_MONOPOLY: {
    label: 'AMA Licensing Monopoly (1912)',
    era: 'E_PROGRESSIVE',
    requires: ['P_PATENT_MED_VOID'],
    enables: ['P_SOCIAL_SEC_NO_HEALTH'],
  },
  P_NHI_DEFEAT: {
    label: 'National Health Insurance Defeat (1917)',
    era: 'E_PROGRESSIVE',
    requires: ['P_EMPLOYER_TIE', 'P_FLEXNER_MONOPOLY'],
    enables: ['P_SOCIAL_SEC_NO_HEALTH', 'P_CLINTONCARE_FAIL'],
  },
  P_SOCIAL_SEC_NO_HEALTH: {
    label: 'Health Excluded from Social Security (1935)',
    era: 'E_NEW_DEAL',
    requires: ['P_NHI_DEFEAT'],
    enables: ['P_DUAL_SYSTEM'],
  },
  P_BLUECROSS_BIRTH: {
    label: 'Blue Cross Pre-payment Plans (1929–1939)',
    era: 'E_NEW_DEAL',
    enables: ['P_WAGE_FREEZE_TAX'],
  },
  P_WAGE_FREEZE_TAX: {
    label: 'WWII Tax Exclusion for Benefits (1942)',
    era: 'E_NEW_DEAL',
    requires: ['P_EMPLOYER_TIE'],
    enables: ['P_DUAL_SYSTEM', 'P_ERISA_PREEMPTION'],
  },
  P_MEDICARE_MEDICAID: {
    label: 'Medicare/Medicaid Enacted (1965)',
    era: 'E_GREAT_SOCIETY',
    enables: ['P_FEE_FOR_SERVICE', 'P_DUAL_SYSTEM'],
  },
  P_FEE_FOR_SERVICE: {
    label: 'Fee-for-Service Medicare (1965)',
    era: 'E_GREAT_SOCIETY',
    requires: ['P_MEDICARE_MEDICAID'],
    enables: ['P_HOSPITAL_CORP', 'P_HMO_ACT'],
  },
  P_DUAL_SYSTEM: {
    label: 'Two-Tier Public/Private System',
    era: 'E_GREAT_SOCIETY',
    enables: ['P_ERISA_PREEMPTION'],
  },
  P_HMO_ACT: {
    label: 'HMO Act 1973',
    era: 'E_MANAGED_CARE',
    requires: ['P_FEE_FOR_SERVICE'],
    enables: ['P_CLINTONCARE_FAIL'],
  },
  P_ERISA_PREEMPTION: {
    label: 'ERISA Preempts State Insurance Law (1974)',
    era: 'E_MANAGED_CARE',
    requires: ['P_EMPLOYER_TIE', 'P_WAGE_FREEZE_TAX'],
    enables: ['P_CLINTONCARE_FAIL'],
  },
  P_HOSPITAL_CORP: {
    label: 'For-Profit Hospital Chains',
    era: 'E_MANAGED_CARE',
    requires: ['P_FEE_FOR_SERVICE'],
  },
  P_CLINTONCARE_FAIL: {
    label: 'Clinton Health Security Act Defeated (1994)',
    era: 'E_MANAGED_CARE',
    requires: ['P_NHI_DEFEAT', 'P_EMPLOYER_TIE'],
    enables: ['P_ACA_PASSED'],
  },
  P_ACA_PASSED: {
    label: 'Affordable Care Act (2010)',
    era: 'E_ACA_ERA',
    enables: ['P_MANDATE_GUTTED', 'P_MEDICAID_GAP'],
  },
  P_MANDATE_GUTTED: {
    label: 'Individual Mandate Zeroed Out (2017)',
    era: 'E_ACA_ERA',
    requires: ['P_ACA_PASSED'],
  },
  P_MEDICAID_GAP: {
    label: 'Medicaid Expansion Gap (SCOTUS 2012)',
    era: 'E_ACA_ERA',
    requires: ['P_ACA_PASSED'],
  },
  P_COVID_EXPOSED: {
    label: 'COVID-19 Exposes Structural Fragility (2020)',
    era: 'E_ACA_ERA',
  },
}
```

**Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/data/patches.ts
git commit -m "feat: add PATCH_DEPENDENCIES DAG data structure"
```

---

## Task B-10: WIDGET_PATCH_CHAIN — SVG DAG renderer in Dashboard

**Files:**
- Create: `src/components/PatchChain.tsx`
- Modify: `src/components/Dashboard.tsx` — add "Patch Chain" widget in Widgets tab

**Step 1: Create PatchChain.tsx**

Render the patch dependency graph as an SVG. Since the graph is a DAG grouped by era, use a column layout — one column per era (6 columns), patches within each era stacked vertically. Draw lines between patches that have `requires` relationships.

```tsx
import { PATCH_DEPENDENCIES } from '../data/patches'
import { useGame } from '../store/GameContext'

const ERA_ORDER_ALL = ['E_GILDED', 'E_PROGRESSIVE', 'E_NEW_DEAL', 'E_GREAT_SOCIETY', 'E_MANAGED_CARE', 'E_ACA_ERA']
const ERA_LABELS: Record<string, string> = {
  E_GILDED: '1875–1891',
  E_PROGRESSIVE: '1910–1920',
  E_NEW_DEAL: '1929–1945',
  E_GREAT_SOCIETY: '1960–1968',
  E_MANAGED_CARE: '1973–1993',
  E_ACA_ERA: '2009–2020',
}

const COL_W  = 150
const ROW_H  = 50
const PAD    = 20
const BOX_W  = 130
const BOX_H  = 36

export function PatchChain() {
  const { state } = useGame()
  const activePatchIds = new Set(state.activePatchIds)

  // Group patches by era
  const byEra: Record<string, string[]> = {}
  for (const [patchId, node] of Object.entries(PATCH_DEPENDENCIES)) {
    if (!byEra[node.era]) byEra[node.era] = []
    byEra[node.era].push(patchId)
  }

  // Assign positions
  const positions: Record<string, { x: number; y: number }> = {}
  ERA_ORDER_ALL.forEach((eraId, col) => {
    const patches = byEra[eraId] ?? []
    patches.forEach((pid, row) => {
      positions[pid] = {
        x: PAD + col * COL_W,
        y: PAD + 40 + row * ROW_H,
      }
    })
  })

  const maxRows = Math.max(...ERA_ORDER_ALL.map(e => (byEra[e] ?? []).length))
  const svgH = PAD * 2 + 40 + maxRows * ROW_H
  const svgW = PAD * 2 + ERA_ORDER_ALL.length * COL_W

  return (
    <div className="overflow-x-auto">
      <svg width={svgW} height={svgH} className="font-mono">
        {/* Era column headers */}
        {ERA_ORDER_ALL.map((eraId, col) => (
          <text
            key={eraId}
            x={PAD + col * COL_W + BOX_W / 2}
            y={PAD + 16}
            textAnchor="middle"
            fontSize="8"
            fill="#475569"
            fontFamily="IBM Plex Mono"
          >
            {ERA_LABELS[eraId] ?? eraId}
          </text>
        ))}

        {/* Dependency lines */}
        {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
          if (!node.enables) return null
          const from = positions[patchId]
          if (!from) return null
          return node.enables.map(targetId => {
            const to = positions[targetId]
            if (!to) return null
            return (
              <line
                key={`${patchId}-${targetId}`}
                x1={from.x + BOX_W}
                y1={from.y + BOX_H / 2}
                x2={to.x}
                y2={to.y + BOX_H / 2}
                stroke="#334e68"
                strokeWidth={1}
                strokeDasharray="3 2"
              />
            )
          })
        })}

        {/* Patch boxes */}
        {Object.entries(PATCH_DEPENDENCIES).map(([patchId, node]) => {
          const pos = positions[patchId]
          if (!pos) return null
          const isActive  = activePatchIds.has(patchId)
          const isPending = !isActive

          return (
            <g key={patchId} transform={`translate(${pos.x},${pos.y})`}>
              <rect
                width={BOX_W} height={BOX_H}
                rx={2}
                fill={isActive ? '#1c1917' : '#0f2137'}
                stroke={isActive ? '#f43f5e' : '#334e68'}
                strokeWidth={isActive ? 1.5 : 1}
                opacity={isPending ? 0.5 : 1}
              />
              <text x={6} y={14} fontSize="7" fill={isActive ? '#f43f5e' : '#64748b'} fontFamily="IBM Plex Mono">
                {patchId}
              </text>
              <foreignObject x={4} y={16} width={BOX_W - 8} height={18}>
                <div
                  style={{
                    fontSize: 6,
                    color: isActive ? '#94a3b8' : '#475569',
                    fontFamily: 'IBM Plex Mono',
                    lineHeight: '1.3',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {node.label}
                </div>
              </foreignObject>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
```

**Step 2: Add to Dashboard Widgets tab**

In `Dashboard.tsx`, inside the Widgets tab section, always show the PatchChain below the widget cards (even when no eras are complete, so players can see the full causal map from the start):

```tsx
import { PatchChain } from './PatchChain'

// Inside Widgets tab:
<div className="mt-6">
  <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-3">
    Structural Patch Chain
  </div>
  <div className="bg-ink-900 border border-ink-700 p-4 overflow-x-auto">
    <PatchChain />
  </div>
</div>
```

**Step 3: Type-check and verify**

```bash
npx tsc --noEmit
npm run dev
```

Dashboard Widgets tab should show the SVG DAG. Active patches (red borders) should distinguish from pending ones (dark, dimmed).

**Step 4: Commit**

```bash
git add src/components/PatchChain.tsx src/components/Dashboard.tsx src/data/patches.ts
git commit -m "feat: add PatchChain SVG DAG widget to Dashboard"
```

---

## Task B-11: Full 6-era integration test

**Step 1: Run type-check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 2: Build check**

```bash
npm run build
```

Expected: Builds without errors.

**Step 3: Manual test checklist**

Play through the full game, 2 players:
- [ ] 1. All 6 era intros render with correct names, years, themes
- [ ] 2. All catalyst events fire in correct eras
- [ ] 3. CharacterRegistry shows correct character evolution per era
- [ ] 4. Era 3+ deductions reference patches from previous eras correctly
- [ ] 5. All stat charts render without crash
- [ ] 6. PatchChain DAG shows correct active/pending states after each era
- [ ] 7. GameOver screen lists all applied patches (up to 10+ patches in 6-era game)
- [ ] 8. "Start New Game" fully resets all state
- [ ] 9. Language toggle works throughout all new eras

**Step 4: Final commit**

```bash
git add -A
git commit -m "feat: Track B complete — all 6 eras playable with full data integration"
```

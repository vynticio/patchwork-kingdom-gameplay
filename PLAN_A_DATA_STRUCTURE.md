# Plan A — Data Structure Implementation Plan
## Patchwork Kingdom: Extending the Game Schema Across All Eras

---

## 0. Status as of 2026-05-19 (post commit `5358b3f`)

### What is fully implemented

**Game Engine — complete (GL-1 through GL-6)**

| File | Contents | Status |
|------|----------|--------|
| `src/types/index.ts` | Full TypeScript schema: Player, GameState, Era, Dilemma, Character, Patch, Metrics, all GamePhases | ✅ Done |
| `src/store/gameReducer.ts` | Full reducer covering all 16 action types (SETUP → ERA_INTRO → CATALYST_GATE → DASHBOARD → CHARACTER_DETECTIVE → DILEMMA_VOTE → DILEMMA_REVEAL → ERA_SCORE_BOARD → GAME_OVER) | ✅ Done |
| `src/store/GameContext.tsx` | React context + dispatch wrapper | ✅ Done |
| `src/engine/selectors.ts` | All selectors: current era/dilemma/catalyst/character, patch details, scoring, last-era/last-dilemma detection | ✅ Done |
| `src/engine/scoring.ts` | `scoreVote` (+20 correct / −penalty wrong), `scoreDeduction` (patch-conditional), `glossaryAnswerPoints` (10) | ✅ Done |
| `src/data/metrics.ts` | 4 metric configs with labels, colors, goodHigh flags | ✅ Done |
| `src/data/eraMeta.ts` | Icons + accent colors for all 6 eras including the 4 not yet populated | ✅ Done |
| `src/data/playerConfig.ts` | Player color palette | ✅ Done |
| `src/data/map.ts` | Map helper stubs | ✅ Done |
| `src/data/gameData.ts` | 2 eras fully populated (see below) | ⚠️ Partial |

**Data — 2 of 6 eras in `gameData.ts`**

| Era ID | Name | Years | Dilemmas | Characters w/ evolution | Catalysts |
|--------|------|-------|----------|------------------------|-----------|
| `E_GILDED` | The Gilded Age | 1875–1891 | 3 | 3 | 0 |
| `E_PROGRESSIVE` | The Progressive Era | 1910–1920 | 2 | 3 | 1 (Flexner Report) |

Active patches in `gameData.ts`:
- `P_VAX_MANDATE` — Compulsory Vaccination Precedent (1882)
- `P_EMPLOYER_TIE` — Employment-Tied Healthcare Template (1887)
- `P_PATENT_MED_VOID` — Patent Medicine Regulatory Void (1891)
- `P_FLEXNER_MONOPOLY` — AMA Licensing Monopoly (1912)
- `P_NHI_DEFEAT` — National Health Insurance Defeat (1917)

**Data example files — ready for integration**

The following example JSONs exist in `docs/data-examples/` and contain the full structure for the remaining 4 eras. They are *not yet imported* into `gameData.ts` or split into per-era files:

| File | Era |
|------|-----|
| `e_new_deal.example.json` | E_NEW_DEAL |
| `e_great_society.example.json` | E_GREAT_SOCIETY |
| `e_managed_care.example.json` | E_MANAGED_CARE |
| `e_aca_era.example.json` | E_ACA_ERA |
| `characters_extended.example.json` | All 6 eras — character evolution_history |

**Historical research — newly completed (2026-05-19)**

Full historical research now available in `docs/vault/` and `docs/HISTORICAL_RESEARCH.md`:
- 4 era deep-dives with verified facts, dilemma design, patch impacts, character behavior
- 9 dilemmas documented with both historical options and what each side got right
- 5 institutional player profiles (AMA, insurance industry, labor unions, employers, PhRMA)
- 40+ web sources catalogued in `docs/vault/sources/web_sources.md`
- Verified historical quotes for catalyst event text in `docs/vault/quotes/verified_quotes.md`
- Complete patch dependency graph (13 patches, time-lag analysis) in `docs/vault/patches/patch_index.md`

### What is missing / not yet built

| Component | Status | Blocking |
|-----------|--------|---------|
| `src/data/eras/e_new_deal.ts` | ❌ Not created | Highest priority |
| `src/data/eras/e_great_society.ts` | ❌ Not created | |
| `src/data/eras/e_managed_care.ts` | ❌ Not created | |
| `src/data/eras/e_aca_era.ts` | ❌ Not created | |
| `src/data/characters.ts` | ❌ Not created (evolutions for eras 3–6) | Needed before era 3 |
| `src/data/index.ts` | ❌ Not created (assembler) | After per-era files exist |
| `src/data/patches.ts` (DAG) | ❌ Not created | After all eras exist |
| `src/data/glossary.ts` (expanded) | ❌ Not created (only inline in gameData.ts) | |
| `src/data/stats/` | ❌ Empty | Plan B task |
| UI components (Dashboard, Dilemma, Character screens) | ⚠️ Stubs only | Plan A track |
| State map (50-state updates per era) | ❌ Only NY/MA/TX/PA/IL/CA in E_GILDED | |

### `eraOrder` in `gameData.ts` — needs expansion

Currently: `export const eraOrder = ['E_GILDED', 'E_PROGRESSIVE'] as const;`

Must become: `['E_GILDED', 'E_PROGRESSIVE', 'E_NEW_DEAL', 'E_GREAT_SOCIETY', 'E_MANAGED_CARE', 'E_ACA_ERA']`

This is the single line that controls game length. Do not expand it until the era data for each added era is complete.

---

## 1. Current State (legacy section — superseded by section 0 above)

Two eras are fully implemented in `src/data/gameData.ts`:

| Era ID | Name | Years | Dilemmas | Catalyst Events |
|--------|------|-------|----------|-----------------|
| `E_GILDED` | The Gilded Age | 1875–1891 | 3 | 0 |
| `E_PROGRESSIVE` | The Progressive Era | 1910–1920 | 2 | 1 (Flexner Report) |

Active patches generated so far:
- `P_VAX_MANDATE` — Compulsory Vaccination Precedent (1882)
- `P_EMPLOYER_TIE` — Employment-Tied Healthcare Template (1887)
- `P_PATENT_MED_VOID` — Patent Medicine Regulatory Void (1891)
- `P_FLEXNER_MONOPOLY` — AMA Licensing Monopoly (1912)
- `P_NHI_DEFEAT` — National Health Insurance Defeat (1917)

---

## 2. Full Era Roadmap

The game should cover 6 eras total, each ~15–25 years of history:

### Era 3 — `E_NEW_DEAL` (1929–1945)
**Theme:** The Great Depression reshapes the relationship between state and citizen. FDR's Social Security Act nearly includes national health insurance — then drops it to save the pension program. The hospital industry invents Blue Cross to stabilize revenue. WWII wage freezes accidentally create the employer-insurance norm.

**Key Patches to Generate:**
| Patch ID | Event | Metrics Impact |
|----------|-------|----------------|
| `P_SOCIAL_SEC_NO_HEALTH` | Health excluded from Social Security Act (1935) | federal_power −10, debt +15 |
| `P_BLUECROSS_BIRTH` | Blue Cross hospital pre-payment plans (1929–1939) | market_cap +15, social_cohesion +5 |
| `P_WAGE_FREEZE_TAX` | WWII wage freeze + IRS tax exclusion for benefits (1942–1943) | market_cap +20, debt +20 |

**Catalyst Event:** Blue Cross founding (1929) → unlock `WIDGET_INSURANCE_COVERAGE` chart

**Dilemmas:**
1. Should health insurance be included in the Social Security Act? (historical: NO — FDR drops it)
2. Should employer health benefits be tax-deductible? (historical: IRS rules YES by accident — no legislative vote)

**Characters in this era:**
- `C_PATENT_DOC` evolves → "AMA Lobbyist, Anti-Compulsory-Insurance"
- `C_LABOR_LEADER` evolves → "CIO Union Negotiator, Collective Bargaining for Benefits"
- New: `C_BLUECROSS_EXEC` — Hospital administrator inventing prepaid plans
- New: `C_FDR_ADVISOR` — Iowan policy wonk arguing for and then against universal care

---

### Era 4 — `E_GREAT_SOCIETY` (1960–1968)
**Theme:** JFK is assassinated. LBJ weaponizes grief and his Senate mastery to pass Medicare and Medicaid in 1965 — the first universal public insurance programs. The AMA fights with "Operation Coffee Cup." Barry Goldwater calls it socialism. It passes anyway, but with a structural compromise that will haunt the system forever.

**Key Patches to Generate:**
| Patch ID | Event | Metrics Impact |
|----------|-------|----------------|
| `P_MEDICARE_MEDICAID` | Medicare/Medicaid enacted (1965) | federal_power +25, social_cohesion +20, market_cap −10, debt +25 |
| `P_FEE_FOR_SERVICE` | Medicare pays "usual, customary, reasonable" fees — no cost controls | market_cap +20, debt +30 |
| `P_DUAL_SYSTEM` | Two-tier system locked in: public (elderly/poor) + private (workers) | social_cohesion −15, debt +15 |

**Catalyst Event:** LBJ signs Medicare into law (July 30, 1965) — Harry Truman receives the first Medicare card at age 81

**Dilemmas:**
1. Should Medicare include price controls on physician fees? (historical: NO — AMA demanded fee-for-service)
2. Should Medicaid be federal or state-administered? (historical: STATE — creating 50 different systems)
3. Should Medicare cover prescription drugs? (historical: NO — drugs excluded until 2003)

---

### Era 5 — `E_MANAGED_CARE` (1973–1993)
**Theme:** Healthcare costs explode. Nixon invents the HMO as a market solution. Corporations take over hospital chains. Reagan deregulates. The AIDS crisis exposes catastrophic gaps in coverage. Hillary Clinton's 1993 Health Security Act — the most ambitious reform attempt since 1917 — is killed by the "Harry and Louise" ads.

**Key Patches to Generate:**
| Patch ID | Event | Metrics Impact |
|----------|-------|----------------|
| `P_HMO_ACT` | HMO Act 1973 — managed care spreads | market_cap +15, debt +10 |
| `P_HOSPITAL_CORP` | For-profit hospital chains (HCA, 1968–1980s) | market_cap +20, social_cohesion −15 |
| `P_CLINTONCARE_FAIL` | Clinton Health Security Act defeated (1994) | federal_power −20, debt +20 |
| `P_ERISA_PREEMPTION` | ERISA preempts state insurance regulation (1974) | market_cap +10, federal_power −5 |

**Catalyst Events:**
1. AIDS epidemic identified (1981) → unlock `WIDGET_UNINSURED_RATE` chart
2. Clinton Health Security Act introduced (1993) → unlock `WIDGET_HEALTHCARE_GDP_SHARE`

---

### Era 6 — `E_ACA_ERA` (2009–2020)
**Theme:** Obama passes the Affordable Care Act — the largest healthcare reform since Medicare. It is built on a Heritage Foundation/Republican framework (individual mandate, insurance exchanges) to win centrist votes, but Republicans call it socialism anyway. The mandate is gutted in 2017. COVID-19 stress-tests the entire system.

**Key Patches to Generate:**
| Patch ID | Event | Metrics Impact |
|----------|-------|----------------|
| `P_ACA_PASSED` | ACA enacted (2010) | social_cohesion +15, market_cap −5, federal_power +20, debt +15 |
| `P_MANDATE_GUTTED` | Individual mandate zeroed out by Tax Cuts Act (2017) | social_cohesion −10, market_cap +10, debt +10 |
| `P_MEDICAID_GAP` | SCOTUS makes Medicaid expansion optional → 2M in coverage gap | social_cohesion −12, debt +8 |
| `P_COVID_EXPOSED` | COVID-19 exposes structural fragility (2020) | all metrics stressed |

---

## 3. Character Arc Across All 6 Eras

Each of the 3 existing characters needs 4 more `evolution_history` entries (one per era):

### `C_PATENT_DOC` (The Medicine Man → AMA → Pharma)
| Era | Name | Vibe | Structural Tell |
|-----|------|------|-----------------|
| E_GILDED | Dr. Elias Ward, Patent Medicine Magnate | Huckster | No licensing |
| E_PROGRESSIVE | Dr. E. Ward, AMA Standards Committee | Gatekeeper | Flexner monopoly |
| E_NEW_DEAL | AMA President, Anti-New-Deal | Reactionary | Opposes Social Security health |
| E_GREAT_SOCIETY | AMA Lobbyist, "Operation Coffee Cup" | Propagandist | Fights Medicare |
| E_MANAGED_CARE | PhRMA VP, Drug Pricing Strategist | Rent-seeker | Patent extensions |
| E_ACA_ERA | Health Insurance CEO | Market Defender | Opposes public option |

### `C_LABOR_LEADER` (Labor → Union → Think Tank)
| Era | Transformation | Key Tension |
|-----|---------------|-------------|
| E_GILDED | Knights of Labor organizer | Wages > benefits |
| E_PROGRESSIVE | AALL reformer | Pushes NHI, loses |
| E_NEW_DEAL | CIO collective bargainer | Wins benefits instead of NHI |
| E_GREAT_SOCIETY | AFL-CIO lobbyist | Supports Medicare |
| E_MANAGED_CARE | Union negotiator losing leverage | Benefits erode as unions weaken |
| E_ACA_ERA | Progressive think-tank fellow | Argues for public option |

### `C_RAILROAD_CORP` (Railroad → Industry → Finance)
| Era | Entity | Role |
|-----|--------|------|
| E_GILDED | Transcontinental Rail Syndicate | Creates employer-tied insurance |
| E_PROGRESSIVE | National Manufacturers Association | Kills NHI |
| E_NEW_DEAL | U.S. Chamber of Commerce | Opposes Social Security health |
| E_GREAT_SOCIETY | Hospital Corporation of America | For-profit hospital model |
| E_MANAGED_CARE | HCA, Columbia Hospital Corp | Consolidation, cost-cutting |
| E_ACA_ERA | Private Equity Healthcare Fund | Surprise billing, price opacity |

---

## 4. Patch Dependency Graph

This is the core mechanic. Implement as a DAG in `src/data/patchDependencies.ts`:

```typescript
export const PATCH_DEPENDENCIES: Record<string, {
  requires?: string[];       // patches that must exist for this deduction to be "correct"
  enables?: string[];        // patches this one makes historically possible
  blocks?: string[];         // patches that cannot co-exist with this one
  label: string;
  era: string;
}> = {
  P_EMPLOYER_TIE: {
    enables: ['P_WAGE_FREEZE_TAX', 'P_ERISA_PREEMPTION', 'P_CLINTONCARE_FAIL'],
    label: 'Employment-Tied Healthcare (1887)',
    era: 'E_GILDED',
  },
  P_NHI_DEFEAT: {
    requires: ['P_EMPLOYER_TIE', 'P_FLEXNER_MONOPOLY'],
    enables: ['P_SOCIAL_SEC_NO_HEALTH', 'P_CLINTONCARE_FAIL'],
    label: 'NHI Defeat (1917)',
    era: 'E_PROGRESSIVE',
  },
  P_WAGE_FREEZE_TAX: {
    requires: ['P_EMPLOYER_TIE'],
    enables: ['P_DUAL_SYSTEM', 'P_ERISA_PREEMPTION'],
    label: 'WWII Tax Exclusion (1942)',
    era: 'E_NEW_DEAL',
  },
  P_FEE_FOR_SERVICE: {
    requires: ['P_MEDICARE_MEDICAID'],
    enables: ['P_HOSPITAL_CORP', 'P_HMO_ACT'],
    label: 'Fee-for-Service Medicare (1965)',
    era: 'E_GREAT_SOCIETY',
  },
  // ... etc
};
```

This graph should be rendered as a visual "Patch Chain" diagram in the Dashboard (using SVG or a simple node layout).

---

## 5. Glossary Expansion

Add glossary terms for each new era. Priority terms:

| Term | Era Introduced |
|------|----------------|
| `fee_for_service` | E_GREAT_SOCIETY |
| `managed_care` | E_MANAGED_CARE |
| `individual_mandate` | E_ACA_ERA |
| `adverse_selection` | E_MANAGED_CARE |
| `moral_hazard` | E_MANAGED_CARE |
| `single_payer` | E_ACA_ERA |
| `ERISA_preemption` | E_MANAGED_CARE |
| `Medicare_Part_D` | E_ACA_ERA |
| `surprise_billing` | E_ACA_ERA |

---

## 6. Dashboard Widget Expansion

Each era should unlock at least one new widget. Full widget roadmap:

| Widget ID | Chart Type | Unlocked By | Data Series |
|-----------|------------|-------------|-------------|
| `WIDGET_MED_SCHOOLS` | Line | Flexner catalyst | Schools open vs accredited |
| `WIDGET_INSURANCE_COVERAGE` | Area | Blue Cross catalyst | % population insured |
| `WIDGET_HEALTHCARE_GDP` | Line | Clinton catalyst | Healthcare % of GDP (US vs OECD) |
| `WIDGET_UNINSURED_RATE` | Bar | AIDS catalyst | Uninsured rate by income bracket |
| `WIDGET_COST_PER_CAPITA` | Line | HMO Act | Out-of-pocket costs per person |
| `WIDGET_PATCH_CHAIN` | DAG/SVG | Unlocked Era 2+ | Visual causal chain of all patches |
| `WIDGET_PHARMA_SPENDING` | Bar | E_MANAGED_CARE | R&D vs marketing vs profit splits |

---

## 7. State Political Geography — All Eras

The `state_political_geography` map needs to be updated per era with:
- Changed political control (DEM/REP/MIX) reflecting actual election results
- Updated `fill_color_hex` reflecting partisan shifts
- New `active_local_regulations` reflecting state-level divergence

**Priority states to track** (they show the most policy variance across eras):
`CA`, `NY`, `TX`, `MA`, `FL`, `IL`, `OH`, `PA`, `GA`, `TN`, `WI`, `MN`

Source for political control data: MIT Election Data Science Lab

---

## 8. Implementation Priority Order (updated 2026-05-19)

**Pre-condition met:** Historical research complete. `docs/vault/` and `docs/HISTORICAL_RESEARCH.md` contain all content needed for eras 3–6. `docs/data-examples/` contains structural JSON skeletons for all 4 eras. Game engine is 100% complete — no blocking code work remains.

**Next step is data authoring only.**

```
Priority 1 — Data: Create src/data/characters.ts
  - Extract character registry from gameData.ts
  - Add evolution_history entries for E_NEW_DEAL through E_ACA_ERA for all 3 chars
  - Source content: docs/HISTORICAL_RESEARCH.md (Character Behavior sections per era)
  - Constraint: Era N deduction answers must only reference patches from Era N-1 or earlier

Priority 2 — Data: Create src/data/eras/e_new_deal.ts
  - Source: docs/data-examples/e_new_deal.example.json + docs/vault/eras/era3_new_deal.md
  - 3 dilemmas: D3.1 Social Security, D3.2 Tax Exclusion, D3.3 Blue Cross founding
  - Patches: P_SOCIAL_SEC_NO_HEALTH, P_BLUECROSS_BIRTH, P_WAGE_FREEZE_TAX
  - Catalyst: Blue Cross founding (1929) → unlocks WIDGET_INSURANCE_COVERAGE
  - State geo: Add TX (Baylor/Blue Cross origin), IL, OH, PA for New Deal political map

Priority 3 — Data: Create src/data/eras/e_great_society.ts
  - Source: docs/data-examples/e_great_society.example.json + docs/vault/eras/era4_great_society.md
  - 3 dilemmas: D4.1 FFS price controls, D4.2 Federal vs State Medicaid, D4.3 Drug coverage
  - Patches: P_MEDICARE_MEDICAID, P_FEE_FOR_SERVICE, P_DUAL_SYSTEM
  - Catalyst: LBJ signs Medicare (July 30 1965) — Harry Truman receives Card #1

Priority 4 — Data: Create src/data/eras/e_managed_care.ts
  - Source: docs/data-examples/e_managed_care.example.json + docs/vault/eras/era5_managed_care.md
  - Dilemmas: D5.1 HMO for-profit/non-profit, D5.2 ERISA preemption, D5.3 Clintoncare
  - Patches: P_HMO_ACT, P_ERISA_PREEMPTION, P_HOSPITAL_CORP, P_CLINTONCARE_FAIL
  - Catalyst: AIDS epidemic (1981) → unlocks WIDGET_UNINSURED_RATE

Priority 5 — Data: Create src/data/eras/e_aca_era.ts
  - Source: docs/data-examples/e_aca_era.example.json + docs/vault/eras/era6_aca_era.md
  - Dilemmas: D6.1 Public option, D6.2 Medicaid mandatory/optional, D6.3 Mandate enforcement
  - Patches: P_ACA_PASSED, P_MEDICAID_GAP, P_MANDATE_GUTTED, P_COVID_EXPOSED

Priority 6 — Data: Create src/data/index.ts assembler
  - Import all per-era files + characters + gameData stubs
  - Expand eraOrder to all 6 eras

Priority 7 — Data: Create src/data/patches.ts (PATCH_DEPENDENCIES DAG)
  - Full graph available in docs/vault/patches/patch_index.md
  - Render as visual in Dashboard (SVG DAG)

Priority 8 — Plan B: Statistical data
  - Do NOT start until Priority 6 complete (patch graph must be locked)
  - Source guide: PLAN_B_STATISTICAL_RESEARCH.md
  - Output: src/data/stats/ TypeScript arrays

Priority 9 — Glossary expansion
  - New terms: fee_for_service, managed_care, individual_mandate, adverse_selection,
    moral_hazard, single_payer, ERISA_preemption, Medicare_Part_D, surprise_billing

Priority 10 — State political geography (50 states per era)
  - Currently only 5–6 states per era. Low priority — game plays without full map.
```

---

## 9. File Structure for Expanded Data

Break `gameData.ts` into per-era files to keep individual files manageable:

```
src/data/
  index.ts              ← assembles GAME_DATA from all imports
  characters.ts         ← full character registry (all 6 eras)
  eras/
    e_gilded.ts
    e_progressive.ts
    e_new_deal.ts        ← next to implement
    e_great_society.ts
    e_managed_care.ts
    e_aca_era.ts
  patches.ts            ← PATCH_DEPENDENCIES DAG
  glossary.ts           ← all clickable terms
```

---

*This plan covers the complete data structure. For the actual statistical values to populate charts, see Plan B — Statistical Data Research.*

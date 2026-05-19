# Plan A — Data Structure Implementation Plan
## Patchwork Kingdom: Extending the Game Schema Across All Eras

---

## 1. Current State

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

## 8. Implementation Priority Order

```
1. Add E_NEW_DEAL era data (highest historical density)
2. Add PATCH_DEPENDENCIES graph + render in Dashboard
3. Extend character evolution_history for all 3 chars through E_NEW_DEAL
4. Add WIDGET_INSURANCE_COVERAGE with real data
5. Add E_GREAT_SOCIETY era data
6. Add E_MANAGED_CARE era data (includes AIDS/HIV catalyst)
7. Add E_ACA_ERA era data
8. Complete character evolution_history for all 6 eras
9. Fill all state_political_geography entries (50 states per era)
10. Add remaining glossary terms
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

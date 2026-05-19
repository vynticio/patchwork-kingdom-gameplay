# Patch Index — All Eras
## Structural Residue of Historical Decisions

This index maps all patches across all eras. Each patch is: a structural consequence that persists, interacts with future patches, and is nameable.

---

## Complete Patch Registry

### Era 1 — E_GILDED (Already Implemented)

| Patch ID | Name | Year | What It Created |
|----------|------|------|----------------|
| `P_VAX_MANDATE` | Compulsory Vaccination Precedent | 1882 | Government can mandate public health measures — legal precedent |
| `P_EMPLOYER_TIE` | Employment-Tied Healthcare Template | 1887 | Railroad company doctors → employer as health provider template |
| `P_PATENT_MED_VOID` | Patent Medicine Regulatory Void | 1891 | No federal regulation of medical claims → FDA eventually needed |

---

### Era 2 — E_PROGRESSIVE (Already Implemented)

| Patch ID | Name | Year | What It Created |
|----------|------|------|----------------|
| `P_FLEXNER_MONOPOLY` | AMA Licensing Monopoly | 1912 | Physician supply restriction; racial/gender exclusion; AMA as gatekeeper |
| `P_NHI_DEFEAT` | National Health Insurance Defeat | 1917 | First of seven NHI defeats; AMA framing of universal care as "socialized medicine" established |

---

### Era 3 — E_NEW_DEAL (To Be Implemented)

| Patch ID | Name | Year | What It Created |
|----------|------|------|----------------|
| `P_BLUECROSS_BIRTH` | Blue Cross Hospital Pre-Payment | 1929–1939 | Private hospital insurance as industry standard; structured for hospital revenue, not patient value |
| `P_SOCIAL_SEC_NO_HEALTH` | Health Excluded from Social Security | 1935 | Every subsequent reform must patch around existing employer-based system; universal floor never established |
| `P_WAGE_FREEZE_TAX` | WWII Tax Exclusion for Employer Benefits | 1942–1954 | 9%→63% employer insurance in 11 years; permanent regressive subsidy; employer as de facto insurer |

---

### Era 4 — E_GREAT_SOCIETY (To Be Implemented)

| Patch ID | Name | Year | What It Created |
|----------|------|------|----------------|
| `P_MEDICARE_MEDICAID` | Medicare and Medicaid Enacted | 1965 | First universal public coverage — but only elderly/poor; three-tier system |
| `P_FEE_FOR_SERVICE` | UCR Fee System | 1965 | Open-ended cost commitment; no price controls; baseline that can only go up |
| `P_DUAL_SYSTEM` | Two-Tier System Lock-In | 1965 | Public (elderly/poor) + private (workers) + gap (everyone else); 50-state Medicaid variation |

---

### Era 5 — E_MANAGED_CARE (To Be Implemented)

| Patch ID | Name | Year | What It Created |
|----------|------|------|----------------|
| `P_HMO_ACT` | HMO Act — Managed Care | 1973 | Market cost-control mechanism; for-profit HMO growth; 1990s managed care backlash |
| `P_ERISA_PREEMPTION` | ERISA State Preemption | 1974 | Large employers exempt from state benefit mandates; 65% of workers in unregulated plans |
| `P_HOSPITAL_CORP` | For-Profit Hospital Chains | 1968–1994 | Hospitals as investor-owned businesses; corporate fraud; community care cuts |
| `P_CLINTONCARE_FAIL` | Clintoncare Defeat | 1994 | "Reform is impossible" as Washington consensus; 15-year reform freeze; insurance industry learns to capture reform |

---

### Era 6 — E_ACA_ERA (To Be Implemented)

| Patch ID | Name | Year | What It Created |
|----------|------|------|----------------|
| `P_ACA_PASSED` | Affordable Care Act | 2010 | Largest coverage expansion since Medicare; but built on private market framework; 20M newly insured |
| `P_MEDICAID_GAP` | Optional Medicaid Expansion (SCOTUS) | 2012 | 2M in coverage gap; state-by-state eligibility; descendant of `P_DUAL_SYSTEM` (1965) |
| `P_MANDATE_GUTTED` | Individual Mandate Zeroed | 2017 | Adverse selection risk restored; ACA survived but weakened |
| `P_COVID_EXPOSED` | COVID-19 System Stress Test | 2020 | Employment-coverage link = public health crisis; 5.4M lost coverage in April 2020 |

---

## Patch Dependency Graph (Key Relationships)

```
P_EMPLOYER_TIE (1887)
    → enables → P_WAGE_FREEZE_TAX (1942)
    → enables → P_ERISA_PREEMPTION (1974)
    → enables → P_CLINTONCARE_FAIL (1994)

P_NHI_DEFEAT (1917)
    → requires → P_EMPLOYER_TIE + P_FLEXNER_MONOPOLY
    → enables → P_SOCIAL_SEC_NO_HEALTH (1935)
    → enables → P_CLINTONCARE_FAIL (1994)

P_WAGE_FREEZE_TAX (1942)
    → requires → P_EMPLOYER_TIE
    → enables → P_DUAL_SYSTEM (1965)
    → enables → P_ERISA_PREEMPTION (1974)

P_MEDICARE_MEDICAID (1965)
    → enables → P_FEE_FOR_SERVICE (immediate)
    → enables → P_HOSPITAL_CORP (5-year delay)
    → enables → P_MEDICAID_GAP (47-year delay! via SCOTUS 2012)

P_FEE_FOR_SERVICE (1965)
    → requires → P_MEDICARE_MEDICAID
    → enables → P_HOSPITAL_CORP
    → enables → P_HMO_ACT (as response)

P_DUAL_SYSTEM (1965)
    → requires → P_WAGE_FREEZE_TAX + P_SOCIAL_SEC_NO_HEALTH
    → enables → P_MEDICAID_GAP (2012)
    → enables → P_COVID_EXPOSED (2020)

P_CLINTONCARE_FAIL (1994)
    → requires → P_EMPLOYER_TIE + P_NHI_DEFEAT + P_SOCIAL_SEC_NO_HEALTH
    → enables → P_ACA_PASSED (as next attempt, 15 years later)
```

---

## Time-Lag Highlights for Game Design

| Patch Created | Primary Effect Delayed Until | Delay |
|---------------|------------------------------|-------|
| P_DUAL_SYSTEM (1965) | P_MEDICAID_GAP (2012) | 47 years |
| P_FEE_FOR_SERVICE (1965) | P_CLINTONCARE_FAIL (cost crisis enables 1993 reform push) | 28 years |
| P_WAGE_FREEZE_TAX (1942) | P_COVID_EXPOSED (employment-coverage link kills) | 78 years |
| P_NHI_DEFEAT (1917) | P_CLINTONCARE_FAIL (all reform attempts share this root) | 77 years |

**Game design principle:** The longest time lags are the most important structural lessons. Players who see a patch created in Era 2 without understanding its connection to an event in Era 6 will fail to predict the outcome — which is exactly the educational event the framework seeks.

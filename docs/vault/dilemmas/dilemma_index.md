# Dilemma Index — All Eras
## Contested Historical Decision Points

Each dilemma below was a real historical fork — where multiple options were seriously advocated and the outcome was not predetermined. The losing option was not obviously wrong at the time.

---

## E_NEW_DEAL Dilemmas

### D3.1 — Should Health Insurance Be Included in the Social Security Act? (1935)
**Historical resolution:** NO

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — Exclude health (historical winner) | FDR, Edwin Witte (CES exec. director), legislative leadership (Pat Harrison) | Save the pension bill; the "including health will sink everything" warning was Witte's and the leadership's — not Morgenthau's (his 1935 concern was pension financing and farm/domestic exclusion) |
| B — Include health (historical loser) | Wagner, Sydenstricker, Falk | This is the only window in a generation; if we don't do it now, the AMA will capture the system |

**What B got right:** The AMA did capture the next 30 years. The window did not reopen.
**What A got right:** Adding health *would* likely have killed Social Security entirely. FDR's political calculation was correct.
**Patch created:** `P_SOCIAL_SEC_NO_HEALTH`

---

### D3.2 — Should Employer Health Benefits Be Tax-Exempt? (1942–1954)
**Historical resolution:** YES (by accident, then by inertia)

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — Exempt (historical) | Nobody explicitly — IRS ruling + Congressional inertia | No one consciously chose this; it accumulated through wage freeze exemption → IRS ruling → 1954 codification |
| B — Tax as income (historical counterfactual) | Nobody seriously argued this until much later | Workers should choose their own coverage; the employer-insurance link creates dependency |

**Design note:** This dilemma requires special framing — the "decision" was never consciously made. Players may be surprised that one of the most consequential structural decisions in US healthcare was never voted on.
**Patch created:** `P_WAGE_FREEZE_TAX`

---

## E_GREAT_SOCIETY Dilemmas

### D4.1 — Should Medicare Include Price Controls on Physician Fees? (1965)
**Historical resolution:** NO — "usual, customary, reasonable"

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — No price controls (historical winner) | AMA, Russell Long, conservative Democrats | If we set fee schedules, physicians won't participate; better expensive coverage than no coverage |
| B — Price controls / fee schedules (historical loser) | Wilbur Cohen (HEW), progressive Democrats | Medicare without cost controls creates unlimited federal liability; the British NHS uses fee schedules; we will regret this |

**What A got right:** Physician participation was not guaranteed; the AMA's threat had leverage.
**What B got right:** Costs reached 300% of projections within 5 years. Every cost control fight since 1965 has been a rearguard action.
**Patch created:** `P_FEE_FOR_SERVICE`

---

### D4.2 — Federal or State Control of Medicaid? (1965)
**Historical resolution:** STATE

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — State administration (historical winner) | Southern Democrats, fiscal conservatives | States know their populations; federal uniformity misses local context |
| B — Federal administration (historical loser) | Labor, civil rights groups, Northern Democrats | Leaving Medicaid to states means Southern states will exclude Black Americans by design |

**What B got right:** Mississippi set eligibility so narrowly that most poor Black Mississippians were excluded. State-level Medicaid has been the primary mechanism of racialized healthcare exclusion.
**Patch created:** `P_DUAL_SYSTEM` (contributes)

---

### D4.3 — Should Medicare Cover Prescription Drugs? (1965)
**Historical resolution:** NO

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — Exclude drugs (historical winner) | PhRMA precursors, fiscal conservatives | Drugs are relatively cheap; this is a fight for another day |
| B — Include drugs (historical loser) | Progressive Democrats | Drug coverage is fundamental to healthcare; excluding it creates a 38-year gap |

**The 38-year gap:** Medicare Part D wasn't added until 2003 — under a Republican president, written by the pharmaceutical industry, with a prohibition on government price negotiation.

---

## E_MANAGED_CARE Dilemmas

### D5.1 — Should the HMO Act Prioritize Non-Profit or For-Profit HMOs? (1973)
**Historical resolution:** For-profit allowed and eventually dominant

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — For-profit allowed (historical winner) | Nixon administration, business groups | Competition drives efficiency; investor capital scales faster |
| B — Non-profit only (historical loser) | Kennedy, consumer groups | Kaiser's 30-year non-profit track record shows the model works; for-profit HMOs will deny care to maximize profit |

**What B got right:** The managed care backlash of the 1990s was specifically about for-profit insurers' care denial practices. "HMO" became a pejorative.

---

### D5.2 — Should the Clinton Plan Pass? (1993–1994)
**Historical resolution:** NO

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — Pass Health Security Act (historical loser) | Clinton administration, AFL-CIO, most liberal Democrats | Universal coverage; private insurance preserved; managed competition framework |
| B — Defeat it (historical winner) | HIAA ($20M ads), NFIB, Republican Party, conservative Democrats | Government takeover; bureaucracy; too expensive; will destroy choice |

**What was not said publicly by B:** If the Health Security Act passes, private insurance will be regulated as a public utility. The fight was existential to the insurance industry.
**What B didn't predict:** Defeating Clintoncare didn't stop healthcare cost growth; by 2009 the same cost crisis drove the ACA.
**Patch created:** `P_CLINTONCARE_FAIL`

---

## E_ACA_ERA Dilemmas

### D6.1 — Should the ACA Include a Public Option? (2009)
**Historical resolution:** NO

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — Public option included (historical loser) | Progressive Democrats, Sanders, Rockefeller | Government plan provides price competition; creates glide path to single payer |
| B — Private exchanges only (historical winner) | Insurance industry, conservative Democrats (Nelson, Lieberman) | Public option will crowd out private insurance; creates unfair competition |

**AHIP's strategy:** Accepted the individual mandate (guaranteed customers) in exchange for no public option (no competition). The deal was made before the bill was written.

---

### D6.2 — Should Medicaid Expansion Be Mandatory? (2012 SCOTUS)
**Historical resolution:** Optional (SCOTUS ruling)

| Option | Advocates | Core Argument |
|--------|-----------|---------------|
| A — Mandatory (Congress's intent) | Obama administration, 36 states | Federal government provides the funding; states should accept the expansion |
| B — Optional (SCOTUS ruling) | 26 plaintiff states led by Texas | Conditioning existing Medicaid funding on accepting expansion is unconstitutionally coercive |

**Effect:** 14 states refused expansion → 2M in coverage gap with no options.
**Long causal chain:** This outcome was structurally possible only because of `P_DUAL_SYSTEM` (1965) — state control of Medicaid eligibility, locked in at the Great Society, is what made the SCOTUS ruling possible.

---

## Summary Statistics

| Total Dilemmas | Eras Covered | Historical Losers Who Were Structurally Correct |
|---------------|-------------|------------------------------------------------|
| 9 | 4 eras | 7 out of 9 |

**The 7-out-of-9 figure is the game's core educational claim:** The people who were *right* about structural consequences usually *lost* the political contest. The game's purpose is to help players understand why.

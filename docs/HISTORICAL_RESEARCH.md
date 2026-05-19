# Patchwork Kingdom — Historical Research Document
## US Health Insurance: Eras, Dilemmas, Players & Interests
### Research Session: 2026-05-19 | Framework: Five-Layer Model

---

## HOW TO USE THIS DOCUMENT

This document is the source-of-truth knowledge base for populating game content. It is organized by era, following the Five-Layer Model from `instructions.md`. For each era you will find:

1. **Era Character** — the dominant institutional logic
2. **Key Historical Facts** — verified, citable events for dilemma writing
3. **Dilemmas** — contested decision points with real advocates on both sides
4. **Patches Generated** — the structural residue that persists forward
5. **Character Behavior** — how each of the 3 institutional characters behaves in this era
6. **Metric Impacts** — which of the 6 macro-metrics this era moves, and in which direction

After the era sections: a full **Player & Interest Map** that traces institutional actors across all eras.

---

## ALREADY IMPLEMENTED

### Era 1 — E_GILDED (1875–1891)
**Patches Active:** `P_VAX_MANDATE`, `P_EMPLOYER_TIE`, `P_PATENT_MED_VOID`

### Era 2 — E_PROGRESSIVE (1910–1920)
**Patches Active:** `P_FLEXNER_MONOPOLY`, `P_NHI_DEFEAT`

---

## ERA 3 — E_NEW_DEAL (1929–1945)

### Era Character
The Great Depression destroys the mythology of the self-reliant American. The federal government enters social insurance for the first time — but the door to universal health coverage closes in 1935, and an accident of wartime economics installs employer-based insurance so deeply that no subsequent actor can dislodge it.

**Dominant coalition:** New Deal Democrats + organized labor + hospital industry (temporarily aligned)
**Taken-for-granted assumption:** Government can insure wages and retirement, but medicine is a private profession
**Critical event ending this era:** V-J Day 1945 — labor turns from wartime solidarity to postwar collective bargaining, making employer-based insurance a *union* goal, not just a corporate tool

---

### Key Historical Facts

#### The Baylor Plan (1929)
- Justin Ford Kimball, Baylor University Hospital VP, noticed Dallas schoolteachers owed most of the hospital's bad debts
- Offered 1,300 teachers: 21 days of hospital care per year for 50 cents/month ($6/year — roughly one "penny a day")
- By December 1929, 75% of Dallas teachers had enrolled
- **Why it happened:** Hospitals were going bankrupt during the Depression. This was a revenue stabilization mechanism for hospitals, not a public health initiative
- By 1937, the American Hospital Association (AHA) organized a Hospital Service Plan Commission; by 1939 the Blue Cross symbol was adopted for plans meeting its standards
- **Structural insight:** Blue Cross was invented to serve hospital finances, not patient welfare. This is why it was structured as a service benefit (X days of care) rather than a cash indemnity — the hospital received guaranteed revenue

#### Social Security Act (1935) — The Missing Provision
- FDR's Committee on Economic Security drafted proposals that included compulsory health insurance
- The AMA mobilized opposition immediately, calling it a government takeover of medicine
- **Roosevelt's decision:** In September 1935, Secretary Frances Perkins was told Roosevelt "wanted no action in Congress the next year" (election year). Health insurance was dropped entirely
- The final Social Security Act contained only expanded public health services — no health insurance
- **The counterfactual that didn't happen:** The Wagner-Murray-Dingell Bills (1943, 1945, 1947) attempted to revive national health insurance after Social Security. Each was killed by the AMA
- **Why this matters for the game:** Every subsequent healthcare system in the US was built in the shadow of this absence. The patch `P_SOCIAL_SEC_NO_HEALTH` is the negative space that determines what had to be invented instead

#### WWII Wage Freeze & the Accidental Tax Exclusion (1942–1943)
- October 2, 1942: Congress passed the Stabilization Act, authorizing wage freezes to control wartime inflation
- The Act explicitly excluded "insurance and pension benefits in a reasonable amount" from the definition of wages subject to the freeze
- Result: Employers competed for scarce wartime labor by offering health benefits — the only dimension they were allowed to compete on
- 1943: IRS ruled that group health insurance premiums paid by employers were NOT taxable income to employees
- 1954: Congress codified this exclusion permanently (removing wartime limits on the tax-free amount)
- **The numbers:** In 1940, only 9% of Americans had employer-based health insurance. By 1953, 63% did.
- **No one voted for this.** There was no floor debate, no presidential signing ceremony. It happened through an IRS ruling exempting benefits from a wage freeze — and then became permanent when Congress was too afraid to tax benefits
- **Structural consequence:** The tax exclusion is worth more to high-income workers than low-income ones (because of marginal tax rates). This inverts social insurance logic — the biggest subsidy flows to people who need it least

---

### Dilemmas for E_NEW_DEAL

#### Dilemma 3.1 — Should Health Insurance Be Included in the Social Security Act?
**Historical resolution:** NO — FDR drops it to protect pension and unemployment provisions

**Option A (Historical):** Exclude health from Social Security — protect the bill's passage
- Advocates: FDR himself; Treasury Secretary Henry Morgenthau (feared cost); Sen. Pat Harrison (MS)
- Logic: The AMA's opposition will sink the entire bill. Unemployment insurance and old-age pensions are achievable; health is a fight for another day
- What actually happened: The "another day" never came for 30 years

**Option B (Historical Loser):** Include compulsory health insurance in Social Security
- Advocates: Dr. Edgar Sydenstricker (Public Health Service), Isidore Falk (Social Security Board), Sen. Robert Wagner (NY)
- Logic: This is the only moment in a generation when the political window is open. The Depression has delegitimized private markets. If we don't do it now, the AMA will capture the system
- What the advocates got right: The AMA would indeed capture the next 30 years
- What they got wrong: FDR's political calculation was correct — adding health would have been enough to kill Social Security entirely

**Patch Generated:** `P_SOCIAL_SEC_NO_HEALTH`
- The absence of universal coverage in 1935 means every subsequent reform must patch around the existing employer-based system rather than replacing it
- Metric impacts: `federal_power` −10, `structural_debt` +15

---

#### Dilemma 3.2 — Should Employer Health Benefits Be Tax-Exempt?
**Historical resolution:** YES — by accident (IRS ruling 1943, codified 1954)

**Option A (Historical):** Tax exemption stands (and becomes permanent)
- "Advocates": No one consciously advocated this — it emerged from wage control exemptions
- Key actor: War Labor Board (1943): ruled health benefits don't count as wages for freeze purposes
- IRS ruling (1943): premiums not taxable income for employees
- Congress (1954): codified into permanent law rather than letting the exemption expire with the war

**Option B (Historical Loser):** Treat health benefits as taxable compensation (never seriously considered)
- What this would have meant: Employer-provided health insurance would be less attractive relative to wages. Workers might prefer cash wages + their own coverage choices. The labor-capital alliance around benefits would not have formed
- **This option was never seriously debated** — it is a genuine counterfactual, not a historical contest
- Note for game design: This dilemma may need special framing — the "decision" was never consciously made

**Patch Generated:** `P_WAGE_FREEZE_TAX`
- An open-ended subsidy for employer-based health insurance, worth more to the wealthy, invisible in the federal budget (tax expenditure rather than spending)
- Metric impacts: `market_cap` +20, `structural_debt` +20, `social_cohesion` −5 (because the subsidy is regressive)

---

### Character Behavior — E_NEW_DEAL

**C_PATENT_DOC → "AMA President, Anti-New-Deal"**
- Name: Dr. Morris Fishbein, AMA Journal editor (real figure, 1924–1949)
- Behavior: Mobilizes AMA against every New Deal health proposal; coins "socialized medicine" as the rhetorical weapon of the era; charges AMA members $25 each to fund anti-reform lobbying
- Structural tell: Flexner monopoly (`P_FLEXNER_MONOPOLY`) is now complete — the AMA controls licensing, and physicians have professional income to protect. The character is no longer a huckster (E_GILDED) but a guild master defending professional rents

**C_LABOR_LEADER → "CIO Collective Bargainer"**
- Name: Walter Reuther (UAW), Philip Murray (CIO steelworkers)
- Behavior: Initially supports Wagner-Murray-Dingell universal health bills (1943–1947). After each failure, shifts strategy: "If the government won't provide health insurance, we'll bargain for it from employers"
- Pivotal moment: 1948 NLRB ruling that employers must bargain over health benefits — labor achieves through collective bargaining what it couldn't win through legislation
- **Structural tragedy:** By winning employer-based benefits, labor becomes a *defender* of the employer-based system. Their members now have something to lose from a universal system that might reduce their negotiated benefits. The interest inverts.

**C_RAILROAD_CORP → "U.S. Chamber of Commerce"**
- Name: Eric Johnston, US Chamber of Commerce president
- Behavior: Opposes Social Security health provisions alongside AMA; but *accepts* employer-based benefits as preferable to government insurance — the Chamber discovers it can control benefits better than the government can
- Structural tell: `P_EMPLOYER_TIE` (1887) means large employers already know how to use benefits as a workforce control mechanism

---

## ERA 4 — E_GREAT_SOCIETY (1960–1968)

### Era Character
JFK is assassinated. LBJ weaponizes grief and his extraordinary Senate mastery to pass Medicare and Medicaid in 1965 — the first universal public insurance programs in American history. But the price of AMA acquiescence is no price controls. The structural debt compounds silently.

**Dominant coalition:** LBJ Democrats + AFL-CIO + senior citizen advocates (AARP precursor)
**Taken-for-granted assumption:** Medicare is a retirement benefit, not a step toward universal care
**Critical event ending this era:** Medicare costs 300% of original projections by 1970; fee-for-service inflation becomes impossible to ignore

---

### Key Historical Facts

#### Operation Coffee Cup (1961)
- AMA launched "Operation Coffee Cup" as a covert campaign against Medicare precursor (King-Anderson Bill)
- AMA Women's Auxiliary members were given a record album of Ronald Reagan (then a private citizen) speaking against "socialized medicine"
- Instructions: "Put on the coffee pot, play the record for your friends, then write spontaneous personal letters to your congressmen"
- Reagan's recorded speech: "If you don't do this and if I don't do it, one of these days you and I are going to spend our sunset years telling our children and our children's children what it once was like in America when men were free"
- The campaign generated hundreds of thousands of letters to Congress
- **Historical irony:** Reagan used this anti-Medicare campaign as his political launch pad; 25 years later as president he would try to cut Medicare rather than eliminate it — because it was politically untouchable by then

#### LBJ Signs Medicare (July 30, 1965)
- Landmark compromise: Two-bill structure
  - Medicare (Title XVIII): Federal insurance for everyone over 65 (hospital Part A; physician Part B)
  - Medicaid (Title XIX): Federal-state matching program for the poor (states design their own eligibility rules)
- Harry Truman (age 81) received the first Medicare card at the signing ceremony in Independence, MO
- **At signing, LBJ told Truman:** "It was really Harry Truman of Missouri who planted the seeds of compassion and duty which have today flowered into care for the sick, and serenity for the fearful"
- **Immediate impact:** 19 million elderly Americans enrolled in Medicare's first year (1966)

#### The Fee-for-Service Compromise
- **The price of AMA acceptance:** Medicare would pay physicians their "usual, customary, and reasonable" (UCR) fees — whatever they had already been charging
- No cost controls
- Doctors did not have to accept Medicare fees as payment in full ("take assignment") for any patient
- Result: "With professional self-control the only control, the rate of increase in doctors' fees doubled" (Health Affairs)
- The federal government had just written a blank check to the medical profession, backed by unlimited taxpayer funds
- **This is the core structural debt of this era:** Medicare spending grows 300% beyond projections in the first 5 years

#### The Dual-System Lock-In
- Medicare covers elderly/disabled; Medicaid covers (some of) the poor; employer insurance covers working-age adults
- **What was NOT created:** Any universal coverage for working-age adults without employer benefits
- This three-tier structure creates two structural problems:
  1. Workers who lose jobs lose insurance (no safety net between employment and poverty)
  2. States have incentives to keep Medicaid eligibility narrow (federal matching funds are capped relative to state obligation)

---

### Dilemmas for E_GREAT_SOCIETY

#### Dilemma 4.1 — Should Medicare Include Price Controls on Physician Fees?
**Historical resolution:** NO — AMA demanded fee-for-service as the price of not actively fighting implementation

**Option A (Historical):** No price controls — "usual, customary, reasonable"
- Advocates: AMA (Milford Rouse, AMA President 1965); conservative Democrats (Russell Long, LA)
- Logic: If the government sets fee schedules, this IS socialized medicine. Physicians will refuse to participate and Medicare will be a shell program. Better to have expensive coverage than no coverage
- What happened: Physicians participated enthusiastically (Medicare paid more than private insurance in many cases); costs immediately exceeded projections

**Option B (Historical Loser):** Capitated payments or fee schedules
- Advocates: Wilbur Cohen (HEW), some progressive Democrats
- Logic: The British NHS managed costs through fee schedules. Medicare without cost controls will create massive federal liability with no off switch
- What they got right: Everything. Medicare spending became uncontrollable within 5 years
- What they couldn't overcome: AMA had enough political leverage to make non-participation a credible threat

**Patch Generated:** `P_FEE_FOR_SERVICE`
- Open-ended cost commitment: once set, UCR fees can only go up (physicians set the "customary" baseline)
- Enables: `P_HOSPITAL_CORP` (hospitals discover the same open-ended reimbursement model), `P_HMO_ACT` (Nixon's market response to cost explosion)
- Metric impacts: `market_cap` +20, `structural_debt` +30

---

#### Dilemma 4.2 — Federal or State Control of Medicaid?
**Historical resolution:** STATE — 50 different Medicaid systems

**Option A (Historical):** State-administered Medicaid with federal matching funds
- Advocates: Southern Democrats (explicit reason: to maintain racial eligibility controls); fiscal conservatives (state flexibility)
- Logic: States know their populations. Federal one-size-fits-all will miss local needs
- What actually happened: States set eligibility so narrowly that a working poor family might qualify for nothing. Mississippi (1965) set adult eligibility at income levels that excluded most of its poor

**Option B (Historical Loser):** Fully federal Medicaid (like Medicare)
- Advocates: Labor, civil rights groups, Northern Democrats
- Logic: Civil rights movement has just won. Leaving Medicaid to states means Southern states will exclude Black Americans by design
- What they got right: Medicaid eligibility gaps are heavily racialized through the mid-20th century

**Patch Generated:** `P_DUAL_SYSTEM`
- 50 Medicaid systems = 50 eligibility rules = no national floor of coverage for the poor
- Enables: `P_MEDICAID_GAP` (2012 SCOTUS ruling that Medicaid expansion is optional)
- Metric impacts: `social_cohesion` −15, `structural_debt` +15

---

#### Dilemma 4.3 — Should Medicare Cover Prescription Drugs?
**Historical resolution:** NO — drugs excluded from Medicare in 1965

**Option A (Historical):** Exclude prescription drugs (Part A = hospital; Part B = physician; no Part D)
- Advocates: PhRMA precursors, fiscal conservatives, AMA (opposition to expanded government role)
- Context: Prescription drugs were relatively cheap in 1965; the "drug benefit" didn't seem urgent
- What happened: Drug spending became the fastest-growing component of healthcare costs 20 years later; Medicare Part D wasn't added until 2003

**Option B (Historical Loser):** Include drug coverage from the start
- Advocates: Some liberal Democrats
- The 38-year gap between Medicare's creation (1965) and drug coverage (2003) is itself a structural legacy

**Patch Generated:** (contributes to `P_DUAL_SYSTEM` complexity)
- Drug coverage gap creates market opening for employer supplemental insurance ("Medigap"), deepening the role of private insurers even for Medicare beneficiaries

---

### Character Behavior — E_GREAT_SOCIETY

**C_PATENT_DOC → "AMA Lobbyist, Operation Coffee Cup"**
- Behavior: Organizes covert media campaign; deploys Reagan's voice on record albums; mobilizes physician wives to write "spontaneous" letters to Congress
- After passage: Pivots to protect fee-for-service reimbursement (wins). Gradually accepts Medicare as a structural reality — the AMA's interest shifts from "stop Medicare" to "shape Medicare billing"
- **Structural tell:** AMA wins the fee-for-service concession. The character gets everything it needs even while losing the symbolic fight

**C_LABOR_LEADER → "AFL-CIO Medicare Lobbyist"**
- Name: Andrew Biemiller (AFL-CIO legislative director), Nelson Cruikshank (AFL-CIO social insurance dept)
- Behavior: AFL-CIO is the primary organizational force pushing Medicare through Congress
- **Structural tension:** Labor supports Medicare for the elderly but does not push for universal coverage that would replace their members' negotiated benefits. They have become defenders of a two-tier system
- After passage: Labor celebrates but does not attempt to extend Medicare to all ages — their members already have employer insurance

**C_RAILROAD_CORP → "Hospital Corporation of America (HCA)"**
- Name: Dr. Thomas Frist Sr., Jack Massey (co-founders of HCA, 1968)
- Behavior: Discovers that fee-for-service Medicare reimbursement, combined with no cost controls, creates extraordinary profit potential in hospital management
- 1968: HCA goes public on the New York Stock Exchange — the first investor-owned hospital chain
- Structural tell: `P_FEE_FOR_SERVICE` has created the structural condition for hospital corporatization

---

## ERA 5 — E_MANAGED_CARE (1973–1993)

### Era Character
Healthcare costs explode and the political system tries four different approaches to control them, all failing. Nixon uses markets; Reagan uses deregulation; the AIDS crisis reveals the human cost of coverage gaps; Hillary Clinton attempts the most ambitious reform since 1935 and is defeated by the industry she tried to regulate.

**Dominant coalition:** Shifting. Nixon-era: market solutions + HMOs. Reagan era: deregulation + tax cuts. Late era: gridlock
**Taken-for-granted assumption (early):** Competition will control costs
**Taken-for-granted assumption (late):** No comprehensive reform is politically achievable
**Critical event ending this era:** 1994 midterm elections (GOP wave following Clintoncare defeat) — health reform off the table for 15 years

---

### Key Historical Facts

#### The HMO Act (1973)
- The term "Health Maintenance Organization" was coined by Dr. Paul Ellwood ("Mr. HMO") as he advised Nixon's health team in 1971
- Nixon's recorded conversation with aide John Ehrlichman (1971): Ehrlichman explains that HMOs profit by keeping people healthy and providing "less care" — Nixon responds "that's the right kind of incentive"
- December 29, 1973: Nixon signs the HMO Act
- The Act: required employers with 25+ employees to offer an HMO option if one existed in their area ("dual choice provision"); provided federal grants to start new HMOs; prohibited state restrictions on HMOs
- **Kaiser Permanente paradox:** Kaiser was the model for the Act but the original Act's standards were written so strictly that Kaiser itself didn't qualify as a federally-qualified HMO. Later amendments fixed this
- By 1976: Kaiser Permanente alone reached 3 million members
- **What HMOs were supposed to do:** Align physician incentives with keeping patients healthy (capitated payment) rather than treating illness (fee-for-service)
- **What HMOs actually did:** Created a managed care backlash by the mid-1990s as "bean counter" decisions to deny care became the public face of the industry

#### ERISA (1974) — The Hidden Preemption
- The Employee Retirement Income Security Act of 1974 was primarily a pension protection law (triggered by Studebaker auto company pension collapse)
- But its Section 514 contained a sweeping preemption of state laws: states cannot regulate employer self-funded health plans
- This means: large employers who "self-insure" (pay claims directly) rather than buying insurance are exempt from state insurance regulations
- **Structural consequence:** States cannot require self-insured employer plans to cover specific benefits (mental health, maternity, etc.) — they can only regulate fully-insured plans
- **This is one of the most important patches no one voted for:** ERISA preemption was included to protect pension plans from state interference but accidentally exempted the fastest-growing sector of health coverage from state consumer protection law
- By 2023: ~65% of covered workers are in self-insured plans subject only to ERISA

#### For-Profit Hospital Chains (1968–1985)
- HCA (1968): Hospital Corporation of America, Nashville TN — the first. Goes public 1968
- AMI, NME, Beverly Enterprises follow
- By 1985: For-profit chains own or manage 15% of US hospitals
- The business model: `P_FEE_FOR_SERVICE` reimbursement from Medicare/Medicaid + private insurance creates reliable revenue; corporate management can cut non-revenue-generating services (community health, psychiatric care)
- 1994: Columbia Healthcare and HCA merge to form Columbia/HCA — at its peak the largest private employer in the US, owning 343 hospitals
- 1997: Columbia/HCA fraud investigation — Medicare billing fraud worth $1.7 billion in fines. Rick Scott (later Governor and Senator of Florida) was CEO; he resigned but was not personally charged

#### AIDS Epidemic and Insurance Crisis (1981–)
- June 1981: CDC reports first clusters of pneumocystis pneumonia in otherwise healthy gay men — AIDS is identified
- Within 2 years: insurance companies begin using positive HIV test results to deny coverage; insert "catastrophic illness" exemptions; terminate policies of diagnosed patients
- **The structural exposure:** People with AIDS lost private insurance when they became too sick to work. Medicaid required them to "spend down" all assets to near-zero before qualifying. The coverage gap between employment and poverty was lethal
- Medicare's 24-month waiting period after disability qualification meant people could be dying for 2 years before qualifying
- **Ryan White CARE Act (1990):** Emergency federal funding for AIDS treatment — a patch on a patch on a patch, created specifically because the existing structure provided no pathway for catastrophic illness coverage in working-age adults
- Medicaid became the de facto largest payer for AIDS treatment — not by design but by default

#### Clinton Health Security Act (1993–1994)
- Ira Magaziner and Hillary Clinton led the 500-person task force; the bill was 1,342 pages
- **The bill's architecture:** "Managed competition" — everyone would be in health alliances that purchase insurance from regulated competing plans; employer mandate; individual mandate; global budget caps
- **It was not a government takeover:** It preserved private insurance, private physicians, private hospitals. The Heritage Foundation had proposed a similar framework in 1989.
- **The Harry and Louise Campaign:**
  - Funded by the Health Insurance Association of America (HIAA) — $14-20 million
  - Ran September 1993 through September 1994
  - Ads featured a fictional middle-class couple despairing over bureaucratic healthcare
  - Famous line: "There's got to be a better way" (implying reform = bureaucracy, not reform = access)
- **Additional opposition:**
  - NFIB (small business lobby) — employer mandate kills small businesses
  - Pharmaceutical companies — budget caps mean price controls on drugs
  - Conservative Democrats (Blue Dogs) — too expensive
  - Republican Party — Newt Gingrich made opposition to Clintoncare a cornerstone of the Contract with America
- **Result:** September 26, 1994 — Senate Majority Leader George Mitchell declares the bill dead
- **Structural consequence:** 1994 GOP midterm wave. Health reform disappears from the legislative agenda for 15 years. The defeat emboldened the insurance industry, which would not forget what a near-miss looked like

---

### Dilemmas for E_MANAGED_CARE

#### Dilemma 5.1 — Should the HMO Act Prioritize Non-Profit or For-Profit HMOs?
**Historical resolution:** For-profit allowed and eventually dominant

**Option A (Historical):** For-profit HMOs compete freely with non-profits
- Logic: Competition drives efficiency; investor capital can scale HMOs faster than non-profit models
- What happened: For-profit HMOs squeezed costs by denying care, creating public backlash; the "managed care backlash" of the 1990s

**Option B (Historical Loser):** Only non-profit HMOs qualify for federal support (Kaiser model)
- Advocates: Ted Kennedy (principal Senate sponsor), consumer groups
- Logic: Kaiser's non-profit model had 30 years of evidence; for-profit HMOs have an incentive to maximize denial of care
- What they got right: The managed care backlash was specifically about for-profit insurers' denial practices

**Patch Generated:** `P_HMO_ACT`
- Metric impacts: `market_cap` +15, `structural_debt` +10

---

#### Dilemma 5.2 — Should ERISA Preemption Apply to Self-Insured Health Plans?
**Historical resolution:** YES — by accident

**Option A (Historical):** ERISA preempts state regulation of self-insured plans
- No one explicitly advocated this for health plans — it was the unintended consequence of pension protection legislation
- Result: Large employers self-insure to escape state insurance regulations (mandated benefits, rate controls, provider network requirements)

**Option B (Historical Loser):** States retain authority to regulate all employer health benefits
- Advocates: State insurance commissioners, labor groups (after the implications became clear)
- The advocacy came too late — by the time the health consequences were visible, ERISA was entrenched

**Patch Generated:** `P_ERISA_PREEMPTION`
- This patch is critical: it means that no state can require large employer plans to cover mental health, addiction treatment, preventive care, etc. — creating a patchwork of coverage dependent on employer choice
- Metric impacts: `market_cap` +10, `federal_power` −5, `social_cohesion` −10

---

#### Dilemma 5.3 — Should the Clinton Plan Pass?
**Historical resolution:** NO — defeated by coalition of insurance, business, conservative Democrats, and Republican opposition

**Option A (Historical Loser):** Pass the Health Security Act
- Real advocates: Clinton administration, AFL-CIO, AMA (initially neutral then opposed), AARP (initially supported), most liberal Democrats
- The bill would have: covered all Americans (universal mandate), preserved private insurance (not single-payer), created regional "health alliances" to purchase coverage

**Option B (Historical):** Kill the Health Security Act
- Real advocates: HIAA, NFIB, Republican Party, conservative Democrats, AMA (flipped to oppose in final months)
- Arguments used: Government takeover, will destroy choice, creates new bureaucracy, too expensive
- **What was not said publicly:** Private insurers understood that if the Health Security Act passed, their industry would be regulated as a public utility. The fight was existential.

**Patch Generated:** `P_CLINTONCARE_FAIL`
- The defeat normalizes "comprehensive reform is impossible" as a Washington assumption for 15 years
- Requires: `P_EMPLOYER_TIE`, `P_NHI_DEFEAT`, `P_SOCIAL_SEC_NO_HEALTH` (the whole prior chain made Clintoncare structurally difficult)
- Metric impacts: `federal_power` −20, `structural_debt` +20

---

### Character Behavior — E_MANAGED_CARE

**C_PATENT_DOC → "PhRMA VP, Drug Pricing Strategist"**
- Name: Gerald Mossinghoff (PhRMA president 1980s-1990s)
- Behavior: Pharmaceutical industry separates from AMA. PhRMA now operates independently as the fastest-growing and most profitable sector in healthcare
- Opposes Clinton plan's drug budget caps; funds opposition research
- Key win: Bayh-Dole Act (1980) allows universities to patent federally-funded research — pharmaceutical companies can now license university discoveries at below-market rates and charge market rates to patients

**C_LABOR_LEADER → "Union Negotiator, Losing Leverage"**
- Name: Douglas Fraser (UAW), later Lane Kirkland (AFL-CIO)
- Behavior: Union membership as % of workforce declines from 35% (1954) to 12% (1990). As union leverage declines, the ability to negotiate comprehensive benefits erodes
- Initially supports Clintoncare but cannot deliver enough political support to pass it
- **Structural tragedy completed:** Labor's decision in the New Deal era to win employer benefits instead of universal coverage now means labor has locked itself into employer bargaining — and as employer bargaining power declines, so does coverage

**C_RAILROAD_CORP → "HCA / Columbia Healthcare"**
- Name: Rick Scott (Columbia/HCA CEO 1987–1997)
- Behavior: Pursues aggressive horizontal consolidation of hospitals; buys failing community hospitals, converts them to for-profit, cuts unreimbursed care
- 1997: Federal fraud investigation (Medicare billing). Company pays $1.7B in fines — largest healthcare fraud settlement in history at that time
- After fraud settlement: Rick Scott resigns from HCA, is not personally charged, uses $300M payout to run for Governor of Florida (wins 2010), then Senate (wins 2018)
- **Structural tell:** `P_FEE_FOR_SERVICE` created the incentive; `P_HOSPITAL_CORP` is this character's own patch

---

## ERA 6 — E_ACA_ERA (2009–2020)

### Era Character
Obama passes the Affordable Care Act using the only available template: a Republican market-based framework. Republicans call it socialism and repeal it in 2017 — but only partially. COVID-19 stress-tests every structural weakness.

**Dominant coalition (2009–2010):** Obama Democrats + insurance industry (negotiated deal) + hospital industry (negotiated deal) + AARP; AMA (this time supports)
**Taken-for-granted assumption:** Universal coverage requires private insurance as the delivery mechanism
**Critical event ending this era:** COVID-19 (March 2020) — reveals that 27 million uninsured people face a pandemic with no coverage

---

### Key Historical Facts

#### The ACA's Heritage Foundation Origins
- 1989: Stuart Butler of Heritage Foundation publishes "Assuring Affordable Health Care for All Americans" — proposes individual mandate, insurance exchanges, subsidies for low-income Americans
- 1994: Senate Republicans (John Chafee, RI) propose the "Consumer Choice Health Security Act" as an alternative to Clintoncare — includes individual mandate
- 2006: Mitt Romney signs Massachusetts health reform (RomneyCare) — individual mandate, exchanges, Medicaid expansion. Jonathan Gruber (MIT economist) is the key architect
- **The irony:** The ACA is structurally derived from Republican ideas. Obama adopted the conservative market-based framework precisely to get moderate Republican support — and got zero Republican votes

#### The ACA Negotiations (2009–2010)
- Obama's team struck deals before the bill was written:
  - **Hospitals:** Agreed to $155B in reduced Medicare payments in exchange for more insured patients
  - **PhRMA:** Agreed to $80B in drug discounts in exchange for no government drug price negotiation (Medicare Part D prohibition preserved)
  - **Insurance industry (AHIP):** Initially negotiated but secretly funneled $100M+ through the US Chamber of Commerce to oppose the bill's more progressive elements (public option)
  - **AMA:** Reversed 60 years of opposition; supported ACA in exchange for "doc fix" (Medicare payment rates)
- **What the negotiations produced:** The individual mandate (insurance companies' demand in exchange for accepting anyone with pre-existing conditions); no public option; no government drug price negotiation

#### SCOTUS — NFIB v. Sebelius (2012)
- 26 states sued to strike down the ACA — the most states ever to challenge federal legislation
- Chief Justice Roberts' surprise vote: upheld the individual mandate as a tax (5-4), but struck down the mandatory Medicaid expansion — states could choose whether to participate
- **Effect of optional Medicaid expansion:** 14 states (mostly South) refused to expand Medicaid. An estimated 2 million people fell into the "Medicaid gap" — too poor to qualify for ACA subsidies (which start at 100% FPL) but not poor enough to qualify for their state's Medicaid
- **This gap is a direct descendant of `P_DUAL_SYSTEM` (1965):** State control of Medicaid eligibility, locked in at Great Society, is what makes the gap possible

#### Individual Mandate Zeroed Out (2017)
- December 2017: Tax Cuts and Jobs Act reduces the individual mandate penalty to $0 (effective 2019)
- This was the only piece of ACA "repeal" that passed — 3 full repeal attempts in 2017 failed (including the famous John McCain "thumbs down" vote)
- Effect: Without the mandate, adverse selection dynamics return. Healthy people leave insurance pools; remaining pool is sicker; premiums rise; death spiral risk increases
- In practice: ACA survived. Enrollment actually grew after the mandate was zeroed out, partly because subsidies were increased

#### COVID-19 (2020) — The System Stress Test
- March 2020: US enters COVID lockdowns with 27.5 million uninsured Americans
- Employment-based insurance system: 5.4 million workers lost employer coverage in April-May 2020 as unemployment spiked — the structural link between employment and health insurance became a public health crisis
- Emergency measures: Medicaid continuous enrollment (no one can be removed during public health emergency); COVID treatment costs covered
- **Long-term structural revelation:** The US system creates a coverage cliff tied to employment. Every recession exposes this. COVID was the largest exposure since Medicare's creation

---

### Dilemmas for E_ACA_ERA

#### Dilemma 6.1 — Should the ACA Include a Public Option?
**Historical resolution:** NO — defeated in Senate by coalition including insurance-aligned Democrats

**Option A (Historical Loser):** Include a public option (government-run insurance competing with private plans)
- Advocates: Progressive Democrats (Jay Rockefeller, WV; Sherrod Brown, OH); Sen. Bernie Sanders
- Logic: A public option would provide price competition that private insurers couldn't match, creating a glide path to single payer
- **Why it failed:** Insurance industry spent $100M+ opposing it; conservative Democrats (Ben Nelson, NE; Joe Lieberman, CT) threatened filibuster

**Option B (Historical):** ACA without public option — private exchanges only
- Result: Insurance companies operate within a regulated market but face no public competition
- Irony: AHIP accepted the individual mandate (guaranteed customers) in exchange for no public option (no competition)

**Patch Generated:** contributes to `P_ACA_PASSED` without public option

---

#### Dilemma 6.2 — Should the Individual Mandate Penalty Be Enforceable?
**Historical resolution:** YES (2010) → effectively NO (2017)

**Option A (2010):** Strong individual mandate with real penalty
- **Option B (2017 historical):** Zero out the penalty
- The whipsaw between these two — mandate in 2010, zeroed in 2017 — illustrates how structural decisions made by one coalition can be reversed by the next
- But the ACA survived because the subsidy structure created political constituencies that made full repeal impossible

**Patch Generated:** `P_MANDATE_GUTTED`
- Metric impacts: `social_cohesion` −10, `market_cap` +10

---

#### Dilemma 6.3 — Should Medicaid Expansion Be Mandatory?
**Historical resolution:** SCOTUS makes it optional — states can choose

**Option A (Historical):** Mandatory Medicaid expansion to 138% FPL
- What Congress wrote; what Obama assumed
- SCOTUS 2012 ruled this unconstitutionally coercive: Congress cannot use existing Medicaid funding as leverage to force expansion

**Option B (SCOTUS-imposed):** Optional Medicaid expansion
- 14 states chose not to expand (2013–2020); several later expanded after ballot initiatives forced the issue (Maine, Idaho, Oklahoma, Missouri)
- **Structural effect:** Creates the Medicaid gap — 2M people with incomes 0–100% FPL in non-expansion states have no coverage option
- This is `P_MEDICAID_GAP`

---

### Character Behavior — E_ACA_ERA

**C_PATENT_DOC → "Health Insurance CEO"**
- Name: Angela Braly (WellPoint/Anthem CEO 2007–2012); later Andrew Witty (UnitedHealth)
- Behavior: Insurance industry negotiates with Obama rather than opposing outright (unlike 1993). The deal: accept pre-existing condition rules + individual mandate; in exchange, no public option, no government drug price negotiation
- After ACA passes: Industry consolidates rapidly — 10 companies control 83% of the market by 2020
- **Structural tell:** The character has evolved from defeating reform (1935–1994) to shaping reform in its favor. The industry is now large enough to be indispensable — and to capture the regulatory process

**C_LABOR_LEADER → "Progressive Think-Tank Fellow"**
- Name: Jacob Hacker (Yale political scientist; coined "public option"); Neera Tanden (CAP)
- Behavior: Labor unions are now too weak to deliver electoral outcomes alone. The labor interest in healthcare now expresses itself through policy advocacy in think tanks and progressive media
- Argues for public option; loses the Senate negotiations
- **Structural endpoint:** Labor's journey from E_NEW_DEAL (won employer benefits via bargaining) to E_ACA_ERA (advocates for public systems from outside the bargaining structure) illustrates how the institutional interest hasn't changed (workers need healthcare) but the mechanism has been hollowed out

**C_RAILROAD_CORP → "Private Equity Healthcare Fund"**
- Name: Various — KKR, Blackstone, Apollo (healthcare divisions); Cerberus Capital
- Behavior: Private equity enters healthcare in force — emergency room staffing, physician practice groups, hospice, nursing homes
- Key practice: "Surprise billing" — private equity-owned physician groups practice at in-network hospitals but are themselves out-of-network, billing patients for the difference
- 2020: No Surprises Act banned most surprise billing — but private equity pivots to revenue cycle management and hospital consolidation
- **Structural tell:** `P_FEE_FOR_SERVICE` + `P_HOSPITAL_CORP` + ERISA preemption creates a system where financial engineering is more profitable than patient care

---

## PLAYER & INTEREST MAP

*The five persistent institutional actors whose interests shape every era*

### Actor 1 — The Medical Profession (AMA)
**Structural interest:** Maximize physician income + professional autonomy
**How the interest expresses itself:**

| Era | Name | Action | What They Want |
|-----|------|--------|----------------|
| E_GILDED | No organized AMA power yet | State licensing bills | Guild formation |
| E_PROGRESSIVE | AMA under George Simmons | Kill AALL national insurance bills | No government interference in fees |
| E_NEW_DEAL | Morris Fishbein | Kill Wagner health proposals; coin "socialized medicine" | Protect fee autonomy |
| E_GREAT_SOCIETY | Operation Coffee Cup | Fight Medicare; win fee-for-service | UCR billing — maximize revenue |
| E_MANAGED_CARE | Oppose Clintoncare (late) | Supports market solutions | Reject budget caps |
| E_ACA_ERA | Supports ACA | Accepts ACA for "doc fix" | Medicare payment rates |

**Key insight for game design:** The AMA has opposed every universal coverage proposal, but its real interest is not ideology — it is physician pricing power. When Medicare fee-for-service was offered (1965), the AMA accepted Medicare. When drug price controls threatened PhRMA (2003), the pharmaceutical industry (which has effectively separated from the AMA) blocked them.

---

### Actor 2 — Organized Labor
**Structural interest:** Maximum health coverage for members at minimum wage cost
**Structural tragedy:** Labor won employer benefits instead of universal coverage; now defends the system that limits coverage for non-union workers

| Era | Name | Action | What They Want |
|-----|------|--------|----------------|
| E_PROGRESSIVE | AALL | Push for national health insurance | Universal system (NOT employer-based) |
| E_NEW_DEAL | CIO | Bargain for benefits | Wins benefits; abandons universal goal |
| E_GREAT_SOCIETY | AFL-CIO | Push Medicare | Supports public coverage for non-workers |
| E_MANAGED_CARE | UAW, AFL-CIO | Supports Clintoncare (weakly) | Reform without losing union benefits |
| E_ACA_ERA | Progressive think tanks | Supports public option | Can no longer deliver electoral outcomes |

---

### Actor 3 — Large Employers / Business Coalition
**Structural interest:** Minimize labor costs; avoid mandatory benefits; maintain workforce control
**Structural evolution:** Discovers employer benefits are a workforce control mechanism (Gilded Age) → accepts employer benefits as alternative to government insurance (New Deal) → fights cost controls (Great Society) → consolidates into oligopoly (ACA era)

| Era | Name | Action |
|-----|------|--------|
| E_GILDED | Railroad syndicates | Create company doctor / employer-tied care |
| E_PROGRESSIVE | NAM | Kill AALL; employer benefits are cheaper than universal coverage |
| E_NEW_DEAL | US Chamber | Accept benefits; oppose Social Security health |
| E_GREAT_SOCIETY | HCA (hospital version) | Discover Medicare reimbursement = profit |
| E_MANAGED_CARE | Fortune 500 + NFIB | Fight employer mandate in Clintoncare |
| E_ACA_ERA | Private equity | Extract value from fee-for-service + ERISA preemption |

---

### Actor 4 — The Insurance Industry
**Structural interest:** Maintain private insurance as indispensable intermediary
**Structural evolution:** Invents the product (Blue Cross 1929) → grows with employer market (WWII) → fights every universal reform (1943–1994) → learns to shape reform rather than defeat it (2009)

| Era | Name | Action |
|-----|------|--------|
| E_NEW_DEAL | Blue Cross / Blue Shield | Stabilize hospital revenue; grow market |
| E_GREAT_SOCIETY | Private insurers | Survive Medicare; pivot to employer market |
| E_MANAGED_CARE | HIAA | "Harry and Louise" — defeats Clintoncare |
| E_ACA_ERA | AHIP | Negotiates ACA; kills public option; accepts individual mandate |

**Key insight:** The insurance industry's survival strategy has evolved from blocking reform to capturing reform. The ACA's individual mandate is the insurance industry's greatest legislative victory — a law requiring people to buy their product.

---

### Actor 5 — The Pharmaceutical Industry (PhRMA)
**Structural interest:** Protect patent exclusivity and pricing freedom
**Emerges as independent actor:** Separates from AMA in the 1970s as drug spending becomes a major healthcare cost

| Era | Name | Action |
|-----|------|--------|
| E_NEW_DEAL | No independent pharma lobby yet | |
| E_GREAT_SOCIETY | Drugs excluded from Medicare (1965) | Market left unregulated |
| E_MANAGED_CARE | PhRMA forms (1994) | Opposes drug budget caps in Clintoncare |
| E_ACA_ERA | PhRMA | Negotiates $80B in concessions; blocks price negotiation; wins Part D preservation |

---

## DILEMMA DESIGN PRINCIPLES (derived from research)

Based on the historical record, the following principles should guide dilemma writing:

### 1. The Losing Side Was Not Wrong
In every major dilemma, the losing advocates were correct in their structural predictions:
- 1917 NHI advocates: Correct that AMA would capture the system without universal coverage
- 1935 health inclusion advocates: Correct that the window would not reopen for 30 years
- 1965 fee-for-service opponents: Correct that costs would be uncontrollable
- 1973 non-profit HMO advocates: Correct that for-profit HMOs would create a backlash

This is the game's central educational insight: structural correctness does not determine political outcomes.

### 2. Most Structural Decisions Were Not Consciously Made
The WWII tax exclusion, ERISA preemption of health plans, the federal deficit created by UCR billing — none of these were intended by their architects. They were the unintended structural residue of decisions made for other purposes.

**Game design implication:** Some dilemmas should have options where "no one chose this" is the historical answer — the patch emerged from unintended consequences.

### 3. The Same Interest Wears Different Masks
The AMA that fought Medicare in 1965 is the same structural position as the physicians' lobby that killed national insurance in 1917. The insurance industry that ran "Harry and Louise" in 1993 is the same structural position as the HIAA that spent $100M against the ACA in 2009 — but using a different strategy.

**Game design implication:** Character deduction challenges should require players to identify the underlying interest, not the surface behavior.

### 4. Time Lags Are the Key Structural Mechanism
Medicare was passed in 1965. The fee-for-service structural consequences took 5 years to become visible. The dual-system Medicaid eligibility problem took 47 years to become a Supreme Court case (NFIB v. Sebelius, 2012).

**Game design implication:** The patch graph should show non-obvious time delays. A patch in Era 3 can have its primary effect not in Era 4 but in Era 6.

---

## VERIFIED HISTORICAL FACTS FOR DIALOGUE / EVENT TEXT

*Cinematic facts that work as in-game event text:*

1. **Penny-a-Day (1929):** "Justin Ford Kimball noticed that Dallas teachers owed most of Baylor Hospital's bad debts. So he offered them 21 days of hospital care per year for fifty cents a month — one penny a day. Within weeks, three-quarters of the city's teachers had signed up."

2. **FDR's Decision (1935):** "Frances Perkins asked the President about health insurance. He told her: no action next year. This is an election year. Save the pension. Save the unemployment check. Health is for later. Later never came."

3. **Reagan's Record (1961):** "The AMA pressed a vinyl record into the hands of doctors' wives. On it, a 50-year-old actor named Ronald Reagan warned that if Medicare passed, 'you and I are going to spend our sunset years telling our children and our children's children what it once was like in America when men were free.'"

4. **The First Medicare Card (1965):** "On July 30, 1965, Lyndon Johnson flew to Independence, Missouri. Harry Truman, 81 years old, received the first Medicare card. Twenty-two years earlier, Truman had proposed national health insurance. The AMA had called him a communist. Today, Johnson handed him Card Number 1."

5. **Nixon's Tape (1971):** "John Ehrlichman explained the HMO concept to President Nixon in the Oval Office. 'The HMO,' Ehrlichman said, 'they make more money when people are healthy.' He added: 'They provide less care.' Nixon responded: 'That's the right kind of incentive.'"

6. **Harry and Louise (1993):** "'This plan forces us to buy our insurance through these new mandatory government health alliances,' Louise tells Harry over the kitchen table. 'Run by tens of thousands of new bureaucrats,' Harry replies. The ads cost $20 million. The Clinton health bill cost $900 billion. The ads won."

7. **McCain's Thumbs Down (2017):** "At 1:30 a.m. on July 28, 2017, John McCain walked onto the Senate floor and extended his arm. His thumb pointed down. The 'skinny repeal' of the ACA failed 49-51. Seven years of Republican promises, killed by a gesture."

8. **COVID Uninsured (2020):** "When COVID hit, 27 million Americans had no health insurance. In April 2020 alone, 5.4 million more lost their employer-based coverage as businesses closed. The link between employment and healthcare — forged accidentally in 1942 — became a public health crisis."

---

## SOURCES

### Primary Sources and Key References

- [Baylor Plan History — EBSCO Research](https://www.ebsco.com/research-starters/history/baylor-plan-introduces-prepaid-hospital-care)
- [How Health Insurance Got Its Start — HISTORY](https://www.history.com/articles/health-insurance-baylor-plan)
- [Blue Cross Blue Shield History](https://www.bcbs.com/about-us/blue-cross-history-of-healthcare)
- [Justin Ford Kimball — Texas State Historical Association](https://www.tshaonline.org/handbook/entries/kimball-justin-ford)
- [Social Security History — SSA.gov](https://www.ssa.gov/history/corningchap2.html)
- [Stabilization Act of 1942 — Wikipedia](https://en.wikipedia.org/wiki/Stabilization_Act_of_1942)
- [The Employer-Health Insurance Connection: An Accident of History — The Hill](https://thehill.com/opinion/healthcare/469739-the-employer-health-insurance-connection-an-accident-of-history/)
- [Operation Coffee Cup — Wikipedia](https://en.wikipedia.org/wiki/Operation_Coffee_Cup)
- [Ronald Reagan Speaks Out Against Socialized Medicine — Wikipedia](https://en.wikipedia.org/wiki/Ronald_Reagan_Speaks_Out_Against_Socialized_Medicine)
- [Medicare, Fair Pay, And The AMA — Health Affairs](https://healthaffairs.org/do/10.1377/hblog20150910.050461/full)
- [HMO Act of 1973 — Wikipedia](https://en.wikipedia.org/wiki/Health_Maintenance_Organization_Act_of_1973)
- [Nixon-Ehrlichman HMO Transcript — Wikisource](https://en.wikisource.org/wiki/Transcript_of_taped_conversation_between_President_Richard_Nixon_and_John_D._Ehrlichman_(1971)_that_led_to_the_HMO_act_of_1973:)
- [Clinton Health Care Plan — Wikipedia](https://en.wikipedia.org/wiki/Clinton_health_care_plan_of_1993)
- [Harry and Louise — Wikipedia](https://en.wikipedia.org/wiki/Harry_and_Louise)
- [AIDS and the American Health Polity — PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2690288/)
- [Ryan White CARE Act Overview — NCBI](https://www.ncbi.nlm.nih.gov/books/NBK216136/)
- [ERISA Preemption — Commonwealth Fund](https://www.commonwealthfund.org/publications/issue-briefs/2023/feb/reforming-erisa-help-states-control-health-care-costs)
- [AMA Political History — CEPR/VoxEU](https://cepr.org/voxeu/columns/why-us-doesnt-have-national-health-insurance-political-role-ama)
- [ACA and Heritage Foundation Origins — Health Journalism](https://healthjournalism.org/blog/2017/02/looking-at-the-conservative-heritage-of-some-core-aca-features/)
- [NFIB v. Sebelius — Wikipedia](https://en.wikipedia.org/wiki/National_Federation_of_Independent_Business_v._Sebelius)
- [Insurance Lobby History — ProPublica](https://www.propublica.org/article/insurance-lobby-has-sturdy-bridges-to-democrats)
- [Flexner Report and Racial Exclusion — JSTOR Daily](https://daily.jstor.org/the-1910-report-that-unintentionally-disadvantaged-minority-doctors/)
- [Medicare Part D and PhRMA — KFF Health News](https://kffhealthnews.org/news/article/big-pharma-oppose-drug-pricing-negotiations-history/amp/)
- [Labor's Role in Health Policy — PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2690201/)

### Academic Foundations (Not Web-Searched — From Training Knowledge)
- Paul Starr, *The Social Transformation of American Medicine* (1982) — foundational reference for E_PROGRESSIVE and E_NEW_DEAL
- Theda Skocpol, *Boomerang: Health Care Reform and the Turn Against Government* (1996) — definitive account of Clintoncare failure
- Jacob Hacker, *The Divided Welfare State* (2002) — path dependency in US social policy
- Jonathan Gruber & David Newhouse (2011) — healthcare spending growth analysis

---

*Document version: 1.0 | Research session: 2026-05-19 | Next update: after E_NEW_DEAL implementation complete*

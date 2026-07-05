# Production Audit Fixes Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fix all findings from the 2026-07-05 production-readiness audit: populate the entity graph from the first dilemma onward, correct all critical/moderate factual errors in game content, close the two scoring exploits, activate the inert `is_correct_if_patch_present` mechanic, repair patch-graph prerequisites, and refresh stale docs.

**Architecture:** This is almost entirely a data-layer change (`src/data/`), guarded by a new content-invariant verification script (`scripts/verify-content.ts`) written FIRST so it fails on the known-bad data and passes when fixes land. Two small engine/UI changes (glossary first-attempt scoring, score floor removal). The character system (`characters.ts` deduction_challenge wiring/deletion) is **explicitly out of scope** — its fate is decided after this plan; only two factual *text strings* inside it are corrected.

**Tech Stack:** React 18 + TypeScript 5.3 + Vite 5, `bun` (never npm). Type-check with `bun run build`. Existing invariant script: `bun scripts/verify-entity-graph.ts`.

---

## Global rules for every task

1. **Bilingual invariant:** every changed `en` string MUST get a matching `he` change in the same edit. For long rewrites, translate the new EN text into Hebrew matching the register of the surrounding `he` strings (formal, newspaper-Hebrew, mixed-in English acronyms kept in Latin script). If unsure, keep sentence-by-sentence parity with the EN.
2. **Never touch** `deduction_challenge` structures, `charactersForEra` wiring, or any component rendering characters. Only the two factual strings named in Task 8.
3. Line numbers below are anchors from the audit date — always match on the quoted **text**, not the line number.
4. Commit after every task with the given message. Run `bun run build` before every commit.

---

### Task 1: Content-invariant verification script (the failing test)

**Files:**
- Create: `scripts/verify-content.ts`

This script is the plan's test harness. It must FAIL now (known-bad data) and PASS at the end.

**Step 1: Write the script**

```typescript
// scripts/verify-content.ts
// Content invariants beyond entity-graph parity. Run: bun scripts/verify-content.ts
import { gameData, eraOrder } from '../src/data/gameData'
import { PATCH_DEPENDENCIES, ERA_ORDER_ALL } from '../src/data/patches'

const errors: string[] = []
const eraIndex = (eraId: string) => ERA_ORDER_ALL.indexOf(eraId as (typeof ERA_ORDER_ALL)[number])

for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
  const thisEraIdx = eraIndex(eraId)

  for (const [dilemmaId, dilemma] of Object.entries(era.dilemmas)) {
    // 1. Every dilemma must reveal at least one relationship (entity graph fills from dilemma #1).
    if (!dilemma.revealed_relationships || dilemma.revealed_relationships.length === 0) {
      errors.push(`${eraId}/${dilemmaId}: revealed_relationships is empty`)
    }

    // 2. Every is_correct_if_patch_present must reference an existing patch from an EARLIER era.
    for (const [partyId, ded] of Object.entries(dilemma.party_deductions ?? {})) {
      for (const opt of Object.values(ded.options)) {
        const pid = opt.is_correct_if_patch_present
        if (pid == null) continue
        const patch = PATCH_DEPENDENCIES[pid]
        if (!patch) {
          errors.push(`${eraId}/${dilemmaId}/${partyId}: references nonexistent patch ${pid}`)
        } else if (eraIndex(patch.era) >= thisEraIdx) {
          errors.push(`${eraId}/${dilemmaId}/${partyId}: patch ${pid} is from ${patch.era} — must be an earlier era than ${eraId}`)
        }
      }
    }
  }

  // 3. Chart series must not carry two conflicting values for the same year
  //    (base data + all catalyst graph_progression_updates merged).
  const chartYears: Record<string, Map<number, number>> = {}
  for (const [chartId, chart] of Object.entries(era.era_dashboard?.historical_charts ?? {})) {
    const m = new Map<number, number>()
    for (const [year, point] of Object.entries((chart as any).historical_data_up_to_now ?? {})) {
      m.set(Number(year), (point as any).us_value)
    }
    chartYears[chartId] = m
  }
  for (const cat of Object.values(era.catalyst_events ?? {})) {
    const upd = (cat as any).graph_progression_update
    if (!upd) continue
    const m = chartYears[upd.target_chart_id]
    if (!m) continue
    for (const p of upd.new_data_points ?? []) {
      if (m.has(p.year) && m.get(p.year) !== p.us_value) {
        errors.push(`${eraId}/${upd.target_chart_id}: year ${p.year} has conflicting values ${m.get(p.year)} vs ${p.us_value}`)
      }
      m.set(p.year, p.us_value)
    }
  }
}

// 4. Patch graph integrity: requires/enables reference existing patches; requires come from same-or-earlier eras.
for (const [pid, node] of Object.entries(PATCH_DEPENDENCIES)) {
  for (const req of node.requires ?? []) {
    if (!PATCH_DEPENDENCIES[req]) errors.push(`patches.ts: ${pid} requires nonexistent ${req}`)
    else if (eraIndex(PATCH_DEPENDENCIES[req].era) > eraIndex(node.era)) {
      errors.push(`patches.ts: ${pid} (${node.era}) requires ${req} from LATER era ${PATCH_DEPENDENCIES[req].era}`)
    }
  }
  for (const en of node.enables ?? []) {
    if (!PATCH_DEPENDENCIES[en]) errors.push(`patches.ts: ${pid} enables nonexistent ${en}`)
  }
}

if (errors.length) {
  console.error(`FAIL — ${errors.length} content invariant violation(s):`)
  errors.forEach(e => console.error('  ✗ ' + e))
  process.exit(1)
}
console.log('OK — content invariants hold.')
```

**Step 2: Run it to make sure it fails**

Run: `bun scripts/verify-content.ts`
Expected: FAIL with at least these violations:
- `E_GILDED/D_E0_VAX: revealed_relationships is empty`
- `E_GILDED/D_E0_RAILROAD: revealed_relationships is empty`
- `E_NEW_DEAL/CHART_INSURED_RATE: year 1945 has conflicting values 25 vs 63`

(If the type cast on `historical_data_up_to_now` fights you, check the actual `HistoricalChart` type in `src/types/index.ts` and adjust — do not weaken the checks.)

**Step 3: Commit**

```bash
git add scripts/verify-content.ts
git commit -m "test: add content-invariant verifier (fails on known audit findings)"
```

---

### Task 2: Fill the entity graph from the first dilemma

**Files:**
- Modify: `src/data/eras/e_gilded.ts` (`revealed_relationships: []` at ~283 and ~526)
- Modify: `src/data/orgs.ts` (add two org nodes)

Existing org IDs available: `ORG_AMA, ORG_BLUE_CROSS, ORG_PRIVATE_INSURERS, ORG_LEGITIMATE_MED, ORG_PATENT_MED, IG_LABOR, IG_BUSINESS, POL_FDR, POL_LBJ, POL_NIXON, POL_OBAMA, LAW_PURE_FOOD_DRUG, LAW_SHEPPARD_TOWNER, LAW_SSA, LAW_MEDICARE, LAW_HMO_ACT, LAW_ACA`. Relation types: `supported | opposed | enacted | affiliated | profited_from | blocked`.

**Step 1: Add `ORG_RAILROADS` to `src/data/orgs.ts`**

Follow the exact shape of an existing entry (e.g. `IG_BUSINESS`) including the mandatory `interest` line (both languages) — the entity-graph verifier fails loudly without it:

```typescript
ORG_RAILROADS: {
  id: 'ORG_RAILROADS',
  label: { en: 'Railroad Corporations', he: 'תאגידי הרכבות' },
  emoji: '🚂',
  entity_type: 'organization',
  first_era: 'E_GILDED',
  interest: {
    en: 'Keep injury costs off the balance sheet — company-controlled medicine beats courts, unions, and federal law.',
    he: 'להרחיק עלויות פציעה מהמאזן — רפואה בשליטת החברה עדיפה על בתי משפט, איגודים וחוק פדרלי.',
  },
},
```

(Match the real field names of the existing entries — copy an adjacent entry and edit. If the type uses different keys, e.g. `name` instead of `label`, follow the file, not this snippet.)

**Step 2: Author edges for the two empty dilemmas in `e_gilded.ts`**

D_E0_VAX (replace `revealed_relationships: [],` at ~line 283):

```typescript
revealed_relationships: [
  { from: 'ORG_LEGITIMATE_MED', to: 'ORG_PATENT_MED', type: 'opposed' },
  { from: 'ORG_PATENT_MED', to: 'ORG_LEGITIMATE_MED', type: 'blocked' },
],
```

D_E0_RAILROAD (replace `revealed_relationships: [],` at ~line 526):

```typescript
revealed_relationships: [
  { from: 'ORG_RAILROADS', to: 'IG_LABOR', type: 'opposed' },
  { from: 'ORG_RAILROADS', to: 'ORG_LEGITIMATE_MED', type: 'affiliated' },
],
```

(Company doctors = the affiliation; check the exact edge object shape against the populated example at `e_gilded.ts:769-771` and match it exactly.)

**Step 3: Verify**

Run: `bun scripts/verify-entity-graph.ts` → Expected: `OK` with node/edge counts higher than 20/40.
Run: `bun scripts/verify-content.ts` → Expected: the two `revealed_relationships is empty` errors are GONE (other errors remain).
Run: `bun run build` → Expected: clean.

**Step 4: Commit**

```bash
git add src/data/orgs.ts src/data/eras/e_gilded.ts
git commit -m "feat(graph): entity graph fills from the first dilemma — vax + railroad edges, ORG_RAILROADS node"
```

---

### Task 3: Era 0 factual fixes (`e_gilded.ts`, `patches.ts`)

Consult `@writer` skill register for narrative rewrites. Three sub-fixes; one commit.

**Step 1: Re-anchor the vaccination dilemma on real history**

The invented fact: "Massachusetts passed America's first compulsory vaccination law in 1882." Reality: first compulsory law 1809, school-entry requirement 1855; the 1880s–1900s contest was over *enforcement*, culminating in *Jacobson v. Massachusetts* (1905). Organized opposition (Anti-Vaccination Society of America, founded 1879) ran on liberty and vaccine-safety grounds, not a patent-medicine profit motive.

Edits (match text, keep dilemma year 1882 as the era-window anchor for the *enforcement debate*):

a) `~line 441` `the_historical_dilemma` — replace the EN with:

> "Year: 1882. Smallpox still kills thousands annually. Massachusetts has had a compulsory vaccination law on the books since 1809 — and a school-entry requirement since 1855 — but enforcement is contested in every outbreak. Anti-vaccination leagues (the Anti-Vaccination Society of America formed in 1879) campaign on personal liberty and fears of contaminated vaccine lymph, joined by irregular practitioners whose 'cures' compete with vaccination. Legislatures across the country must decide: hold the line on compulsion, or retreat to voluntary persuasion? What happened in real history?"

b) `~line 461` `narrative_reveal` — replace the EN with:

> "The states held the line. Massachusetts kept and enforced its compulsory law — and when Cambridge fined pastor Henning Jacobson for refusing vaccination, the Supreme Court upheld the state in Jacobson v. Massachusetts (1905), establishing that states may override individual liberty for public health. The same police-power logic had already let states hand medicine its licensing monopoly (Dent v. West Virginia, 1889). Anti-vaccination movements were defeated — temporarily. The structural irony: the Jacobson precedent later supplied the legal architecture cited to justify forced sterilization in Buck v. Bell (1927)."

c) `~line 466` patch_name → `{ en: 'State Police Power over Public Health (1809–1905)', he: 'סמכות המדינה בבריאות הציבור (1809–1905)' }`

d) `patches.ts:19` → `label: 'State Police Power over Public Health (1809–1905)',` — keep `enables: ['P_FLEXNER_MONOPOLY']` (now causally honest: police power → licensing power, via Dent/Jacobson).

e) Map text `~line 134-136` (`MA_VAC_1882`): title → `'Compulsory Vaccination Enforced (1855–1905)'`; description → "Massachusetts' compulsory vaccination law (1809; school requirement 1855) is enforced through the era and upheld by the Supreme Court in Jacobson v. Massachusetts (1905)."

f) Grep `e_gilded.ts` for remaining `first statewide`, `first compulsory` and the "patent medicine sellers who profit from smallpox cures" motive in the dilemma intro (~441, already replaced) AND in the private_industry deduction question `~line 379` — rewrite that question to: "Which commercial actors had a material stake in *weakening* vaccination enforcement in the 1880s?" with the correct option text changed from patent-medicine "smallpox cures market" to "Irregular practitioners and patent-medicine sellers whose remedies competed with orthodox preventive medicine — every enforced mandate strengthened the licensed profession's claim to sole authority." Keep option `is_correct` flags as they are.

g) NY map marker (`~line 194` area, `NY Smallpox Vaccination Act (1881)`… "first such law in a major state"): change to `'NY School Vaccination Law (1862)'` and drop the "first" claim.

**Step 2: Fix the railroad dilemma's statistics and framing**

a) `~line 234` — the stats are 1889 ICC first-year data mislabeled 1887. Replace opening sentence EN with:

> "When the Interstate Commerce Commission published its first casualty census (1889), US railroads had killed 1,972 workers and injured 20,028 more in a single year — roughly one in every 357 employees killed, one in 35 injured."

Matching `he` sentence likewise. Update chart point `~line 246`: `{ year: 1889, us_value: 3.05, ... note: '1,972 killed, 20,028 injured — the ICC\'s first casualty census' }` (change `year: 1887` → `1889`).

b) `~line 552` public_health rationale "At 2,070 deaths per year" → "At nearly 2,000 deaths per year".

c) The labor_consumer position `~line 531` (anachronistic 1887 demand for "federal mandatory compensation"). Replace rationale EN with:

> "The Brotherhood of Locomotive Engineers and the other railroad brotherhoods ran their own member-funded insurance and disability funds — and fought the fellow-servant rule in state courts and legislatures, demanding employer liability laws. Their position pointed toward compensation guaranteed by law rather than by the company: protection that followed the worker, not the employer's goodwill."

d) In the dilemma intro (grep `What did Congress actually do` in this dilemma), add one honest framing sentence at the end, modeled on how D_E4_ERISA handles a structural non-decision:

> "No federal compensation bill reached a vote — the real decision was made by default. The question is why the default won."

**Step 3: Patent-medicine dilemma date fixes**

a) Grep `e_gilded.ts` for `$75 million` / `By 1880` → change to "By the early 1900s the US patent medicine industry generates roughly $75 million annually".
b) `patches.ts:29` `'Patent Medicine Regulatory Void (1891)'` → `'Drug Disclosure Without Safety Approval (1906)'` (matches the dilemma-generated patch_name; the selector overrides labels from dilemmas, but keep the static label consistent).
c) Grep for `1869` in `e_gilded.ts` (invented "Germany's 1869 Pharmacy Law" with withdrawal authority) → replace that world-comparison entry with the real one: "United Kingdom: the Pharmacy Act of 1868 restricted the sale of listed poisons — including opium — to registered pharmacists, decades before the US regulated anything an American could buy from a catalog."

**Step 4: Verify + commit**

Run: `bun run build` and `bun scripts/verify-content.ts` (chart-year error for E_NEW_DEAL still expected; no NEW errors).

```bash
git add src/data/eras/e_gilded.ts src/data/patches.ts
git commit -m "fix(content): era 0 factual corrections — real vaccination-law history, 1889 ICC stats, patent-med dates"
```

---

### Task 4: Era 1 factual fixes (`e_progressive.ts`, one string in `characters.ts`)

**Step 1: Sheppard-Towner reveal (`~line 870`)**

Replace the EN reveal with (keep structure, fix four facts — 45 states, real IMR numbers, flat maternal mortality, keep AMA/1929 story):

> "Congress passed the Sheppard-Towner Act in November 1921. Forty-five states participated — Massachusetts, Connecticut, and Illinois never joined, and Massachusetts sued to stop it (Massachusetts v. Mellon, 1923). Over 8 years, the program deployed public health nurses to rural and poor communities — reaching an estimated 700,000 pregnant women and infants annually. Infant mortality fell from about 76 to 68 per 1,000 over the decade, with studies crediting Sheppard-Towner's outreach for a measurable share of the decline. Maternal mortality barely moved — it would not fall anywhere in the world until antiseptic practice and sulfa drugs arrived in the late 1930s. Then the AMA lobbied Congress to let the authorization expire in June 1929 — exactly as the Great Depression began. The program died without renewal. The infrastructure it had built was dismantled. The United States would not have a comparable maternal-infant health program again until the Medicaid maternal health provisions of 1965 — 36 years later."

**Step 2: Delete the fabricated UK statistic (`~line 898-899`)**

Replace the UK world-comparison EN with:

> "United Kingdom: maternal mortality stayed stubbornly high through the 1920s everywhere — but Britain's Maternity and Child Welfare Act (1918) built permanent local clinics that survived the interwar years. When effective treatment arrived in the late 1930s, the infrastructure was standing. The US had dismantled its own in 1929."

**Step 3: Dilemma intro (`~line 690`)**

"Infant mortality is 100 per 1,000" → "Infant mortality is 76 per 1,000". Keep the 1-in-154 maternal figure (accurate).

**Step 4: Deduction question (`~line 835`)**

"Sheppard-Towner reduced infant mortality by ~30% and maternal mortality by ~12% in 8 years." → "Sheppard-Towner measurably reduced infant mortality over 8 years while maternal mortality stayed flat."

**Step 5: Kill "physician supply halved" everywhere**

The correct facts: medical schools fell from 155 to ~80; annual graduates dropped sharply; the physician *stock* stayed roughly flat while population grew (~20–25% per-capita decline); incomes rose.

- `~line 258`: "physician supply was halved" → "medical schools had been cut nearly in half (155 down to about 80), new graduates were scarce, and per-capita physician supply was falling"
- `~line 664`: "This reduced the physician supply by 50% within 20 years" → "This cut the number of medical schools nearly in half and shrank per-capita physician supply by roughly a fifth over the next 20 years"
- `~line 743`: "The AMA Flexner monopoly had halved the physician supply — there simply were not enough licensed doctors" → "The AMA Flexner monopoly had choked the pipeline of new physicians — per-capita supply was falling and rural, poor, and Black communities were losing doctors first"
- `characters.ts:118`: "had halved physician supply and doubled incomes" → "had choked the physician pipeline and raised incomes" (**text-only edit — do not touch the surrounding deduction structure**)

**Step 6: Replace the fabricated "railroad era infrastructure" correct answer (`~line 570`)**

Replace the option text EN with the real mechanism (keep `is_correct` flag as-is):

> "The AMA's 1901 reorganization — a federation of county and state societies — plus its Council on Medical Education (1904) gave it the institutional machinery to grade every medical school in the country before Carnegie ever published a word. Flexner's report ratified rankings the AMA had already drawn up."

Also soften `~line 603` ("Company doctor programs — the dominant model for industrial healthcare since the railroad era") → "Company doctor programs — a widespread model for industrial healthcare since the railroad era".

**Step 7: Verify + commit**

`bun run build` + `bun scripts/verify-content.ts` (no new errors).

```bash
git add src/data/eras/e_progressive.ts src/data/characters.ts
git commit -m "fix(content): era 1 corrections — 45 states, real mortality data, Flexner supply claims, AMA 1901 machinery"
```

---

### Task 5: Era 2 factual fixes (`e_new_deal.ts`)

**Step 1: Tax exclusion vs Medicare (`~line 674`)**

"By 2023, the tax exclusion costs the federal treasury $400 billion per year — more than Medicare." → "By the 2020s, the tax exclusion costs the federal treasury over $300 billion a year — the single largest tax expenditure in the budget, bigger than the mortgage-interest deduction."

**Step 2: Fix the self-contradicting chart (`~line 204`)**

The catalyst appends `{ year: 1945, us_value: 63 }` while base data says `1945: { us_value: 25 }`. 63% is the ~1953 figure. Change the catalyst point to:

```typescript
{ year: 1953, us_value: 63, global_value: 0, note: 'Postwar employer competition locks in the system — 63% covered by 1953' },
```

Run `bun scripts/verify-content.ts` → the chart-conflict error must disappear.

**Step 3: Morgenthau misattribution (`~line 244` and `~line 254`)**

- `~244`: "Treasury Secretary Morgenthau warns that adding health will sink the entire bill" → "Edwin Witte, the bill's executive director, warns that adding health will sink the entire bill" (Witte is already the named source of this fear elsewhere in the era — keep consistent).
- `~254` `represented_interest`: "FDR, Treasury Secretary Morgenthau, AMA" → "FDR, Edwin Witte, congressional leadership".

**Step 4: "Two weeks earlier" chronology (`~lines 176 and 214`)**

- `~176`: "The health insurance provisions were removed two weeks earlier on Roosevelt's order." → "Roosevelt had dropped the health insurance provisions back in January, declining to send the CES health report to Congress."
- `~214`: "The Social Security Act is two weeks from a presidential signature. The Committee on Economic Security's draft included compulsory health insurance." → "August 1935: the Social Security Act reaches the president's desk. The Committee on Economic Security's original draft had included compulsory health insurance — Roosevelt cut it in January, and the last study-only reference was struck in committee that spring."

**Step 5: Verify + commit**

```bash
bun run build && bun scripts/verify-content.ts
git add src/data/eras/e_new_deal.ts
git commit -m "fix(content): era 2 corrections — tax-exclusion cost, insured-rate chart, Witte not Morgenthau, January 1935 chronology"
```

---

### Task 6: Eras 3–5 moderate factual fixes

**Files:** `src/data/eras/e_great_society.ts`, `e_managed_care.ts`, `e_aca_era.ts`, `src/data/characters.ts` (text-only)

**Step 1: `e_great_society.ts`**

- Theme `~line 8` + chart note `~lines 60-61`: replace "Medicare costs 300% of projections within five years" with "Hospital spending runs far past every projection — by 1990, Medicare hospital costs reach $67 billion against the $9 billion forecast made in 1965" (both places, adapt phrasing to context).
- HCA IPO: `~line 131` "It goes public on the NYSE in 1968 — three years after Medicare" → "Founded in 1968, it goes public on the NYSE the following year — riding the fee-for-service revenue stream Medicare created". `~line 183` title: `'HCA Goes Public on the NYSE (1969)'`.
- `characters.ts:660` "In 1968 he took the Hospital Corporation of America public" → "He founded the Hospital Corporation of America in 1968 and took it public the next year". `characters.ts:665` "went public on the NYSE in 1968" → "went public on the NYSE in 1969" (**text-only edits**).

**Step 2: `e_managed_care.ts`**

- `~line 195` Nixon quote: "'That's the right kind of incentive,' Nixon responds." → "'Fine,' Nixon responds — 'not bad.' It's Ehrlichman who names the logic: 'the incentives run the right way.'"
- `~line 725`: "Forty-six million uninsured Americans by 1993" → "Nearly forty million uninsured Americans by 1993 — over 15% of the country". `~line 839`: "46 million uninsured" → "nearly 40 million uninsured".
- `~line 127`: "The Heritage Foundation proposed a nearly identical framework in 1989. It will receive zero Republican votes." → "The Heritage Foundation had proposed its own mandate-based framework in 1989 — different in structure, but built on the same individual-mandate idea. The bill will die without ever reaching a floor vote." `~line 687`: "The Heritage Foundation proposed nearly the same framework in 1989" → "The Heritage Foundation had floated an individual-mandate framework of its own in 1989".
- Grep this file for `largest private employer` (Columbia/HCA claim) — if present, replace with "one of the largest hospital operators in the country".

**Step 3: `e_aca_era.ts`**

- `$100M+` (three sites: `~195, ~282, ~431`): replace each "secretly funneled $100M+ through the (US) Chamber of Commerce" with "quietly routed $86 million through the Chamber of Commerce in 2009". At `~line 431` also fix the overhead pair: "(3% overhead vs. 14% private insurer overhead)" → "(2–3% overhead vs. roughly 12–14% for private insurers)" and grep the file for `25–30%`/`25-30%` — if a "25–30% of premiums on administration" claim exists, change to "up to 15–20% of premiums on administration and profit before the ACA's medical-loss-ratio floor".
- Heritage descendant line `~195`: "a direct descendant of a 1989 Heritage Foundation proposal" → "a descendant of the individual-mandate idea the Heritage Foundation floated in 1989" (keep Romney 2006 — accurate).
- Virginia (`~lines 155-157`): title → `'Virginia Expands Medicaid (2018)'`; description → "Virginia, a former non-expansion state, expands Medicaid by ordinary legislation in May 2018 — a Republican-majority legislature yields after Democrats' sweeping 2017 gains. 400,000 Virginians gain coverage. In other holdouts — Maine, Idaho, Nebraska, Utah — voters forced expansion by ballot initiative. SCOTUS's 'optional expansion' ruling created a long-term structural delay, not a permanent block."
- `~line 181` + `~line 663`: "14 states immediately refuse(d)" → "roughly two dozen states initially refused; 14 were still holding out years later". `~line 663`: "A 58-year-old architectural choice" → "A 47-year-old architectural choice".
- Mandate/subsidy timing (`~line 219` and `~line 868`): both claim enrollment grew "because Congress simultaneously increased subsidies". Fix both: "Marketplace enrollment drifted down through 2020 — the collapse economists feared never came — and then grew sharply after the American Rescue Plan's 2021 subsidy expansion. The system now relies on subsidies, not legal compulsion, to hold the risk pool together." (Adapt each site's surrounding sentences.)
- Grep for `5.4 million` — soften to "an estimated 5.4 million workers" if not already framed as an estimate.

**Step 4: Verify + commit**

```bash
bun run build && bun scripts/verify-content.ts
git add src/data/eras/e_great_society.ts src/data/eras/e_managed_care.ts src/data/eras/e_aca_era.ts src/data/characters.ts
git commit -m "fix(content): eras 3-5 corrections — Medicare projections, HCA 1969, Nixon tape, uninsured counts, Chamber \$86M, Virginia 2018"
```

---

### Task 7: Scoring exploit fixes

**Files:**
- Modify: `src/components/GlossaryQuiz.tsx`
- Modify: `src/store/reducerHelpers.ts:13-17`
- Modify: `src/components/ScoreBoard.tsx` (+ grep `Layout.tsx`, `GameOver.tsx` for score display)
- Modify: `src/i18n/index.ts` (one new key)

**Step 1: Glossary — score only the first inference attempt**

In `GlossaryQuiz.tsx`, add attempt tracking and award 0 on retry-success (the term still advances to `mastered` — mastery is knowledge state, points are the reasoning reward):

```typescript
const [hadWrongAttempt, setHadWrongAttempt] = useState(false)
```

Reset it in the term-change `useEffect` (alongside `setQuizResult(null)`). Change `submitInference`:

```typescript
const submitInference = () => {
  if (quizIdx === null || quizResult) return
  const correct = term.quiz.options[quizIdx]?.is_correct === true
  setQuizResult(correct ? 'correct' : 'wrong')
  if (!correct) setHadWrongAttempt(true)
  if (correct) actions.advanceTerm(player.id, termId, 'mastered', hadWrongAttempt ? 0 : INFERENCE_POINTS)
}
```

Add i18n key `lexicon_mastered_no_points` (en: `'Mastered — points go to first-try reasoning'`, he: `'נשלט — הנקודות ניתנות להיסק בניסיון הראשון'`) and show it instead of `glossary_correct` when `quizResult === 'correct' && hadWrongAttempt`.

**Step 2: Remove the score floor**

`src/store/reducerHelpers.ts`:

```typescript
export function addPoints(players: Player[], playerId: string, delta: number): Player[] {
  return players.map(p =>
    p.id === playerId ? { ...p, score: p.score + delta } : p
  );
}
```

**Step 3: Clamp DISPLAY only where negative scores would break layout**

Grep `ScoreBoard.tsx`, `GameOver.tsx`, `Layout.tsx` for progress-bar width math using `score`. Wherever a width/percentage is computed, wrap the numerator: `Math.max(0, p.score)`. Score *numbers* render as-is (a negative credibility reading is the survival-instinct feature, not a bug).

**Step 4: Verify**

Run: `bun run build` → clean.
Manual check (preview): open the app, click a glossary term, answer the inference wrong then right → score rises by 0, term shows Mastered.

**Step 5: Commit**

```bash
git add src/components/GlossaryQuiz.tsx src/store/reducerHelpers.ts src/components/ScoreBoard.tsx src/components/GameOver.tsx src/i18n/index.ts
git commit -m "fix(scoring): glossary rewards first-attempt reasoning only; scores can go negative (display clamped)"
```

---

### Task 8: Activate `is_correct_if_patch_present` in live deductions

**Files:** `src/data/eras/e_progressive.ts`, `e_new_deal.ts`, `e_great_society.ts`, `e_managed_care.ts`, `e_aca_era.ts` (NOT `e_gilded.ts` — era 0 has no prior patches; NOT `characters.ts`)

The mechanic: `scoreDeduction` (`src/engine/scoring.ts:60-71`) treats an option as correct iff the named patch is active; the reducer already scopes to prior-era patches (`gameReducer.ts:417-431`). Since patches apply unconditionally, converting a correct option to a patch condition never changes outcomes in normal play — it makes the patch chain *mechanically load-bearing*, which is the framework's core requirement.

**Step 1: Build the mapping**

For every era file era ≥ 1, list each `party_deductions` option with `is_correct: true` and read its option/reasoning text. If the text derives its logic from a **named or clearly implied prior-era patch**, replace `is_correct: true` with `is_correct_if_patch_present: '<PATCH_ID>'`. Known anchors from the audit (verify each against the actual text):

| File | Deduction (party) | Patch to condition on |
|---|---|---|
| e_progressive.ts | mp_nhi (AMA reversal / Flexner consolidation) | `P_FLEXNER_MONOPOLY` — **only if** the NHI dilemma comes AFTER the Flexner dilemma within the era event order; otherwise leave static (same-era rule!) |
| e_new_deal.ts | deductions leaning on the 1917 NHI defeat | `P_NHI_DEFEAT` |
| e_great_society.ts | "structural condition already in place before 1965" (UCR credibility) | `P_FLEXNER_MONOPOLY` or `P_SOCIAL_SEC_NO_HEALTH` per text |
| e_managed_care.ts | ERISA/employer-plan deductions | `P_WAGE_FREEZE_TAX` |
| e_aca_era.ts | public-option deductions citing ERISA fragmentation | `P_ERISA_PREEMPTION` |
| e_aca_era.ts | Medicaid-gap deduction (currently leaning on same-era `P_ACA_PASSED`) | `P_DUAL_SYSTEM` (prior era, and the true structural cause) |

**Hard rule enforced by the Task 1 script:** the referenced patch's era must be strictly earlier than the deduction's era. Within-era ordering caveats (like the Progressive NHI/Flexner case) mean: when in doubt, leave `is_correct: true`. Convert only clear cross-era cases. Distractor options stay `is_correct: false` untouched.

**Step 2: Run the verifier**

Run: `bun scripts/verify-content.ts` → Expected: PASS (any earlier-era violation or dangling patch ID fails loudly).
Run: `bun run build` → clean.

**Step 3: Play-test one conversion**

Preview: play through to one converted deduction (era 1 or 2 is fastest) and confirm the correct answer still scores `+20` (check score delta on the reveal screen).

**Step 4: Commit**

```bash
git add src/data/eras/
git commit -m "feat(mechanic): live deductions now keyed to prior-era patches — the patch chain is mechanically load-bearing"
```

---

### Task 9: Patch graph prerequisites (`src/data/patches.ts`)

**Step 1: Encode the game's own best causal argument**

```typescript
P_DUAL_SYSTEM: {
  label: 'Two-Tier Public/Private System',
  era: 'E_GREAT_SOCIETY',
  requires: ['P_WAGE_FREEZE_TAX', 'P_SOCIAL_SEC_NO_HEALTH'],
  enables: ['P_ERISA_PREEMPTION', 'P_MEDICAID_GAP'],
},
```

```typescript
P_MEDICAID_GAP: {
  label: 'Medicaid Expansion Gap (SCOTUS 2012)',
  era: 'E_ACA_ERA',
  requires: ['P_ACA_PASSED', 'P_DUAL_SYSTEM'],
},
```

**Step 2: Verify**

Run: `bun scripts/verify-content.ts` (check 4 validates the new edges: existing IDs, earlier-or-same eras) → PASS.
Run: `bun run build` + `bun scripts/verify-entity-graph.ts` → clean/OK.
Preview: open the corkboard (MiniDashboard/PatchChain) and confirm the new yarn renders between DUAL_SYSTEM → MEDICAID_GAP without layout breakage.

**Step 3: Commit**

```bash
git add src/data/patches.ts
git commit -m "fix(patches): encode P_DUAL_SYSTEM prerequisites and P_MEDICAID_GAP's descent from it"
```

---

### Task 10: Documentation refresh (`CLAUDE.md`, vault)

**Step 1: `CLAUDE.md` (project root of patchwork-kingdom)**

- **Scoring section** — replace the flat values with the real model:
  - Party vote: `±(20 × stake × mastery)` where stake ∈ {hedge 0.5, commit 1.0, all-in 1.75} (penalties scale by stake, no mastery relief) and mastery = `1 + 0.2 × eraIndex`; skip = 0.
  - Glossary: +2 context guess (flat), +10 structural inference **first attempt only**.
  - Scores may go negative; display bars clamp at 0.
- **Known Issues** — delete #1 (eras are no longer gated; all six have `party_positions`). Renumber.
- **State machine** — add one line for `REWIND_TO_CATALYST` (checkpoint snapshot on first CATALYST_GATE entry; rewind restores it).
- **Adding a New Era checklist** — add: "Run `bun scripts/verify-content.ts` after any content change (revealed_relationships non-empty, patch-condition era rule, chart-year conflicts, patch-graph integrity)."

**Step 2: Vault corrections (`docs/vault/`)**

- `players/labor_unions.md`: "AALL (Rubinow, Hoffman)" — Frederick Hoffman (Prudential) was the leading *opponent* who resigned from the AALL; fix the sentence.
- `players/AMA.md`: remove "Coin 'socialized medicine'" and "funded covertly by the AMA through Carnegie Foundation" → Carnegie funded it; the AMA's CME role was kept quiet.
- `quotes/verified_quotes.md`: mark the Paul Starr (1982) and Theda Skocpol (1996) block quotes as **paraphrase/synthesis**, matching the disclaimer style already used for Kimball/Fishbein/Cohen.
- `README` (vault index): remove listings for the 8 per-dilemma and 13 per-patch files that don't exist, or mark them "planned".

**Step 3: Commit**

```bash
git add CLAUDE.md docs/vault/
git commit -m "docs: true up scoring model, remove stale gated-eras issue, vault corrections (Hoffman, Fishbein, quote provenance)"
```

---

### Task 11: Final verification sweep

**Step 1: Full check battery**

```bash
bun run build                         # expect: clean tsc + vite build
bun scripts/verify-entity-graph.ts    # expect: OK, ≥21 nodes / ≥44 edges
bun scripts/verify-content.ts         # expect: OK — content invariants hold.
```

**Step 2: Smoke play-through (preview tools)**

Start the dev server and verify in-browser:
1. Era 0 intro → vaccination dilemma shows the rewritten 1809/1855/Jacobson text (no "first ... 1882" anywhere).
2. After the first dilemma reveal, open the entity graph — vax-era edges are present.
3. Sheppard-Towner reveal says "Forty-five states".
4. New Deal insured-rate chart is monotonic sensible (25% in 1945, 63% at 1953).
5. Glossary: wrong-then-right inference awards 0.
6. A converted deduction (Task 8) scores correctly.
7. Hebrew toggle: spot-check every rewritten screen renders RTL without missing strings.

**Step 3: Final commit (if any stragglers) and report**

Summarize remaining known limitations for the user: character system fate (deferred decision — wire the cast or delete `deduction_challenge`), bundle size (1.1MB chunk — optional code-split), and the engagement-layer gaps (patch cards not inspectable, no reveal-time corkboard) which were NOT in scope here.

---

## Out of scope (explicitly deferred)

- Character system: wiring `charactersForEra` into UI, or deleting `deduction_challenge` + `selectCharactersForCurrentEra` legacy scorer, including its 4 same-era violations and the dangling `P_LABOR_VOID`. **Decision pending after this plan.**
- Reveal-time patch-chain animation, inspectable patch cards, player model object (engagement-layer roadmap).
- Bundle code-splitting.

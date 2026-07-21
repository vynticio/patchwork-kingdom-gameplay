# Patchwork Kingdom — Game Content Fixes Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fix seven classes of content/mechanics defects found in a full six-era review: catalyst spoilers, a saturating four-metric system, factual errors, dilemmas that fail the framework's "genuine dilemma" bar, an inert patch-deduction mechanic, a dominant "all-in" scoring strategy, and characters whose institutional identity flips mid-game.

**Architecture:** This is a React 18 + TypeScript educational game. Game content lives in `src/data/eras/*.ts` (typed by `src/types/index.ts`); pure scoring/selection logic in `src/engine/`; state in `src/store/`. Two standing verifiers gate content: `bun scripts/verify-content.ts` and `bun scripts/verify-entity-graph.ts`. `bun run build` type-checks. Package manager is **bun**, not npm.

**Tech Stack:** React 18, TypeScript 5.3, Vite 5, Recharts 2.10, Tailwind 3.4. Tests run via `bun test` (Vitest-style `*.test.ts`). Bilingual EN/HE — **every content edit must update both `en` and `he`**.

**Execution order (by dependency/safety, NOT the user's item numbers):**
- **Phase A** — Scoring rebalance (item 6): isolated engine change, TDD.
- **Phase B** — Deduction mechanic explain + fix (item 5): isolated engine change, TDD.
- **Phase C** — Factual fixes (item 3): data edits, `verify-content`.
- **Phase D** — Catalyst/dashboard spoiler scrubs (item 1): data edits.
- **Phase E** — Dilemma-quality fixes (item 4, incl. party positions): data edits, both verifiers.
- **Phase F** — Character deprecation (item 7): data + selector + entity-graph edges.
- **Phase G** — Remove the four-metric system (item 2): large multi-file surgery, `bun run build`.
- **Phase H** — Final gate: full build + both verifiers + docs + memory.

**Standing rules for every phase:**
- After each task's edit, run the relevant verifier/build; a phase is not "done" until green.
- Commit at the end of each phase with a one-line status (checkpoint discipline — a token/usage interruption must never lose a completed phase).
- Preserve `en`/`he` parity. When a Hebrew string is not quoted verbatim below, translate the English change into the existing Hebrew register (period-decorative literals stay as-is).

---

# Phase A — Scoring rebalance (item 6)

**Problem:** In `src/engine/scoring.ts`, reward and penalty both scale **linearly** with stake (`STAKE_TABLE` rewards/penalties {0.5, 1.0, 1.75}), and the mastery multiplier inflates **only** the reward. Two consequences: (1) EV is linear in stake, so the optimal bet is always bang-bang — "commit" is a strictly dominated middle option; (2) by era 5, mastery inflates rewards while penalties stay flat, dropping the break-even probability below the 1-in-3 random-guess rate, making blind all-in **EV-positive**.

**Fix (decided):** Make reward multipliers *concave* and penalty multipliers *convex*, and apply the mastery multiplier to **both** reward and penalty. Verified algebra with base reward 20, base penalty 12: hedge optimal below p≈0.47, commit optimal in p∈(0.47, 0.67), all-in optimal above p≈0.67; blind late-era all-in is no longer EV-positive.

**Files:**
- Modify: `src/engine/scoring.ts`
- Create: `src/engine/scoring.test.ts`
- Modify (docs): `patchwork-kingdom/CLAUDE.md` (Scoring section) — done in Phase H.

### Task A1: Write the failing scoring tests

**Step 1 — Create `src/engine/scoring.test.ts`:**

```typescript
import { describe, it, expect } from 'vitest'
import { scorePartyVote, masteryMultiplier, STAKE_TABLE } from './scoring'
import type { PartyPosition, StructuralDebt, PlayerVote } from '../types'

const debt: StructuralDebt = { patch_id: 'P_X', patch_name: { en: 'X', he: 'X' }, penalty_points: 12, metrics_modifiers: {} }
const pos: PartyPosition = { advocated_option_id: 'O_RIGHT' } as PartyPosition
const vote = (choiceId: string, confidence: PlayerVote['confidence']): PlayerVote =>
  ({ playerId: 'p1', choiceId, confidence } as PlayerVote)

describe('stake multipliers are concave (reward) and convex (penalty)', () => {
  it('reward multipliers are concave increasing', () => {
    expect(STAKE_TABLE.hedge.reward).toBeLessThan(STAKE_TABLE.commit.reward)
    expect(STAKE_TABLE.commit.reward).toBeLessThan(STAKE_TABLE.allin.reward)
    // concavity: gain from commit→allin is smaller than hedge→commit
    expect(STAKE_TABLE.allin.reward - STAKE_TABLE.commit.reward)
      .toBeLessThan(STAKE_TABLE.commit.reward - STAKE_TABLE.hedge.reward)
  })
  it('penalty multipliers are convex increasing', () => {
    expect(STAKE_TABLE.hedge.penalty).toBeLessThan(STAKE_TABLE.commit.penalty)
    expect(STAKE_TABLE.commit.penalty).toBeLessThan(STAKE_TABLE.allin.penalty)
    // convexity: jump from commit→allin is larger than hedge→commit
    expect(STAKE_TABLE.allin.penalty - STAKE_TABLE.commit.penalty)
      .toBeGreaterThan(STAKE_TABLE.commit.penalty - STAKE_TABLE.hedge.penalty)
  })
})

describe('mastery scales BOTH reward and penalty', () => {
  it('a wrong all-in in era 5 costs more than in era 0', () => {
    const era0 = scorePartyVote(vote('O_WRONG', 'allin'), pos, debt, 0)
    const era5 = scorePartyVote(vote('O_WRONG', 'allin'), pos, debt, 5)
    expect(era5).toBeLessThan(era0) // more negative
  })
})

describe('blind late-era all-in is NOT EV-positive on a 3-option dilemma (p=1/3)', () => {
  it('EV(all-in) at p=1/3 in era 5 is <= 0', () => {
    const p = 1 / 3
    const win = scorePartyVote(vote('O_RIGHT', 'allin'), pos, debt, 5)
    const lose = scorePartyVote(vote('O_WRONG', 'allin'), pos, debt, 5)
    const ev = p * win + (1 - p) * lose
    expect(ev).toBeLessThanOrEqual(0)
  })
})

describe('the three stake levels each have a confidence band where they are optimal', () => {
  const evAt = (p: number, conf: PlayerVote['confidence'], eraIndex: number) => {
    const win = scorePartyVote(vote('O_RIGHT', conf), pos, debt, eraIndex)
    const lose = scorePartyVote(vote('O_WRONG', conf), pos, debt, eraIndex)
    return p * win + (1 - p) * lose
  }
  it('hedge wins at low confidence (p=0.30)', () => {
    const p = 0.30
    expect(evAt(p, 'hedge', 3)).toBeGreaterThanOrEqual(evAt(p, 'commit', 3))
    expect(evAt(p, 'hedge', 3)).toBeGreaterThanOrEqual(evAt(p, 'allin', 3))
  })
  it('commit wins at mid confidence (p=0.55)', () => {
    const p = 0.55
    expect(evAt(p, 'commit', 3)).toBeGreaterThanOrEqual(evAt(p, 'hedge', 3))
    expect(evAt(p, 'commit', 3)).toBeGreaterThanOrEqual(evAt(p, 'allin', 3))
  })
  it('all-in wins at high confidence (p=0.80)', () => {
    const p = 0.80
    expect(evAt(p, 'allin', 3)).toBeGreaterThanOrEqual(evAt(p, 'hedge', 3))
    expect(evAt(p, 'allin', 3)).toBeGreaterThanOrEqual(evAt(p, 'commit', 3))
  })
})
```

**Step 2 — Run, expect FAIL:**
Run: `cd patchwork-kingdom && bun test src/engine/scoring.test.ts`
Expected: FAIL (current multipliers are linear; convexity/concavity and mastery-on-penalty assertions fail).

> NOTE: if `PlayerVote`/`PartyPosition` shape differs from the casts above, read `src/types/index.ts` and adjust the test fixtures — do not weaken the assertions.

### Task A2: Implement the rebalanced scoring

**Step 3 — Edit `src/engine/scoring.ts`.**

Replace the `STAKE_TABLE` (lines 11–15) with concave rewards / convex penalties:

```typescript
export const STAKE_TABLE: Record<StakeLevel, { reward: number; penalty: number }> = {
  hedge:  { reward: 0.6, penalty: 0.4 },
  commit: { reward: 1.0, penalty: 1.0 },
  allin:  { reward: 1.3, penalty: 2.0 },
};
```

Change `penaltyFor` (lines 34–38) to apply the mastery multiplier, mirroring `rewardFor`:

```typescript
/** Credibility lost on a wrong call, scaled by stake AND the era's mastery curve —
 *  being confidently wrong in a late era, when the patch chain is visible, is the
 *  costly event. Scaling penalty with mastery (like reward) keeps the break-even
 *  probability above the random-guess rate, so blind all-in is never EV-positive. */
function penaltyFor(vote: PlayerVote, basePenalty: number, eraIndex: number): number {
  return Math.round(basePenalty * STAKE_TABLE[stakeOf(vote)].penalty * masteryMultiplier(eraIndex));
}
```

Update both callers to pass `eraIndex`:
- `scoreVote` (line 43): `return -penaltyFor(vote, truth.structural_debt_generated.penalty_points, eraIndex);`
- `scorePartyVote` (line 57): `: -penaltyFor(vote, debt.penalty_points, eraIndex);`

Update the doc comment on `masteryMultiplier` (lines 17–20) to note it now applies to penalties too.

**Step 4 — Run, expect PASS:**
Run: `cd patchwork-kingdom && bun test src/engine/scoring.test.ts`
Expected: PASS (all describe blocks green).

**Step 5 — Type-check:**
Run: `cd patchwork-kingdom && bun run build`
Expected: no TS errors.

### Task A3: Commit Phase A

```bash
git add patchwork-kingdom/src/engine/scoring.ts patchwork-kingdom/src/engine/scoring.test.ts
git commit -m "fix(scoring): concave reward / convex penalty + mastery-scaled penalty; kill all-in dominance"
```

---

# Phase B — Deduction mechanic: explain + fix (item 5)

**Problem (the explanation — this must be written down, not just fixed):** `scoreDeduction` ([scoring.ts:60–71](src/engine/scoring.ts:60)) treats a patch-gated option as correct when its `is_correct_if_patch_present` patch is in `activePatchIds`. But (a) history resolves **unconditionally**, so every *strictly-earlier-era* patch is **always** active by the time a deduction plays, and (b) every gated correct option *also* sets `is_correct: true`. So the gate can never change the score versus a plain static flag. All 27 gated options are therefore pedagogical annotation, not a live discriminator — a player who never tracked the patch chain scores identically to one who did.

**Why the current design can't ever bind:** the only quantity that can be *absent* at deduction time is a patch **not yet created** (same-era or later). A gate on an earlier patch is always satisfied. Therefore the mechanic can only become load-bearing by introducing **trap distractors** gated on not-yet-active patches: an option that *looks* right but is wrong because the patch it cites doesn't exist yet. Rejecting it genuinely requires knowing which patches are already on the board.

**Fix (decided — "explain + fix"):**
1. Add a `trap_patch_id?` field to `DeductionOption`: a distractor that scores correct *only if* the cited patch is present — and it is authored to cite a same-era/later patch, so at play time it is always absent and correctly scores wrong, but the reveal can explain the trap.
2. Remove the redundant `is_correct: true` from patch-gated correct options so the gate is the honest sole determinant of the intended answer.
3. Teach `verify-content.ts` the new rule: the intended-answer gate stays strictly-earlier; a `trap_patch_id` must reference a **same-or-later** era patch (guaranteeing it's absent).
4. Author trap distractors for **two exemplar** late-era deductions (one in Managed Care, one in ACA) to prove the mechanic binds; a documented follow-up covers full rollout.
5. Document the explanation in `CLAUDE.md` (Phase H).

**Files:**
- Modify: `src/types/index.ts` (`DeductionOption`)
- Modify: `src/engine/scoring.ts` (`scoreDeduction`)
- Modify: `src/engine/scoring.test.ts` (add deduction cases)
- Modify: `scripts/verify-content.ts`
- Modify: `src/data/eras/e_managed_care.ts`, `src/data/eras/e_aca_era.ts` (exemplar traps; remove redundant flags across gated options)

### Task B1: Read current shapes

Run: `cd patchwork-kingdom && grep -n "DeductionOption" src/types/index.ts` and read the interface (~lines 64–80). Read `scoreDeduction` (scoring.ts:60–71). Read the era-ordering check in `scripts/verify-content.ts` (grep `is_correct_if_patch_present`).

### Task B2: Add the `trap_patch_id` field (failing test first)

**Step 1 — Add to `scoring.test.ts`:**

```typescript
import { scoreDeduction } from './scoring'
import type { DeductionOption } from '../types'

describe('scoreDeduction: trap distractors bind on chain knowledge', () => {
  const correct: DeductionOption = { thesis_id: 't1', is_correct_if_patch_present: 'P_EARLY' } as DeductionOption
  const trap: DeductionOption = { thesis_id: 't2', trap_patch_id: 'P_FUTURE' } as DeductionOption

  it('correct option scores true when its earlier patch is active', () => {
    expect(scoreDeduction(correct, ['P_EARLY'])).toBe(true)
  })
  it('trap option scores false when its cited patch is NOT yet active', () => {
    expect(scoreDeduction(trap, ['P_EARLY'])).toBe(false)
  })
  it('trap option would only score true if its patch were present (proves it is a live gate)', () => {
    expect(scoreDeduction(trap, ['P_EARLY', 'P_FUTURE'])).toBe(true)
  })
})
```

**Step 2 — Run, expect FAIL** (`trap_patch_id` not in type; `scoreDeduction` ignores it).
Run: `cd patchwork-kingdom && bun test src/engine/scoring.test.ts`

**Step 3 — Add the field** to `DeductionOption` in `src/types/index.ts` (place next to `is_correct_if_patch_present`):

```typescript
  /** A DISTRACTOR trap: this option scores correct ONLY if this patch is present.
   *  Author it to cite a SAME-ERA or LATER patch, so at deduction time the patch is
   *  always absent and the option correctly scores WRONG — but a player who hasn't
   *  tracked which patches exist yet is tempted. This is the ONLY construction that
   *  makes the patch chain mechanically load-bearing under unconditional resolution. */
  trap_patch_id?: string
```

**Step 4 — Update `scoreDeduction`** (`src/engine/scoring.ts`) to honor the trap gate:

```typescript
export function scoreDeduction(
  option: DeductionOption | undefined,
  activePatchIds: string[]
): boolean {
  if (!option) return false;
  // Trap distractor: correct only if its cited patch is present (authored absent → wrong).
  if (option.trap_patch_id != null) {
    return activePatchIds.includes(option.trap_patch_id);
  }
  if (option.is_correct_if_patch_present != null) {
    return activePatchIds.includes(option.is_correct_if_patch_present);
  }
  return option.is_correct === true;
}
```

**Step 5 — Run, expect PASS.**
Run: `cd patchwork-kingdom && bun test src/engine/scoring.test.ts`

### Task B3: Remove redundant `is_correct: true` from patch-gated options

For honesty, an option that carries `is_correct_if_patch_present` should not also carry `is_correct: true` (the gate is the determinant).

**Step 1 — Find them:**
Run: `cd patchwork-kingdom && grep -rn "is_correct_if_patch_present" src/data/eras/*.ts`
For each matched option block, if it also has `is_correct: true` on an adjacent line, delete the `is_correct: true` line. (There are ~27 gated options; the redundant flag is what made the gate cosmetic.)

**Step 2 — Verify no behavioral change:** because those patches are always present, scoring is unchanged; this is a correctness-of-intent cleanup.
Run: `cd patchwork-kingdom && bun run build` — expect no TS errors (the field is optional).

### Task B4: Teach the verifier the trap rule

**Step 1 — In `scripts/verify-content.ts`**, locate the loop that checks `is_correct_if_patch_present` references a strictly-earlier-era patch. Add a parallel check for `trap_patch_id`:
- For any option with `trap_patch_id`, resolve the patch's era index and assert it is **>= the deduction's era index** (same-era or later). Fail loudly otherwise (a trap gated on an earlier patch would be always-present → always "correct" → not a trap).
- Keep the existing strictly-earlier assertion for `is_correct_if_patch_present`.

**Step 2 — Run:**
Run: `cd patchwork-kingdom && bun scripts/verify-content.ts`
Expected: `OK — content invariants hold.` (no traps authored yet, so nothing to fail; existing gated options still pass.)

### Task B5: Author two exemplar trap distractors

Pick one deduction in `e_managed_care.ts` and one in `e_aca_era.ts` that currently have a plausible-but-wrong distractor. Convert that distractor into a trap by adding `trap_patch_id` pointing at a **same-era or later** patch it plausibly (but wrongly) invokes, and enrich the reveal/explanation text to name the trap ("this would be the reason only if <patch> already existed — but at this point it doesn't").

- Managed Care exemplar: a distractor that attributes an outcome to `P_ACA_PASSED` or `P_MEDICAID_GAP` (both later-era) → set `trap_patch_id: 'P_ACA_PASSED'`.
- ACA exemplar: a distractor that attributes an outcome to `P_COVID_EXPOSED` (era-endpoint, ungenerated) → set `trap_patch_id: 'P_COVID_EXPOSED'`.

> Read the actual deduction option arrays first (`grep -n "party_deductions" src/data/eras/e_managed_care.ts`) and choose real distractors; do not invent options that don't fit the prompt. Update `en` + `he`.

**Step — Verify:**
Run: `cd patchwork-kingdom && bun scripts/verify-content.ts && bun test src/engine/scoring.test.ts`
Expected: both green.

### Task B6: Commit Phase B

```bash
git add patchwork-kingdom/src/types/index.ts patchwork-kingdom/src/engine/scoring.ts patchwork-kingdom/src/engine/scoring.test.ts patchwork-kingdom/scripts/verify-content.ts patchwork-kingdom/src/data/eras/e_managed_care.ts patchwork-kingdom/src/data/eras/e_aca_era.ts
git commit -m "fix(deduction): add trap_patch_id so the patch chain is mechanically load-bearing; drop redundant is_correct flags"
```

---

# Phase C — Factual fixes (item 3)

All edits are in `src/data/eras/*.ts`. Update `en` **and** `he` for each. After the phase, run `bun scripts/verify-content.ts` and `bun run build`.

### Task C1: Sheppard-Towner self-contradiction (`e_progressive.ts`)

The reveal (line 943) says "no comparable maternal-infant health program again until … 1965 — 36 years later," but the same dilemma's correct deduction `ph_st_a` (line 915) correctly credits the **1935** Social Security Act Title V revival. Fix the reveal to be consistent with Title V.

- **Old (line 943, en, closing sentence):** "…The United States would not have a comparable maternal-infant health program again until the Medicaid maternal health provisions of 1965 — 36 years later."
- **New (en):** "…Federal maternal-infant health grants were not restored until Title V of the Social Security Act in 1935 — and no program at the New Deal's scale reached poor mothers again until Medicaid in 1965."
- Update `he` (line 944) to match.

### Task C2: Mississippi Medicaid (`e_great_society.ts`)

**C2a — arithmetic** ($3,000/yr ≠ $17/day; ≈ $8/day). Card `MS_MEDICAID_NARROW.impact_description` (line 186, en; 187, he):
- Old: "a working-poor family earning above $3,000/year ($17/day) does not qualify"
- New: "a working-poor family earning above $3,000/year (about $8 a day) does not qualify"

**C2b — "immediately" in a 1965 reveal.** Mississippi did not implement Medicaid until ~1969–70. Reveal `D_E3_MEDICAID_FEDERAL` (line 738, en; 739, he):
- Old: "Mississippi immediately set eligibility at levels that excluded most of its poor Black population."
- New: "When Mississippi finally implemented Medicaid at the end of the 1960s, it set eligibility at levels that excluded most of its poor Black population."

### Task C3: Medicare budget-share figures (`e_great_society.ts`)

The chart notes claim Medicare was "0.4%" of the federal budget in 1966 and "1.0%" in 1968, but $3.4B against a ~$135B budget is ~2.5% and $5.7B against ~$178B is ~3.2%. Fix the percentages to be consistent with the dollar values; reconcile the duplicate notes.

- `CHART_MEDICARE_COST.walkthrough.how` (line 134, en; 135, he): change "from 0.4% in 1966 to over 1% by 1968" → "from about 2.5% of the federal budget in 1966 to over 3% by 1968". Keep the "4.5% by 1980, 11% by 2000" tail (those are ~right).
- `historical_data_up_to_now` notes (lines 139–141): change "0.4% of federal budget" → "~2.5% of federal budget", "0.7%" → "~2.9%", "1.0%" → "~3.2%". Keep the "N% above projection" clauses.
- Reconcile the catalyst copy: `CE_MEDICARE_SIGNING.graph_progression_update` notes (lines 303–305) omit the percentages — leave them omitted (the "above projection" phrasing is correct), but ensure no contradictory percentage appears there.

> If uncertain about the exact denominator, prefer removing the specific percentage over asserting a wrong one — but the dollar figures are the anchor, so ~2.5%/~3.2% is defensible.

### Task C4: NFIB v. Sebelius lead plaintiff (`e_aca_era.ts`)

The 26-state challenge was led by **Florida** (Florida v. HHS, consolidated into NFIB v. Sebelius). Texas led the *later* 2018–21 challenge.

- `TX_NO_EXPANSION_2` title (line 210): "Texas Leads Lawsuit + Refuses Expansion" → "Texas Joins the Lawsuit + Refuses Expansion".
- `TX_NO_EXPANSION_2.impact_description` (line 213, en; 214, he): "Texas leads the 26-state coalition that sues to overturn the ACA in NFIB v. Sebelius (2012)" → "Texas joins the 26-state coalition — led by Florida — that sues to overturn the ACA in NFIB v. Sebelius (2012); Texas would go on to lead the later 2018 challenge".
- `M_SCOTUS_ACA` marker (lines 251–253): no lead-plaintiff claim there — leave unless it names Texas.

### Task C5: HMO backlash → Clintoncare reversed causality (`e_managed_care.ts`)

Clintoncare (1993–94) preceded the mid-1990s managed-care backlash, so the backlash cannot have "made Clintoncare possible."

- `D_E4_HMO_FORPROFIT.narrative_reveal` (line 504, en; 505, he), closing: delete "This backlash drove the political opening that made Clintoncare possible — and its failure set the stage for the ACA." Replace with: "This backlash — gag-clause fights, patients'-bill-of-rights battles — came *after* Clinton's 1993–94 attempt had already failed; the opening for reform in 1993 came from the cost crisis and the 1991 Wofford upset, not from a backlash that hadn't happened yet. The unmanaged cost curve is what eventually set the stage for the ACA."

### Task C6: Medicare/Medicaid "two-bill structure" (`e_great_society.ts`)

Both titles were enacted in a single statute (Social Security Amendments of 1965, H.R. 6675 — Wilbur Mills' "three-layer cake").

- `CE_MEDICARE_SIGNING.narrative_context` (line 291, en; 292, he): "The two-bill structure is a political masterpiece: Medicare (Title XVIII) … Medicaid (Title XIX)…" → "The three-layer structure of a single bill — Ways and Means chairman Wilbur Mills' famous 'three-layer cake' (H.R. 6675) — is a political masterpiece: Medicare Part A (Title XVIII) for everyone over 65, Part B physician coverage, and Medicaid (Title XIX) for the poor, with states setting their own eligibility rules."

### Task C7: HMO Act for-profit framing (`e_managed_care.ts`)

The 1973 Act's grants went to public/**nonprofit** HMOs; for-profit dominance came from the 1981 OBRA defunding and 1980s conversions — not the Act "funding for-profits over Kaiser." Distinguish "the Act allowed for-profits to qualify" (true) from "funded them over Kaiser" (false). Soften the unsourced Kennedy "nonprofit-only" and "insurance lobby rewrote it during markup" claims.

- `M_HMO_ACT_SIGNING` marker (line 242, en; 243, he): "It accidentally funds for-profit HMOs over the Kaiser non-profit model" → "It lets for-profit HMOs qualify alongside non-profits; for-profit dominance arrives later, after the 1981 defunding pushed HMOs toward Wall Street capital".
- `CE_HMO_ACT.narrative_context` (lines 266–267): keep the Ehrlichman/Nixon tape detail (accurate); change the closing "the legislation named after the non-profit model accidentally advantages the for-profit version" → "the Act's strict early standards even kept Kaiser itself from qualifying at first; for-profit HMOs were permitted to qualify, but their market dominance came a decade later, after federal grants were cut in 1981." Remove any "insurance lobby rewrote the Act during markup" phrasing if present (line ~351) — replace with a sourced statement that the Act permitted for-profit certification.
- `D_E4_HMO_FORPROFIT.the_historical_dilemma` (line 320, en; 321, he): "Senator Ted Kennedy … wants only non-profit HMOs to qualify for federal support" → "Senator Ted Kennedy … favors the non-profit, comprehensive model and larger federal support; the Nixon administration wants for-profit HMOs to qualify and compete." (Removes the unsourced strict "only non-profit qualify" claim.)
- `narrative_reveal` (line 504): keep the corrected causality from C5; ensure the for-profit-dominance timing (post-1981) is stated, not attributed to the 1973 Act.

### Task C8: Minor Gilded/Progressive factual spots

**C8a — Wiley pre-market approval anachronism (`e_gilded.ts:845–848`).** The 1906 Act was disclosure/labeling only; pre-market safety approval is the 1938 framework. This option (`O_PRE_MARKET_SAFETY`) is also handled structurally in Phase E (it had no real 1906 advocate). Here, at minimum, fix the attribution: `represented_interest` (line 847) — remove the implication that Wiley advocated pre-market approval. See Phase E Task E3 for the full reframe; if Phase E reframes this option, skip C8a.

**C8b — "Federal Mandatory Workers' Compensation" in 1887 (`e_gilded.ts:748–755`).** US workers'-comp statutes date to ~1910–11; in 1887 the labor demand was employers'-liability reform (abolition of the fellow-servant rule). Change option `O_FEDERAL_COMP` title (line 752) "Federal Mandatory Workers' Compensation" → "Federal Employers'-Liability Reform" and adjust the dilemma text (line 748) "demand mandatory workers' compensation" → "demand federal employers'-liability reform — abolishing the fellow-servant rule that let railroads escape injury claims". Keep the reveal's "left to voluntary company plans" (accurate).

**C8c — UK 1897 Act (`e_gilded.ts:806–821`).** The 1897 Workmen's Compensation Act imposed no-fault employer liability but did **not** mandate insurance/bonds, and covered only enumerated dangerous trades. `structural_choice` (line 810): delete "requiring them to carry insurance or post bonds" → "in the enumerated dangerous trades". `key_metric.their_value` (line 820): "~60%" → "~40%" and relabel to note it covers only enumerated trades in 1897.

**C8d — German life expectancy (`e_progressive.ts:513`).** The claim that German industrial-city life expectancy exceeded the US by 4 years by 1920 is unsupported (post-WWI German LE was below the US ~54). Change (line 513, en; 514, he): delete "life expectancy in industrial cities exceeded the US by 4 years by 1920" → "by 1913, statutory sickness insurance covered 14 million German workers — the broadest compulsory coverage in the industrial world." (Drop the LE claim entirely rather than assert a number.)

### Task C9: Verify + commit Phase C

Run: `cd patchwork-kingdom && bun scripts/verify-content.ts && bun run build`
Expected: both green.

```bash
git add patchwork-kingdom/src/data/eras/e_progressive.ts patchwork-kingdom/src/data/eras/e_great_society.ts patchwork-kingdom/src/data/eras/e_aca_era.ts patchwork-kingdom/src/data/eras/e_managed_care.ts patchwork-kingdom/src/data/eras/e_gilded.ts
git commit -m "fix(content): correct factual errors across eras (Sheppard-Towner, MS Medicaid, Medicare budget share, NFIB lead plaintiff, HMO/Clintoncare causality, single-bill 1965, HMO for-profit timing, Gilded/Progressive minors)"
```

---

# Phase D — Catalyst / dashboard spoiler scrubs (item 1)

**Problem:** `buildEraEvents` ([initialState.ts:32](src/store/initialState.ts:32)) concatenates `[...catalysts, ...dilemmas]` then stable-sorts by year, so a **same-year catalyst always fires before its dilemma** — and several catalysts (and browsable geo-dashboard cards) narrate the outcome the player is about to bet on. Since outcome prediction is the only scored act, this breaks the core loop.

**Fix (decided):** Content-scrub — rewrite the spoiling catalysts and dashboard cards to keep the *setup* (what the choice is) and remove the *resolution* (what was chosen / what happened). The catalyst's pedagogical job is to introduce the dilemma's stakes, not to answer it. Do **not** reorder events (reordering would strip the dilemma of its setup context). Also fix the `graph_progression_update` notes that pre-state outcomes and the one internal year mismatch.

All edits update `en` + `he`.

### Task D1: `CE_SS_HEALTH_DROPPED` (`e_new_deal.ts`)

**Year fix:** the event `year` is `1934` (line 282) but the text opens "August 1935." Set `year: 1935` so the year matches its own content. It still sorts before the 1935 dilemma (catalysts are concatenated first).

**Scrub the outcome** from `narrative_context` (lines 284–285). Keep the setup (CES draft included compulsory health insurance; AMA mobilized; the decision is imminent). Remove the resolution/foreshadow: delete "Health insurance will wait — for what turns out to be 30 years," "will die before seeing a national health program enacted," and the "still be visible in the architecture of the ACA in 2010" clause.
- **New closing (en):** "Old-age pensions and unemployment insurance are moving. Health insurance hangs in the balance — the committee's health economist, Dr. Edgar Sydenstricker, has drafted the provisions, and the President must decide whether they survive to the final bill."
- `graph_progression_update` note (line 296): "Health excluded from Social Security — no public baseline created" → "Health insurance provisions under decision — outcome pending" (do not pre-state exclusion).

### Task D2: `CE_HMO_ACT` (`e_managed_care.ts`)

Scrub `narrative_context` (lines 266–267). Keep the Ehrlichman/Nixon tape setup and the fact that the Act permits both non-profit and for-profit HMOs to seek certification. Remove the resolution/irony that answers the dilemma: delete "The structural irony: the legislation named after the non-profit model accidentally advantages the for-profit version" and the "Kaiser itself initially doesn't qualify" outcome framing (that's the reveal's job).
- **New closing (en):** "The bill must set the terms of certification: whether investor-owned, for-profit HMOs may qualify for federal support alongside the non-profit Kaiser model — or whether federal backing is reserved for non-profits. That choice is still open as the bill is drafted."
- `graph_progression_update` (lines 278–280): remove any line pre-stating cost outcomes ("HMOs have not bent the cost curve") → neutral "HMO structure under decision."
- `M_HMO_ACT_SIGNING` marker (lines 240–244): already corrected in Phase C7 to remove "accidentally funds for-profit over Kaiser" — ensure it now reads as setup, not resolution.

### Task D3: `CE_HARRY_LOUISE` (`e_managed_care.ts`)

Scrub `narrative_context` (lines 290–291). Keep the setup (HIAA launches the ad campaign; $14–20M; the plan preserved private insurance; insurers feared regulated-utility status). Remove the resolution: delete "September 26, 1994: Senate Majority Leader George Mitchell declares the bill dead. Health reform disappears from the legislative agenda for 15 years."
- **New closing (en):** "HIAA's member companies face a future as regulated utilities under managed competition — and they are spending accordingly. Whether the campaign actually stops the bill is the question now in play."
- `graph_progression_update` (line 302): "Clintoncare defeated — cost escalation continues unchecked" → "Clintoncare under contest — outcome pending".
- **Geo cards** that state the resolution:
  - `WA_CLINTONCARE_LAUNCH.impact_description` (lines 197–200): delete "The bill will die without ever reaching a floor vote." → "Whether it can survive the coming industry mobilization is undecided."
  - `M_HARRY_LOUISE` marker (lines 251–253): delete "Clintoncare is declared dead September 26, 1994." → "The ads become the defining outside pressure on the bill." (Keep the campaign description.)

### Task D4: `CE_MANDATE_ZEROED` (`e_aca_era.ts`)

Scrub `narrative_context` (lines 290–291). Keep the setup (TCJA is the vehicle; the mandate penalty is the enforcement backbone insurers demanded; three repeal attempts failed incl. the McCain vote; adverse-selection theory). Remove the resolution: delete "In practice: marketplace enrollment drifted down through 2020 — the collapse economists feared never came — and then grew sharply after the American Rescue Plan's 2021 subsidy expansion" and "The structural instability is real — it just hasn't triggered yet."
- **New closing (en):** "Without the penalty, healthy enrollees are no longer required to stay in the pool. Whether adverse selection actually unravels the marketplace — or whether subsidies hold it together — is exactly what remains to be seen."
- `graph_progression_update` (line 302): "Mandate penalty zeroed — adverse selection risk increases" → "Mandate penalty under decision — adverse-selection risk in question". (Note: the reveal for `D_E5_MANDATE` — which correctly reports the death spiral did *not* happen — is preserved and remains the payoff.)

### Task D5: ACA geo cards that pre-state the expansion outcome (`e_aca_era.ts`)

`D_E5_MEDICAID_OPTIONAL` resolves the optional-expansion world; the FL/MS/CA/VA cards and the SCOTUS marker describe that resolved world while browsable. Soften the ones that *assert the resolution as settled fact* while keeping them as period texture. Minimal scrub (do not gut them):
- `MS_MEDICAID_GAP.impact_description` (line 183): keep the poverty framing; the "P_DUAL_SYSTEM's direct consequence" analysis is fine as reveal-adjacent, but this card is browsable pre-reveal — move the explicit "This is P_DUAL_SYSTEM's direct consequence…" sentence out of the card and into the dilemma reveal if not already there, or soften to "state control of eligibility lets the poorest states cover the least."
- `M_SCOTUS_ACA` marker (lines 251–253): this narrates the NFIB ruling that *is* the dilemma's subject. Keep the ruling (it's a real dated event, 2012-06-28) but remove the forward-looking "prevents the ACA from achieving its universal coverage design" verdict clause — that's the reveal's conclusion.
- `FL_NO_EXPANSION`, `CA_COVERED_CALIFORNIA`, `VA_EXPANSION_BALLOT`, `TX_NO_EXPANSION_2`: these describe state-level *facts through 2018–2022* that postdate the dilemma. They are the strongest spoilers if the dilemma asks the player to predict whether expansion would be optional/refused. **Decision:** gate these four cards behind the dilemma by setting their display era/unlock to *after* `D_E5_MEDICAID_OPTIONAL` resolves, OR trim each to remove the explicit outcome verdicts (e.g. VA's "SCOTUS's 'optional expansion' ruling created a long-term structural delay, not a permanent block" is a reveal conclusion — cut it). Prefer trimming the verdict sentences; keep the state facts.

> These ACA geo cards are the mildest of the spoiler class (the player must go looking). If the executor finds gating them by unlock-era is cleaner than trimming prose, that is acceptable — verify the dashboard still renders.

### Task D6: Verify + commit Phase D

Run: `cd patchwork-kingdom && bun scripts/verify-content.ts && bun run build`

```bash
git add patchwork-kingdom/src/data/eras/e_new_deal.ts patchwork-kingdom/src/data/eras/e_managed_care.ts patchwork-kingdom/src/data/eras/e_aca_era.ts
git commit -m "fix(content): scrub catalyst + dashboard spoilers so dilemmas aren't pre-answered before the vote"
```

---

# Phase E — Dilemma-quality fixes (item 4, incl. party positions)

**Problem:** Some dilemmas fail the framework's Phase-2 bar (an option no contemporary actor seriously advocated / the option text telegraphs the answer), and two party positions score a historically-correct reasoner as wrong.

All edits `en` + `he`. Run **both** verifiers after.

### Task E1: `D_E2_TAX_EXEMPT` — replace the fake fork (`e_new_deal.ts`)

The option interests literally print the answer: `O_TAXABLE` = "Tax Equity Principle (never seriously advocated)" (line 571) and `O_TAX_EXEMPT` = "IRS Administrative Ruling + Congress (1954 codification)" (line 575); the `public_health` party is scored advocating the "never advocated" option with a fabricated set of contemporary advocates (lines 603–604, "These warnings were accurate and they were ignored").

**Fix:** Reframe to a *genuine* 1954 fork with real institutional logic on both sides — codify the exclusion permanently vs. leave it a revocable administrative ruling:
- `O_TAXABLE` → replace with `O_LEAVE_REVOCABLE`: title (en) "Leave the Exclusion a Revocable IRS Ruling" / interest "Treasury revenue staff — preserve flexibility to cap or tax later". This was a real position: the 1943 ruling was administrative and could have been narrowed; Treasury staff worried about open-ended revenue loss.
- `O_TAX_EXEMPT` → keep as `O_CODIFY_PERMANENT`: title (en) "Codify the Exclusion Permanently (IRC §106, 1954)" / interest "Congress + employers + Blue Cross — lock in the wartime settlement". Remove the parenthetical that names it as the historical resolution.
- `historical_choice_id` stays the codification option; the reveal already explains the lock-in.
- Rewrite `public_health` party position (lines 601–604): it should advocate `O_LEAVE_REVOCABLE` on the honest ground that keeping it revocable preserved the option of a universal system — **without** claiming contemporaries loudly warned and were ignored (the vault says nobody argued this at the time). Reframe as structural interest, not fabricated advocacy: "A revocable ruling kept the door open to a broader public system; a permanent statutory subsidy would foreclose it."
- Verify the other three parties (`labor_consumer`, `medical_profession`, `private_industry`) still advocate the codification option — their rationales are historically sound and can stay.

### Task E2: `D_E4_ERISA` — make it a real dilemma (`e_managed_care.ts`)

The text admits it fails the bar: "The question nobody voted on explicitly" (line 529) and `O_ERISA_PREEMPT`'s interest = "unintended consequence of pension protection" (line 539). ERISA's health-plan preemption in 1974 was an accident nobody debated — an untestable bet.

**Fix (decided): relocate the contest to the moment it was actually litigated** — *Metropolitan Life Insurance Co. v. Massachusetts* (1985), where states (defending mandated-benefit laws) and insurers/employers (defending the deemer clause / self-insured exemption) genuinely fought over preemption's reach.
- Keep `patch_id`/`P_ERISA_PREEMPTION` and its downstream chain intact (the structural residue is unchanged).
- Change the dilemma `year` to 1985 and rewrite `the_historical_dilemma` (lines 528–531) to pose the *Metropolitan Life* question: after ERISA, may a state still enforce mandated-benefit laws against insured employer plans (the savings clause), while self-insured plans stay exempt (the deemer clause)? Both sides had serious advocates (NAIC + state legislatures vs. the Business Roundtable + insurers).
- Rewrite both option interests to name **real** advocates (remove "(after 1974)" and "(unintended consequence…)"). `O_STATE_AUTHORITY` = "NAIC + state legislatures — preserve the savings clause"; `O_ERISA_PREEMPT` = "Business Roundtable + large self-insured employers — defend the deemer clause".
- Verify party positions (lines 542–570) still make structural sense at 1985; adjust rationales to the *Metropolitan Life* framing. The reveal (line 713) should explain the split outcome the Court actually reached (states may regulate *insured* plans; self-insured plans remain exempt) as the structural residue that entrenched the self-insured escape hatch.

> This keeps Era 4 at three dilemmas (no flow change) and satisfies the ≥2-real-advocates rule. If the executor judges the relocation too heavy, the fallback is to convert `D_E4_ERISA` into a catalyst (dropping Era 4 to two dilemmas) — but relocation is preferred because it preserves the bet and the patch.

### Task E3: `D_E0` drug-safety fork — real 1906 losing option (`e_gilded.ts`)

`O_PRE_MARKET_SAFETY` (lines 845–848) attributes 1938-era pre-market approval to Harvey Wiley — not a real 1906 option. The genuine 1906 contest was disclosure/labeling vs. **strong adulteration-ban + federal enforcement** (Wiley's actual fight), vs. leaving it to the states.
- Replace `O_PRE_MARKET_SAFETY` with `O_STRONG_ADULTERATION`: title (en) "Federal Adulteration Ban with Seizure Power" / interest "Harvey Wiley (Bureau of Chemistry) — ban and seize adulterated/misbranded goods". This is what Wiley actually advocated and is a serious losing-margin option (the 1906 Act's enforcement was weaker than Wiley wanted).
- Keep the historical resolution (disclosure/labeling regime) and its excellent 1937 Elixir Sulfanilamide → 1938 FDCA arc in the reveal.
- Fix the deduction `ph_pm06` (line 982) flagged as a *prospective* spoiler ("What future disaster made Congress fix this?") — reframe as retrospective per the framework's sequencing rule: "Given the 1906 Act could police labels but not remove a dangerous drug, what structural gap did that leave?" (Answer reasons from what already exists, not from a future event.)

### Task E4: Party position — labor & the AALL bill (`e_progressive.ts`, `D_E1_NHI`)

`labor_consumer.advocated_option_id` = `O_PASS_NHI` (line 319), but the dominant labor voice (AFL/Gompers) **opposed** the AALL compulsory-insurance bill — and the party's own deduction `lc_nhi_a` (lines 355–360) teaches that opposition. A player who knows Gompers loses points.

**Fix:** Align the scored advocacy with history. Change `labor_consumer.advocated_option_id` to the option representing labor's actual position (the anti-compulsory / voluntarist option — identify it among `D_E1_NHI`'s options; if the only options are pass/defeat, set it to the defeat/oppose option). Rewrite the rationale (lines 321–322) to state the AFL's real reasoning (Gompers feared state insurance would make unions' mutual-aid role — and thus unions — dispensable), instead of "The AFL leadership under Gompers made a tactical error opposing it." Keep the structural point that *workers'* interest arguably favored coverage, but the *institutional labor position* (what the party advocated) was opposition — which is what the vote scores.

> Read all `D_E1_NHI` options first (`grep -n "O_" e_progressive.ts` around the dilemma) to pick the correct `advocated_option_id`. Ensure consistency with deduction `lc_nhi_a`.

### Task E5: Party position — insurers & the 2017 mandate (`e_aca_era.ts`, `D_E5_MANDATE`)

`private_industry.advocated_option_id` = `O_ZERO_MANDATE` (line 795), but insurers (AHIP/BCBSA) lobbied to **keep** the mandate — and `O_KEEP_MANDATE`'s own `represented_interest` names "Insurance Industry" (line 772). The `pi_mn` deduction even acknowledges insurers "lobbied FOR the individual mandate."

**Fix:** Change `private_industry.advocated_option_id` to `O_KEEP_MANDATE`. Rewrite the rationale (lines 797–798) to reflect the insurers' real adverse-selection interest in keeping the mandate. Leave `O_ZERO_MANDATE` attributed to the Republican congressional majority / donor network (already its `represented_interest`, line 776) — but that interest is not the `private_industry` party, so it drives the *historical outcome* (revealed unconditionally), not this party's advocacy. Confirm the reveal still explains that the mandate was zeroed despite insurer preference (outcome ≠ any single party's advocacy — exactly the framework's point).

### Task E6: Verify + commit Phase E

Run: `cd patchwork-kingdom && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts && bun run build`
Expected: all green. (Party-position changes affect the entity graph's derived alignment — the entity-graph verifier must pass.)

```bash
git add patchwork-kingdom/src/data/eras/e_new_deal.ts patchwork-kingdom/src/data/eras/e_managed_care.ts patchwork-kingdom/src/data/eras/e_gilded.ts patchwork-kingdom/src/data/eras/e_progressive.ts patchwork-kingdom/src/data/eras/e_aca_era.ts
git commit -m "fix(content): repair dilemmas that fail the genuine-dilemma bar (tax-exempt fork, ERISA→1985 Met Life, 1906 drug safety) and align labor/insurer party advocacy with history"
```

---

# Phase F — Character deprecation (item 7)

**Problem:** `C_PATENT_DOC` is a coherent physician-guild/AMA interest for eras 0–3, then flips to **PhRMA** (era 4) and a **health-insurance CEO** (era 5) — opposing structural positions under one "Medicine Man" slot. `C_RAILROAD_CORP` flips from employer-**purchaser** (eras 0–2) to provider/hospital **capital** (eras 3–5). `C_LABOR_LEADER`'s Progressive incarnation is mislabeled "AALL Health Insurance Advocate" (the AALL was an academic body; the AFL opposed its bill).

**Key architecture fact:** there is **no `selectCharactersForCurrentEra`**. Characters surface only via the entity graph's `resolveEntityNode` ([selectors.ts:680–698](src/engine/selectors.ts:680)), which falls back to `Object.values(char.evolution_history)[0]` when the requested era's entry is missing — i.e. deleting an era entry currently substitutes the **era-0** identity (worse). All `characters_involved` arrays are empty.

**Fix (decided — "deprecate from game"):** When a character's institutional identity would break in an era, *retire* the character for that era (no incarnation shown) rather than forcing a mismatched one. Concretely: remove the offending era entries, change the fallback so a missing entry means **absent** (return `null`), and prune any entity-graph edges that reference the retired character in those eras.

### Task F1: Change the fallback so a missing era entry = absent

**File:** `src/engine/selectors.ts` (~line 687).

- Change `const evo = char.evolution_history[eraId] ?? Object.values(char.evolution_history)[0]` to `const evo = char.evolution_history[eraId]` and, immediately after, `if (!evo) return null` (the character is retired for this era — do not render a stale identity).
- Verify no other caller relies on the old fallback: `grep -rn "evolution_history" src/`.

**Step — build:** `cd patchwork-kingdom && bun run build` (expect no TS errors; `evo` is now possibly-undefined only where we return null).

### Task F2: Retire `C_PATENT_DOC` after Great Society (`characters.ts`)

- Delete the `E_MANAGED_CARE` entry (lines 45–53) and the `E_ACA_ERA` entry (lines 54–62). The character now spans E_GILDED–E_GREAT_SOCIETY only — a clean, unbroken physician-guild/AMA interest.

### Task F3: Retire `C_RAILROAD_CORP`'s purchaser slot after New Deal (`characters.ts`)

The employer-purchaser interest (Railroad Syndicate → NAM → US Chamber) is coherent for eras 0–2. From Great Society on it flips to provider/hospital capital.
- Delete the `E_GREAT_SOCIETY` (160–168), `E_MANAGED_CARE` (169–177), and `E_ACA_ERA` (178–186) entries. The character spans E_GILDED–E_NEW_DEAL only.

> This formalizes the "employer-purchaser position vanishes mid-game" observation as an explicit retirement rather than a silent identity flip. (Provider/PE capital is a distinct interest; the review noted insurers/provider-capital "deserve their own character" — creating those is out of scope for this deprecation task and is recorded as follow-up in Phase H.)

### Task F4: Fix the `C_LABOR_LEADER` Progressive mislabel (`characters.ts`)

This character is genuinely labor across all eras — only the Progressive label is wrong (AALL ≠ labor; the AFL opposed the AALL bill). No retirement; relabel.
- `E_PROGRESSIVE` entry (lines 80–88): change `displayed_name` (line 81) "Samuel Greaves Jr., AALL Health Insurance Advocate" → "Samuel Greaves Jr., AFL Union Organizer"; change `symptom_hint` (line 85) "He now carries a draft bill for compulsory health insurance — a bill that will be buried without a vote." → "He watches the AALL's compulsory-insurance bill with suspicion — his federation fears a state program would make the union's own sick funds, and the union itself, dispensable." (Aligns with the corrected `D_E1_NHI` labor position from Task E4 and the `lc_nhi_a` deduction.)
- Update `he` for both.

### Task F5: Prune entity-graph edges referencing retired characters

Retired characters must not be dangling edge targets in eras where they no longer exist, or `verify-entity-graph.ts` will fail.

- Find edges: `cd patchwork-kingdom && grep -rn "C_PATENT_DOC\|C_RAILROAD_CORP" src/data/eras/*.ts src/data/*.ts` — focus on `revealed_relationships` in `e_managed_care.ts` and `e_aca_era.ts` (eras 4–5) and `e_great_society.ts` (era 3, for the railroad slot).
- For each `revealed_relationships` entry that names a retired character as a node in a retired era, either remove that relationship or retarget it to the correct surviving actor (e.g. an org in `orgs.ts` such as PhRMA, an insurer, or HCA/PE). Prefer retargeting to a real org node over deletion so the graph stays rich; add the org to `src/data/orgs.ts` with an `interest` line if it doesn't exist (the verifier fails on missing interests).

**Step — verify:** `cd patchwork-kingdom && bun scripts/verify-entity-graph.ts`
Expected: `OK — entity graph is in sync with content.` (nodes/edges count will drop; warnings must be 0).

### Task F6: Build + commit Phase F

Run: `cd patchwork-kingdom && bun run build && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts`

```bash
git add patchwork-kingdom/src/data/characters.ts patchwork-kingdom/src/engine/selectors.ts patchwork-kingdom/src/data/eras/*.ts patchwork-kingdom/src/data/orgs.ts
git commit -m "fix(characters): retire C_PATENT_DOC (after Great Society) and C_RAILROAD_CORP purchaser slot (after New Deal) instead of flipping identity; relabel labor's Progressive incarnation; absent-era fallback returns null; prune/retarget entity-graph edges"
```

---

# Phase G — Remove the four-metric system (item 2)

**Decision:** Remove the whole macro-metric system (the four saturating founder gauges: Federal Authority, Labor Protection, Private Market Power, Institutional Debt). **Keep** the historical statistical charts (`stat_chart`/`stat_figure`, `historical_charts`), the generic chart-walkthrough machinery, patch cards, penalty scoring, the entity graph, and dockets.

**Trap flagged by investigation:** `MetricTrajectoryWidget` ("Structural Metrics — Era Trajectory") *looks* like a kept Recharts chart but plots the four founder metrics — it is part of the metric system and must be **removed**. The generic `walkthroughQueue`/`DASHBOARD_WALKTHROUGH` machinery is chart-driven and **stays**.

Work top-down: types → state/reducer → selectors/context → components → data → i18n → walkthrough modal. After each group, `bun run build` to surface breakages early.

### Task G1: Types (`src/types/index.ts`)

Delete:
- `MacroMetrics`, `MetricModifiers` type aliases (lines 43–46).
- `FounderMetricId` (lines 48–53) — zero consumers.
- `metrics_modifiers` on `StructuralDebt` (line 60).
- `patchData.metrics_modifiers` inside `DashboardWidget` (lines 253–257 — remove only the `metrics_modifiers` line; keep `patch_id`, `penalty_points`).
- `Checkpoint.macroMetrics` / `macroMetricsPrev` (lines 454–455).
- `GameState.macroMetrics` / `macroMetricsPrev` (lines 515–518).
- `'metric_panel'` from `DashboardWidgetType` (line 220).

`bun run build` will now report every downstream break — use it as a worklist.

### Task G2: State + reducer

- **`src/store/initialState.ts`:** delete `widget_metric_panel` from `dashboardWidgets` (lines 54–63; keep `widget_entity_graph` 64–73); delete `macroMetrics`/`macroMetricsPrev` init (lines 75–81).
- **`src/store/reducerHelpers.ts`:** delete `applyMetrics` (lines 3–11); keep `addPoints`; drop `MacroMetrics, MetricModifiers` from the import (line 1).
- **`src/store/gameReducer.ts`:** drop `applyMetrics` from import (line 6); in `reconstructWorldUpToEra` remove `macroMetrics` init/apply/return (lines 111, 155, 168) and drop `metrics_modifiers` from the patchWidget `patchData` (line 162 area, keep `patch_id`/`penalty_points`); `snapshotCheckpoint` remove `macroMetrics`/`macroMetricsPrev` (lines 84–85); `APPLY_DILEMMA_OUTCOME` remove `let macroMetrics` (364), the `applyMetrics` call (371), the `macroMetrics`/`macroMetricsPrev` in `baseState` (402–404), and drop `metrics_modifiers` from the patchWidget `patchData` (line 388); `REWIND_TO_CATALYST` remove `macroMetrics`/`macroMetricsPrev` (677–678); `DEV_JUMP_TO_ERA` remove `macroMetricsPrev: {}` (717). **Keep** the walkthrough-queue builder (lines 52–76) and `widgetHasWalkthrough` untouched (chart-driven).

`bun run build` after this group.

### Task G3: Selectors + context

- **`src/engine/selectors.ts`:** delete `MetricTrajectoryPoint` (456–466) and `selectMetricTrajectory` (476–514); remove `PatchDetail.modifiers` field (91) + assignment (105) (keep the rest of `PatchDetail`); remove `EraVerdictEntry.modifiers` (577) + assignment (626) (keep the rest of `selectEraVerdicts`).
- **`src/store/GameContext.tsx`:** delete import of `selectMetricTrajectory` (29), `type MetricTrajectoryPoint` (32), the `metricTrajectory` field (73) and its assignment (156).

`bun run build`.

### Task G4: Components — whole-file deletes

Delete:
- `src/components/MetricsPanel.tsx`
- `src/components/widgets/MetricPanelWidget.tsx`
- `src/components/widgets/MetricPanelWithPatches.tsx`
- `src/components/widgets/MetricTrajectoryWidget.tsx`

### Task G5: Components — surgical edits

- **`src/components/widgets/WidgetCard.tsx`:** delete import of `MetricPanelWidget` (line 3) and its render branch (line 77).
- **`src/components/widgets/PatchCardWidget.tsx`:** delete `import { listMetrics }` (3) and the "Metric impact" block (16–33); keep description + penalty box.
- **`src/components/Dashboard.tsx`:** delete imports `listMetrics` (5), `MetricTrajectoryWidget` (6), `MetricPanelWithPatches` (4); delete the four medium tile components `DesktopMetricTiles` (105–140), `NewsprintMetricTiles` (164–197), `FederalMetricTiles` (212–246), `GreenbarMetricTiles` (267–308); delete the `metricWidget`/`patchWidgets` lookups (312–313); remove `'metric_panel'` from the `otherWidgets` filter (367); delete every `metricWidget &&` metrics block and every trajectory block at the line ranges listed in the removal map (desktop 719–725/761–766, newsprint 804–810/934–939, federal 953–961/1071–1078, greenbar 1086–1093/1203–1210, frameless 1268–1271 and the `MetricPanelWithPatches` call 1280–1282 within 1278–1286). Review each two-column row for a now-empty column (cosmetic; flex survives).
- **`src/components/DilemmaModal.tsx`:** delete `import { getMetricConfig }` (5); delete `debtTotal`/`signedDebtTotal` (39–40); in all five reveal branches remove the `Object.entries(debt.metrics_modifiers).map(...)` metric-row loops (desktop 799–820, newsprint 885–905, federal 1017–1037, greenbar 1104–1124, frameless 1272–1293) **keeping** each patch-identity + penalty header; the desktop/federal debt-box legends use `desktop_rec_debt {total}` / `federal_rec_debt {total}` — reword those i18n keys to drop `{total}` (Task G7).
- **`src/components/GameOver.tsx`:** delete `import { MetricsPanel }` (3); delete `final_metrics` label + `<MetricsPanel/>` (50–55); in the "All Structural Patches Applied" block delete the `p.modifiers` line (68–70), keep the patch list.
- **`src/components/ScoreBoard.tsx`:** delete `import { getMetricConfig }` (9); delete the `v.modifiers` metric rows in the Verdict Ledger (544–573), keep the patch name + penalty header (534–543).
- **`src/components/CaseBoard.tsx`:** no change (only a comment mentions metrics).

`bun run build` after this group; fix any missed reference it reports.

### Task G6: Data

- Delete `src/data/metrics.ts` (whole file — founder registry, only consumed by the deleted/edited metric components).
- Delete all 16 `metrics_modifiers: { ... }` blocks inside `structural_debt_generated` across `src/data/eras/*.ts` (gilded 3, progressive 3, new_deal 2, great_society 2, managed_care 3, aca 3). Since the type field was removed in G1, every block must go or the build fails.

`bun run build`.

### Task G7: i18n (`src/i18n/index.ts`)

Delete dead keys (both `en` and `he` lines): `metrics_title` (69/664), `labor_protection` (71/666), `metrics_changed` (129/724), `final_metrics` (149/744), `mini_dashboard_toggle` (170/765), the `wt_s5_*` block (233–242/828–837), trajectory keys `trajectory_title/_federal/_labor/_market/_debt` (439–443/1034–1038), and the dashboard metric/trajectory legend keys (`dash_live_metrics`, `desktop_dash_legend_metrics`, `desktop_dash_legend_trajectory`, `newsprint_dash_trajectory`, `federal_dash_metrics_label`, `federal_dash_trajectory`, `greenbar_dash_metrics_label`, `greenbar_dash_trajectory`) with their HE counterparts.
**Reword (keep key, drop `{total}` var):** `desktop_rec_debt` (374), `federal_rec_debt` (503) — remove the `{total}` interpolation. Keep `newsprint_rec_debt`, `greenbar_rec_debt`, `reveal_patch_line`, `structural_debt_label`, `verdict_ledger`, `verdict_penalty_pts`.

> `TranslationKey` is inferred; a deleted key referenced anywhere makes `bun run build` fail — let it guide you.

### Task G8: WalkthroughModal (`src/components/WalkthroughModal.tsx`)

Removing metrics means the intro walkthrough's step 5 (the metrics step) is gone:
- Set `TOTAL_STEPS = 4` (line 5); delete the `StepMetrics` component (141–166) and its `step === 5` render (line 46).

### Task G9: Optional orphan cleanup (mini-dashboard)

`miniDashboardOpen` state + `TOGGLE_MINI_DASHBOARD` action + `toggleMiniDashboard` (GameContext 88/114–116) + `mini_dashboard_toggle` i18n are already fully orphaned (no renderer). Remove them for tidiness (safe; unrelated to charts). If any reference resists, leave it — it's not load-bearing.

### Task G10: Full build + smoke + commit Phase G

Run: `cd patchwork-kingdom && bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts`
Expected: all green.

Smoke-test the dashboard renders (historical charts still present, no metric gauges) via the preview tools (start dev server, load a mid-game era, screenshot). Confirm no console errors and that `stat_chart` widgets still render.

```bash
git add -A patchwork-kingdom/src
git commit -m "feat(metrics): remove the saturating four-metric macro system (gauges, trajectory, modifiers, walkthrough step) — keep historical charts intact"
```

---

# Phase H — Final gate + docs + memory

### Task H1: Full verification

Run, all must be green:
```bash
cd patchwork-kingdom
bun run build
bun test
bun scripts/verify-content.ts
bun scripts/verify-entity-graph.ts
```

### Task H2: Playthrough smoke test

Using the preview tools (never Bash for the dev server), start the dev server and walk one full era end-to-end: catalyst gate → dashboard → party pick → deduction → vote → reveal → scoreboard. Confirm:
- No catalyst/dashboard text pre-states the dilemma outcome (Phase D).
- A wrong all-in in a late era costs meaningfully; the three stake levels feel distinct (Phase A).
- No four-metric gauges anywhere; historical charts still render (Phase G).
- Retired characters (PhRMA/insurer/PE incarnations) no longer appear in the entity graph for eras 4–5 (Phase F).
Screenshot the reveal and scoreboard as evidence.

### Task H3: Update `patchwork-kingdom/CLAUDE.md`

- **Scoring section:** document the new `STAKE_TABLE` (concave reward / convex penalty), mastery-scaled penalty, and the resulting confidence bands; correct the stale "+10 to +70" range.
- **New subsection "Deduction mechanic (why the patch gate is real)":** write the explanation from Phase B — under unconditional resolution an earlier-patch gate always fires, so discrimination requires `trap_patch_id` distractors gated on not-yet-active patches. Document the field and the verifier rule.
- **Remove/adjust** all references to the four macro-metrics, `metrics_modifiers`, `MetricsPanel`, `MetricTrajectoryWidget`, `DASHBOARD_WALKTHROUGH` metric step, and the `data/metrics.ts` line in the architecture map.
- **Known Issues:** remove #1's stale `selectCharactersForCurrentEra` reference (confirmed nonexistent); note character retirement + the `resolveEntityNode` null-fallback.
- **Adding a New Era checklist:** drop the `metrics_modifiers` / `metricConfig` steps.

### Task H4: Update the framework Feedback Log

Append a `[PENDING]` entry to the parent `../CLAUDE.md` Feedback Log noting: (a) the catalyst-before-dilemma spoiler was a *mechanism-level* recurrence of a previously "fixed" content issue — Phase 1 (era/event sequencing) should warn that same-year catalyst/dilemma ordering can re-introduce spoilers; (b) under unconditional resolution, a patch-conditioned deduction only discriminates via *not-yet-active* patch traps — worth generalizing into Phase 4's sequencing note.

### Task H5: Update memory

Update `~/.claude/projects/.../memory/project-prod-audit-2026-07-05.md` (or add a new `project-content-fixes-2026-07-21.md` + MEMORY.md pointer) recording: the four-metric system was removed (not rebalanced); scoring was made concave/convex with mastery-scaled penalty; the deduction mechanic now uses `trap_patch_id`; three characters were retired/relabeled; and the catalyst-spoiler mechanism at `initialState.ts` `buildEraEvents`.

### Task H6: Final commit

```bash
git add -A
git commit -m "docs(content-fixes): update CLAUDE.md, framework feedback log, and memory for the seven-item content fix pass"
```

---

## Risk / sequencing notes for the executor

1. **Phases A, B are isolated engine changes** — safest first, TDD-gated.
2. **Phases C–F are data edits** — each ends on both verifiers green. Do not batch across phases without a green gate; the verifiers are your safety net.
3. **Phase G is the largest surgery** — do it last, top-down (types first so `bun run build` becomes your worklist), and keep the historical-chart / generic-walkthrough machinery untouched. The `MetricTrajectoryWidget` is the one "looks like a chart but isn't" trap.
4. **Bilingual parity** is a silent failure mode — every content task touches `en` and `he`.
5. **Out of scope (recorded as follow-up in H4/H5, not done here):** creating dedicated new characters for the pharma / insurer / provider-capital interests that eras 4–5 lose when `C_PATENT_DOC` and `C_RAILROAD_CORP` retire; full rollout of `trap_patch_id` distractors to all 27 gated deductions (Phase B does two exemplars).

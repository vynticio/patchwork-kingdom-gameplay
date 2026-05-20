# Patchwork Kingdom — Follow-up Todos

Tracked work items deferred from `docs/plans/2026-05-20-15-flow-restructure.md`.

## Open

### 1. Remove `CharacterEvolution.deduction_challenge`
**Why:** During the flow-restructure (Plan 15), deductions moved off Characters and onto Dilemmas (`Dilemma.party_deductions`). The character-tied deduction field is kept as flavor text only — it is no longer scored. Once all dilemmas in all 6 eras have `party_deductions` populated, this field can be removed from the type and all era data files.

**Acceptance:**
- All dilemmas in `src/data/eras/*.ts` have a complete `party_deductions: Record<PartyId, DeductionChallenge>`.
- `CharacterEvolution.deduction_challenge` removed from `src/types/index.ts`.
- All `evolution_history[eraId].deduction_challenge` blocks removed from era data files.
- `src/engine/scoring.ts:scoreDeduction()` removed or marked unused.
- `bun run build` passes.

### 2. Migrate remaining 5 eras to `party_positions` + `party_deductions`
**Why:** Plan 15 ships a vertical slice — only `E_GILDED` has the new per-party content. The other 5 eras are gated behind a "coming soon" overlay. This todo unlocks them.

**Per-era sub-items:**
- [ ] `E_PROGRESSIVE` (1900–1929)
- [ ] `E_NEW_DEAL` (1929–1945)
- [ ] `E_GREAT_SOCIETY` (1945–1980)
- [ ] `E_MANAGED_CARE` (1980–2010)
- [ ] `E_ACA_ERA` (2010–present)

**Per-era acceptance:**
- Each dilemma in the era has `party_positions: Record<PartyId, { advocated_option_id, rationale }>` filled for all four parties.
- Each dilemma has `party_deductions: Record<PartyId, DeductionChallenge>` with party-tailored questions.
- Optional: `priming_metric` populated where it sharpens the party-pick moment.
- "Coming soon" overlay removed for that era in `Dashboard` / `EraIntro` (or wherever it lives — see Plan 15 Task 10.4).

### 3. Generate party SVG assets
**Why:** Plan 15 wires `Party.svg` paths into the type system and UI but emoji fallbacks remain because asset generation is out of scope. Run the prompt generator to produce the four SVGs.

**Spec (already in plan 15):**
- 64×64 viewBox, single-color (party accent), transparent background, ~1.5px stroke, no text, no gradients.
- `labor_consumer.svg` (emerald), `medical_profession.svg` (sapphire), `private_industry.svg` (amber), `public_health.svg` (violet).
- Save to `public/assets/parties/<id>.svg`. Reference via `/assets/parties/<id>.svg`.

## Completed

(none yet)

# Plan 14 — Full Game Narrative Flow Schema

> **For Claude:** This is a *reference* plan, not an implementation plan. It documents what already exists across `src/types`, `src/store/gameReducer.ts`, `src/data/`, and `src/App.tsx`. Update it when the state machine, game data, or narrative arc changes — do not let it drift.

**Purpose:** The single canonical map of how *Patchwork Kingdom* flows from first paint to game over — across three layers:

1. **Layer 1 — Narrative Arc.** What the player experiences as a story. 6 eras, 15 dilemmas, 3 evolving characters, 4 metrics in tension. The structural-debt accumulation as a told sequence.
2. **Layer 2 — Engineering State Schema.** Every `GamePhase`, every `GameAction` that enters/exits it, every overlay that can appear on top of it, every reducer-driven state mutation. The contract between `App.tsx` and `gameReducer.ts`.
3. **Layer 3 — Data Contract Schema.** Field-by-field semantics of `GameState` and `gameData`. The contract between `gameData.ts` content and the engine that reads it.

The three layers describe **the same flow** from three altitudes — story, mechanics, and data shape. Each row in one layer maps to rows in the others.

---

## Cross-Layer Map (read this first)

| Narrative beat | Phase (Layer 2) | Data read (Layer 3) | Data written |
|---|---|---|---|
| "Who am I, who's playing?" | `SETUP` | `parties[]`, `playerColors[]` | `players[]`, `defaultPlayerCount` |
| "We arrive in an era" | `ERA_INTRO` | `Era.name`, `years`, `theme_description`, `eraMeta[id].visualIdentity` | spawn `stat_chart` + `character_card` widgets |
| "Each player picks a structural lens" (first era only) | `PARTY_SELECT` | `parties[]` | `players[i].partyId` |
| "A historical event hits the timeline" | `CATALYST_GATE` | `Era.catalyst_events[k]` | append `DataPoint[]` to `chartData[chartId]`, spawn `catalyst_card` widget |
| "Study the world before deciding" | `DASHBOARD` | `era_dashboard.*`, `chartData`, `macroMetrics`, `dashboardWidgets` | `selectedStateCode`, glossary/mini-dashboard toggles |
| "How many of us vote on this one?" | `DILEMMA_PLAYER_SELECT` | `currentDilemma.topic` | `currentDilemmaPlayerCount` |
| "Why do these actors behave this way?" | `CHARACTER_DETECTIVE` | `charactersForEra[].evolution_history[eraId]`, `activePatchIds` | `characterAnswers`, `players[].score` |
| "Vote — secret, hot-seat, no take-backs" | `DILEMMA_VOTE` (+ Pass screen) | `currentDilemma.options` | `currentVotes[]`, `votingPlayerIndex`, `showPassScreen` |
| "History reveals what actually happened" | `DILEMMA_REVEAL` | `historical_truth_node` | `macroMetrics`, `activePatchIds`, `players[].score`, spawn `patch_card` widget |
| "Era results — who got what right" | `ERA_SCORE_BOARD` | `sortedPlayers`, `activePatchDetails` | (advance pointers on `NEXT_ERA`) |
| "The system you never designed" | `GAME_OVER` | full `state` snapshot | `RESTART_GAME` reset |

All three layers below are normalized against this table. If you change a row, update all three layers.

---

# Layer 1 — Narrative Arc

> The player is told: *You cannot change history. You can only develop a better model of how it worked.* Everything below is in service of that single pedagogical contract.

## 1.0 Opening — Before any era

The app boots cold into `SETUP` (player names) → `ERA_INTRO` for `E_GILDED`. On first device-load, the `WalkthroughModal` overlays everything for 5 skippable steps: *You are a historical analyst → Each round has five phases → Scoring → Structural debt → The four metrics*. It writes `localStorage.pk_walkthrough_seen='true'` and never returns unless the player hits **Replay Tutorial** on `GameOver`.

The four metrics begin at **(Federal 50, Labor 50, Market 50, Debt 0)**. The system isn't neutral — it's mid-history, with no patches yet active. The Causal Entity Graph and Metric Panel widgets are already on the dashboard but mostly empty; they fill as the game runs.

## 1.1 Act I — The Gilded Age (1875–1891)

**Dominant logic:** No regulatory architecture exists. Public health is a municipal matter, medicine is a marketplace, and labor is unrepresented. The player walks into a system that is *not yet a system*.

**Catalysts the era opens with:**

- `CE_RAILROAD_ACCIDENT` — A grade crossing wreck makes worker injury a national story.
- `CE_PATENT_MED_BOOM` — Cocaine tonics outsell physicians; the AMA hasn't yet asserted authority.

**Characters introduced** (the same three persist for the entire game):

| Character | Era 0 face | Why they're here |
|---|---|---|
| `C_PATENT_DOC` — *The Medicine Man* | The Snake-Oil Pitchman | Sells unregulated tonics; lobbies against compulsory anything. |
| `C_LABOR_LEADER` — *The Labor Organizer* | The Strike Captain | Organizes railroad workers; pushes for employer liability. |
| `C_RAILROAD_CORP` — *The Railroad Barons* | The Corporate Concession | Builds in-house ambulance corps to *avoid* statutory liability. |

**Dilemmas the player faces, in order:**

1. **`D_E0_VAX` — Mandatory Smallpox Vaccination.** *Historical outcome:* `O_MANDATE` (Massachusetts passes it). *Patch installed:* `P_VAX_MANDATE` — establishes a compulsory-public-health precedent that the AMA will later cite as the legitimacy basis for licensing monopoly.
2. **`D_E0_RAILROAD` — Railroad Worker Compensation.** *Historical outcome:* `O_COMPANY_PLANS` (employer-run injury plans win out over statutory liability). *Patch installed:* `P_EMPLOYER_TIE` — the foundational graft point. Every subsequent attempt at non-employer health coverage now has to fight gravity.
3. **`D_E0_PATENT_MED` — Regulation of Patent Medicines.** *Historical outcome:* `O_NO_REGULATION` (federal abstention). *Patch installed:* `P_PATENT_MED_VOID` — the regulatory vacuum the AMA will fill in 1912.

**Leaving Era 0:** Three patches are active. The player has not yet *felt* their weight — the metric needle barely moves. The pedagogy is establishing baseline; the cost arrives next era.

> **Deduction sequencing constraint:** Era 0 character deductions have `is_correct_if_patch_present` set to `undefined` because **no patches exist when the player first meets these characters.** Era N≥1 deductions reference only patches from Era ≤N-1. The reducer enforces this via `scoreDeduction()`; see Known Issues #1 in the project `CLAUDE.md` for an Era-0 bug.

## 1.2 Act II — The Progressive Era (1910–1920)

**Dominant logic:** Reform momentum. The American Association for Labor Legislation (AALL) writes a national health insurance bill modelled on Germany's. Theodore Roosevelt runs on it in 1912. Then it dies.

**Catalysts:**

- `CE_FLEXNER` — The Flexner Report (1910) gives the AMA a scientific justification for closing half of US medical schools.
- `CE_AALL_BILL` — The AALL drafts the first serious NHI proposal.

**Character evolution (same actors, new face):**

- `C_PATENT_DOC` → *Doctor of the New Science* (the AMA-credentialed physician — same economic interest as the patent doctor, now wearing a license).
- `C_LABOR_LEADER` → *Gompers, AFL* (organizes labor *against* NHI — he wants employer benefits to be the union's bargaining leverage, not the government's). **This is the dilemma's emotional core: labor opposes the policy that would seem to help labor.** Players who picked the `labor_consumer` party are asked to predict an outcome where their structural twin betrays them.
- `C_RAILROAD_CORP` → *Insurance Industry Birth* — the first commercial sickness funds.

**Dilemmas:**

1. **`D_E1_NHI` — National Compulsory Health Insurance.** *Historical outcome:* Defeated. *Patch installed:* `P_NHI_DEFEAT` (requires `P_EMPLOYER_TIE` + `P_FLEXNER_MONOPOLY`). This is the first patch with prerequisites — a falsifiable counterfactual: *without* employer-tied healthcare from Era 0, the AFL would not have had a reason to oppose NHI.
2. **`D_E1_FLEXNER_MONOPOLY` — Who Controls Medical Licensing?** *Historical outcome:* AMA wins state licensing authority. *Patch installed:* `P_FLEXNER_MONOPOLY` (requires `P_PATENT_MED_VOID`). The Gilded-Age regulatory void is now permanently filled — by a private trade association.

**Leaving Era 1:** Five patches active. The path closed. The metric trajectory shows the first clear divergence: Federal Authority flat, Market Power rising, Labor Protection falling. The player has not seen a "good outcome" yet, and that is intentional.

## 1.3 Act III — The New Deal Era (1929–1945)

**Dominant logic:** Crisis opens a window. FDR's brain trust drafts the Social Security Act. Health insurance is in the first draft. It is removed.

**Catalysts:**

- `CE_BLUE_CROSS` — Hospitals invent prepayment to survive the Depression.
- `CE_SS_HEALTH_DROPPED` — Frances Perkins removes the health title to save the rest of Social Security.

**Character evolution:**

- `C_PATENT_DOC` → *Morris Fishbein, JAMA editor* — AMA lobbyist who threatens FDR.
- `C_LABOR_LEADER` → *CIO at the bargaining table* — wartime wage freeze turns benefits into the only wage-equivalent labor can extract. Labor permanently captures employer-tied benefits.
- `C_RAILROAD_CORP` → *Blue Cross emerges* — community-rated, not-for-profit (for now).

**Dilemmas:**

1. **`D_E2_SS_HEALTH` — Health Insurance in the Social Security Act.** *Historical outcome:* Health removed from SSA. *Patch installed:* `P_SOCIAL_SEC_NO_HEALTH` (requires `P_NHI_DEFEAT`). This is when the US permanently diverges from every European peer. The Phase 5 statistical comparison panel (Plan 12) is loaded for this dilemma.
2. **`D_E2_TAX_EXEMPT` — Should Employer Health Benefits Be Tax-Exempt?** *Historical outcome:* IRS ruling 1942 + Revenue Act 1954 make employer health benefits permanently tax-exempt. *Patch installed:* `P_WAGE_FREEZE_TAX` (requires `P_EMPLOYER_TIE`). The single largest tax expenditure in US history is now baked in. **Removing it later becomes the single hardest political problem of every subsequent era.**

**Leaving Era 2:** Seven patches active. The two-track system is locked: public coverage exists for retirees-only (still nine years away), private employer coverage is now tax-advantaged. Market Power surges. Debt Index ticks up.

## 1.4 Act IV — The Great Society (1960–1968)

**Dominant logic:** The window briefly re-opens. Johnson has the votes. But the AMA wins the *terms* even as it loses the *bill*.

**Catalysts:**

- `CE_OPERATION_COFFEE_CUP` — Reagan records an AMA-funded LP warning that Medicare is the road to socialism. Mailed to physicians' wives.
- `CE_MEDICARE_SIGNING` — Truman gets the first Medicare card. Wilbur Mills' three-layer compromise structure is signed into law.

**Character evolution:**

- `C_PATENT_DOC` → *AMA in concession* — opposes Medicare in public, negotiates fee-for-service guarantees in private. Wins the second fight.
- `C_LABOR_LEADER` → *Walter Reuther, UAW* — pushed Medicare; will spend the rest of his career discovering that employer-tied benefits aren't portable.
- `C_RAILROAD_CORP` → *Hospital industry pre-DRG* — discovers that Medicare reimburses at "reasonable cost". Open spigot.

**Dilemmas:**

1. **`D_E3_PRICE_CONTROLS` — Should Medicare Control Physician Fees?** *Historical outcome:* No price controls. *Patch installed:* `P_FEE_FOR_SERVICE` (requires `P_MEDICARE_MEDICAID`). This is the patch that makes the next 60 years of healthcare inflation structurally inevitable.
2. **`D_E3_MEDICAID_FEDERAL` — Federal or State Control of Medicaid?** *Historical outcome:* State-administered, federally-matched. *Patch installed:* `P_DUAL_SYSTEM` (later required by `P_ERISA_PREEMPTION`). The Medicaid coverage gap of 2012 is being authored here, in 1965.

**Leaving Era 3:** Nine patches active. The dual-track system now has *teeth*: Medicare/Medicaid for the carved-out populations, employer-tied private insurance for the rest. The metric panel shows Federal Authority finally rising — but pinned to Market Power, which rises faster.

## 1.5 Act V — Managed Care (1973–1993)

**Dominant logic:** Cost inflation hits. Both parties try to control it without unwinding any prior patch. Result: the patches metastasise.

**Catalysts:**

- `CE_HMO_ACT` — Nixon signs the HMO Act under pressure from his own actuaries. A Kaiser-Permanente-style nonprofit model is the original blueprint; the bill ships with for-profit HMOs included.
- `CE_HARRY_LOUISE` — Insurance industry kills Clinton's bill with a $14M ad campaign featuring a fictional middle-class couple.

**Character evolution:**

- `C_PATENT_DOC` → *Physician under utilisation review* — fee-for-service plus managed care creates a profession at war with its own paperwork.
- `C_LABOR_LEADER` → *Union with shrinking density* — benefit bargaining gives way to give-backs.
- `C_RAILROAD_CORP` → *HCA, Columbia, for-profit hospital chains* — the unique innovation of this era. Wall Street enters the patient room.

**Dilemmas:**

1. **`D_E4_HMO_FORPROFIT` — Should the HMO Act Allow For-Profit HMOs?** *Historical outcome:* Yes. *Patch installed:* `P_HMO_ACT` (requires `P_FEE_FOR_SERVICE`).
2. **`D_E4_ERISA` — Should ERISA Preempt State Regulation of Self-Insured Plans?** *Historical outcome:* Yes. *Patch installed:* `P_ERISA_PREEMPTION` (requires `P_EMPLOYER_TIE` + `P_WAGE_FREEZE_TAX`). This is the *uniquely American* outcome — no peer country has the equivalent. The 50-state regulatory architecture is now permanently bypassable by any self-insured employer.
3. **`D_E4_CLINTONCARE` — Should the Health Security Act Pass?** *Historical outcome:* Defeated 1994. *Patch installed:* `P_CLINTONCARE_FAIL` (requires `P_NHI_DEFEAT` + `P_EMPLOYER_TIE`). The pattern repeats; the *reason* it repeats is structural, not contingent.

**Leaving Era 4:** Twelve patches active. Federal Authority plateaus. Market Power dominates. Debt Index now climbing on a clear curve.

## 1.6 Act VI — The ACA Era (2009–2020)

**Dominant logic:** Reform constrained by the accumulated patch chain. Obama's team cannot propose what every previous patch made impossible — single payer is structurally locked out by `P_EMPLOYER_TIE` (which would require unwinding ~$300B/year in tax expenditures), and a public option is locked out by `P_CLINTONCARE_FAIL` (which made every subsequent insurer political).

**Catalysts:**

- `CE_ACA_SIGNING` — March 23, 2010.
- `CE_MANDATE_ZEROED` — December 2017, the individual mandate penalty is reduced to $0 via reconciliation.

**Character evolution:**

- `C_PATENT_DOC` → *Physician as employee* — most doctors are now hospital-employed. The 1912 AMA monopoly has fully eaten its own profession.
- `C_LABOR_LEADER` → *Cadillac tax confrontation* — labor opposes the ACA's "Cadillac tax" on premium plans. The same dynamic as 1917.
- `C_RAILROAD_CORP` → *Vertically-integrated insurers* — UnitedHealth-style payvider conglomerates.

**Dilemmas:**

1. **`D_E5_PUBLIC_OPTION` — Should the ACA Include a Public Option?** *Historical outcome:* Dropped. *Patch installed:* `P_ACA_PASSED` (yes — the patch is the *bill that passed*; the public option's removal was its precondition).
2. **`D_E5_MEDICAID_OPTIONAL` — Should Medicaid Expansion Be Mandatory or Optional?** *Historical outcome:* Made optional by SCOTUS (NFIB v. Sebelius, 2012). *Patch installed:* `P_MEDICAID_GAP` (requires `P_ACA_PASSED`). 2 million Americans now sit in the "coverage gap" by structural design.
3. **`D_E5_MANDATE` — Should the Individual Mandate Have Real Teeth?** *Historical outcome:* Penalty zeroed 2017. *Patch installed:* `P_MANDATE_GUTTED` (requires `P_ACA_PASSED`). The economic engine of the ACA's risk pool is removed without removing the rest of the law.

**Leaving Era 5:** Fifteen patches active. **`P_COVID_EXPOSED` is defined in `patches.ts` but is not yet a dilemma outcome** — it sits in the patch dependency graph as a hanging node, marking the era's narrative closing image without being scored.

## 1.7 Coda — `GAME_OVER`

The `GameOver` screen shows three things:

1. **Final scores** with the highest scorer crowned — but the framework's claim is that *no player's score determines the world*. The metric panel and patch chain are identical for the winner and the loser; only their *predictions* differed.
2. **The full active patch chain.** Every patch the game's actual history installed — 15 of them — visualised as a dependency graph. The player can trace `P_VAX_MANDATE → P_FLEXNER_MONOPOLY → P_SOCIAL_SEC_NO_HEALTH → P_DUAL_SYSTEM → P_ERISA_PREEMPTION → P_CLINTONCARE_FAIL → P_ACA_PASSED → P_MEDICAID_GAP` as a single causal arc.
3. **The four metrics at game end.** No configuration makes all four good simultaneously. The player sees this directly. The system is the protagonist; no individual era's villain is to blame.

---

# Layer 2 — Engineering State Schema

> Authoritative reference for every phase, the actions that move between them, and the state mutations each action performs. Read `src/store/gameReducer.ts` alongside this section — if they disagree, the reducer wins and this doc is stale.

## 2.0 State diagram (Mermaid)

```mermaid
stateDiagram-v2
    [*] --> SETUP

    SETUP --> ERA_INTRO : CONFIRM_SETUP

    ERA_INTRO --> PARTY_SELECT : ADVANCE_FROM_ERA_INTRO\n[first era AND any partyId == null]
    ERA_INTRO --> CATALYST_GATE : ADVANCE_FROM_ERA_INTRO\n[catalysts present]
    ERA_INTRO --> DASHBOARD : ADVANCE_FROM_ERA_INTRO\n[no catalysts, no party-select]

    PARTY_SELECT --> CATALYST_GATE : CONFIRM_PARTY_SELECTIONS\n[catalysts present]
    PARTY_SELECT --> DASHBOARD : CONFIRM_PARTY_SELECTIONS\n[no catalysts]

    CATALYST_GATE --> CATALYST_GATE : DISMISS_CATALYST\n[more catalysts remain]
    CATALYST_GATE --> DASHBOARD : DISMISS_CATALYST\n[last catalyst]

    DASHBOARD --> DILEMMA_PLAYER_SELECT : GO_TO_DILEMMA_SETUP

    DILEMMA_PLAYER_SELECT --> DILEMMA_PLAYER_SELECT : SET_DILEMMA_PLAYER_COUNT
    DILEMMA_PLAYER_SELECT --> CHARACTER_DETECTIVE : CONFIRM_DILEMMA_PLAYER_COUNT

    CHARACTER_DETECTIVE --> CHARACTER_DETECTIVE : SUBMIT_CHARACTER_ANSWER
    CHARACTER_DETECTIVE --> CHARACTER_DETECTIVE : ADVANCE_DEDUCTION_PLAYER\n[more deduction players remain]
    CHARACTER_DETECTIVE --> DILEMMA_VOTE : ADVANCE_DEDUCTION_PLAYER\n[last player] / START_DILEMMA

    DILEMMA_VOTE --> DILEMMA_VOTE : CAST_VOTE
    DILEMMA_VOTE --> DILEMMA_VOTE : CONFIRM_VOTE\n[more voters remain → showPassScreen=true]
    DILEMMA_VOTE --> DILEMMA_VOTE : PASS_CONFIRMED\n[showPassScreen=false, next voter]
    DILEMMA_VOTE --> DILEMMA_REVEAL : CONFIRM_VOTE\n[last voter] / REVEAL_DILEMMA

    DILEMMA_REVEAL --> DILEMMA_PLAYER_SELECT : APPLY_DILEMMA_OUTCOME\n[more dilemmas in era]
    DILEMMA_REVEAL --> ERA_SCORE_BOARD : APPLY_DILEMMA_OUTCOME\n[last dilemma in era]

    ERA_SCORE_BOARD --> ERA_INTRO : NEXT_ERA\n[more eras remain]
    ERA_SCORE_BOARD --> GAME_OVER : NEXT_ERA\n[last era]

    GAME_OVER --> ERA_INTRO : RESTART_GAME

    note right of DILEMMA_VOTE
        Pass-screen sub-state:
        showPassScreen toggles within
        DILEMMA_VOTE, not its own phase.
    end note
```

## 2.1 Phase reference table

For each phase: **component**, **enter via**, **exit via**, **mutations the entering action performs**, and **overlays that may render on top of it**.

### `SETUP`

| Field | Value |
|---|---|
| Component | `PlayerSetup` |
| Enter via | initial state (`phase: 'SETUP'` in `initialState`) |
| Exit via | `CONFIRM_SETUP { playerNames }` → `ERA_INTRO` |
| Mutations | Builds `players[]` from `playerNames` (trimmed; falls back to `Player ${i+1}`), assigns `playerColors[i]`, zeros scores, sets `partyId: null`, sets `collectedTermIds: []`. |
| Overlays | `WalkthroughModal` (first device-load), language toggle, mini-dashboard + glossary toolbar buttons. |

### `ERA_INTRO`

| Field | Value |
|---|---|
| Component | `EraIntro` |
| Enter via | `CONFIRM_SETUP` (first era); `NEXT_ERA` (subsequent eras) |
| Exit via | `ADVANCE_FROM_ERA_INTRO` → branches: `PARTY_SELECT` if first era and any `players[i<defaultPlayerCount].partyId === null`, else `CATALYST_GATE` if `currentCatalystKeys.length > 0`, else `DASHBOARD`. |
| Mutations | Spawns `stat_chart` widgets for every chart in `era.era_dashboard.historical_charts` and `character_card` widgets for every character referenced by the era's dilemmas (de-duplicated by widget id). Sets `currentDilemmaPlayerCount = defaultPlayerCount`. |
| Overlays | Walkthrough (only the first ever ERA_INTRO), language toggle, top-bar player scores. |

### `PARTY_SELECT`

| Field | Value |
|---|---|
| Component | `PartySelect` |
| Enter via | `ADVANCE_FROM_ERA_INTRO` (only when in first era with unselected parties) |
| Exit via | `CONFIRM_PARTY_SELECTIONS` → `CATALYST_GATE` or `DASHBOARD` |
| Mutations | Per-player: `SELECT_PARTY { playerId, partyId }` writes `players[i].partyId`. The confirm action only switches phase. |
| Overlays | Top bar; language toggle. |

### `CATALYST_GATE`

| Field | Value |
|---|---|
| Component | `CatalystGate` |
| Enter via | `ADVANCE_FROM_ERA_INTRO` or `CONFIRM_PARTY_SELECTIONS` (when catalysts exist) |
| Exit via | `DISMISS_CATALYST` — loops back to `CATALYST_GATE` if more remain, advances to `DASHBOARD` on last. |
| Mutations | Appends `catalyst.graph_progression_update.new_data_points` to `chartData[target_chart_id]`. Spawns a `catalyst_card` widget. Increments `currentCatalystIndex`. |
| Overlays | Top bar, mini-dashboard, glossary panel (both toggleable). |

### `DASHBOARD`

| Field | Value |
|---|---|
| Component | `Dashboard` |
| Enter via | `DISMISS_CATALYST` (last one), `CONFIRM_PARTY_SELECTIONS` (no catalysts), `ADVANCE_FROM_ERA_INTRO` (no catalysts + parties chosen), `OPEN_DASHBOARD` (re-open) |
| Exit via | `GO_TO_DILEMMA_SETUP` → `DILEMMA_PLAYER_SELECT` |
| Mutations on enter | None — `OPEN_DASHBOARD` is read-only. `GO_TO_DILEMMA_SETUP` zeros `characterAnswers` and resets `currentDilemmaPlayerCount` to the era default. |
| Side-channel actions | `SELECT_STATE { code }` (map highlight), `OPEN_GLOSSARY { termId }`, `TOGGLE_GLOSSARY_PANEL`, `TOGGLE_MINI_DASHBOARD`. |
| Overlays | Glossary panel slide-in, mini-dashboard, glossary quiz modal. |

### `DILEMMA_PLAYER_SELECT`

| Field | Value |
|---|---|
| Component | `DilemmaPlayerSelect` |
| Enter via | `GO_TO_DILEMMA_SETUP`, or `APPLY_DILEMMA_OUTCOME` if more dilemmas remain in the era |
| Exit via | `CONFIRM_DILEMMA_PLAYER_COUNT` → `CHARACTER_DETECTIVE` |
| Mutations | `SET_DILEMMA_PLAYER_COUNT { count }` updates `currentDilemmaPlayerCount` without changing phase. `CONFIRM_DILEMMA_PLAYER_COUNT` resets `deductionPlayerIndex = 0` then advances. |
| Overlays | Top bar, mini-dashboard, glossary. |

### `CHARACTER_DETECTIVE`

| Field | Value |
|---|---|
| Component | `CharacterRegistry` |
| Enter via | `CONFIRM_DILEMMA_PLAYER_COUNT` |
| Exit via | `START_DILEMMA` (manual CTA), or `ADVANCE_DEDUCTION_PLAYER` when last hot-seat player has answered |
| Mutations | `SUBMIT_CHARACTER_ANSWER { characterId, optionId }` writes `characterAnswers[characterId] = optionId`. Scoring uses `scoreDeduction(option, activePatchIds)` — *correct* if option's `is_correct_if_patch_present` is `null/undefined` OR present in `activePatchIds`. On correct, awards `challenge.points_value` to **every** active player (the first `currentDilemmaPlayerCount` of `state.players`). `START_DILEMMA` resets `currentVotes`, `votingPlayerIndex`, `showPassScreen`, `deductionPlayerIndex`. |
| Overlays | Top bar, mini-dashboard, glossary. Important: **`charactersForEra` is scoped to `currentDilemma.characters_involved`, not to the whole era** — only the actors relevant to *this* dilemma appear. |

### `DILEMMA_VOTE`

| Field | Value |
|---|---|
| Component | `DilemmaModal` (with `Pass` overlay) |
| Enter via | `START_DILEMMA`, `ADVANCE_DEDUCTION_PLAYER` (when last deduction player processed) |
| Exit via | `CONFIRM_VOTE` (when `votingPlayerIndex + 1 >= currentDilemmaPlayerCount`) → `DILEMMA_REVEAL`. Or explicit `REVEAL_DILEMMA`. |
| Mutations | `CAST_VOTE { playerId, choiceId }` upserts into `currentVotes[]` (idempotent per player). `CONFIRM_VOTE` increments `votingPlayerIndex` and sets `showPassScreen = true` if more voters remain. `PASS_CONFIRMED` clears `showPassScreen`. |
| Overlays | Pass screen (sub-state inside the same phase, gated by `showPassScreen`). **`BottomToolbar` is suppressed** during this phase to protect vote secrecy. |

### `DILEMMA_REVEAL`

| Field | Value |
|---|---|
| Component | `DilemmaModal` (reveal mode) |
| Enter via | `CONFIRM_VOTE` (last voter), `REVEAL_DILEMMA` |
| Exit via | `APPLY_DILEMMA_OUTCOME` (alias: `NEXT_DILEMMA`) → `DILEMMA_PLAYER_SELECT` if more remain, else `ERA_SCORE_BOARD` |
| Mutations on exit | Applies `historical_truth_node.structural_debt_generated`: <br>• `applyMetrics(macroMetrics, mods)` with 0–100 clamping (debt index too) <br>• Adds `patch_id` to `activePatchIds` (de-duped) <br>• Scores each vote in `currentVotes` via `scoreVote(vote, truth)`: `+20` if `choiceId === historical_choice_id`, else `-penalty_points` <br>• Spawns a `patch_card` widget <br>• Resets `currentVotes`, `votingPlayerIndex`, `showPassScreen`, `deductionPlayerIndex`, `characterAnswers`; resets `currentDilemmaPlayerCount = defaultPlayerCount`; increments `currentDilemmaIndex`. |
| Overlays | World-comparison panel (when `historical_truth_node.world_comparison` is set — see Plan 12), glossary. |

### `ERA_SCORE_BOARD`

| Field | Value |
|---|---|
| Component | `ScoreBoard` |
| Enter via | `APPLY_DILEMMA_OUTCOME` (last dilemma) |
| Exit via | `NEXT_ERA` → `ERA_INTRO` or `GAME_OVER` |
| Mutations | `NEXT_ERA` advances `currentEraIndex`, refreshes `currentCatalystKeys`/`currentDilemmaKeys`, resets the dilemma pointer to 0, merges new chart data via `initChartData(nextEraId)`. |
| Overlays | Glossary, mini-dashboard. |

### `GAME_OVER`

| Field | Value |
|---|---|
| Component | `GameOver` |
| Enter via | `NEXT_ERA` (last era) |
| Exit via | `RESTART_GAME` — replaces state with `initialState` while *preserving language* |
| Mutations | Reset to `initialState` (excluding language). Walkthrough is *not* re-shown unless the user clicks "Replay Tutorial" which removes the `localStorage` key and reloads. |

## 2.2 Cross-phase overlays

These can render *on top of* almost any phase. They are state-driven, not phase-driven.

| Overlay | State flag | Suppressed in | Affects scoring? |
|---|---|---|---|
| `WalkthroughModal` | `localStorage.pk_walkthrough_seen !== 'true'` (component-local, not in `GameState`) | none — appears over whatever phase loads on cold start | No |
| `GlossaryQuiz` | `state.activeGlossaryTerm != null` | none | Yes — `CLOSE_GLOSSARY { playerId, correct: true }` awards `+10 pts` to that player |
| `GlossaryPanel` (side drawer) | `state.glossaryPanelOpen` | hidden via backdrop dismissal | No directly; `COLLECT_GLOSSARY_TERM` writes `players[i].collectedTermIds` |
| `MiniDashboard` | `state.miniDashboardOpen` | none | No |
| `BottomToolbar` | always — but **suppressed when `phase === 'DILEMMA_VOTE'`** to protect secrecy | DILEMMA_VOTE | No |
| Pass screen | `phase === 'DILEMMA_VOTE' && showPassScreen` | only inside DILEMMA_VOTE | No |

## 2.3 GL-8 invariant

Components do not import `gameData`. The reducer is the only module that reads from `gameData` directly. Components receive:

- `state` from `useGame()`
- Pre-derived `currentEra`, `currentDilemma`, `currentCatalyst`, `currentVoter`, `nextVoter`, `charactersForEra`, `activePatchDetails`, `sortedPlayers`, `isLastDilemma`, `isLastEra`
- `actions` — wrapped dispatchers that hide raw action types from the JSX

If a new derived value is needed in a component, add it to `selectors.ts` first, expose it through `GameContext.tsx`, then consume it. **No exceptions, including scripts inside components.**

## 2.4 Phase router (App.tsx)

`GameRouter` renders exactly one of these per `state.phase` (with a 150ms opacity fade between phase changes, gated by `renderedPhase` state):

```ts
{phase === 'SETUP'                  && <PlayerSetup />}
{phase === 'ERA_INTRO'              && <EraIntro />}
{phase === 'PARTY_SELECT'           && <PartySelect />}
{phase === 'CATALYST_GATE'          && <CatalystGate />}
{phase === 'DASHBOARD'              && <Dashboard />}
{phase === 'DILEMMA_PLAYER_SELECT'  && <DilemmaPlayerSelect />}
{phase === 'CHARACTER_DETECTIVE'    && <CharacterRegistry />}
{(phase === 'DILEMMA_VOTE'
   || phase === 'DILEMMA_REVEAL')   && <DilemmaModal />}
{phase === 'ERA_SCORE_BOARD'        && <ScoreBoard />}
{phase === 'GAME_OVER'              && <GameOver />}
```

`DILEMMA_VOTE` and `DILEMMA_REVEAL` share a component (`DilemmaModal`) that internally branches on phase. The pass screen and reveal panel are sub-views of this same component.

---

# Layer 3 — Data Contract Schema

> Every field, what writes it, what reads it, what invariants hold. Cross-reference `src/types/index.ts` if anything below seems unclear — the types file is the actual contract; this section explains the *intent* of each field.

## 3.1 Top-level `GameState`

Defined in `src/types/index.ts:319`. Fifteen runtime-meaningful fields, plus three UI-only flags.

### Identity & language

| Field | Type | Purpose | Written by |
|---|---|---|---|
| `phase` | `GamePhase` | The single source of truth for which component renders. | Almost every action. |
| `language` | `'en' \| 'he'` | Drives `t()` lookups in `useT()` and `dir="rtl"` on top-level wrappers. | `SET_LANGUAGE`. Persists across `RESTART_GAME`. |

### Players & parties

| Field | Type | Purpose | Written by |
|---|---|---|---|
| `players` | `Player[]` | Up to 3 player records: `id, name, score, color, partyId, collectedTermIds`. | `CONFIRM_SETUP` (creates), `SELECT_PARTY` (assigns party), `APPLY_DILEMMA_OUTCOME` (scores votes), `SUBMIT_CHARACTER_ANSWER` (scores deductions), `CLOSE_GLOSSARY` (glossary points), `COLLECT_GLOSSARY_TERM` (term collection). |
| `defaultPlayerCount` | `1..3` | Persists across dilemmas; resets `currentDilemmaPlayerCount` each new dilemma/era. | `SET_DEFAULT_PLAYER_COUNT`. |
| `currentDilemmaPlayerCount` | `1..3` | How many players actually vote on the current dilemma. | `SET_DILEMMA_PLAYER_COUNT` (stepper), reset to `defaultPlayerCount` on each new dilemma/era. |

**Party semantics (`PartyId`):** `'labor_consumer' | 'medical_profession' | 'private_industry' | 'public_health'` — see `src/data/playerConfig.ts` for descriptions, colors, icons. Party affects narrative framing (each player has a "structural lens") but does *not* affect scoring math.

### Era progression

| Field | Type | Purpose | Written by |
|---|---|---|---|
| `eraOrder` | `string[]` (`EraId[]`) | Frozen at game start. The canonical sequence. | `initialState`. |
| `currentEraIndex` | `number` | Pointer into `eraOrder`. | `NEXT_ERA`. |
| `currentCatalystKeys` | `string[]` | Keys of `era.catalyst_events` for the active era. May be empty (no catalysts). | `NEXT_ERA`, `initialState`. |
| `currentCatalystIndex` | `number` | Pointer into `currentCatalystKeys`. | `DISMISS_CATALYST`, reset on `NEXT_ERA`. |
| `currentDilemmaKeys` | `string[]` | Keys of `era.dilemmas` for the active era. | `NEXT_ERA`, `initialState`. |
| `currentDilemmaIndex` | `number` | Pointer into `currentDilemmaKeys`. | `APPLY_DILEMMA_OUTCOME`, reset on `NEXT_ERA`. |

### Dilemma turn state

| Field | Type | Purpose | Written by |
|---|---|---|---|
| `currentVotes` | `PlayerVote[]` (`{ playerId, choiceId }[]`) | Hot-seat-collected votes for the current dilemma. Cleared on `APPLY_DILEMMA_OUTCOME`. | `CAST_VOTE` (upsert), reset on `START_DILEMMA`/`APPLY_DILEMMA_OUTCOME`/`NEXT_ERA`. |
| `votingPlayerIndex` | `0..currentDilemmaPlayerCount-1` | Which player is currently voting. | `CONFIRM_VOTE` (advances), reset on `START_DILEMMA`. |
| `showPassScreen` | `boolean` | Sub-state inside `DILEMMA_VOTE` — when true, render the pass-screen instead of the vote UI. | `CONFIRM_VOTE` (true if more voters), `PASS_CONFIRMED` (false). |
| `deductionPlayerIndex` | `number` | Which player is currently answering character-deduction questions. | `ADVANCE_DEDUCTION_PLAYER`, reset on `START_DILEMMA`/`APPLY_DILEMMA_OUTCOME`/`NEXT_ERA`. |
| `characterAnswers` | `Record<characterId, optionId>` | What each character's deduction was answered with. Used to gate already-answered characters in `CharacterRegistry`. | `SUBMIT_CHARACTER_ANSWER`, cleared on each new dilemma. |

### Macro-world state

| Field | Type | Purpose | Written by |
|---|---|---|---|
| `macroMetrics` | `MacroMetrics` (4 fields, each 0–100) | Aggregate system state. Each metric is clamped 0–100 by `applyMetrics()`. | `APPLY_DILEMMA_OUTCOME`. |
| `activePatchIds` | `string[]` | Every patch installed so far. Read by `scoreDeduction()` to gate character correctness. | `APPLY_DILEMMA_OUTCOME` (dedup-append). |
| `chartData` | `Record<chartId, DataPoint[]>` | Live, era-progressed chart data. Merged from each new era's `historical_charts` and appended-to on each catalyst. | `DISMISS_CATALYST` (appends `new_data_points`), `NEXT_ERA` (merges next era's baseline). |
| `dashboardWidgets` | `DashboardWidget[]` | The widget board — accumulates across the entire game. Two are pinned from `initialState` (`metric_panel`, `entity_graph`); the rest spawn from events. | `ADVANCE_FROM_ERA_INTRO` (charts + characters), `DISMISS_CATALYST` (catalyst card), `APPLY_DILEMMA_OUTCOME` (patch card). |
| `entityGraph` | `{ nodes: EntityNode[]; edges: EntityEdge[] }` | The causal graph rendered inside the `entity_graph` widget. Currently empty in the reducer — population happens client-side on render (see Plan 11). | TBD by Plan 11. |

### UI flags

| Field | Type | Purpose | Written by |
|---|---|---|---|
| `selectedStateCode` | `string \| null` | Which US state is highlighted on the dashboard map. | `SELECT_STATE`. |
| `activeGlossaryTerm` | `string \| null` | When set, `GlossaryQuiz` renders as a modal overlay. | `OPEN_GLOSSARY`, `CLOSE_GLOSSARY`. |
| `glossaryPanelOpen` | `boolean` | Slide-in panel from bottom toolbar. | `TOGGLE_GLOSSARY_PANEL`. |
| `miniDashboardOpen` | `boolean` | Floating mini-dashboard from bottom toolbar. | `TOGGLE_MINI_DASHBOARD`. |

## 3.2 `GameData` — content tree

`GameData` is built in `src/data/gameData.ts` and is the only object the reducer reads from outside `state`.

```
GameData
├── registry
│   └── characters: Record<charId, Character>
│       └── Character
│           ├── id, name, entity_type
│           └── evolution_history: Record<eraId, CharacterEvolution>
│               └── CharacterEvolution
│                   ├── displayed_name (LS), meta_vibe (LS), symptom_hint (LS), avatar_emoji
│                   └── deduction_challenge: DeductionChallenge
│                       ├── question (LS)
│                       ├── options: DeductionOption[]
│                       │   └── { thesis_id, text (LS), is_correct_if_patch_present? }
│                       └── points_value
├── timeline
│   └── eras: Record<eraId, Era>
│       └── Era
│           ├── id, name (LS), years, theme_description (LS)
│           ├── catalyst_events: Record<eventId, CatalystEvent>
│           │   └── { id, title, year, narrative_context, widget_unlock, graph_progression_update }
│           ├── dilemmas: Record<dilemmaId, Dilemma>
│           │   └── Dilemma
│           │       ├── id, topic (LS)
│           │       ├── characters_involved: string[]   ← scopes CHARACTER_DETECTIVE
│           │       ├── the_historical_dilemma (LS)
│           │       ├── options: Record<optId, DilemmaOption>
│           │       │   └── { title (LS), represented_interest (LS) }
│           │       └── historical_truth_node: HistoricalTruthNode
│           │           ├── historical_choice_id              ← which option actually happened
│           │           ├── narrative_reveal (LS)
│           │           ├── structural_debt_generated: StructuralDebt
│           │           │   └── { patch_id, patch_name (LS), penalty_points, metrics_modifiers }
│           │           └── world_comparison?  (Plan 12)
│           └── era_dashboard
│               ├── demographics: { infant_mortality_rate (LS), life_expectancy_us (LS) }
│               ├── historical_charts: Record<chartId, HistoricalChart>
│               └── geo_distribution: { state_political_geography, map_markers }
└── glossary
    └── clickable_terms: Record<termId, GlossaryTerm>
        └── { term (LS), quiz: { question (LS), options: GlossaryQuizOption[] } }
```

`LS = { en: string; he: string }` everywhere a user-facing string appears.

## 3.3 Semantic invariants

These rules are *not* enforced by TypeScript — they are enforced by convention and by the runtime behavior of the reducer. If you author new game content, all of these must hold:

1. **Era 0 deduction options that should be correct must set `is_correct_if_patch_present: undefined`** (or omit the field). Reason: `scoreDeduction()` treats undefined as *always correct*. Any `P_*` value in Era 0 is unsatisfiable because no patches are active yet. Known violation: see Known Issue #1 in `patchwork-kingdom/CLAUDE.md`.
2. **Era N deduction options may only reference patches from Era ≤ N-1.** Stating "this character behaves this way *because* of patch X" requires X to already exist when the player meets the character. Forward-referencing a same-era patch creates an unsolvable puzzle. See the methodology's Phase 4 sequencing constraint in the project root `CLAUDE.md`.
3. **`historical_choice_id` must match a key in `dilemma.options`.** `scoreVote()` does a string equality check; a mismatch silently scores every vote as wrong.
4. **`structural_debt_generated.patch_id` must be unique across the entire game** (or at least, repeated only when the same patch is genuinely the same residue). Duplicates collapse silently — the reducer de-dupes `activePatchIds` and re-spawning a `patch_card` widget is a no-op because widget IDs are derived from `patch_id`.
5. **`metrics_modifiers` keys must be a subset of `MacroMetrics`.** TypeScript enforces this via `Partial<MacroMetrics>`. Authors should aim for net-zero metric design: a patch that gives `+8` to one metric should usually take from another, so the metric tension is preserved (see Methodology Principle 3: the system is the protagonist; no patch should be a free win).
6. **Patch dependency graph (`src/data/patches.ts`) is informational, not enforced.** It is used to render the patch chain visualisation and to write counterfactual statements. It is the author's responsibility to keep `requires`/`enables` arrays consistent with the actual `historical_truth_node` outcomes. If `P_X` lists `P_Y` as required but `P_Y` is never installed in the actual run, the chain visualisation will be broken but the reducer will continue.
7. **Character `evolution_history` keys must be a subset of `eraOrder`.** A character missing an era simply doesn't appear in that era's `charactersForEra` (the selector filters by `evolution_history[currentEra.id]`). This is a feature for sparsely-present actors — but for the three always-present characters (`C_PATENT_DOC`, `C_LABOR_LEADER`, `C_RAILROAD_CORP`), all six era keys must be present.
8. **`era.catalyst_events.{*}.graph_progression_update.target_chart_id` must reference a chart that exists** somewhere in `chartData` by the time the catalyst fires. New eras seed their own charts on `NEXT_ERA` via `initChartData`, so cross-era references are possible but require the target chart to have been seeded by a *prior* era's `historical_charts`.

## 3.4 Scoring contract

Defined in `src/engine/scoring.ts`. There are exactly **three** ways to score points:

| Event | Delta | Source |
|---|---|---|
| Vote matches `historical_choice_id` | `+20` | `scoreVote()` in `APPLY_DILEMMA_OUTCOME` |
| Vote does not match | `-debt.penalty_points` (10–15 typically) | `scoreVote()` in `APPLY_DILEMMA_OUTCOME` |
| Correct character deduction | `+challenge.points_value` (20 typically) | `scoreDeduction()` in `SUBMIT_CHARACTER_ANSWER` — **awarded to every active player** |
| Wrong character deduction | `0` | no penalty |
| Correct glossary quiz answer | `+10` | `CLOSE_GLOSSARY { correct: true }` |
| Wrong glossary quiz answer | `0` | no penalty |

Floor is enforced: `Math.max(0, p.score + delta)` — scores cannot go negative.

## 3.5 What `GameState` does *not* contain

Worth knowing — these are derived on-the-fly, not stored:

- **`currentEra`, `currentDilemma`, `currentCatalyst`, `currentVoter`, `nextVoter`** — pure functions of `state` in `src/engine/selectors.ts`. Re-derived every render via `GameContext`.
- **`charactersForEra`** — scoped to `currentDilemma.characters_involved`, not the whole era roster. This is intentional.
- **Patch chain visualisation** — `activePatchDetails` is derived from `activePatchIds` joined against `PATCH_DEPENDENCIES`.
- **Sorted leaderboard** — `sortedPlayers` is `[...players].sort()` per render.
- **Win/lose status of metrics** — `metricConfig[].goodHigh` says whether high is good; renderers use that to colour the trajectory.

## 3.6 Walkthrough state — *not* in `GameState`

`WalkthroughModal`'s "have I seen this?" flag lives in `localStorage` under `pk_walkthrough_seen`, not in `GameState`. Reasons: it's per-device, not per-game; it survives `RESTART_GAME`; multiplayer sync (Plan 08) should not propagate it to other players' devices.

The "Replay Tutorial" link on `GameOver` removes the localStorage key and `window.location.reload()`s — a deliberate full reset.

---

## Appendix A — When to update this doc

Update this plan when **any** of the following land:

- A new `GamePhase` is added to `src/types/index.ts` (update Layer 2 phase table, state diagram, cross-layer map).
- A new top-level field is added to `GameState` (update Layer 3 §3.1).
- A new `GameAction` is added to the reducer (update Layer 2 phase enter/exit and Layer 3 "written by" columns).
- A new era is added (update Layer 1 narrative arc with a new Act; update §3.3 invariant #7).
- The scoring formulas change (update §3.4).
- The walkthrough's persistence model changes (update §3.6).

This doc is the *interface* between content authors (who write game data) and engineers (who change the engine). If it drifts, both sides lose their shared map.

## Appendix B — Files referenced

| File | What it owns |
|---|---|
| `src/types/index.ts` | All TS types — single source of truth for shape |
| `src/store/gameReducer.ts` | The state machine — every transition and mutation |
| `src/store/GameContext.tsx` | Provider + `useGame()` hook + pre-derived selectors |
| `src/engine/scoring.ts` | `scoreVote()`, `scoreDeduction()` |
| `src/engine/selectors.ts` | Pure derivations (`currentEra`, `charactersForEra`, etc.) |
| `src/data/gameData.ts` | All game content (registry, timeline, glossary) |
| `src/data/eras/*.ts` | One era per file — content authors edit here |
| `src/data/patches.ts` | Patch dependency graph (informational) |
| `src/data/metrics.ts` | Metric config (color, goodHigh) |
| `src/data/playerConfig.ts` | Party definitions, player colors, min/max players |
| `src/App.tsx` | Phase router with 150ms cross-fade |
| `docs/HISTORICAL_RESEARCH.md` | Primary-source backing for every era/dilemma/patch |
| `../CLAUDE.md` (project root) | Methodology framework — the *why* behind the structure |
| `CLAUDE.md` (project) | Engineering quick-reference and known issues |

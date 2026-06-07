# Game Mechanism & Flow Review
**Date:** 2026-05-20  
**Scope:** Full game loop — state machine, scoring logic, phase transitions, and alignment with CLAUDE.md framework principles

---

## The Complete Game Flow

The game is built as a phase state machine. Here is the actual sequence, derived from the reducer:

```
SETUP
  └─ CONFIRM_SETUP
       └─ ERA_INTRO
            └─ ADVANCE_FROM_ERA_INTRO
                 ├─ CATALYST_GATE          (if first event is a catalyst)
                 │    └─ DISMISS_CATALYST
                 │         ├─ DASHBOARD_WALKTHROUGH  (if catalyst introduces new metric)
                 │         └─ DASHBOARD / CATALYST_GATE / ERA_SCORE_BOARD
                 └─ DASHBOARD              (if first event is a dilemma)
                      └─ START_PARTY_PICK  (CTA button when dilemma is next)
                           └─ PARTY_PICK   (each player picks their party)
                                └─ SELECT_PARTY_FOR_DILEMMA
                                     ├─ DASHBOARD_WALKTHROUGH  (if priming_metric introduced)
                                     └─ PARTY_DEDUCTION
                                          └─ SUBMIT_PARTY_DEDUCTION
                                               └─ PARTY_VOTE
                                                    └─ ADVANCE_TO_NEXT_PARTY_VOTER
                                                         ├─ PARTY_PICK  (next player, multiplayer)
                                                         └─ DILEMMA_REVEAL
                                                              ├─ APPLY_DILEMMA_OUTCOME / NEXT_DILEMMA
                                                              │    └─ DASHBOARD / CATALYST_GATE / ERA_SCORE_BOARD
                                                              └─ REPLAY_DILEMMA_AS_PARTY (unscored)
                                                                   └─ PARTY_DEDUCTION → PARTY_VOTE → DILEMMA_REVEAL

ERA_SCORE_BOARD
  └─ NEXT_ERA
       ├─ ERA_INTRO (next era)
       └─ GAME_OVER (if all eras complete)
```

**Cross-cutting overlays (any phase):**
- `GlossaryQuiz` — triggered when player clicks a highlighted term; awards +10 on correct answer
- `GlossaryPanel` — full glossary reference, toggled on/off
- `MiniDashboard` — compact metrics view, available throughout
- `TimelineFooter` — era navigation + era review mode (`JUMP_TO_ERA_REVIEW`)
- `WalkthroughModal` — shown once on first load (localStorage-gated)

---

## What's Working Well

**1. The event cursor architecture is elegant.**  
`buildEraEvents()` merges catalysts and dilemmas into a single array sorted by year, then a single index (`currentEraEventIndex`) advances through it. This naturally interleaves historical context with decision points in chronological order — exactly what the framework calls for.

**2. Dynamic metrics are sound.**  
Migrating from a fixed `MacroMetrics` interface to `Record<string, number>` means new metrics can be introduced by any catalyst or dilemma's `priming_metric`. The metric registry (`registerMetric`) keeps metadata separate from values. This allows the system to grow with the content without schema changes.

**3. The party replay loop is correctly unscored.**  
`REPLAY_DILEMMA_AS_PARTY` sets `replayingPlayerId`, and `SUBMIT_PARTY_DEDUCTION` guards against awarding points when replaying. Players can explore alternative party perspectives freely without gaming the score. The replay history is tracked separately for learning purposes.

**4. The patch chain drives structural debt correctly.**  
`APPLY_DILEMMA_OUTCOME` unconditionally applies the historical patch's metric modifiers regardless of how players voted. This implements CLAUDE.md's Principle 1 faithfully: the world changes regardless of prediction. Patches accumulate in `activePatchIds`, which then gate deduction correctness — a clean causal chain.

**5. The Dashboard-as-investigation-hub works.**  
The CTA button only appears when the next event is a dilemma and only when the era has full party content (`party_positions != null`). The "coming soon" fallback with a Skip button is clean handling for incomplete eras. Gating is checked at the right place (the Dashboard, not the reducer).

**6. Era review mode is well-bounded.**  
`JUMP_TO_ERA_REVIEW` is blocked for future eras (the guard `action.eraIndex > state.currentEraIndex` returns early). Players can browse past era dashboards without corrupting game state. `EXIT_ERA_REVIEW` cleanly clears `viewingEraIndex`.

---

## Issues & Gaps

### Issue 1 — Walkthrough content describes the old voting mechanic (HIGH)

The `WalkthroughModal` (Plan 04) still teaches players that the vote is "predict what actually happened" with scoring "correct prediction +20, wrong −10 to −15." This was accurate before Plan 15. After Plan 15, the vote question is "what did **your party** advocate?" — a fundamentally different frame.

Players who read the walkthrough will enter the game with the wrong mental model. They'll think they're predicting historical outcomes, but the actual scoring question is whether they understand their party's historical position. This breaks Principle 1's intent: the learning event comes from being wrong about structural logic, not from failing to recall history.

**Fix needed:** Update `WalkthroughModal` content + i18n strings to explain the party-pick mechanic, the party-vote question, and that the historical truth is shown *after* voting as the revelation moment.

---

### Issue 2 — `APPLY_DILEMMA_OUTCOME` and `NEXT_DILEMMA` share a case block (MEDIUM)

In the reducer, both actions share a single `case` block:
```typescript
case 'APPLY_DILEMMA_OUTCOME':
case 'NEXT_DILEMMA': {
  // scores votes, applies patch, advances cursor
}
```
Both actions score `state.currentVotes` and apply the patch. This means calling `NEXT_DILEMMA` after `APPLY_DILEMMA_OUTCOME` would double-score and double-apply the patch. The question is: are both ever dispatched in sequence? From the UI, `DilemmaModal` should dispatch only one of them — but the merged case is a latent bug if that assumption ever breaks. The two actions have meaningfully different semantics (one resolves, one skips) and should be split.

**Fix needed:** Separate the cases. `APPLY_DILEMMA_OUTCOME` scores and patches. `NEXT_DILEMMA` should advance the cursor only (no scoring, no patch — for cases where the dilemma was already resolved or being skipped). Alternatively, rename to make intent explicit and document which one `DilemmaModal` dispatches.

---

### Issue 3 — Deduction scoring can use patches from the *current* era (MEDIUM)

`scoreDeduction()` checks `option.is_correct_if_patch_present` against `state.activePatchIds`. Patches from the *current* era's previous dilemmas are already in `activePatchIds` when a later dilemma's deduction is evaluated. This means a deduction in Dilemma 2 of the Gilded Age could silently depend on the patch created by Dilemma 1 of the same era.

CLAUDE.md is explicit: *"A character's deduction challenge in Era N must only be solvable using patches from Era N−1 or earlier."* The same constraint should apply to `party_deductions`. The current code doesn't enforce this — it relies on content authors getting it right.

**Fix needed:** In `SUBMIT_PARTY_DEDUCTION`, compute a scoped patch set that excludes patches applied in the current era. Pass only `patchesBeforeCurrentEra` to `scoreDeduction()`. This can be derived by filtering `activePatchIds` against the patches introduced in this era's already-resolved dilemmas — or more simply, by tracking which era index each patch was introduced in and filtering by `eraIndex < state.currentEraIndex`.

---

### Issue 4 — Solo player can't skip but the guard is silent (LOW)

`SKIP_PARTY_VOTE` returns `state` unchanged (no-op) when `state.defaultPlayerCount < 2`. If somehow the Skip button appears in solo mode, nothing happens — no error, no feedback, no explanation. The button just doesn't work.

**Fix needed:** Either hide the Skip button in solo mode at the component level (check `defaultPlayerCount` in `PartyVote`), or have the reducer dispatch an explicit signal back. Silent no-ops are hard to debug.

---

### Issue 5 — Initial state seeds 3 players regardless of `CONFIRM_SETUP` count (LOW)

`initialState` initializes `players` with 3 player objects. `CONFIRM_SETUP` correctly replaces them with the actual names and count. But if anything reads `state.players` before setup completes — for example, a component that renders during the `SETUP` phase — it sees 3 placeholder players. This is probably harmless today but creates confusion when debugging initial state.

**Fix needed:** Initialize `players: []` in `initialState` and let `CONFIRM_SETUP` populate the array. The `SETUP` phase components shouldn't need player data.

---

### Issue 6 — `dilemmaPartyChoices` only captures the player's party, not their deduction answer per party (LOW)

`characterAnswers` maps `playerId → optionId` and is reset after each dilemma. `dilemmaPartyChoices` maps `playerId → partyId`. But the combination "what did player X answer for party Y's deduction on dilemma Z" isn't stored beyond the reset. The `replayHistory` tracks whether a replay deduction was correct (boolean only), not the actual choice.

This is fine if we only need the score, but if the `DILEMMA_REVEAL` or `ERA_SCORE_BOARD` want to show players "you answered X for your party's deduction" for debriefing purposes, the data isn't there. Given the framework's emphasis on learning *why* predictions were wrong, this could be a missed teaching opportunity.

**Fix needed (optional):** Decide whether debriefing data is needed. If yes, store `Record<playerId, { partyId, deductionOptionId, voteChoiceId }>` per dilemma before clearing. If no, document the intentional omission.

---

## Framework Alignment

| Framework Principle | Current Implementation | Status |
|---|---|---|
| Principle 1: Learn by being wrong, not told | Patch applied unconditionally; historical truth shown after vote | ✅ Correct |
| Principle 2: Structural residue, not moral judgment | Party positions explain institutional interests; patch names are analytical | ✅ Correct |
| Principle 3: System is the protagonist | Metrics + patch chain are persistent and central; ScoreBoard shows system state | ✅ Correct |
| Phase 4 constraint: Deductions use only prior-era patches | Content-level only; code doesn't enforce it | ⚠️ Weak |
| Mechanic warning: Don't reward factual recall | Glossary quiz is knowledge-recall (+10 pts) — small tension with the principle | ⚠️ Minor tension |

The glossary quiz tension is worth flagging but not flagrant: the quiz fires only when a player *chooses* to click a highlighted term, it's a small point value, and the terms are structural concepts (not trivia). It rewards curiosity about structural vocabulary, which is different from rewarding memorization of historical facts. This seems acceptable but should be noted if the quiz is ever expanded.

---

## Summary Priority List

| Priority | Issue | Effort |
|---|---|---|
| HIGH | Walkthrough content describes old voting mechanic | Low — i18n string updates + WalkthroughModal component |
| MEDIUM | `APPLY_DILEMMA_OUTCOME` / `NEXT_DILEMMA` shared case, double-apply risk | Medium — split cases, audit DilemmaModal dispatch |
| MEDIUM | Deduction scoring can reference current-era patches | Medium — filter activePatchIds by era in SUBMIT_PARTY_DEDUCTION |
| LOW | Skip button silent no-op in solo mode | Low — hide button at component level |
| LOW | initialState seeds 3 placeholder players | Low — change to empty array |
| OPTIONAL | Deduction/vote answers not stored for debriefing | Design decision — log it in todo.md |

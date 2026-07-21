# Patchwork Kingdom — CLAUDE.md

Local hot-seat multiplayer educational strategy game simulating the structural history of US healthcare. Players predict historical dilemma outcomes; the world changes unconditionally based on what actually happened; players are scored on prediction quality.

**Stack:** React 18 + TypeScript 5.3 + Tailwind CSS 3.4 + Recharts 2.10 + Vite 5  
**Package manager:** `bun` (not npm)  
**Language:** Bilingual EN/HE with RTL support

---

## Commands

```bash
bun install          # install dependencies
bun run dev          # dev server → http://localhost:3000
bun run build        # tsc + vite build (use this to type-check)
bun run preview      # preview production build
```

---

## Architecture

```
src/
  types/index.ts          # All TypeScript types — single source of truth for data shape
  data/gameData.ts         # Thin aggregator: imports eras, characters, glossary → exports gameData + eraOrder
  data/characters.ts       # Character registry (3 characters × 6 eras each)
  data/glossary.ts         # Glossary terms (12 clickable terms with quiz options)
  data/eras/               # One file per era (e_gilded, e_progressive, e_new_deal, etc.)
  data/eraMeta.ts          # UI metadata per era (icon, accentColor)
  data/map.ts              # SVG tilegram grid layout for InteractiveMap
  data/patches.ts          # Static patch dependency graph (drives PatchChain visualization)
  data/playerConfig.ts     # playerColors, maxPlayers
  engine/scoring.ts        # Pure functions: scoreVote(), scorePartyVote(), scoreDeduction()
  engine/selectors.ts      # Pure state derivations: selectCurrentEra(), selectCurrentDilemma(), selectEraList(), etc.
  store/gameReducer.ts     # useReducer action types + switch (action type + phase logic only)
  store/initialState.ts    # initialState constant + buildEraEvents() helper
  store/reducerHelpers.ts  # Pure helpers: addPoints()
  store/GameContext.tsx     # Context provider + useGame() hook
  i18n/index.ts            # EN/HE translation strings + useT() hook
  utils/glossary.tsx       # <GlossaryText> component (parses text, wraps terms as clickable)
  components/              # One component per game phase (see phase map below)
  App.tsx                  # Phase router with 150ms opacity fade between phases
```

### The GL-8 Rule — enforced, do not break

**Components must never import `gameData` directly.** All game content and derived state flows through `useGame()`. Components access:
- `state` — raw GameState (for indices, flags, arrays)
- `currentEra`, `currentDilemma`, `currentCatalyst`, `currentVoter`, `nextVoter` — pre-derived by context
- `activePatchDetails`, `sortedPlayers`, `isLastDilemma`, `isLastEra`
- `eraList` — `{ id, name, years }[]` for all eras in order (use instead of iterating `state.eraOrder` + `gameData` lookup)
- `actions` — helper methods that wrap dispatch calls

If you need a new derived value in a component, add it to `selectors.ts` first, then expose it through `GameContext.tsx`.

---

## State Machine

Catalysts and dilemmas interleave chronologically within each era via `currentEraEvents: EraEventRef[]`.

```
SETUP  (player name entry)
  ↓ CONFIRM_SETUP
ERA_INTRO
  ↓ ADVANCE_FROM_ERA_INTRO
[per EraEventRef, sorted by year:]
  CATALYST_GATE
    ↓ DISMISS_CATALYST  (if any dashboard widget still needs its walkthrough → DASHBOARD_WALKTHROUGH first)
  DASHBOARD_WALKTHROUGH   ← overlay on Dashboard, steps through state.walkthroughQueue one analytical
                            widget (stat_chart / stat_figure) at a time — NOT metrics; see the
                            "removed macro-metric system" note under "Game Data Structure" below
    ↓ DISMISS_WALKTHROUGH
  DASHBOARD
    ↓ START_PARTY_PICK   (if dilemma.party_positions defined)
    ↓ SKIP_GATED_DILEMMA (if dilemma.party_positions absent — "coming soon")
  [per player, hot-seat:]
    PARTY_PICK           ← player selects their institutional party
      ↓ SELECT_PARTY_FOR_DILEMMA  (if the dilemma's priming_widget is new/unseen → DASHBOARD_WALKTHROUGH)
    PARTY_DEDUCTION      ← party-specific deduction challenge
      ↓ SUBMIT_PARTY_DEDUCTION
    PARTY_VOTE           ← "what did your party advocate?"
      ↓ CAST_PARTY_VOTE + ADVANCE_TO_NEXT_PARTY_VOTER (repeats; pass screen between players)
  DILEMMA_REVEAL         ← all party positions shown, per-player scoring, replay CTA
    ↓ APPLY_DILEMMA_OUTCOME
      → DASHBOARD        (if more events remain in era)
      → ERA_SCORE_BOARD  (if last event)
ERA_SCORE_BOARD
  ↓ NEXT_ERA
    → ERA_INTRO          (if more eras remain)
    → GAME_OVER          (if last era)
GAME_OVER
  ↓ RESTART_GAME → ERA_INTRO
```

**Event cursor:** `state.currentEraEvents` is an `EraEventRef[]` built at era start, sorted by `year`. `state.currentEraEventIndex` advances after each `DISMISS_CATALYST` or `APPLY_DILEMMA_OUTCOME`.

**Checkpoint / rewind:** entering a catalyst gate snapshots a checkpoint into `state.checkpoints[catalystId]` (first encounter only); `REWIND_TO_CATALYST` restores that snapshot so a player can re-run the events from that gate.

**Replay:** from `DILEMMA_REVEAL`, any player can re-enter `PARTY_DEDUCTION → PARTY_VOTE` as a different party (unscored — no `currentVotes` write, result goes to `replayHistory`).

---

## Scoring

Predictions are staked bets (Engagement Layer · Instrument 1), scaled by an era mastery curve (Instrument 2). Constants live in `src/engine/scoring.ts`; `src/engine/scoring.test.ts` pins the EV-ordering properties described below.

- **Correct party vote**: `+round(BASE_VOTE_REWARD × STAKE_TABLE[stake].reward × mastery)`, where `BASE_VOTE_REWARD = 20` and `mastery = 1 + 0.2 × eraIndex` (0-based: era 0 → ×1.0, era 5 → ×2.0).
- **Wrong party vote**: `-round(debt.penalty_points × STAKE_TABLE[stake].penalty × mastery)`. Mastery now scales the **penalty too** (not just the reward) — a wrong all-in call in a late era costs strictly more than the same wrong call in era 0. `penalty_points` is authored per-dilemma and currently ranges 10–30 across the eras.
- **`STAKE_TABLE`** (`src/engine/scoring.ts`): `{ hedge: {reward:0.6, penalty:0.4}, commit: {reward:1.0, penalty:1.0}, allin: {reward:1.3, penalty:2.0} }`. The spacing is deliberately asymmetric: reward multipliers are **concave** (hedge→commit is +0.4, commit→allin is only +0.3 — each step up in stake buys a smaller marginal gain), while penalty multipliers are **convex** (hedge→commit is +0.6, commit→allin is +1.0 — each step up costs a larger marginal amount). This asymmetry is what breaks all-in dominance: a linear table would make all-in weakly-or-strictly EV-superior at every confidence level, collapsing the three stake levels into one dominant strategy.
- **Confidence bands**: because reward is concave and penalty is convex, each stake level has a distinct band of subjective win-probability `p` where it's the EV-optimal choice — hedge is optimal at low `p`, commit in the middle, all-in only at high `p`. For the representative fixture in `scoring.test.ts` (`penalty_points = 12`, era index 3 — the era the confidence-band tests use), the actual rounded reward/penalty pairs are hedge `19/-8`, commit `32/-19`, all-in `42/-38`, which puts the hedge↔commit break-even at `p ≈ 0.46` and the commit↔allin break-even at `p ≈ 0.66` — the exact thresholds shift with each dilemma's `penalty_points` and era index. `scoring.test.ts` asserts the ordering directly at `p = 0.30` (hedge wins), `p = 0.55` (commit wins), and `p = 0.80` (all-in wins), plus that blind late-era all-in on a 3-option dilemma (`p = 1/3`) is not EV-positive.
- **Skip vote** (`__SKIP__`): `0 pts` (available when `defaultPlayerCount >= 2`).
- **Correct deduction**: `+challenge.points_value` (usually 20 pts). See "Deduction mechanic" below.
- **Glossary / Lexicon**: `+2` for a context "Read the Room" guess (flat, comprehension), and `+10` for a correct structural-inference answer **on the first attempt only** — a correct answer after a prior wrong attempt still marks the term "Mastered" but awards 0.
- **Replay** (unscored): no score change; result written to `state.replayHistory`.

Scoring is in `src/engine/scoring.ts`. `scorePartyVote()` compares `vote.choiceId` against `party_positions[partyId].advocated_option_id`. Historical truth is **never** asked of players — it is only revealed in `DILEMMA_REVEAL`. Only `state.players.slice(0, state.defaultPlayerCount)` participate; all players play every dilemma (no per-dilemma player-count UI). Scores may go **negative** — the old `Math.max(0, …)` floor in `addPoints` was removed so high-stake bets carry real downside (UI progress-bar widths clamp at 0 for display, but the numeric score shown can be negative).

### Deduction mechanic (why the patch gate is real)

`DeductionOption` (in `src/types/index.ts`) has three correctness-related fields. `scoreDeduction()` resolves them in this precedence order:

1. **`trap_patch_id?: string`** — checked first. A trap option is a deliberately-wrong distractor that scores correct *only if* its cited patch is present, and it is authored to cite a patch from the **same era or later** as the deduction. Under this game's core rule — the world resolves **unconditionally**, regardless of player choice — a same-era-or-later patch is guaranteed **absent** at deduction time (the era hasn't produced it yet, or won't for several eras), so the trap reliably scores wrong — but it's a plausible-sounding wrong answer to a player who hasn't tracked which patches exist yet.
2. **`is_correct_if_patch_present?: string`** — checked when `trap_patch_id` is absent. This is the *intended-answer* gate: correct only when the named patch is active. **Sequencing rule:** the named patch must be from a **strictly earlier era** than the deduction — a deduction must never reference a patch created in the same era as the character (see "Adding a New Era" step 4 below). Under unconditional resolution, a strictly-earlier-era patch is *always* active by the time a player reaches the deduction, so on its own this gate never discriminates on player knowledge — it always fires the same way no matter what the player does or knows. `trap_patch_id` (above) is what makes the mechanic actually load-bearing: a player who has internalized the patch chain can tell the trap's cited patch doesn't exist yet; a player who hasn't will be tempted by it.
3. **`is_correct?: boolean`** — checked only when neither patch field is set. Required for Era 0 (no patches exist yet to gate on). Previously any unconditioned option scored correct regardless of this field — including distractors, which made every trap-free deduction unloseable; `scoreDeduction()` now requires `is_correct === true` explicitly, and `null`/`undefined` scores false.

If an option sets both patch fields, `scoreDeduction()` silently prefers `trap_patch_id` and ignores `is_correct_if_patch_present` — `scripts/verify-content.ts` fails loudly on this (rule 2a) so it's caught at authoring time, not at runtime.

`scripts/verify-content.ts` enforces both directions: `is_correct_if_patch_present` must reference a patch from a **strictly earlier** era than the deduction (existing rule); `trap_patch_id` must reference a patch from the **same era or later** (mirroring rule, added alongside the field) — a trap gated on an earlier, always-active patch would never score wrong, defeating the point.

**Current coverage is partial.** Only **2 exemplar traps** exist today: `e_managed_care.ts` (`trap_patch_id: 'P_ACA_PASSED'`) and `e_aca_era.ts` (`trap_patch_id: 'P_COVID_EXPOSED'`). Rolling `trap_patch_id` out to the remaining ~25 gated deduction options is an explicit deferred follow-up, not done in this plan — see the memory file `project-content-fixes-2026-07-21.md` for tracking.

---

## Game Data Structure

All content lives in `src/data/gameData.ts`, typed by `src/types/index.ts`.

### Top-level shape
```typescript
gameData = {
  registry: { characters: Record<charId, Character> },
  timeline: { eras: Record<eraId, Era> },
  glossary: { clickable_terms: Record<termId, GlossaryTerm> },
}
export const eraOrder: string[]  // ordered era IDs, drives progression
```

### Era shape (abbreviated)
```typescript
Era = {
  id, name, years, theme_description,
  catalyst_events: Record<eventId, CatalystEvent>,   // empty {} = no catalysts
  dilemmas: Record<dilemmaId, Dilemma>,
  era_dashboard: { demographics, historical_charts, geo_distribution }
}
```

### Dilemma shape
```typescript
Dilemma = {
  id, topic,
  characters_involved: string[],          // character IDs shown in CHARACTER_DETECTIVE
  the_historical_dilemma: string,         // narrative text (supports glossary terms)
  options: Record<optId, { title, represented_interest }>,
  historical_truth_node: {
    historical_choice_id: string,         // the option that actually happened
    narrative_reveal: string,
    structural_debt_generated: {
      patch_id, patch_name, penalty_points   // applied unconditionally on reveal
    }
  }
}
```

**Note on the removed macro-metric system.** Earlier drafts tracked four aggregate metrics (Federal / Labor / Private / Debt) via a `MacroMetrics` type, with `structural_debt_generated.metrics_modifiers` nudging them on every reveal and a `pk-figure` widget rendering big `/100` numbers on Dashboard. Phase G removed the whole system: there is no `MacroMetrics` type and no `metrics_modifiers` field anymore (the `Dilemma` shape above already reflects this — `structural_debt_generated` only carries `patch_id`/`patch_name`/`penalty_points`), and no component renders a `.pk-figure` element anymore (its `mediums.css` rules are dead CSS — see the Per-Era Visual Mediums section). What replaced it: authored, per-era `DashboardWidget`s (`stat_chart` / `stat_figure`) that show real historical statistics instead of an invented aggregate score. `DASHBOARD_WALKTHROUGH` steps through these via `state.walkthroughQueue`, not through metrics.

### Character deduction correctness rule
`DeductionOption`'s three correctness fields (`trap_patch_id`, `is_correct_if_patch_present`, `is_correct`), their precedence, and the "Era N must only require patches from Era N−1 or earlier" sequencing rule are all documented in one place: see "Deduction mechanic (why the patch gate is real)" under Scoring, above. Don't duplicate that logic here — this section exists only to point at it.

---

## Components → Phases

| Component | Phase(s) | Key values used |
|-----------|----------|-----------------|
| `PlayerSetup` | `SETUP` | `dispatch CONFIRM_SETUP` |
| `EraIntro` | `ERA_INTRO` | `currentEra`, `eraMeta[currentEra.id]` |
| `CatalystGate` | `CATALYST_GATE` | `currentCatalyst`, `actions.dismissCatalyst()` |
| `DashboardWalkthrough` | `DASHBOARD_WALKTHROUGH` | `state.walkthroughQueue`, `state.walkthroughBatchTotal`, `dispatch DISMISS_WALKTHROUGH` |
| `Dashboard` | `DASHBOARD` | `viewingEra`, `state.chartData`, `state.dashboardWidgets` |
| `PartyPick` | `PARTY_PICK` | `currentVoter`, `dispatch SELECT_PARTY_FOR_DILEMMA` |
| `PartyDeduction` | `PARTY_DEDUCTION` | `currentDilemma.party_deductions`, `state.dilemmaPartyChoices` |
| `PartyVote` | `PARTY_VOTE` | `currentDilemma`, `currentVoter`, `dispatch CAST_PARTY_VOTE` |
| `DilemmaModal` | `DILEMMA_REVEAL` | `currentDilemma.party_positions`, `state.currentVotes`, `actions.advanceFromReveal()` |
| `ScoreBoard` | `ERA_SCORE_BOARD` | `sortedPlayers`, `activePatchDetails` |
| `GameOver` | `GAME_OVER` | `sortedPlayers`, `activePatchDetails` |
| `GlossaryQuiz` | overlay (any phase) | `activeGlossaryTermData` |
| `GlossaryPanel` | overlay (any phase) | `state.glossaryPanelOpen` |
| `TimelineFooter` | persistent (hidden on ERA_INTRO/PARTY_VOTE) | `eraList`, `state.currentEraIndex`, `state.viewingEraIndex` |

`Layout` wraps Dashboard, DilemmaModal, PartyPick, PartyDeduction, PartyVote, ScoreBoard, GameOver — provides header with era name, player scores + party badges, language toggle.

---

## i18n

All user-facing strings go through `t(key)` from `useGame()`. Keys are defined in `src/i18n/index.ts` under both `en` and `he` objects. `TranslationKey` is inferred — TypeScript errors on undefined keys.

```typescript
const { t } = useGame()
t('era_label')                          // → "Era"
t('points_earned', { pts: 20 })         // → "+20 pts"
```

RTL: wrap top-level divs with `dir={state.language === 'he' ? 'rtl' : 'ltr'}`. Use Tailwind logical properties (`start-4`, `end-4`) instead of `left-4`/`right-4` in positioned elements.

---

## Tailwind Conventions

```
bg-ink-950          dark background (body)
bg-ink-900          card/panel backgrounds
border-ink-700      default card borders
text-ink-400        muted label text — pair with uppercase tracking-widest
text-white          primary content text
text-amber-400/500  highlights, CTAs, active states
bg-amber-500        primary button background
text-rose-400/300   structural debt / danger
bg-emerald-950      success / unlocked content
font-mono           used for ALL text in this project (no sans-serif)
```

---

## Per-Era Visual Mediums (cinematic redesign)

Each era is rendered in the visual **medium of its own time**. This is a layered system on top of the shared cinematic chrome (`ReelFrame`) — do not confuse the layers:

1. **Colour/font tokens** — `eraThemeVars(eraId)` returns the era's `--pk-*` CSS custom properties (`--pk-bg`, `--pk-surface`, `--pk-ink`, `--pk-accent`, `--pk-accent2`, `--pk-danger`, `--pk-font-body`, `--pk-font-display`, `--pk-radius`) from `ERA_THEMES` in `src/data/eraThemes.ts`. Spread onto each themed screen's root `<div>`.
2. **Texture class** — `eraMediumClass(eraId)` returns the era's `pk-m-*` class (`pk-m-engraving|newsprint|federal|greenbar|desktop|modern`), applied on that same root. The class paints the era's background texture via `::before`/`::after` (green-bar stripes, newsprint columns, etc.) and — via `.pk-m-<medium> .pk-<hook>` descendant rules — restyles the inner **semantic hooks** below. All medium CSS lives in `src/styles/mediums.css` (imported at the top of `index.css`).
3. **Semantic inner-surface hooks** (Phase 1) — plain, medium-agnostic class names added on the shared screens so `mediums.css` can target inner surfaces per medium without per-era markup: `pk-surface` (cards/panels), `pk-section-head` (`◈ SECTION` labels), `pk-btn-primary` (primary CTAs), `pk-rule` (horizontal dividers), plus `pk-surface-sheet` (ScoreBoard's non-interactive "filed sheet" cards, scoped separately so a medium can override their box-shadow without touching selection-glow cards). **Inline `style` always beats a class selector**, so any property a component sets inline (`background`, `color`, `border-*`, `box-shadow`) needs `!important` in `mediums.css` — see the exhaustive audit comments in that file before editing. (`pk-figure`, formerly the large `/100` metric-gauge number, is **orphaned**: its `mediums.css` rules — e.g. `.pk-m-desktop .pk-figure` — are still present but no component renders a `.pk-figure` element anymore since the four-metric system was removed. Dead CSS, not a live hook; safe to delete next time that file is touched.)
4. **Outer chrome** — `MediumKind` (typed union) drives `<MediumChrome kind={mediumKind(eraId)} caption title>` (from `./cinematic`), which wraps a screen's content and renders the era's bespoke frame: `DesktopWindow` (Managed Care 90s OS window+taskbar), `NewsprintMasthead` (Progressive), `FederalFolder` (New Deal), `GreenbarShell` (Great Society). `engraving` (Gilded) and `modern` (ACA) are **frameless** — `MediumChrome` renders `children` bare. All four chrome components live in `src/components/cinematic/mediums/`.

**Consuming screens** (Dashboard, PartyPick, PartyVote, PartyDeduction, DilemmaModal, ScoreBoard) all use `useMediumChromeInfo(eraId)` → `{ kind, isFramelessMedium }` and wrap content in `<MediumChrome>`. Because framed chrome renders content in an `absolute inset-0` layer, the screen root **must** use `min-h-screen` (not `min-h-full`, which collapses to 0 and makes content unreachable). Frameless mediums keep the screen's own top padding to clear the reel bar; framed mediums zero it (the chrome provides clearance via `CHROME_TOP_CLEARANCE` in `cinematic/mediums/constants.ts`, derived from `ReelFrame`'s `REEL_BAR_HEIGHT`).

**Per-screen desktop chrome configuration.** `ERA_THEMES[id].kind` / `mediumKind(id)` drives `<MediumChrome>`; for the `desktop` medium specifically, `MediumChrome` accepts an optional `desktop={{ title?, showMenu?, menu?, buttons?, desktopIcon?, clock?, modal?, tabs? }}` prop bag (see `DesktopWindow.tsx`'s `desktopChromeConfig()`) that lets each screen configure its own chrome variant instead of one fixed frame — e.g. Dashboard gets the full menu bar + desktop icon, PartyPick renders a menu-less wizard, PartyVote renders modal-over-dimmed-parent, ScoreBoard renders a tab strip (Verdict/World/Ledger). This is what lets one `DesktopWindow` component serve five visually distinct desktop-medium screens without forking per-era.

Two shared desktop-only primitives live in `src/components/cinematic/mediums/`: **`DesktopFieldset`** is the 90s-OS inset-fieldset-with-legend panel used throughout Dashboard/PartyPick/PartyVote/PartyDeduction; **`DesktopRadioList`** is the shared white-bevel radio-list used by PartyPick and PartyDeduction.

**Per-screen newsprint chrome configuration.** The Progressive `newsprint` medium mirrors the desktop precedent: `NewsprintMasthead` is per-screen-configurable via an optional `newsprint={{ variant?, kicker?, headline?, fileLine?, sectionTitle?, volume?, report? }}` prop bag on `<MediumChrome>` (resolved by the pure `newsprintChromeConfig()` in `NewsprintMasthead.tsx`). The `variant` union drives which masthead each screen draws: `'nameplate'` (Dashboard — full "Patchwork Clarion" nameplate + dateline, the default/back-compat behaviour), `'desk'` (PartyPick — small kicker + big Playfair headline + file-line), `'section'` (PartyVote/PartyDeduction — slim section title | file-line row under a double rule), `'extra'` (DilemmaModal reveal — red "— EXTRA · EXTRA —" kicker + headline + subline), `'plain'` (ScoreBoard — no masthead; the screen draws its own case-file header). This lets one `NewsprintMasthead` serve all six newsprint screens without forking per-era. The fixed nameplate scaffolding literals ("The Patchwork Clarion", etc.) stay English period-decorative (aria-hidden), like the desktop window's "Start"/menu literals; every per-screen string is passed in via `t('newsprint_*')`.

Two newsprint-scoped `mediums.css` rules back this medium: `.pk-m-newsprint .pk-btn-primary` (`:234`) forces the mock's red-plate CTA (`background:#a3202c !important; color:#f4ecd8 !important`) since every `pk-btn-primary` call site sets background/color inline — screens that need a different CTA (e.g. ScoreBoard's outline "Close File" button, DilemmaModal's ink "File The Story" button) render WITHOUT the `pk-btn-primary` class. `.pk-m-newsprint .pk-surface-sheet` (`:248`, the ScoreBoard clippings cream override: `background:#f2ecdb !important; border-color:#b7ad93 !important; box-shadow:0 20px 40px -12px … !important`) **must appear AFTER** the earlier `.pk-surface`/`.pk-surface-sheet` transparent-bg + `box-shadow:none` rules (`:224-225`) — source order decides between equal-specificity `!important` rules, so this later rule wins to restore the cream sheets + shadow only on ScoreBoard's four filed-sheet cards.

**Per-screen federal chrome configuration.** The New Deal `federal` medium follows the same opts-bag precedent as desktop/newsprint: `FederalFolder` is per-screen-configurable via an optional `federal={{ variant? }}` prop bag on `<MediumChrome>` (resolved by the pure `federalChromeConfig()` in `FederalFolder.tsx`, TDD'd in `FederalFolder.test.ts`). The `FederalVariant` union has only two members: `'seal'` (default, back-compat — the protruding manila folder tab + "DEPT. OF THE UNION · FILE COPY" engraved seal + caption line; Dashboard is the only screen the handoff gives this treatment to) and `'plain'` (no tab, no seal, no caption — just the bordered form-body shell; PartyPick/PartyVote/PartyDeduction/DilemmaModal/ScoreBoard each draw their own in-body form header instead — "FORM PWK-4", "FORM 1040-H", "FORM PWK-3", the rec ruling band, the ver case-file header — rather than reusing the dashboard's seal). Unlike desktop/newsprint, most of ScoreBoard's cream-sheet look on federal came "for free" from the existing `.pk-m-federal .pk-surface`/`.pk-surface-sheet` rules already in `mediums.css` (added once, medium-wide, not per-screen) — the only genuinely new federal-specific ScoreBoard work was the case-folder tab (a small `aria-hidden` pill, absolutely positioned above the header, its case number *derived* from the era's final resolved dilemma — never hardcoded) and the header/label copy.

**Per-screen greenbar chrome configuration.** The Great Society `greenbar` medium follows the same opts-bag precedent as desktop/newsprint/federal: `GreenbarShell` is per-screen-configurable via an optional `greenbar={{ variant?, runLine?, boxRight? }}` prop bag on `<MediumChrome>` (resolved by the pure `greenbarChromeConfig()` in `GreenbarShell.tsx`, TDD'd in `GreenbarShell.test.ts`). The `GreenbarVariant` union has only two members: `'report'` (default, back-compat — a line-printer run-header ("PATCHWORK KINGDOM /// IBM SYSTEM/360 /// …") plus a boxed VT323 report title, with an optional right-aligned `boxRight` field for a status flag or era/years tag; Dashboard/PartyPick/PartyVote/PartyDeduction all use this variant) and `'plain'` (no run-header, no boxed title — ScoreBoard draws its own two-part dossier header entirely in-body, same posture as every other framed medium's ScoreBoard arm). Adding the opts bag required *removing* a fabricated `"== TITLE ===="` ASCII decoration band that the pre-config `GreenbarShell` rendered unconditionally on every screen — auditing the actual handoff against that band found no basis for it on any of the five real mockups, so it was deleted rather than preserved behind a flag. Unlike federal, ScoreBoard's sheet skin AND its pinned-photo tape-strip frame both came "for free" on greenbar via existing `pk-surface`/`pk-surface-sheet` CSS and the pre-existing non-desktop photo-frame fallback — no new CSS was needed for either; the only genuinely new greenbar-specific ScoreBoard work was the board wash (a distinct striped-green tint unique to this screen, per the handoff), the dossier header copy, and a small decorative punch-card block.

**`useStandaloneScreenHeight`** (`src/hooks/useStandaloneScreenHeight.ts`) wraps `useMediumChromeInfo` for the four screens that render without a `<Layout>` ancestor (`PartyPick`/`PartyVote`/`PartyDeduction`/`DilemmaModal` — see Known Issues #4) and overrides `rootHeightClass` to `h-[100dvh] flex flex-col overflow-hidden` for the desktop medium, giving those standalone screens an explicit viewport height instead of relying on an ambient flex parent that doesn't exist there.

**`hideBar` on `ReelFrame`** (`src/components/cinematic/ReelFrame.tsx`) lets a screen suppress the cinematic reel-bar branding (`◈ PATCHWORK KINGDOM — REEL N`). All six themed screens pass `hideBar` when `kind === 'desktop'`, since the design handoff has no reel-bar element on that medium — `DesktopWindow`'s own title bar and taskbar substitute for it.

**Invariants:** entity-graph `RELATION_COLORS` is a **data legend** — never override it per-medium (the earlier four-metric colour legend it was bundled with here no longer exists — see the "removed macro-metric system" note under Game Data Structure). The **Start screen** (`PlayerSetup`) and **Case Board** (`CaseBoard`) are deliberately medium-invariant. Design ground truth: `docs/handoff/cinematic-all-eras/source.decoded.html` (badge ids `#start`, `#board`, `#e{0-5}-{dash,party,dil,rec,ver}`). QA helper: paste `docs/handoff/cinematic-all-eras/preview-apply.js` in the console and call `__pkApply('desktop')` to reskin the live screen's CSS to any medium (note: this only swaps CSS class + vars — it does NOT render the real `<MediumChrome>` chrome components, which need genuine game state; verify chrome by actually reaching the era).

---

## Known Issues

1. **`characters.ts` is a maintained source of truth for a feature that isn't wired into gameplay.** `selectCharactersForCurrentEra` and `CharacterEvolution.deduction_challenge` do not exist anywhere in the current codebase (verified by grep) — that selector/field pairing was already retired before this plan started. Character resolution today goes entirely through `resolveEntityNode()` in `src/engine/selectors.ts`, which looks up `gameData.registry.characters[id]` keyed off entity-graph node ids (`C_*`) and returns `null` for an era where a retired character (e.g. Phase F's `C_PATENT_DOC`/`C_RAILROAD_CORP`) has no `evolution_history[eraId]` entry. But `characters_involved` is an empty array (`[]`) in **every single dilemma across every era** (confirmed by grep) — it was never migrated to reference real character ids. So in practice, characters currently surface in gameplay only via `revealed_relationships` and `orgs.ts` (the entity/org graph), which never references `C_*` character-registry ids either. Net effect: `characters.ts` and its `evolution_history` per era (including Phase F's retirements) are correct and well-maintained, but presently unreachable from any player-visible screen. Wiring the character registry into `characters_involved` (or some other player-facing surface) is unstarted work, not a bug to fix incrementally.

2. **Glossary quiz has no score feedback** — `CLOSE_GLOSSARY` awards points silently. A brief "+10 pts" toast would close the loop.

3. **Party SVGs not yet created** — `public/assets/parties/` directory is seeded but empty. `PartyPick` falls back to emoji icons. SVG generation is in `docs/todo.md`.

4. **`PartyPick.tsx`, `PartyVote.tsx`, `PartyDeduction.tsx`, and `DilemmaModal.tsx` render with no `<Layout>` ancestor** — unlike `Dashboard.tsx`/`ScoreBoard.tsx`/`GameOver.tsx`, which self-wrap in `<Layout>`. This means `useMediumChromeInfo`'s framed-medium `rootHeightClass` (`flex-1 min-h-0 flex flex-col`, which assumes an ambient bounded flex parent from `Layout`'s `<main>`) collapses to 0 height without one — for **every** framed medium (desktop/newsprint/federal/greenbar), not just desktop. All four files use the shared `useStandaloneScreenHeight(eraId)` hook (`src/hooks/useStandaloneScreenHeight.ts`), which wraps `useMediumChromeInfo` and overrides `rootHeightClass` to `h-[100dvh] flex flex-col overflow-hidden` for any framed medium — consolidating what used to be four independently duplicated, desktop-only stopgaps into one shared stopgap that covers all four framed mediums. This is still a stopgap (not a systemic fix wrapping these screens in `<Layout>`, or reworking the hook to not assume an ambient parent), but the invisible-screen bug itself is now fully mitigated across every medium.

5. **Wedged HMR after subagent edits** — when multiple agents edit files mid-run, Vite's HMR state can wedge: screenshots come back blank or the DOM shows 0 rendered elements despite correct code. **Before diagnosing any rendering bug, restart the preview server** (stop/start via the preview tools) and re-verify with a screenshot plus DOM inspection. Only investigate the code if the symptom survives a server restart.

---

## Adding a New Era

See `docs/plans/2026-05-19-03-track-b-data-extension.md` for the full research plan. Quick checklist:

1. Add the era object to `gameData.timeline.eras` following the `Era` type shape.
2. Append the era ID to `eraOrder` at the correct position.
3. Add `eraMeta[eraId]` in `src/data/eraMeta.ts` (icon + accentColor), AND an `ERA_THEMES[eraId]` entry in `src/data/eraThemes.ts` (`kind`/`mediumClass` + colour/font/radius tokens) — pick or add a `MediumKind`; if it's a new medium, also add its `.pk-m-<kind>` texture + inner-surface rules in `src/styles/mediums.css` and (if framed) a chrome component in `src/components/cinematic/mediums/`. See "Per-Era Visual Mediums" above.
4. For characters appearing in the new era: add `evolution_history[eraId]`. Deduction options must only reference patches from **prior** eras.
5. **Reflect the change in the entity graph.** The graph is a *derived view of content* — any new era, dilemma, or actor must show up in it: complete `party_positions` for all four parties (drives derived alignment + the party dossier), author `revealed_relationships` for new stances, and add any new actor to `orgs.ts` with an `interest` line. Run `bun scripts/verify-entity-graph.ts` after any content change — it fails loudly on missing interests, dangling edges, or absent party nodes. This content⇄graph parity is a standing invariant — see `docs/plans/2026-07-01-entity-graph-recap-intent.md`.
6. **Run the content-invariant verifier.** `bun scripts/verify-content.ts` enforces: every dilemma has non-empty `revealed_relationships`; every `is_correct_if_patch_present` references a strictly-earlier-era patch; no chart-year value conflicts; and patch-graph `requires`/`enables` integrity. Run it alongside `verify-entity-graph.ts` after any content change.
7. Run `bun run build` — TypeScript will surface any shape mismatches.

Statistical data for charts goes in `src/data/stats/` (currently empty; import into `gameData.ts` chart definitions). Do not start statistical research before the era's patch graph is fully designed — see the parent `CLAUDE.md` for why.

---

## Research Vault

`docs/vault/` contains the historical research backing the game data:
- `eras/` — era-level context and sourcing
- `dilemmas/dilemma_index.md` — all dilemmas with sourcing notes
- `patches/patch_index.md` — patch chain reasoning
- `players/` — institutional actor profiles (AMA, insurance industry, labor)
- `quotes/verified_quotes.md` — primary source quotes for narrative text
- `sources/` — academic and web bibliography

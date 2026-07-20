# Great Society Era (e3) — Screen Fidelity Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use @superpowers:executing-plans to implement this plan task-by-task. TDD the pure helpers with @superpowers:test-driven-development; visual tasks are accepted via the Preview MCP (screenshots), not unit tests. Also read `.claude/skills/implementing-era-designs/SKILL.md` first — its two CSS traps and the stale-server trap all apply verbatim here.

**Era / medium / chrome / switcher / handoff:** `E_GREAT_SOCIETY` · `greenbar` (mainframe green-bar computer printout, `.pk-m-greenbar`) · `GreenbarShell` (`src/components/cinematic/mediums/GreenbarShell.tsx`) · dev era switcher index **3** ("REEL IV") · `docs/handoff/cinematic-all-eras/source.decoded.html` lines **1449–1686** (badges `e3-dash` 1449, `e3-party` 1543, `e3-dil` 1565, `e3-rec` 1594, `e3-ver` 1632).

**Goal:** Refine all **5 handoff screens** of the Great Society era — System Status Report, Choose Your Party · Operator Login, Decision Required, The Record Reveals · Execution Log, Verdict Dossier · Bound Printout — so each matches the design handoff's IBM System/360 line-printer look (green-bar striped paper, tractor-feed sprocket margins, VT323 boxed report titles, `== SEC N ==` ASCII section bands, monospace ASCII bar-meters) while preserving the game's mechanics and leaving the other five eras byte-for-byte unchanged.

**Architecture:** Same layered system as the e1/e2/e4 plans (`docs/plans/2026-07-16-e1-progressive-screen-fidelity.md`, `docs/plans/2026-07-16-e2-new-deal-screen-fidelity.md`, `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md` — read all three; this plan copies e2's posture almost exactly, since a framed medium (`federal`) was just extended from "single fixed frame" to "per-screen-configurable chrome," which is exactly what `greenbar` needs now). The 5 screens are shared React components restyled per-era via `eraThemeVars(id)` + `eraMediumClass(id)`, wrapped in `<MediumChrome kind>` which for `greenbar` delegates to `GreenbarShell`. Today `GreenbarShell` is a **single fixed frame** (print-header line + boxed VT323 title + a fabricated "== TITLE ====" ASCII band, `GreenbarShell.tsx:43–103`) applied identically on every greenbar screen and takes only `title`/`caption` — no per-screen opts bag exists yet (confirmed: `MediumChrome.tsx:58-59` calls `<GreenbarShell title={title} caption={caption}>` with no `greenbar={{...}}` prop threaded, unlike `desktop`/`newsprint`/`federal`). Reading the actual e3 handoff shows the real per-screen shape is **not** uniform: `e3-dash`/`e3-party`/`e3-dil`/`e3-rec` share a "print-header line + boxed VT323 title" chrome shell (each with different header-line text and an optional right-aligned box field), while `e3-ver` has **no print-header line and no boxed-title chrome at all** — it draws its own two-part dossier header (case-file id + title + subtitle on the start side, a rotated permanence badge on the end side) directly in its body, on a visibly different board tint. This plan adds (1) a per-screen-configurable `GreenbarShell` via a pure `greenbarChromeConfig()` descriptor + a `greenbar={{…}}` opts bag on `MediumChrome` — mirroring the shipped `desktopChromeConfig()`/`newsprintChromeConfig()`/`federalChromeConfig()` precedent — with **two variants**, `'report'` (dash/party/dil/rec) and `'plain'` (ScoreBoard draws its own header, same posture as every other framed medium's `'plain'`/ScoreBoard-owns-its-header arm), then (2) a `kind === 'greenbar'` content branch per screen that draws the handoff's SEC-numbered layout. **No screen is forked per-era; every change is gated behind `kind === 'greenbar'` so the non-greenbar path is untouched. No state-machine changes.** The **reel bar STAYS on greenbar** — `hideBar` is desktop-only (skill invariant).

**Tech Stack:** React 18 · TypeScript 5.3 · Tailwind 3.4 · Recharts 2.10 · Vite 5 · **bun** · `bun:test` · `bun scripts/verify-*.ts` · Preview MCP for visual acceptance.

---

## Before you start — read these

- **Handoff spec (ground truth):** `docs/handoff/cinematic-all-eras/source.decoded.html`, the **e3 Great Society** section, **lines 1449–1686**. Badge ids `e3-dash` (1449), `e3-party` (1543), `e3-dil` (1565), `e3-rec` (1594), `e3-ver` (1632). Re-anchor with `grep -n 'id="e3-'` if line numbers drift. Read the exact range before touching a screen.
- **Repo guide:** `CLAUDE.md` — GL-8 (no `gameData` in components), "Per-Era Visual Mediums", i18n (all copy via `t()` in en+he), Known Issues #4 (`useStandaloneScreenHeight` — already wired in all four standalone screens; do not re-fix; already treats `greenbar` as a framed medium, confirmed in `useStandaloneScreenHeight.ts`/`useMediumChromeInfo.ts` — no hook changes needed).
- **Precedent plans (structure + posture source):** `docs/plans/2026-07-16-e2-new-deal-screen-fidelity.md` is the most directly comparable precedent — a **framed medium** (`federal`) went from "single fixed frame" to "per-screen-configurable chrome" via a `federalChromeConfig()` + opts-bag TDD task, exactly what this plan does for `greenbar`. `docs/plans/2026-07-16-e1-progressive-screen-fidelity.md` (`newsprint`, 5-variant chrome) and `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md` (`desktop`, the original `desktopChromeConfig()`) are the earlier precedents. Where a task below says "per e2 Task N pattern", follow that task's step structure with the e3 specifics given here.
- **Current greenbar state (per this audit — do not redo):**
  - `GreenbarShell.tsx` renders a print-header line ("PATCHWORK KINGDOM /// IBM SYSTEM/360 /// {caption}"), a boxed VT323 title with a right-aligned `{caption}` repeat, and a fabricated "== {TITLE} ====…" ASCII band. **Reading the actual handoff, this trailing ASCII band does not exist on ANY of the 5 real screens** — every screen goes directly from the boxed title into its own body content (a photo band, a status line, a two-column layout). This band must be **removed**, not preserved, when the opts bag is added (Task 1) — see Design Decision 1.
  - `.pk-m-greenbar` in `src/styles/mediums.css:74-85` already paints the alternating green bars + tractor-feed sprocket margins (`::before`/`::after`), and `mediums.css:370-372` already: `pk-surface` → `#edf3e6` background + `#1e2a1c` border, `pk-section-head` → `== `/` ==` bracket wrapping via `::before`/`::after` generated content (so section labels need **no manual "==" typing** in JSX — just pass the plain label text, the CSS wraps it). **There is no `.pk-m-greenbar .pk-btn-primary` rule yet** — Task 6 adds it, mirroring the newsprint/federal one-rule-per-medium pattern.
  - Theme tokens are correct (`eraThemes.ts:108-121`): bg `#dae7cd`, surface `#edf3e6`, ink `#1e2a1c`, accent `#2f7d32` (green — matches the mock's `#2f7d32`/`#1b6b3a`-family greens exactly), danger `#a83232`, body font `"IBM Plex Mono", monospace`, display font `VT323, monospace`, radius `0px`.
  - All six screens already gate `isDesktop`/`isNewsprint`/`isFederal` branches and wrap in `<MediumChrome>`; standalone screens use `useStandaloneScreenHeight` (`PartyPick.tsx:30`, `PartyVote.tsx:39`, `PartyDeduction.tsx:35`, `DilemmaModal.tsx:34`), Dashboard/ScoreBoard use `useMediumChromeInfo` (`Dashboard.tsx:279`, `ScoreBoard.tsx:120`). **None of the six currently branch on `kind === 'greenbar'`** — Great Society today silently falls through to the same generic non-desktop/non-newsprint/non-federal branch shared with Gilded/ACA, which is exactly the gap this plan closes.
  - Party icons already match the handoff exactly and need no changes: `parties` array order in `src/data/playerConfig.ts` is `labor_consumer` (⚖️, green `#10b981`), `medical_profession` (🏥, blue `#3b82f6`), `private_industry` (🏦, amber `#f59e0b`), `public_health` (📊, purple `#8b5cf6`) — byte-identical to the handoff's `[1]⚖️ LABOR & CONSUMER / [2]🏥 MEDICAL PROFESSION / [3]🏦 PRIVATE INDUSTRY / [4]📊 PUBLIC HEALTH REFORM` order and icons.
  - **Era data (`src/data/eras/e_great_society.ts`) has exactly 2 dilemmas** — `D_E3_PRICE_CONTROLS` (1965, "Should Medicare Control Physician Fees?", truth `O_UCR`, patch `P_FEE_FOR_SERVICE`) and `D_E3_MEDICAID_FEDERAL` (1965, "Federal or State Control of Medicaid?", truth `O_STATE_MEDICAID`, patch `P_DUAL_SYSTEM`) — and 3 `historical_charts` (`CHART_LIFE_EXP`, `CHART_INFANT_MORT`, `CHART_MEDICARE_COST`). The handoff's featured dilemma throughout dash/dil/rec/ver is `D_E3_MEDICAID_FEDERAL`. **The handoff's own patch id text is wrong** — it prints `P_MEDICAID_STATE_PATCHWORK` (e3-rec :1604, 1606, 1609; e3-ver :1647, 1655) but the real `patch_id` in data is `P_DUAL_SYSTEM`. This is not a stylistic simplification, it is a fabricated id — every rec/ver task below must read `debt.patch_id` from data, never transcribe the mock's literal string. See Design Decision 3.

### The five screens → components (mapping)

| Handoff badge | Screen name | Component | Wraps `<MediumChrome>` at |
|---|---|---|---|
| `e3-dash` (1449) | System Status Report | `src/components/Dashboard.tsx` | `Dashboard.tsx:405` |
| `e3-party` (1543) | Choose Your Party · Operator Login | `src/components/PartyPick.tsx` | `PartyPick.tsx:164` |
| `e3-dil` (1565) | Decision Required | `src/components/PartyVote.tsx` | `PartyVote.tsx:88` |
| `e3-rec` (1594) | The Record Reveals · Execution Log | `src/components/DilemmaModal.tsx` (RevealScreen) | `DilemmaModal.tsx:630` |
| `e3-ver` (1632) | Verdict Dossier · Bound Printout | `src/components/ScoreBoard.tsx` | `ScoreBoard.tsx:210` |

`PartyDeduction.tsx` has **no handoff badge**; Task 13 gives it a *derived* on-medium treatment (e1 Task 13 / e2 Task 13 precedent) — flagged, not handoff-authored.

---

## Design decisions (resolve at plan-approval; recommended resolution in bold)

The mockup is a design sketch of one playthrough; it omits real game features and invents flavor text no data field backs. Default posture: **adopt the handoff's visual language, preserve the game's mechanics (restyle, don't delete).**

1. **PartyPick's "POSITION >" line would leak the vote answer — the highest-severity finding on this era, worse than a copy-fidelity issue.** The handoff's party cards (e3-party, 1554-1557) each show a `POSITION > {stance}` line — e.g. Labor & Consumer: `POSITION > FEDERAL, ONE STANDARD`; Medical Profession: `POSITION > STATE-RUN, LOCAL FEES`. These are not generic ideology taglines: they are **verbatim previews of each party's real `advocated_option_id` for the currently-featured dilemma** (`D_E3_MEDICAID_FEDERAL`'s `party_positions` — confirmed by cross-checking every one of the 4 lines against the data). Rendering this on PartyPick would let a player read the correct answer before ever reaching `PARTY_DEDUCTION`/`PARTY_VOTE`, which trivializes both mechanics for every dilemma, not just this one. **Resolution: never render a `POSITION >` line derived from `currentDilemma.party_positions` on this screen.** The card already carries a non-leaking equivalent — the existing bottom line (`t('party_pick_on_dilemma')` + `loc(p.interestHint)`, shared verbatim across every medium today) is a **general structural-interest hint**, not a per-dilemma vote prediction. On greenbar, restyle that existing line as the mock's VT323 `POSITION >`-style affordance (reuse `p.interestHint` verbatim, just restyled in green ink) — visually satisfies the handoff without touching `party_positions`. **Any task touching PartyPick must NOT introduce a new read of `currentDilemma.party_positions` keyed by the card's own party id.**
2. **Per-screen chrome variation (the outer frame is part of the design).** The handoff's dash/party/dil/rec share a "print-header line + boxed VT323 title" chrome shell; ver has **no** print-header line and draws its own dossier header entirely in-body, on a visibly different board tint (`#dde8d1` bg vs. `#e6efdd` elsewhere). **Resolution: `greenbarChromeConfig()` with a `variant` union — `'report'` (dash/party/dil/rec: print-header line + boxed VT323 title, optionally with a right-aligned box field) and `'plain'` (ver: no print-header, no boxed title — ScoreBoard draws its own header, same posture as every other framed medium's ScoreBoard arm).** Only two variants are needed — the four `'report'` screens differ only in their header-line text and whether a right-aligned box field is present, both of which are opts-bag parameters, not separate variants.
3. **The handoff's own patch id is fabricated — never transcribe it.** e3-rec and e3-ver both print `P_MEDICAID_STATE_PATCHWORK` as the logged patch id (four separate occurrences). The real `patch_id` for `D_E3_MEDICAID_FEDERAL`'s outcome is `P_DUAL_SYSTEM` (`src/data/eras/e_great_society.ts`). **Resolution: every rec/ver task reads `debt.patch_id` (rec) / `v.patchId` (ver, from `eraVerdicts`) from data — never the mock's literal string.** This is the same class of risk as e2's Design Decision 2 (playthrough-specific copy disguised as generic flavor), but sharper here: it isn't stylistic paraphrase, it's a wrong id that would silently desync from the real patch graph.
4. **Playthrough-specific flavor text elsewhere must not be hardcoded either.** e3-dash's `>> MEDICARE + MEDICAID ENACTED. FEDERAL FOOTPRINT AT ALL-TIME HIGH.` status line and e3-rec's boxed title `RESULT: 50 SEPARATE SYSTEMS` are both colorful paraphrases of one specific dilemma's outcome, not generic period flavor. **Resolution:** the dash status line is era-scoped, non-outcome-leaking copy — same treatment as e1/e2's dashboard lead headline (a static, era-level i18n string, not derived from any one dilemma's resolution). The rec boxed title is DERIVED: `t('greenbar_rec_title', { option: loc(winningOption.title) })` → en `'RESULT: {option}'` (same posture as e2 Design Decision 2's `loc(winningOption.title)` rule) — never the mock's specific "50 SEPARATE SYSTEMS" string, which would be wrong for the era's other dilemma (`D_E3_PRICE_CONTROLS`).
5. **e3-dil's boxed title drops the mock's short-subject paraphrase.** The mock shows `FILE 1 · 1965 · MEDICAID CONTROL` — but `Dilemma` has no short-subject field to source `"MEDICAID CONTROL"` from (same gap e2 Task 7 Step 2 hit for New Deal). **Resolution: `t('greenbar_dil_title', { n: fileIdx + 1, year: currentDilemma.year })` → `'FILE {n} · {year}'`**, omitting the third clause; the real subject is already carried by the body's VT323 headline (`loc(currentDilemma.topic)`), so nothing is lost.
6. **e3-dil's debt-box total figure: pick `penalty_points`, not the modifiers sum.** The existing `signedDebtTotal` helper (shared by desktop/federal's debt-box header) sums `debt.metrics_modifiers` — for `D_E3_MEDICAID_FEDERAL` that sums to **−6** (−18 + −10 + 22), not the mock's **−20**. The mock's `-20` is actually `debt.penalty_points` (20) shown negative — the same figure newsprint's debt-box header already uses (`t('newsprint_rec_debt', { patch, penalty: debt.penalty_points })`). **Resolution: greenbar's rec debt-box header uses `debt.penalty_points`, following the newsprint precedent, not `signedDebtTotal`** — `t('greenbar_rec_debt', { penalty: debt.penalty_points })` → `'*** STRUCTURAL DEBT APPLIED · -{penalty} ***'`.
7. **Player names/turn-order in the handoff ("BOAZ", "ADA", "CYRUS") are illustrative sample data, not fixtures to hardcode.** e3-party's print-header line ends `OPERATOR: BOAZ`; e3-dil's footer shows `■ ADA — ENTER`; e3-rec's player-judgments panel lists ADA/BOAZ/CYRUS with specific deltas. **Resolution: every one of these is `currentVoter.name` / `player.name` from real state** (`t('greenbar_party_run_line', { name: currentVoter.name })`, the existing `judgedPlayers` computation, etc.) — never a literal name string.
8. **e3-ver's subtitle is a single-dilemma line; ScoreBoard is an era aggregate (established rule, not new here).** The mock shows `Federal Or State Control Of Medicaid?` directly under "VERDICT ON RECORD" — but per e1 Design Decision 7 / e2 Design Decision 12, ScoreBoard aggregates the whole era, not one dilemma. **Resolution: reuse the EXISTING shared subtitle line verbatim** (`{loc(currentEra.name)} · {currentEra.years}`, `ScoreBoard.tsx:298-300`, already unconditional across every medium) — do not add a dilemma-topic subtitle for greenbar.
9. **e3-ver's "HOW OTHER NATIONS CHOSE" shows 2 countries the real data doesn't have together.** The mock shows Canada (1966) and United Kingdom (1948) — but `D_E3_MEDICAID_FEDERAL`'s real `world_comparison.entries` has **only Australia** (1975); Canada (1966) is actually `D_E3_PRICE_CONTROLS`'s entry, and the UK entry matches neither dilemma's real data at all (fabricated for the mock). **Resolution: the existing `worldComparison` selection on ScoreBoard (`[...eraVerdicts].reverse().find(v => v.worldComparison)?.worldComparison`, `ScoreBoard.tsx:145`) and its `.map(entry => ...)` render are already medium-agnostic and correct — reuse verbatim.** A playthrough ending on the Medicaid dilemma will correctly render exactly **one** country card (Australia), not the mock's two; do not add a second, invented card to match the mock's layout.
10. **Stake mechanic (dil).** Like e1/e2, the handoff SHOWS all three stakes (1584-1586) as inline bordered chips, one shown filled as "Commit" — illustrative filler, not a real pre-selection. **Resolution: render the 3 stakes as bordered chips identical in spirit to e1/e2's dil chips (same `stake` state, no default pre-selected); skip vote (absent from the mock) stays as a bordered footer chip when `defaultPlayerCount >= 2`.** No mechanic lost; a scored skip is never labelled "Cancel".
11. **Features the handoff omits** — deduction screen, replay-as-another-party, WorldComparison (on the reveal screen), player standings, glossary-linked narrative. **Resolution: keep all, restyled on-medium** (rec: world comparison + replay move below the two-column record, same as e1/e2 DD5; ver: standings stay as another filed sheet).
12. **§/SEC section labels need no manual "==" typing.** `mediums.css:371-372` already wraps any bare `pk-section-head` element in `== `/` ==` via generated content. **Resolution: pass plain label text (`SEC 1 · {label}`) to a bare `pk-section-head` div — do not hand-type "==" brackets in JSX**, which would double up with the CSS.
13. **SEC3 "Seniors Insured, Pre/Post Medicare" bar chart has no backing data series.** The mock's bespoke 4-point bar chart (1476-1480, `1960 42% → 1966 96%`) is not any real `historical_charts` entry — `e_great_society.ts` has `CHART_LIFE_EXP`, `CHART_INFANT_MORT`, and `CHART_MEDICARE_COST`, none of which is a "seniors insured %" series. Of those three, `CHART_MEDICARE_COST` is the one both catalyst events (`CE_OPERATION_COFFEE_CUP`, `CE_MEDICARE_SIGNING`) actually progress via `graph_progression_update.target_chart_id`, making it this era's real "live progression" chart — the same role e1's life-expectancy chart and e2's insured-rate chart played. **Resolution: SEC3 pulls whichever `stat_chart` widget matches `CHART_MEDICARE_COST` out of `dashboardWidgets` (same `find` pattern as `insuredRateWidget`/`lifeExpWidget`), generically labeled (`t('greenbar_dash_chart_label')` → `'Medicare Cost Trend'`, not the mock's "seniors insured" framing) — if the catalyst hasn't fired yet, the panel omits itself** (Design Decision pattern established in e1/e2, "derive-or-omit, never fabricate").
14. **SEC2 "National Indicators" — 2 of the mock's 4 tiles have no backing field.** The mock shows life expectancy (70.2), infant mortality (23.7), "19M seniors newly covered," and "$42B national health spending/yr." Only the first two exist on `Era['era_dashboard']['demographics']` (`life_expectancy_us`, `infant_mortality_rate`); the other two have no field anywhere on the type. **Resolution: render only the tiles whose data exists (2, not 4) — never invent the seniors-covered or spending figures** (same derive-or-omit rule as e1 DD12/e2 DD7). The grid sizes to the count.
15. **SEC5/SEC6 entity graph + trajectory.** Same framing pattern as e1/e2 — bordered panels under a red `SEC N ·` section label, legend row below each SVG (already rendered by the widgets themselves). **Resolution: reuse the framing verbatim; widgets render as-is (their internals already read the era's `--pk-*` vars; legends/colours are data legends — untouched).**
16. **Metric colours vs. the mock's period-ink bar-meters.** SEC1's ASCII-style tiles use monospace `[####....]` bars in green ink throughout (1462-1465) — not the app's true data-legend colours (Federal `#3b82f6`, Labor `#10b981`, Private `#f59e0b`, Debt `#f43f5e`). Metric colours are a **data legend** (invariant, never overridden per-medium). **Resolution: keep `metric.color` for label + bar fill (same posture as e1/e2 DD6); adopt the mock's tile framing (`1.5px solid #1e2a1c` border, VT323 34px figure, monospace `[#...]` track or a simple 4px filled bar, Structural Debt tile gets the danger-red `#a83232` border+label treatment matching every other medium's debt-tile exception).**
17. **World comparison always expanded.** **Resolution (cross-era requirement, already satisfied structurally): ScoreBoard's "How Other Nations Chose" already renders expanded whenever `worldComparison` exists (`ScoreBoard.tsx` — verify, do not re-implement) and `WorldComparison.tsx` already defaults `useState(true)` globally since e1 Task 14 landed.** This era's tasks below are an ACCEPTANCE check for this requirement, not a re-implementation.
18. **Reel bar.** Stays visible on greenbar (skill invariant: `hideBar` is desktop-only). `GreenbarShell` keeps its internal `paddingTop: CHROME_TOP_CLEARANCE` reservation for both variants.

> Descope cut line (same as e1/e2/e4): Phase 0 + each screen's chrome-wiring/copy step is high value, low risk; the structural rewrites (the SEC-numbered two-column dashboard layout, the punch-card decorative bars) can defer.

---

## Invariants (every task must hold these)

- **Other five eras unchanged, byte-for-byte.** Every screen edit is inside a `kind === 'greenbar'` branch; the else-branch is a pure move — confirm via `git diff` reading + **regression screenshots of the same screen in Gilded (engraving, frameless), Progressive (newsprint, framed), New Deal (federal, framed), AND Managed Care (desktop, framed)** identical to base. Four sibling-era regressions this time (one more than e2, since greenbar is the fourth framed medium landed and can now regress three prior framed mediums plus the frameless baseline).
- **GL-8**, **i18n en+he** (keys named `greenbar_*`; build fails on missing keys), **logical properties / `dir` wrappers** for RTL; flip semantic arrows (`→`→`←`, `▸`→`◂`) in Hebrew strings.
- **All mechanics preserved:** 3 stakes, skip vote, party prediction, deductions incl. `is_correct_if_patch_present`, player standings, replay-as-another-party, world comparison, scoring. Handoff is a mockup, not a mechanic spec. No state-machine changes. **Never leak `party_positions` on PartyPick** (Design Decision 1 — the single biggest mechanic risk on this era).
- **pk-hook CSS traps:** elements carrying `pk-surface`/`pk-btn-primary`/`pk-section-head` inside the greenbar branch get **bare classes, no inline background/color/border** (the `!important` rules in `mediums.css:370-372` win anyway — see the exhaustive audit comment at `mediums.css:316-369` before adding new greenbar CSS); any NEW `mediums.css` rule contesting an inline property needs `!important` **longhands** (never a shorthand — see the federal block's explicit warning about `border: … !important` clobbering `border-color`).
- **Responsive** fluid-first (1200px canvas is a reference): no overflow at **375/768/1280**. **Reduced motion** respected. Metric colours / `RELATION_COLORS` never overridden. No playthrough-specific copy hardcoded (Design Decisions 1, 3, 4 — the wrong patch id and the leaking party-position preview are the two highest-severity risks on this era, higher than any prior era's Design Decision 2).

## Standard verification gate (used by every task)

```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

## Visual verification setup (reused by every screen task)

`__pkApply('greenbar')` only swaps CSS class+vars — it CANNOT verify chrome/structure. Reach the real era:

1. From **this worktree** (stale-server trap — never the main repo cwd):
   ```bash
   cd "…/.claude/worktrees/era-e3-great-society" && VITE_DEV_ERA_SWITCHER=true bun run dev --port 3013
   ```
2. **Landmark-check before trusting the browser:** `curl -s localhost:3013/src/components/cinematic/mediums/GreenbarShell.tsx | grep greenbarChromeConfig` (or whatever symbol the task just added) — visuals contradicting code means stale server.
3. Dev era switcher → **Great Society** (era index **3**, reel bar shows "REEL IV"), play into the target screen.
4. Screenshot at **375 / 768 / 1280**; toggle `עב` once per screen for RTL.
5. **Regression:** jump to **Gilded** (index 0), **Progressive** (index 1), **New Deal** (index 2), and **Managed Care** (index 4) and screenshot the same screen — identical to base.

---

## Phase 0 — Chrome foundation

### Task 1: `greenbarChromeConfig()` — per-screen chrome descriptor (TDD)

**Files:** Modify `src/components/cinematic/mediums/GreenbarShell.tsx`; create `src/components/cinematic/mediums/GreenbarShell.test.ts`; modify `MediumChrome.tsx` (re-export types if needed).

Mirror `federalChromeConfig`/`newsprintChromeConfig` exactly (e2 Task 1 pattern: failing test → pure descriptor → component consumes it → thread opts through `MediumChrome`).

**Step 1 — failing `bun:test`** for the pure descriptor:

```ts
export type GreenbarVariant = 'report' | 'plain'
export interface GreenbarOpts {
  variant?: GreenbarVariant   // default 'report' (back-compat — dash/party/dil/rec keep the print-header + boxed title)
  runLine?: string            // full print-header line text; default composes the legacy "PATCHWORK KINGDOM /// IBM SYSTEM/360 /// {caption}" from title/caption when omitted
  boxRight?: string           // optional right-aligned field inside the boxed title row (era years / status flag); omitted → title renders alone, no flex-justify
}
export interface GreenbarShellProps extends GreenbarOpts { title?: string; caption?: string; children: ReactNode }
export function greenbarChromeConfig(p: Omit<GreenbarShellProps, 'children'>): {
  variant: GreenbarVariant
  reportTitle: string
  runLine: string
  boxRight?: string
}
```

Tests: (a) defaults → `variant:'report'`, `reportTitle:'System Status Report'` (byte-compatible with the current hardcoded fallback, `GreenbarShell.tsx:44`), `runLine` composed from the legacy template (`'PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 · PAGE 001'`, uppercased caption tail, byte-compatible with the current hardcoded fallback caption `'Job 0965 · Page 001'`), `boxRight` undefined; (b) explicit `title`/`caption` still map through unchanged (current behaviour), `runLine`/`boxRight` explicit values pass through unchanged when given, overriding the composed default; (c) `variant:'plain'` still resolves `reportTitle`/`runLine` (unused by the render in that mode, but the descriptor stays total); (d) `variant` defaults to `'report'` when omitted, `'plain'` passes through explicitly.

**Step 2** `bun test src/components/cinematic/mediums/GreenbarShell.test.ts` → FAIL (`greenbarChromeConfig` not exported).

**Step 3 — implement + render variants** in `GreenbarShell` (all decorative markup stays `aria-hidden`; both variants keep `paddingTop: CHROME_TOP_CLEARANCE` reserved on the outer flex shell):
- `report` (handoff `e3-dash`/`e3-party`/`e3-dil`/`e3-rec`) — print-header line (`cfg.runLine`, truncate/ellipsis, no wrap), then the boxed VT323 title: `cfg.boxRight` present → `flex justify-between items-baseline` with title + right span (matches `e3-dash`'s years field, `e3-dil`'s status flag); `cfg.boxRight` absent → title alone, no flex-justify (matches `e3-party`/`e3-rec`). **Remove the current fabricated "== TITLE ====" ASCII band entirely** — it has no basis in any of the 5 real screens (see "Before you start" note); each screen draws its own body content (status lines, SEC labels) starting immediately after the boxed title's bottom rule.
- `plain` (handoff `e3-ver`) — no print-header, no boxed title: just the top-clearance flex shell wrapping the content region. ScoreBoard draws its own dossier header (Task 11).

**Step 4 — thread through `MediumChrome`** (`MediumChrome.tsx:58-59`), exactly like `federal`:

```ts
greenbar?: Omit<GreenbarShellProps, 'children'>
// …
if (kind === 'greenbar') {
  return <GreenbarShell title={title} caption={caption} {...greenbar}>{children}</GreenbarShell>
}
```

**Verify:** `bun test src/components/cinematic/mediums/ && bun run build`. With no `greenbar={{...}}` opts passed anywhere yet, Great Society screens render the `report` variant with composed defaults — screenshot and confirm the fabricated ASCII band is gone and nothing else regresses (this IS a visible, intentional change from current `main` — call it out in the PR/commit description, not a silent no-op like federal's Task 1).

**Commit:** `feat(greenbar-chrome): per-screen report/plain variants via greenbarChromeConfig (TDD)`

---

## Phase 1 — System Status Report (`e3-dash`, handoff 1449–1540)

### Task 2: Dashboard chrome wiring + gate + header + SEC 1 System Metrics tiles

**Files:** Modify `src/components/Dashboard.tsx`; i18n keys.

**Step 1 — gate.** Next to `isFederal` (`Dashboard.tsx:282`) add `const isGreenbar = kind === 'greenbar'`.

**Step 2 — chrome.** At `Dashboard.tsx:405-412` pass:
```tsx
greenbar={isGreenbar ? {
  variant: 'report',
  title: t('greenbar_dash_title'),
  runLine: t('greenbar_dash_run_line'),
  boxRight: t('greenbar_dash_box_right', { era: loc(viewingEra.name).toUpperCase(), years: viewingEra.years }),
} : undefined}
```
Keys (en/he): `greenbar_dash_title: 'System Status Report'` / `'דוח מצב המערכת'`; `greenbar_dash_run_line: 'PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 /// PAGE 001'` / (period-literal scaffolding, kept untranslated-in-spirit but routed through `t()`, same posture as e2 DD1) `'PATCHWORK KINGDOM /// IBM SYSTEM/360 /// JOB 0965 /// PAGE 001'`; `greenbar_dash_box_right: '{era} · {years}'` / `'{era} · {years}'` (era-name-derived, not the mock's hardcoded "THE GREAT SOCIETY · 1960-1968" — Design Decision 4).

**Step 3 — header.** Extend the header fork at `Dashboard.tsx:462` from `isFederal ? (…) : (…)` to a four-way fork adding `isGreenbar ? … : …` (final else stays byte-identical — confirm via `git diff`). Greenbar header renders the same `>> STATUS_LINE` status text the mock shows below the boxed title (handoff 1460): `t('greenbar_dash_status_line')` (en `'>> STATUS: FEDERAL HEALTH PROGRAMS OPERATIONAL. FOOTPRINT EXPANDING.'` / he equivalent — era-scoped, non-outcome copy per Design Decision 4, NOT the mock's dilemma-specific "MEDICARE + MEDICAID ENACTED" claim), monospace 12px, green ink (`#2f7d32`). The CASE STATUS chip stays gated `!isNewsprint && !isFederal && !isGreenbar` at `Dashboard.tsx:522` (relocates into the SEC4 docket panel, Task 3 Step 2, same relocation pattern as newsprint/federal).

**Step 4 — SEC 1 System Metrics tiles** (handoff 1462-1465). Section label `t('greenbar_dash_metrics_label')` (en `'System Metrics'` / he `'מדדי מערכת'`) rendered as `SEC 1 · {label}` inside a bare `pk-section-head` (CSS at `mediums.css:371-372` auto-wraps `== ... ==` — do not hand-type it). A `GreenbarMetricTiles` sibling of `FederalMetricTiles`/`NewsprintMetricTiles` (`Dashboard.tsx:212-246`): `grid grid-cols-2 sm:grid-cols-4 gap-3`, each tile `border:'1.5px solid #1e2a1c'; padding:'9px 11px'; background:'#f2f6ec'` (bare `pk-surface` — CSS supplies background/border `!important` "for free," matching handoff 1468-1471's card look; do not set inline per the CSS trap), label 9px uppercase in `metric.color` (Design Decision 16 — data legend), figure VT323 34px in ink, a 4px `#c4d4b8` track with `metric.color` fill at `value%` (a simpler continuous bar than the mock's literal `[####....]` ASCII glyphs — ASCII-rendering variable-width bars in a real ‘fill %’ is unnecessary complexity for a cosmetic detail; the metric colour + numeric value already carry the information). Structural Debt tile gets `border-color:'#a83232'` + red label/figure, matching every other medium's debt-tile exception. **No trend caption row** (Design Decision 4 lineage — no invented "UP"/"--" flavor per tile). Values from `state.macroMetrics` via the existing `listMetrics().filter(m => m.founder)` pattern.

**Step 5 — verify** (visual setup above; era index 3, REEL IV) + Gilded/Progressive/New-Deal/Managed-Care regression + gate.

**Commit:** `feat(dashboard): greenbar report chrome + status line + SEC1 system-metrics tiles (e3)`

### Task 3: Dashboard — SEC 2 indicators, SEC 3 chart panel, SEC 4 docket + case status

**Files:** Modify `src/components/Dashboard.tsx`; i18n.

**Step 1 — SEC 2 National Indicators** (handoff 1466-1472, Design Decision 14). `grid grid-cols-2 sm:grid-cols-4 gap-3.5`: tiles `border:'1.5px solid #1e2a1c'; padding:'9px 11px'; background:'#f2f6ec'`, VT323 34px figure, 9px `#4a5644` two-line label. Derive from `viewingEra.era_dashboard.demographics` (`life_expectancy_us`, `infant_mortality_rate` — both `LS`, via `loc()`, same `leadNum` numeral-extraction helper already used by `newsprintIndicators`/`federalIndicators`); render only the tiles whose data exists — **do not invent the "19M seniors newly covered" or "$42B national health spending" figures**, neither of which has a backing field on `Era['era_dashboard']['demographics']` (Design Decision 14). Section label `SEC 2 · {t('greenbar_dash_indicators_label')}` (en `'National Indicators'` / he `'מדדים לאומיים'').

**Step 2 — SEC 3 chart panel** (handoff 1473-1481, Design Decision 13). Section label `SEC 3 · {t('greenbar_dash_chart_label')}` (en `'Medicare Cost Trend'` / he `'מגמת עלות מדיקר'` — generic, NOT the mock's "Seniors Insured, Pre/Post Medicare" framing, which has no backing series); inside a bordered panel (`border:'1.5px solid #1e2a1c'; background:'#f2f6ec'; padding:'12px 14px'`) render the `CHART_MEDICARE_COST` `stat_chart` widget, pulled out of the masonry the same way `insuredRateWidget`/`lifeExpWidget` are (`const medicareCostWidget = dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_MEDICARE_COST')`, alongside the existing `isFederal`-scoped `insuredRateWidget` declaration near `Dashboard.tsx:295`). **If `CE_MEDICARE_SIGNING` hasn't fired yet, the panel omits itself** (Design Decision 13) rather than hand-drawing the mock's bespoke SVG bars. No invented trend caption.

**Step 3 — SEC 4 Docket + CASE STATUS** (handoff 1483-1487). Reuse the `eraDocket` stacked-card pattern from the federal `§4` panel (`Dashboard.tsx:875-923`) verbatim, restyled: `border:'1.5px solid #1e2a1c'` per row, `background:'#f2f6ec'`, CLOSED/NEXT UP/ON RECORD chips reusing `t('docket_next_up')`/`t('docket_sealed')`/`t('docket_on_record')` in ink/green. Below it, the green `CASE STATUS` box (matches the mock's `#2f7d32`-bordered box, 1486): `border:'2px solid #2f7d32'; color:'#2f7d32'; padding:9; text-align:center; background:'#f2f6ec'` — label `t('dash_case_status')` (shared key, reuse verbatim), value `casePatchStatusText` (reuse verbatim, `Dashboard.tsx:382-385`).

**Step 4 — layout skeleton.** Extend the layout fork at `Dashboard.tsx:589` (`isDesktop ? … : isNewsprint ? … : isFederal ? … : …`) to a five-way fork adding `isGreenbar ? … : …` (final else stays byte-identical). Greenbar layout mirrors the handoff's stacked-SEC-sections single column at `<lg` and a `flex gap-[22px]` two-up row (SEC3 chart flex-1.4 beside SEC4 docket `w-[300px]`) at `lg+` (handoff 1473-1487), followed by the full-width SEC5/SEC6 row (Task 4).

**Step 5 — verify** + regression + gate.

**Commit:** `feat(dashboard): greenbar SEC2 indicators, SEC3 chart panel, SEC4 docket + case status (e3)`

### Task 4: Dashboard — SEC 5 entity graph + SEC 6 trajectory row

**Files:** Modify `src/components/Dashboard.tsx`; i18n.

**Step 1 — SEC 5/SEC 6 row** (handoff 1489-1536, Design Decision 15). Full-width below the SEC3/SEC4 row: `flex flex-col lg:flex-row gap-5` — entity graph (`entityWidget`, flex 1) and `MetricTrajectoryWidget` (flex 1.15), each under a `SEC N ·` section label (`t('greenbar_dash_entity')` en `'Institutional Ties — Causal Entity Graph'` / he `'קשרים מוסדיים — גרף ישויות סיבתי'`; `t('greenbar_dash_trajectory')` en `'Structural Metrics — Era Trajectory'` / he `'מדדים מבניים — מסלול העידן'`), each in a `border:'1.5px solid #1e2a1c'; background:'#f2f6ec'; padding:'12px 14px'` panel matching the mock's exact box treatment (1492, 1513). Widgets render as-is; their own internal legends (supported/opposed/enacted for the graph, Federal/Labor/Private/Debt for the trajectory) already read the era's `--pk-*` vars and are data legends — reuse verbatim, do not duplicate. Exclude both from `otherWidgets` on greenbar, same pattern as `isFederal`'s exclusion at `Dashboard.tsx:307`.

**Step 2 — verify** (compare against 1489-1536 at 1280; stack order at 375: header → SEC1 → SEC2 → SEC3 → SEC4 → SEC5/SEC6) + regression + gate + `bun scripts/verify-entity-graph.ts`.

**Commit:** `feat(dashboard): greenbar SEC5/SEC6 entity-graph + trajectory row (e3)`

---

## Phase 2 — Choose Your Party · Operator Login (`e3-party`, handoff 1543–1562)

### Task 5: PartyPick chrome (report, no boxRight) + run-line header + instructions

**Files:** Modify `src/components/PartyPick.tsx`; i18n.

**Step 1 — gate + chrome.** Add `const isGreenbar = kind === 'greenbar'` next to `isFederal` (`PartyPick.tsx:33`). At `:164-176` pass:
```tsx
greenbar={isGreenbar ? {
  variant: 'report',
  title: t('greenbar_party_title'),
  runLine: t('greenbar_party_run_line', { name: currentVoter.name }),
} : undefined}
```
No `boxRight` (Design Decision 2 — the mock's boxed title is a single centered span, matching `e3-party`'s chrome exactly, unlike `e3-dash`'s two-span row). Keys (en/he): `greenbar_party_title: 'Choose Your Party'` / `'בחרו את המפלגה שלכם'`; `greenbar_party_run_line: 'JOB 0965 /// PARTY ASSIGNMENT /// SELECT BLOC [1-4] /// OPERATOR: {name}'` / `'JOB 0965 /// שיוך מפלגתי /// בחרו גוש [1-4] /// מפעיל: {name}'` (Design Decision 7 — the player's real name, never a literal sample name).

**Step 2 — in-body instructions block.** Extend the header fork at `:178-358` (currently `isDesktop ? … : isNewsprint ? … : isFederal ? … : …`) to a five-way fork adding `isGreenbar ? … : …` (final else byte-identical). Greenbar branch (handoff 1551-1552, drop the 21:9 hero same as newsprint/federal DD — the chrome + this instructions block supply the framing): two `>> ` prefixed monospace lines, green ink (`#2f7d32`), 12.5px/1.6 — `t('greenbar_party_instructions_1', { n: fileIdx + 1, topic: loc(currentDilemma.topic) })` (en `'>> SELECT THE BLOC YOU WILL REPRESENT FOR FILE {n} ({topic}).'` / he equivalent — real fileIdx + real topic, not the mock's hardcoded "MEDICAID CONTROL" paraphrase) and `t('greenbar_party_instructions_2', { year: currentDilemma.year })` (en `'>> YOU WILL THEN PREDICT ITS {year} POSITION.'` / he equivalent).

**Step 3 — verify** (chrome reads run-line + centered title; instructions lines read real file № + real topic; 375/768/1280 + RTL) + Gilded/Progressive/New-Deal/Managed-Care regression + gate.

**Commit:** `feat(party-pick): greenbar report chrome (no boxRight) + run-line + instructions (e3)`

### Task 6: PartyPick — bordered `[N]` cards + "◄ SELECTED" chip + non-leaking POSITION line + footer

**Files:** Modify `src/components/PartyPick.tsx`; `src/styles/mediums.css`; i18n.

**Step 1 — cards** (handoff 1554-1557). Extend the card-style fork at `:411-430` (`isNewsprint ? … : isFederal ? … : isSelected ? … : …`) with a greenbar arm:
- Unselected card: no inline style (bare `pk-surface` — `mediums.css:370` already supplies `#edf3e6` background + `#1e2a1c` border `!important`; do not set it inline, per the CSS trap).
- Selected card: `border:'2.5px solid #2f7d32'; background:'#e8f2e0'` via the same outline/child-overlay escape hatch as newsprint/federal (`outline`, not `border`/`background`, since `pk-surface` is `!important`-owned) + a top-end `◄ SELECTED` chip (handoff 1557: `t('greenbar_party_selected')`, en `'◄ SELECTED'` / he `'נבחר ◄'`, VT323, green, no rotation — unlike newsprint/federal's rotated chips, the mock's chip sits flat).
- A `[N]` VT323 22px bracket-numeral prefix before the icon (`[1]`–`[4]`, decorative `aria-hidden`, `i + 1`), matching 1554-1557 exactly — this replaces the shared filled-chip badge (`isSelected && !isFederal` block at `:457-468`) for greenbar too; extend that gate to `isSelected && !isFederal && !isGreenbar`.
- **The "POSITION >" preview line is NEVER added for greenbar or any medium** (Design Decision 1 — this is the mechanic-preservation constraint, not a styling choice). Instead, restyle the EXISTING bottom line (`:535-548`, `t('party_pick_on_dilemma')` + `loc(p.interestHint)`, already shared verbatim across every medium) in the mock's VT323 monospace green-ink voice: `color: isSelected ? '#2f7d32' : '#3a463a'`, prefix the existing translated label with `>` to visually rhyme with the mock's `POSITION >` affordance without ever reading `party_positions`. Do not add a new i18n key here — the existing `party_pick_on_dilemma` + `p.interestHint` pairing already IS the correct, non-leaking content; only the greenbar arm's colour/weight changes.

**Step 2 — footer** (handoff 1560). `t('greenbar_party_footer')` (en `'BLOC LOCKED FOR THIS JOB. NEXT > PREDICT {year} POSITION.'` / he equivalent, `{year}` = `currentDilemma.year`); CTA reuses `party_pick_represent` label, green-plate button via a new `.pk-m-greenbar .pk-btn-primary` rule (mirrors the newsprint/federal one-rule-per-medium pattern) added to `mediums.css` directly after the greenbar `pk-section-head` rules (`:372`): `.pk-m-greenbar .pk-btn-primary { background:#2f7d32 !important; color:#e6efdd !important; }` — covers every greenbar primary CTA in one place: party 1560 (labeled `CONFIRM [N] ▸` in the mock, but this app reuses the existing `party_pick_represent`/`party_pick_confirm` copy, not a bracket-numeral CTA label), dil 1588, party-deduction (Task 13). rec's CTA (Task 10) and ver's CTA (Task 12) use their own ink/outline escape hatches, same posture as every prior medium.

**Step 3 — verify** (unselected cards green-bordered "for free"; selected green + `[N]`/`◄ SELECTED`; footer note reads real year; new CSS rule is `.pk-m-greenbar`-scoped — still screenshot all 4 sibling eras) + regression + gate.

**Commit:** `feat(party-pick): greenbar bracket-numeral cards + non-leaking interest line + green-plate CTA (e3)`

---

## Phase 3 — Decision Required (`e3-dil`, handoff 1565–1591)

### Task 7: PartyVote chrome (report, boxRight = status flag) + FILE header + photo band + narrative

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — gate + chrome.** Add `isGreenbar` next to `isFederal` (`PartyVote.tsx:42`). At `:88-99` pass:
```tsx
greenbar={isGreenbar ? {
  variant: 'report',
  title: t('greenbar_dil_title', { n: fileIdx + 1, year: currentDilemma.year }),
  runLine: t('greenbar_dil_run_line'),
  boxRight: t('greenbar_dil_status'),
} : undefined}
```
Keys (en/he): `greenbar_dil_title: 'FILE {n} · {year}'` / `'תיק {n} · {year}'` (Design Decision 5 — omits the mock's unbacked "MEDICAID CONTROL" third clause); `greenbar_dil_run_line: 'JOB 0965 /// DECISION SUBROUTINE /// OPERATOR INPUT REQUIRED'` / `'JOB 0965 /// שגרת הכרעה /// נדרש קלט מפעיל'` (static, period-flavor); `greenbar_dil_status: 'HALT — AWAIT OPERATOR'` / `'עצירה — ממתין למפעיל'` (static status flag).

**Step 2 — body headline block.** Extend the fork at `:101-412` (`isDesktop ? … : isNewsprint ? … : isFederal ? … : …`) to a five-way fork with `isGreenbar ? … : …` (final else byte-identical). Greenbar branch: no in-body form-header box (unlike federal — the chrome's boxed title already carries `FILE {n} · {year}`); the real subject headline is `loc(currentDilemma.topic)` rendered VT323 `clamp(26px,5vw,38px)` (handoff 1574, matches the mock's `FEDERAL OR STATE CONTROL OF MEDICAID?` exactly since it's the real topic string), followed by party framing + `deduction_locked` chip as secondary lines (same posture as e2 DD4/Task 7 Step 2), then `vote_party_question`/`vote_party_subtitle` (reuse verbatim).

**Step 3 — photo band** (handoff 1573). 200px `overflow-hidden border:'2px solid #1e2a1c' relative`: `<img>` `getDilemmaImagePath` `object-cover` with `filter:'sepia(.2) saturate(.7) contrast(1.05) brightness(1.02)'` (matches the mock's exact filter, distinct from the medium-global grayscale/sepia treatments used elsewhere) + bottom green-paper gradient overlay (`linear-gradient(180deg,transparent 55%,rgba(230,239,221,.92))`, using the era's paper tone) + italic Playfair 13px caption bottom-start = `t('greenbar_photo_caption', { topic: loc(currentDilemma.topic), year: currentDilemma.year })` (generic, derived — same rule as e1/e2 Task 7 Step 3). `onError={hideImageContainerOnError}`.

**Step 4 — narrative** (handoff 1575). Single-column paragraph (no two-column split), `GlossaryText` unchanged, 13px/1.75.

**Step 5 — verify** + regression + gate. **Commit:** `feat(party-vote): greenbar report chrome + FILE header + photo band + narrative (e3)`

### Task 8: PartyVote — two determination options + inline stake chips + EXECUTE footer

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — options** (handoff 1577-1580). Greenbar label `SEC · {t('greenbar_dil_determination_label')}` (en `'Select Option'` / he `'בחרו אפשרות'`, matches the mock's `== SELECT OPTION [ ] ==` band, auto-wrapped by `pk-section-head` CSS). Options render as a `grid grid-cols-1 sm:grid-cols-2 gap-4` of `border:'2px solid #1e2a1c'; padding:'15px 17px'; background:'#f2f6ec'` cards (these ARE `pk-surface`-free plain divs, confirmed — same posture as federal Task 8 Step 1's "confirm case-by-case" note) — `[A]`/`[B]` VT323 22px bracket-letter prefix (`String.fromCharCode(65+i)`, matching the mock's `[A] FEDERAL PROGRAM` / `[B] STATE-RUN PROGRAM` exactly) + title (VT323 22px) + description (12px `#3a463a`). Selected card: inline border-color swap to `#2f7d32` (safe and simpler than the outline escape hatch, since these cards carry no `pk-surface` class — same confirmed-case-by-case call as federal Task 8 Step 1).

**Step 2 — stake chips** (handoff 1583-1587, Design Decision 10). Inline footer-row group identical in structure to e1/e2 Task 8 Step 2: `STAKE:` label (`t('greenbar_stake_label')`) + three chip buttons `border:'1.5px solid #1e2a1c'; padding:'5px 12px'; font-size:11px; background:'#f2f6ec'`, selected chip `background:'#1e2a1c'; color:'#e6efdd'`. Same `stake` state, none pre-selected, `aria-pressed` per chip; keep the disabled-until-option-selected opacity gating and the `mastery_era_note` star line.

**Step 3 — footer** (handoff 1583-1588). Stake group (Step 2) + red `■ {t('vote_player_turn', { name })}` chip (`#a83232`, matches the mock's `■ ADA — ENTER` red marker — Design Decision 7, real player name) + skip button (bordered chip, existing `party_vote_skip` label, only when `defaultPlayerCount >= 2` — never "Cancel") + primary CTA `t('greenbar_execute')` (en `'Execute ▸'` / he `'◂ ביצוע'`) as bare `pk-btn-primary` (green plate via Task 6's CSS rule), wired to `handleVote`, disabled until `selected && stake`.

**Step 4 — verify** (cast one hedge + one all-in + one skip on Great Society; scores apply; 3 breakpoints + RTL) + regression + gate (`bun test` covers `scorePartyVote`).

**Commit:** `feat(party-vote): two determinations + inline stake chips + Execute CTA (e3)`

---

## Phase 4 — The Record Reveals · Execution Log (`e3-rec`, handoff 1594–1629)

### Task 9: RevealScreen chrome (report, no boxRight) + derived RESULT title + two-column execution log

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — gate + chrome.** Add `isGreenbar` next to `isFederal` (`DilemmaModal.tsx:37`). At `:630-641` pass:
```tsx
greenbar={isGreenbar ? {
  variant: 'report',
  title: t('greenbar_rec_title', { option: loc(winningOption.title) }),
  runLine: t('greenbar_rec_run_line'),
} : undefined}
```
Keys (en/he): `greenbar_rec_title: 'RESULT: {option}'` / `'תוצאה: {option}'` (Design Decision 4 — DERIVED from `winningOption.title`, never the mock's "50 SEPARATE SYSTEMS" paraphrase); `greenbar_rec_run_line: 'JOB 0965 /// EXECUTION LOG /// RESULT COMMITTED TO HISTORY'` / `'JOB 0965 /// יומן ביצוע /// התוצאה נרשמה בהיסטוריה'` (static). No `boxRight` — the mock's boxed title (1601) is a single span, no right-aligned field. No rotated corner stamp on this medium (unlike federal) — the mock's "stamp" is the ASCII-bracketed debt-box header drawn in the body (Step 3), not a separate rotated element.

**Step 2 — layout fork.** Extend the fork at `:644-1093` (`isDesktop ? … : isNewsprint ? … : isFederal ? … : …`) to a five-way fork with `isGreenbar ? … : …` (final else byte-identical). Greenbar branch: two-column record (handoff 1602-1610) — left `lg:flex-[1.5] pe-6` with `borderInlineEnd:'1.5px solid #a9bd9c'`, right `lg:w-[330px] lg:flex-none ps-6`, stacked below `lg`. No header band inside the content area (the chrome's boxed title already carries the RESULT headline).

**Step 3 — left column** (handoff 1604-1609): finding prose 13.5px/1.8 = `<GlossaryText text={loc(truth.narrative_reveal)} />`; 160px bordered photo (`border:'2px solid #1e2a1c'`, same recipe as Task 7 Step 3 minus the caption, per mock's no-caption treatment); **debt box** (Design Decision 6): `border:'2px solid #a83232'; background:'#f2ecec'; padding:'12px 14px'`, header `t('greenbar_rec_debt', { penalty: debt.penalty_points })` (en `'*** STRUCTURAL DEBT APPLIED · -{penalty} ***'` / he `'*** חוב מבני נרשם · -{penalty} ***'` — uses `penalty_points`, NOT `signedDebtTotal`, per Design Decision 6), then the existing metric-modifier rows (reuse the shared `getMetricConfig` map already built for the desktop/newsprint/federal branches — same `Object.entries(debt.metrics_modifiers)` loop, colours from `cfg.color`, data legend, value colour `#a83232` for increases).

**Step 4 — verify** + regression + gate. **Commit:** `feat(reveal): greenbar report chrome + derived RESULT title + two-column execution log (e3)`

### Task 10: RevealScreen — right column (party positions, player judgments, Commit To Record) + extras placement

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — Party Positions** (handoff 1612-1616). Add a greenbar arm to the `partyPositionsSection` fork (`:49-244`): section label `SEC · {t('greenbar_rec_party_positions')}` (en `'Party Positions'` / he `'עמדות מפלגתיות'`, bare `pk-section-head`, matches mock's `== PARTY POSITIONS ==`), then stacked rows, monospace 12px/1.9, `partyName ....... optionTitle` (dot-leader via `padding` + `justify-between`, matching the mock's fixed-width alignment feel without needing literal dot-fill characters); the **enacted** party's row gets `background:'#d9e6cf'` + `color:'#a83232'` on the option value + a `✓` suffix on the name (mirrors 1614's `INDUSTRY ✓ ...... STATE-RUN` treatment) — same `isWinner` computation reused verbatim (no rescoring).

**Step 2 — Player Judgments** (handoff 1617-1622). Add a greenbar arm to `playerJudgmentsSection` (`:287-509`) reusing the shared `judgedPlayers` computation (`:250-285` — **do not refork the scoring math**): rows `border:'1.5px solid #1e2a1c'; padding:'9px 11px'; background:'#f2f6ec'; display:flex; gap:8px` — player-color dot, name 12px flex-1, then `✓ +{voteDelta}` in `#2f7d32` / `✗ {voteDelta}` in `#a83232` / `t('skipped')` (matches the mock's per-row layout at 1619-1621, real player names per Design Decision 7 — never the mock's literal ADA/BOAZ/CYRUS). Deduction line kept beneath the row when wrong, restyled not deleted — same posture as e1/e2 Task 10 Step 2.

**Step 3 — advance button + extras.** Greenbar advance button (handoff 1623): full-width, `background:'#1e2a1c'; color:'#e6efdd'` — ink, not the green `pk-btn-primary` plate (mirrors the newsprint/federal ink escape hatch) — render as a plain button (no `pk-btn-primary` class) gated on `isGreenbar`, label `t('greenbar_commit_to_record')` (en `'Commit To Record ▸'` / he `'◂ הזנה לרשומה'`), `isLastDilemma` still swaps to `t('end_era')`. Structure the greenbar branch so `revealSideContent`'s world-comparison + replay blocks render **below** the two-column record, full-width (Design Decision 11).

**Step 4 — verify** (winner row highlighted; per-player ± correct vs scoreboard; replay still enters unscored flow; world comparison present and expanded — Design Decision 17 acceptance) + regression + gate.

**Commit:** `feat(reveal): greenbar party-positions/player-judgments columns + Commit To Record (e3)`

---

## Phase 5 — Verdict Dossier · Bound Printout (`e3-ver`, handoff 1632–1668)

### Task 11: ScoreBoard plain chrome + board wash + dossier header (case-file id, title, subtitle, permanence badge)

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — chrome.** Add `isGreenbar` next to `isFederal` (`ScoreBoard.tsx:123`). At `:210-225` pass `greenbar={isGreenbar ? { variant: 'plain' } : undefined}` — the mock has **no** print-header/boxed-title chrome on ver (Design Decision 2); ScoreBoard draws its own header entirely.

**Step 2 — board wash.** Inside a greenbar-only branch, render behind the sheets (sibling before the content div, `aria-hidden`, `absolute inset-0 pointer-events-none`, same pattern as the existing `isFederal` wash at `ScoreBoard.tsx:243-249`): `background: repeating-linear-gradient(0deg, #d2e0c6 0 26px, #e4ede0 26px 52px)` over a `#dde8d1` base (matches the mock's exact ver-only canvas tint, distinct from the `#e6efdd`/`#dae7cd`-`#edf3e6` used elsewhere on this medium — handoff 1634). Never touch `--pk-bg`/`ERA_THEMES`.

**Step 3 — dossier header** (handoff 1638, Design Decision 2/8). In the case-file header block (`:279-323`) add a greenbar arm: eyebrow line reuses `caseNoId` (already computed unconditionally at `:138-141`, not federal-specific despite living under a "Federal case-folder tab" comment — extend the surrounding comment to note it's now shared) via `t('greenbar_ver_case_file', { id: caseNoId })` (en `'CASE FILE {id}'` / he `'תיק {id}'`, matches the mock's `CASE FILE 1965-M` shape but derived, never hardcoded); title reuses the shared `t('verdict_title')` verbatim (already unconditional across every medium — no new key); subtitle reuses the shared `{loc(currentEra.name)} · {currentEra.years}` line verbatim (`:298-300`, already unconditional — **do NOT** add a dilemma-topic subtitle to match the mock's `Federal Or State Control Of Medicaid?` line, per Design Decision 8: ScoreBoard is an era aggregate). Permanence badge: `border:'2px solid #a83232'; color:'#a83232'; padding:'6px 12px'; transform:'rotate(3deg)'` reading the shared `t('verdict_classification_value')` verbatim (matches "STRUCTURAL · PERMANENT," 1638 — no new key, same value newsprint/desktop/federal already use).

**Step 4 — verify** (ver on Great Society: distinct green board tint, dossier header with real case id/era subtitle, red-rotated classification badge) + **mandatory Gilded regression** (Gilded shares this non-desktop/non-newsprint/non-federal/non-greenbar fallback path today — after this task it must still be pixel-identical, since the new branch is `isGreenbar`-gated) + Progressive + New Deal + Managed Care regression + gate.

**Commit:** `feat(scoreboard): greenbar board wash + dossier header (e3)`

### Task 12: ScoreBoard — Positions/Ledger copy, punch-card decoration, nations acceptance, Close File CTA

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — Positions Entered** (handoff 1641-1645). The main case sheet already carries `pk-surface pk-surface-sheet` (`:329`), which already gets the `#edf3e6` background + `#1e2a1c` border from `mediums.css:370` **for free** (no new CSS needed — greenbar has no `.pk-surface-sheet` override, and the audit comment at `mediums.css:316-342` already documents this is intentional: the flat printed-bar medium doesn't call for a raised/embossed skin). Add a greenbar label variant (`t('greenbar_ver_positions')`, en `'Positions Entered Into The Record'` / he `'עמדות שנרשמו במרשם'`) and reuse `EnactedChip` (already built for federal, `ScoreBoard.tsx:99-105`) for the enacted row — extend its gate at `:380`/`:424` from `isFederal && <EnactedChip …/>` to `(isFederal || isGreenbar) && <EnactedChip …/>`, and extend the `EnactedStamp` exclusion from `!isDesktop && !isFederal` to `!isDesktop && !isFederal && !isGreenbar`. The mock's inline `[ENACTED]` bracket text (1643) matches `EnactedChip`'s existing visual recipe closely enough to reuse verbatim, restyled only via the shared `ENACTED_STAMP_STYLE` colour (already `STAMP_RED`, no change needed).

**Step 2 — Ledger box** (handoff 1651-1654, Design Decision 6 lineage). This sheet already inherits the `#edf3e6`/`#1e2a1c` skin via `pk-surface-sheet` "for free," same as Step 1. Add the label `t('greenbar_ver_ledger')` (en `'Ledger · Debt Incurred'` / he `'פנקס · חוב שנרשם'`) — copy + label only, reusing the existing `eraVerdicts.map` + `getMetricConfig` rows verbatim.

**Step 3 — Pinned photo (verify, do not rebuild).** The mock's tape-strip + rotated bordered photo frame (handoff 1650) is **already correct for greenbar for free** via the existing non-desktop fallback at `ScoreBoard.tsx:451-489` (tape strip renders for `!isDesktop`, border/rotation are shared, not federal/newsprint-specific). Verify only; if the hardcoded `#efe6d0` cream border literal reads visibly wrong against the green stripes, a follow-up polish task may add an `isGreenbar` override to `#f4f8ee` — **optional, not required for Definition of Done** (see Risk notes).

**Step 4 — Punch-card decoration** (handoff 1655, purely decorative). A small bordered box below the ledger: `border:'2px solid #1e2a1c'; background:'#f4f8ee'; padding:'10px 12px'`, label `t('greenbar_ver_punch_card', { patchId: /* last verdict's patch id */ })` (en `'PUNCH CARD · {patchId}'` / he `'כרטיס ניקוב · {patchId}'`, derived from `eraVerdicts[eraVerdicts.length-1]?.patchId` — never the mock's fabricated `P_MEDICAID_STATE_PATCHWORK`, Design Decision 3), then a fixed-pattern row of 8 alternating filled/unfilled bars (`aria-hidden`, purely decorative texture — **do not build real per-patch encoding logic**, a static alternating pattern is sufficient, see Risk notes).

**Step 5 — How Other Nations Chose acceptance** (Design Decision 9/17). Verify the section (`:579-611`) still renders **always expanded whenever `worldComparison` exists**, and still correctly renders however many entries `worldComparison.entries` actually contains for the era's real final dilemma — **for the Great Society era ending on `D_E3_MEDICAID_FEDERAL` this is exactly one card (Australia), not the mock's two (Canada + UK)**. No structural change expected; cards already carry `pk-surface-sheet` so they inherit the same `#edf3e6` skin automatically.

**Step 6 — Close File advance button** (handoff 1665). On greenbar the CTA is an **outline** button: `background:transparent; color:#a83232; border:'2px solid #a83232'` — render this WITHOUT the `pk-btn-primary` class (mirror of newsprint/federal's outline escape hatch, since Task 6's `.pk-m-greenbar .pk-btn-primary` rule would otherwise force the green plate). Label: `t('greenbar_ver_advance', { era: nextEraName })` (en `'Close File · Advance To {era} ▸'` / he `'◂ סגירת תיק · הלאה אל {era}'`) using the existing `eraList[state.currentEraIndex + 1]` lookup pattern; on the last era fall back to the existing `game_over_title` composition. Same `NEXT_ERA` dispatch. Standings sheet stays — no handoff analog, kept as another filed sheet (Design Decision 11).

**Step 7 — verify** + regression + gate.

**Commit:** `feat(scoreboard): greenbar positions/ledger/punch-card copy + nations acceptance + Close File CTA (e3)`

---

## Phase 6 — Coherence, acceptance, docs

### Task 13: PartyDeduction derived greenbar treatment (no handoff badge)

**Files:** Modify `src/components/PartyDeduction.tsx`; i18n. (e1 Task 13 / e2 Task 13 precedent — derived, flagged, not handoff-authored.)

Add `isGreenbar` next to `isFederal` (`PartyDeduction.tsx:38`); pass `greenbar={isGreenbar ? { variant: 'plain' } : undefined}` at `:67-77`. In the non-desktop branch (`:149-321`), add a greenbar fork mirroring the plain in-body header shape from Tasks 5/7 (`border:'2px solid #1e2a1c'; padding:'14px 18px'; background:'#f2f6ec'` box with caption `t('greenbar_deduction_run_line')`, en `'JOB 0965 /// REASONING SUBROUTINE /// OPERATOR INPUT REQUIRED'` / he equivalent, + the challenge question as the VT323 headline) instead of `DilemmaHero`, extending the `!isNewsprint` gate at `:156` to also branch on `isFederal ? … : isGreenbar ? … : …`. Option cards keep `pk-surface` with the same outline-based selection cue as PartyPick Task 6 (`outline:'2.5px solid #2f7d32'` — inline border/background are dead against the `!important` rules, extend the ternary at `:254-274`); CTA keeps bare `pk-btn-primary` (green plate via Task 6's rule, extend the ternary at `:309`) with the existing `deduction_confirm` label. **All deduction scoring / `is_correct_if_patch_present` logic untouched.** Verify + regression (all 4 sibling eras) + gate.

**Commit:** `feat(party-deduction): derived greenbar treatment (e3, no handoff badge)`

### Task 14: i18n sweep (Hebrew parity)

**Files:** Modify `src/i18n/index.ts`.

Every `greenbar_*` key added in Phases 0–6 must exist in BOTH `en` and `he` (build fails otherwise — use that as the gate). Review Hebrew phrasing with the `localization-lead` skill: flip semantic arrows (`▸`→`◂` — already done in the values proposed above; double-check `greenbar_execute`, `greenbar_commit_to_record`, `greenbar_ver_advance`), keep the print-run literals (`PATCHWORK KINGDOM /// IBM SYSTEM/360`, `JOB 0965`) as-is in both languages where they're already routed through `t()` per the i18n rule — same posture as e1/e2's untranslated masthead/form-number scaffolding. Screenshot one greenbar screen per phase with `עב` toggled. **Commit:** `i18n(e3): Hebrew strings for greenbar screens`

### Task 15: Full-flow acceptance + sibling-era regression + docs

**Step 1 — real playthrough.** Dev switcher (port 3013, from THIS worktree, landmark-check first) → Great Society, play start→finish: System Status Report → (catalysts: Operation Coffee Cup 1961, Medicare Signing 1965) → Choose Your Party → Deduction → Decision Required → Execution Log → Verdict Dossier, for **both** dilemmas (`D_E3_PRICE_CONTROLS` and `D_E3_MEDICAID_FEDERAL` — confirm the dashboard/party-pick copy reads correctly for whichever dilemma is actually current, not just the handoff's featured Medicaid one; this is the sharpest test of Design Decisions 4/5's "derive, don't hardcode" rules). Screenshot every screen at **375/768/1280** and once in RTL. Confirm: all 3 stakes castable + skip; deduction scored; replay-as-another-party works; world comparison expanded and shows the correct entry count per dilemma (one for Medicaid/Australia, one for Price Controls/Canada — never both at once); standings correct; 150ms phase fades; `prefers-reduced-motion` respected; reel bar "REEL IV" visible on every screen; no console errors; no horizontal overflow; **PartyPick never displays a party's real position on the current dilemma before `PARTY_VOTE`** (Design Decision 1 — verify by reading every card's visible text against `currentDilemma.party_positions` and confirming no match).

**Step 2 — sibling-era regression (four eras this time).** Screenshot the same screens in **Gilded (engraving, frameless)**, **Progressive (newsprint, framed)**, **New Deal (federal, framed)**, AND **Managed Care (desktop, framed)** — byte-identical to base (`git stash`-compare or before/after captures). Extra attention: ScoreBoard (shares the `paperFor()`/`.pk-surface-sheet` path with every prior medium and now also touches the same `mediums.css` audit block that documents greenbar's `pk-surface` rules) and any file where a fork was extended four- or five-way.

**Step 3 — gate:**
```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

**Step 4 — docs.** Update `CLAUDE.md` "Per-Era Visual Mediums": add a "**Per-screen greenbar chrome configuration**" paragraph (mirroring the existing desktop/newsprint/federal paragraphs) documenting `GreenbarShell`'s `greenbar={{…}}` opts bag (`greenbarChromeConfig()`, variants `report`/`plain`), the removal of the fabricated ASCII band from the base chrome, and that ScoreBoard's sheet skin + pinned-photo frame came "for free" from existing CSS/fallback markup (same "for free" pattern as federal's Task 11-12 finding) — only the board wash, dossier header, and punch-card decoration needed new work. **Commits:** `docs: document per-screen greenbar chrome config` + `fix(e3): full-flow acceptance polish`.

---

## Definition of done

- All 5 Great Society screens visibly match the handoff (`e3-dash/party/dil/rec/ver`, lines 1449–1668) at **1280**, reflow with no overflow at **768/375**, and lay out correctly in RTL.
- **The chrome varies per screen** (print-header line + boxed VT323 title on dash/party/dil/rec; ScoreBoard draws its own dossier header with a distinct board tint) — the outer frame is part of the design. The reel bar stays visible on every greenbar screen. The fabricated "== TITLE ====" ASCII band from the pre-plan `GreenbarShell` is gone.
- **The other four eras are byte-for-byte unchanged** (Gilded, Progressive, New Deal, AND Managed Care regression screenshots for every screen match base).
- All mechanics preserved: 3 stakes + skip, party prediction, deductions incl. `is_correct_if_patch_present`, standings, world comparison, replay — restyled, never deleted. ScoreBoard stays an era aggregate. "How Other Nations Chose" renders always expanded when data exists and shows the correct entry count for the era's actual final dilemma (not the mock's invented 2-country layout).
- **PartyPick never reveals a party's real position on the current dilemma** — no card, chip, or line reads from `currentDilemma.party_positions` for its own party id (Design Decision 1, the single highest-severity risk on this era — a mechanic break, not just a copy-fidelity issue).
- **No playthrough-specific or fabricated copy hardcoded** — the rec/dash/dil titles, the logged patch id (rec + ver, always `debt.patch_id`/`v.patchId`, never the mock's fabricated `P_MEDICAID_STATE_PATCHWORK`), the case-file id, and every player name are all derived from `currentDilemma`/`truth`/`currentEra`/`state.players`, never literal strings copied from one specific mock playthrough (Design Decisions 3, 4, 5, 7 — the wrong-patch-id and leaking-position risks are higher severity than any prior era's single "Design Decision 2").
- Gate passes; GL-8 intact; no state-machine changes; all copy via `t()` in en+he; metric colours / `RELATION_COLORS` untouched; reduced-motion intact; no console errors.

## Risk notes / YAGNI guards

- **Do not fork screens per-era** — every change is a `kind === 'greenbar'` branch; extending an existing four-way fork to five-way must leave the final else byte-identical (read the git diff to confirm each time).
- **Design Decision 1 (PartyPick leak) is the single highest-severity risk on this era** — higher than any prior era's copy-fidelity "Design Decision 2," because it's a mechanic break, not a styling choice. Every task touching PartyPick's card markup must be re-checked against "does this read `currentDilemma.party_positions` keyed by this card's own party?" — if yes, it's wrong, full stop, regardless of how closely it matches the mock visually.
- **Design Decision 3 (wrong patch id) is the second-highest risk** — the handoff's own copy contains a fabricated id (`P_MEDICAID_STATE_PATCHWORK`) that doesn't exist in the data (real id: `P_DUAL_SYSTEM`). Every rec/ver task must read `debt.patch_id`/`v.patchId` from data, never transcribe the mock's literal string, even when it looks like a real code.
- **The CSS traps are live on this medium**: `.pk-m-greenbar` already `!important`s `pk-surface` background/border, and generates `== `/` ==` around `pk-section-head` via `::before`/`::after` — inline styles on those properties inside your branch are dead code, and hand-typing "==" brackets in JSX would double up with the CSS (see the exhaustive audit comment at `mediums.css:316-369` before adding anything new). Selection cues use `outline`/child overlays for `pk-surface` elements, or plain inline border swaps for the confirmed `pk-surface`-free option cards (PartyVote's determination cards), per the case-by-case calls in Tasks 6 and 8.
- **ScoreBoard (Tasks 11-12) inherits more "for free" than any prior era's did**: the `#edf3e6`/`#1e2a1c` sheet skin AND the pinned-photo tape-strip/border treatment are both already correct via existing CSS/fallback markup (no `.pk-surface-sheet` override needed at all, unlike newsprint/federal, which both needed one) — resist the urge to add a redundant greenbar-specific CSS block; the remaining gap is the board wash, dossier header, and punch-card decoration only.
- **The punch-card decoration is purely cosmetic** — do not build real per-patch bar-encoding logic; a static alternating fill pattern satisfies the mock's texture without inventing a meaningless "encoding" scheme (YAGNI).
- **The handoff is a mockup, not a mechanic spec** — where it omits a real feature (deduction, replay, standings, skip, glossary links), keep the feature and restyle it (Design Decision 11).
- **`__pkApply('greenbar')` cannot verify chrome** — always reach the real era via the dev switcher; **always landmark-check the dev server from this worktree (port 3013)** before trusting a screenshot.
- **Data-dependent panels degrade by omission** (SEC2 indicators, SEC3 chart panel): render only what the era data provides; never fabricate figures (Design Decisions 13-14).
- **The era has two dilemmas, not one** — unlike some prior eras' single-featured-dilemma handoffs, the acceptance pass (Task 15) must play through BOTH `D_E3_PRICE_CONTROLS` and `D_E3_MEDICAID_FEDERAL` to catch any copy that only happens to look correct for the handoff's featured Medicaid dilemma.


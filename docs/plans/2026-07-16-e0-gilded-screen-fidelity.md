# E0 — Gilded Age Screen Fidelity

**Era:** `E_GILDED` (I · 1875–1891, featured dilemma 1906 "Federal Drug Regulation")
**Medium:** `engraving` — steel-engraving film plate (sepia photogravure). **FRAMELESS**: `MediumChrome` returns `<>{children}</>` for `kind === 'engraving'` (confirmed in `src/components/cinematic/mediums/MediumChrome.tsx:47`) — there is no chrome component to build. Gilded renders through each shared screen's `else` fallback branch (the same branch used by `E_ACA_ERA` / `modern`, the only other frameless medium), styled only by `eraThemeVars('E_GILDED')` CSS vars + the `.pk-m-engraving` texture rule already shipped in `src/styles/mediums.css:17-48`.
**Switcher index:** 0 (first era; `VITE_DEV_ERA_SWITCHER=true` → era switcher → "The Gilded Age").
**Handoff range:** `docs/handoff/cinematic-all-eras/source.decoded.html` lines 744–978, badges `e0-dash` (744), `e0-party` (850), `e0-dil` (874), `e0-rec` (910), `e0-ver` (946). No `e0-ded` badge exists — PartyDeduction has no dedicated Gilded mockup anywhere in the handoff (confirmed: no `e{N}-ded` badge exists for any era).

## Why this plan looks different from e1/e2/e3

The three prior era plans (Progressive/newsprint, New Deal/federal, Great Society/greenbar) each had to build a brand-new `<MediumChrome>` sub-component (`NewsprintMasthead`, `FederalFolder`, `GreenbarShell`) and thread a full `isNewsprint`/`isFederal`/`isGreenbar` branch through all six screens — real, sizeable per-screen rebuilds. Gilded has none of that: it is the medium every other era's `else`-fallback branch was measured against, and — per the delta audit below — the shared fallback branch already implements almost everything the `e0-*` mockups show. This plan is consequently short: a small number of targeted tasks against genuine, file-line-verified gaps, not a rebuild.

## Standing requirements (unchanged from e1/e2/e3)

1. **Game mechanics are frozen.** All 3 stakes (hedge/commit/all-in), skip vote, party prediction, party deductions (including `is_correct_if_patch_present` gating — Gilded has none, since it's Era 0 and no prior-era patches exist to gate on), player standings, replay-as-another-party, world/"How Other Nations Chose" comparison, and scoring math are all out of scope for this plan. No task below may touch `src/engine/`, `src/store/gameReducer.ts`, or `src/store/reducerHelpers.ts`.
2. **Verdict Dossier "How Other Nations Chose"** renders always-expanded whenever data exists — this has been global since the e1 Progressive pass. This plan verifies only that it renders correctly for Gilded; it does not re-implement it.
3. **No dilemma-specific or playthrough-specific hardcoded copy.** Audited below (Delta Audit + Task 2) — `e_gilded.ts` passed `bun scripts/verify-content.ts` cleanly (patch/deduction/party-position/chart integrity all hold) and no component-level hardcoding was found in the Gilded/frameless render paths.
4. **i18n.** Any new string introduced by a task below must land in both `en` and `he` in `src/i18n/index.ts` in the same commit — the build fails on a missing key. Given the small scope, this plan needs at most 1–2 new keys (see Task 1).
5. **Reel bar stays visible.** Gilded is not `desktop`, so `hideBar` must remain `false`/unset for all six screens — this is already correct (verified: none of the six components pass `hideBar` for a non-desktop `kind`).

## Delta Audit — screen by screen

Audited by reading each component's frameless/`else`-fallback branch (the one Gilded and ACA/`modern` both fall through to, since neither is `isDesktop`/`isNewsprint`/`isFederal`/`isGreenbar`) against the corresponding `e0-*` handoff mockup.

| Screen | Component | Verdict | Detail |
|---|---|---|---|
| Situation Board | `Dashboard.tsx` | **NEEDS TASK** | Missing the handoff's "National Indicators" stat strip and the labeled two-column Entity-Graph / Trajectory-Chart pairing that every other medium (newsprint/federal/greenbar) already received. → Task 1 |
| Party Selection | `PartyPick.tsx` | **MATCHES** | Header, "Now Choosing" chip, 2×2 party card grid (icon/name/subtitle/description/divider/stance-preview), "SELECTED" treatment, and footer CTA all match the `e0-party` mockup structurally and stylistically. No task. |
| The Dilemma (party vote) | `PartyVote.tsx` | **MATCHES** | Hero + eyebrow + question headline + narrative, "Option A/B" bordered-card grid, 3-box stake panel (Hedge/Commit/All-In with ×multiplier + win/penalty preview), and turn/skip/CTA footer all match the `e0-dil` mockup. No task. |
| The Record Reveals | `DilemmaModal.tsx` (RevealScreen) | **NEEDS TASK (small)** | Hero, seal, "The Record" card, "Structural Debt Applied" card, party-positions grid, player-judgments list, and CTA all match `e0-rec` content-for-content. The one gap: every other medium's fallback got an explicit two-column (`lg:flex-row`) split for record+debt (left) vs. positions+judgments (right); the frameless branch never received it and still stacks everything in one column. → Task 2 |
| Verdict Dossier | `ScoreBoard.tsx` | **NEEDS TASK (small)** | Aged-paper "filed sheet," dashed party rows with red-tinted winner + "ENACTED" stamp, Finding section, Polaroid photo, ledger card, and "How Other Nations Chose" all match `e0-ver`. Two real gaps: (a) the CTA renders filled (`pk-btn-primary`) where the handoff specifies an outlined button — every other medium (newsprint/federal/greenbar) already got this outline "escape hatch"; Gilded's fallback is shared with ACA, whose own mockup (`e5-ver`) *is* filled, so Gilded needs its own branch. (b) a shared ledger-color bug (not Gilded-specific — see Task 3) makes deltas read backwards on every era's Verdict Dossier. → Tasks 3, 4 |
| Party Deduction | `PartyDeduction.tsx` | **MATCHES** | No `e0-ded`/`e{N}-ded` mockup exists in the handoff for any era (confirmed via grep) — this screen was never in the design handoff. Gilded's fallback renders `DilemmaHero`, a bordered prompt panel, option cards, and a filled CTA entirely through `--pk-*` vars with `.pk-m-engraving` applied at the root — internally consistent with the dark engraving theme and with the other screens' card conventions. No task. |

**Net scope: 4 tasks**, one of which (Task 3, the ledger-color bug) is a pre-existing shared-code defect surfaced by this audit rather than a Gilded-specific gap — it is included because it directly affects `e0-ver` fidelity, but it must be fixed and verified across all six eras, not just Gilded.

## Genuine risk/trap findings from this audit

- **Ledger delta-color inversion (Task 3)** — the only non-cosmetic finding. `ScoreBoard.tsx`'s "Ledger — Debt Incurred" card colors `val > 0` deltas `STAMP_RED` (red) and `val <= 0` deltas a muted brown, the *opposite* of `DilemmaModal.tsx`'s reveal-screen ledger for the identical data (`val > 0 ? 'var(--pk-accent)' (gold) : 'var(--pk-danger)' (red)`), and the opposite of every metric delta shown in the handoff (all positive in the `e0-rec`/`e0-ver` mockups, all rendered gold except the debt line). This is a real self-consistency bug players would notice — the same patch's deltas read as "bad" on the Reveal screen's ledger and "worse" again, inverted, on the ScoreBoard's ledger.
- No fabricated patch IDs, no leaked party positions pre-reveal, no hardcoded outcome/playthrough copy found anywhere in the six components' Gilded-reachable branches, and `bun scripts/verify-content.ts` / the era's `party_deductions` all check out clean. This era's data file is in good shape — the gaps found are purely in shared-component styling, not content authoring.

---

## Task 1 — Dashboard: National Indicators strip + labeled Entity-Graph/Trajectory row

**File:** `src/components/Dashboard.tsx`, frameless/`else` fallback branch (~lines 1196–1234, the `else` reached after `isDesktop`/`isNewsprint`/`isFederal`/`isGreenbar` are all excluded).

**Gap.** Every other medium computes a demographics-derived indicator strip and renders it as its own labeled section (`newsprintIndicators` at ~401–409 / rendered ~806–823; `federalIndicators` ~416–424 / rendered ~949–969; `greenbarIndicators` ~432–440 / rendered ~1081–1099). The frameless branch has no equivalent — it jumps straight from the Case Docket to an unlabeled `columns-1 sm:columns-2 xl:columns-3` masonry containing the entity graph, `MetricTrajectoryWidget`, and `otherWidgets`. The `e0-dash` mockup (handoff lines 761–767) wants a distinct "◈ National Indicators, circa 1880" section: a 4-col grid of left-bordered stat blocks (life expectancy, infant mortality, rail deaths, patent-medicine market size), and (handoff lines 796–844) a labeled two-column row pairing "◈ Institutional Ties — Causal Entity Graph" beside "◈ Structural Metrics — Era Trajectory", each with its own section heading and (for the trajectory chart) an italic caption.

**What to do:**
1. **Reuse the existing indicator-computation pattern, don't invent a new one.** Look at how `newsprintIndicators`/`federalIndicators`/`greenbarIndicators` derive their 2–4 stat entries from `viewingEra.era_dashboard.demographics` (or equivalent — read the actual field names each of those three helpers pulls from before writing a Gilded-specific version). Add an analogous `engravingIndicators`-style computed array (or, if the three existing helpers are identical in shape, extract one shared helper used by all four mediums — prefer this if it's a trivial dedup, but don't force a refactor if the three differ meaningfully in field selection or count). Do not invent new demographics fields — only surface data that already exists on the era's `era_dashboard`.
2. Render it as its own section directly under the header, using the existing `SectionHeading` pattern (mirror how `newsprintIndicators`/etc. are rendered — bordered/left-rule stat blocks, big Playfair number + small uppercase caption, matching `--pk-ink`/`--pk-accent2` tokens, no hardcoded colors).
3. Add section headings above the entity graph and the trajectory chart (reuse `SectionHeading` or `pk-section-head`, per the existing convention) and lay them out as a two-column row (`flex` or `grid grid-cols-1 lg:grid-cols-2 gap-x-5`) instead of the current unlabeled full-width entity graph + masonry-embedded trajectory chart. `MetricTrajectoryWidget` may already render its own internal caption — verify before adding a duplicate one.
4. Do not touch the Case Docket, Live Metrics 4-card row, or header — those already match.

**i18n:** if the two new section headings need string keys beyond ones already used elsewhere (e.g. an "Institutional Ties" / "Structural Metrics" label pair not yet in `src/i18n/index.ts`), add them to both `en` and `he`. Reuse existing keys if the newsprint/federal/greenbar sections already have equivalent labels for their own entity-graph/trajectory headings — check before adding new ones.

**Verification:** dev switcher → Gilded → Dashboard screenshot at 375/768/1280px. Confirm the National Indicators strip and the labeled two-column row render, and that newsprint/federal/greenbar/desktop/modern Dashboards are byte-identical to before (`git diff` should show zero changes inside their gated branches).

**Commit:** `feat(dashboard): national-indicators strip + labeled entity/trajectory row (e0)`

---

## Task 2 — RevealScreen: two-column layout for the frameless fallback

**File:** `src/components/DilemmaModal.tsx`, frameless/`else` fallback branch (~lines 1145–1291).

**Gap.** `isDesktop` (~757–828), `isNewsprint` (~829–923), `isFederal` (~924–1058), and `isGreenbar` (~1059–1144) branches were each explicitly restructured into a `flex flex-col lg:flex-row` two-column split (record + structural-debt card on the left, party-positions + player-judgments on the right — comments in those branches reference this as "Task 9" from a prior era's plan). The frameless branch (reached by Gilded and ACA/`modern`) was never given the same treatment: it stacks Hero → "The Record" card → "Structural Debt Applied" card → `revealSideContent` (positions/judgments/comparison/replay/advance) in one full-width column. The `e0-rec` mockup (handoff lines 920–941) wants a genuine two-column layout: left column ~610px wide (record + debt cards), right column `flex:1` (party positions grid + player judgments + CTA).

**What to do:**
1. Wrap the "The Record" card + "Structural Debt Applied" card in a left column and `revealSideContent` in a right column, using the same `flex flex-col lg:flex-row` pattern already used by the other four branches (copy the wrapper structure, not the per-medium card styling — the frameless branch's cards already use the correct `--pk-*` tokens and must not be restyled).
2. Match the handoff's rough proportions (left column wider, e.g. `lg:w-[610px]` or `lg:basis-[58%]`, right column `flex-1`) — check what unit/approach the other four branches used and stay consistent rather than inventing a new sizing convention.
3. Confirm `revealSideContent` (shared across all five branches) doesn't assume a specific parent width in a way that breaks when moved into a narrower right column — spot-check the "How Other Nations Chose" comparison panel and player-judgments list render sanely at `lg:w-[610px]`'s complement.
4. Do not touch the hero, the two card bodies' internal content, the party-positions grid, player-judgments list, or CTA button — those already match `e0-rec` content-for-content.

**i18n:** none expected — this is a layout-only change.

**Verification:** dev switcher → Gilded → play a dilemma to `DILEMMA_REVEAL` → screenshot at 375/768/1280px, confirm two-column at `lg:` and above, single-column below. Confirm ACA (`modern`, the other consumer of this same branch) renders sanely too — this branch is shared, so check ACA's `e5-rec` mockup roughly still fits a two-column layout (it should, since it's the same generic pattern the other four mediums already use). `git diff` the other four branches to confirm zero change.

**Commit:** `feat(reveal): two-column layout for frameless fallback (e0, modern)`

---

## Task 3 — ScoreBoard: fix inverted ledger delta colors (shared bug, all eras)

**File:** `src/components/ScoreBoard.tsx`, "Ledger — Debt Incurred" card (~line 549), unconditional — not gated behind any `is<Medium>` check, so this affects every era's Verdict Dossier, not just Gilded.

**Bug.** `color: val > 0 ? STAMP_RED : dp.muted` — positive metric deltas render in `STAMP_RED` (the "bad/debt" red) and non-positive deltas render muted, which is backwards. Compare `DilemmaModal.tsx`'s reveal-screen ledger for the *same underlying data* (`Object.entries(debt.metrics_modifiers)`, same patch): `color: val > 0 ? 'var(--pk-accent)' (gold/positive) : 'var(--pk-danger)' (red/negative)`. The two ledgers currently disagree on every single delta shown for every patch in every era — a player sees a delta colored one way on the Reveal screen and the opposite way moments later on the ScoreBoard.

**What to do:**
1. Change `ScoreBoard.tsx`'s ledger delta color to match `DilemmaModal.tsx`'s established convention: positive → accent/gold-family color (era-appropriate — for Gilded this is `var(--pk-accent)`; for the aged-paper card contexts elsewhere in `ScoreBoard.tsx`, check whether the surrounding paper-card palette (`dp`/`PaperStyle`) already has a "positive" gold tone analogous to `--pk-accent`, since the ledger card sits on the cream paper background, not the dark theme background — reuse `dp.label` or an equivalent existing paper-palette color rather than raw `var(--pk-accent)` if the paper card's own gold token differs).
2. Do not change `STAMP_RED`'s other uses (the "ENACTED" stamp, the section-head "⚠" label) — only the per-delta value color inside the ledger list.
3. This is a one-line-condition fix, not a redesign — do not touch the ledger card's structure, spacing, or the "Institutional Debt" line's own semantics.

**Verification:** dev switcher → play into `ERA_SCORE_BOARD` for **at least two eras** (Gilded, plus one framed medium e.g. New Deal) and screenshot the ledger card in each. Confirm deltas now read consistently with the same patch's Reveal-screen ledger (`DilemmaModal.tsx`) colors. This is a shared-file change — regression-check all 6 eras' ScoreBoards render without new color-contrast issues (spot-check screenshots, don't need pixel diffs).

**Commit:** `fix(scoreboard): ledger delta colors match reveal-screen convention (all eras)`

---

## Task 4 — ScoreBoard: outlined CTA for the engraving medium

**File:** `src/components/ScoreBoard.tsx`, CTA button chain (~lines 684–764).

**Gap.** `isNewsprint`/`isFederal`/`isGreenbar` each already render an *outlined* CTA (transparent background, colored border/text, explicitly rendered without `pk-btn-primary` so the medium's `.pk-m-<x> .pk-btn-primary` filled-plate rule can't force it — each branch's comment calls this an intentional "escape hatch"). The current `else` fallback renders a filled `pk-btn-primary` button, which is correct for ACA (`e5-ver`, handoff confirms a filled `#0f172a` button) but wrong for Gilded — the `e0-ver` mockup (handoff line 976) specifies `background:transparent; color:#f0b23c; border:1px solid #7a5a1f`.

**What to do:**
1. Add an `isEngraving` (or `kind === 'engraving'`) branch to this CTA chain, placed before the final `else` (which then becomes ACA/modern-only), mirroring the newsprint/federal/greenbar outline-escape-hatch pattern exactly: no `pk-btn-primary` class, `background: 'transparent'`, `color: 'var(--pk-accent)'`, `border: '1px solid var(--pk-accent2, var(--pk-accent))'` (or the literal `#7a5a1f` if that's meaningfully different from `--pk-accent2` — check `ERA_THEMES.E_GILDED.accent2` value, which is `#c9a45f`; if the handoff's `#7a5a1f` is intentionally a darker/muted border shade rather than the accent2 token itself, use a fixed literal to match, following the same "period ink, not `--pk-*`-driven" convention `mediums.css` already documents for medium textures).
2. Reuse the same button copy logic already in the `else` branch (`t('verdict_close_file')` + next-era name) — do not change the label content, only the visual treatment.
3. Confirm this doesn't change ACA's CTA — the `else` branch must remain filled for `modern`.

**i18n:** none — copy is unchanged, only styling forks.

**Verification:** dev switcher → Gilded → reach `ERA_SCORE_BOARD` → screenshot, confirm outline treatment. Then switch to ACA and confirm its CTA is still filled (unchanged). `git diff` newsprint/federal/greenbar branches for zero change.

**Commit:** `feat(scoreboard): outlined CTA for engraving medium (e0)`

---

## Definition of done

- Tasks 1–4 implemented, each in its own commit, each verified against the real Gilded era via the dev switcher (never `__pkApply`, which only swaps CSS and cannot verify structural/layout changes).
- `bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts` all pass.
- Full-flow acceptance task (below) run and passed.
- `git diff` confirms every other medium's gated branch (`isDesktop`/`isNewsprint`/`isFederal`/`isGreenbar`) is byte-identical to its pre-plan state, except where Task 3 (shared ledger fix) and Task 4 (which only adds a new branch, not modifying existing ones) intentionally touch shared code — both of those are called out explicitly above as cross-era changes, not incidental regressions.
- No changes to `src/engine/`, `src/store/gameReducer.ts`, `src/store/reducerHelpers.ts`, or any `is_correct_if_patch_present`/scoring logic.
- No new hardcoded dilemma-specific or playthrough-specific copy introduced.
- Any new i18n keys exist in both `en` and `he`.

## Risk notes / YAGNI guards

- **Do not build a `SteelEngravingFrame` chrome component.** Gilded is explicitly frameless per `MediumChrome.tsx` and per CLAUDE.md's "Per-Era Visual Mediums" section — there is nothing to wrap. If a future session is tempted to add chrome "for consistency" with the other four mediums, that would contradict the design intent (`engraving` and `modern` are *deliberately* the two frameless/bare mediums) and should be rejected.
- **Do not touch `.pk-m-engraving` in `mediums.css`.** The texture rule (lines 17–48) already exists, was verified visually correct in the delta audit, and is out of scope — none of the four tasks above require CSS texture changes, only JSX/layout/color changes in the components themselves.
- **Task 3's fix touches all 6 eras' ScoreBoards, not just Gilded's.** This is intentional (the bug is shared, not medium-specific) but is the one place in this plan where "byte-identical to other eras" doesn't apply — call this out explicitly in the PR description so a reviewer isn't surprised by a ScoreBoard diff outside the `else`/frameless branch.
- **Do not manufacture a "National Indicators" computation from scratch.** Task 1 explicitly requires reusing (or trivially extracting) the existing `newsprintIndicators`/`federalIndicators`/`greenbarIndicators` pattern — inventing a fourth, differently-shaped helper would be pure duplication for no benefit, since Gilded's demographic fields are the same shape as every other era's.
- **Resist expanding Task 2 into a full RevealScreen redesign.** The frameless branch's card content, party-positions grid, and player-judgments list already match the handoff; the only gap is the missing two-column wrapper. Restyling anything inside those cards is out of scope and risks regressing content that already passed audit.
- **PartyPick, PartyVote, and PartyDeduction get zero tasks.** Do not add cosmetic polish tasks to these three screens to "round out" the plan to a rounder task count — the delta audit found no genuine gaps, and CLAUDE.md's YAGNI guidance applies: busywork tasks against screens that already match the handoff would be pure risk (regression surface) for zero fidelity gain.

## Acceptance task (always required, even for a small plan)

**Task 5 — Full-flow playthrough + cross-era regression + docs.**

1. Dev switcher → Gilded → play through all 3 dilemmas end-to-end (`ERA_INTRO` → `CATALYST_GATE`/`DASHBOARD` → `PARTY_PICK` → `PARTY_DEDUCTION` → `PARTY_VOTE` → `DILEMMA_REVEAL` → repeat → `ERA_SCORE_BOARD`) with at least 2 hot-seat players, exercising: all 3 stakes at least once each, the skip-vote path once, a replay-as-another-party from `DILEMMA_REVEAL` once, and the glossary panel/quiz once. Confirm no regressions to any mechanic listed in Standing Requirement 1.
2. Screenshot all 6 Gilded screens at 375/768/1280px and visually diff against the `e0-*` handoff mockups one more time post-implementation.
3. Regression-screenshot the same 6 screens for at least one other era (recommend New Deal — a framed medium — since Task 3's fix is cross-era) to confirm no unintended shared-code fallout.
4. Run `bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts` — all must pass.
5. If any genuine architectural finding emerged during implementation (e.g. the `newsprintIndicators`/`federalIndicators`/`greenbarIndicators` helpers turned out to be non-trivially different, or the two-column wrapper in Task 2 needed a different sizing convention than expected), update this plan file and/or CLAUDE.md's "Per-Era Visual Mediums" section to reflect what was actually built, per the project's existing documentation practice for completed era passes.

**Commit:** `docs: e0 gilded fidelity — acceptance pass + regression notes`

### Acceptance findings (2026-07-20)

Full-flow playthrough (2 hot-seat players, all 3 dilemmas, all 3 stakes, skip vote,
replay-as-another-party, glossary panel) completed with no regressions to any
mechanic in Standing Requirement 1. Cross-era regression spot-check on New Deal
(federal medium) confirmed Task 3's ledger-color fix and Task 4's outline CTA
introduced no shared-code fallout.

**Genuine finding, fixed during acceptance — not scoped to Gilded:**
`src/components/WorldComparison.tsx` (used by `DilemmaModal.tsx` across every
era) rendered its "International Comparison" section as a working
expand/collapse toggle (`useState` + `onClick`), despite an inline comment
claiming it "starts EXPANDED ... the collapse button below still lets users
fold it." Live testing showed a single click hid the entire section — a direct
violation of this project's standing requirement that the world-comparison
section render ALWAYS EXPANDED, never behind a toggle. This predates the e0
work (introduced in the shared component, not touched by Tasks 1–4) and
affects every era, including already-shipped e1–e3 PRs. Fixed by removing the
`useState`/`onClick`/conditional render entirely — the section header is now a
static `<div>`, content always renders. Verified via `git diff` (clean,
expected-size diff — the removed toggle level only). No i18n keys changed. Live-verified
post-fix on both Gilded (frameless) and New Deal (federal) that the section
renders with no clickable toggle and content stays visible.

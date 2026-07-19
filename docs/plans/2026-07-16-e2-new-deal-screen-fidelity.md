# New Deal Era (e2) — Screen Fidelity Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use @superpowers:executing-plans to implement this plan task-by-task. TDD the pure helpers with @superpowers:test-driven-development; visual tasks are accepted via the Preview MCP (screenshots), not unit tests. Also read `.claude/skills/implementing-era-designs/SKILL.md` first — its two CSS traps and the stale-server trap all apply verbatim here.

**Goal:** Refine all **5 handoff screens** of the New Deal era (`E_NEW_DEAL`, the `federal` / stamped-government-form medium) — National Situation Schedule, Choose Your Party · Registration, Determination Required, The Record Reveals · Ruling Issued, Verdict Dossier · Case Folder — so each matches the design handoff's manila-case-folder / stamped-federal-form look while preserving the game's mechanics and leaving the other five eras byte-for-byte unchanged.

**Architecture:** Same layered system as the e1/e4 plans (`docs/plans/2026-07-16-e1-progressive-screen-fidelity.md`, `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md` — read both; this plan copies e1's posture almost exactly, since a framed medium (`newsprint`) was extended the same way `federal` needs to be here). The 5 screens are shared React components restyled per-era via `eraThemeVars(id)` + `eraMediumClass(id)`, wrapped in `<MediumChrome kind>` which for `federal` delegates to `FederalFolder`. Today `FederalFolder` is a **single fixed frame** (protruding folder tab + engraved seal + bordered form body, `FederalFolder.tsx:36-120`) applied identically on every federal screen — but the handoff gives **only the dashboard** that seal+tab treatment; the other four screens draw their own **in-body** form header (a bordered "FORM PWK-4 · PARTY REGISTRATION" box, a "FORM 1040-H · DETERMINATION REQUIRED" box, a plain ruling banner, a rounded case-folder tab) directly in their content, with no outer seal/tab chrome at all. This plan adds (1) a per-screen-configurable `FederalFolder` via a pure `federalChromeConfig()` descriptor + a `federal={{…}}` opts bag on `MediumChrome` — mirroring the shipped `desktopChromeConfig()`/`newsprintChromeConfig()` precedent — then (2) a `kind === 'federal'` content branch per screen that draws the handoff's §-numbered form layout. **No screen is forked per-era; every change is gated behind `kind === 'federal'` so the non-federal path is untouched. No state-machine changes.** The **reel bar STAYS on federal** — `hideBar` is desktop-only (skill invariant).

**Tech Stack:** React 18 · TypeScript 5.3 · Tailwind 3.4 · Recharts 2.10 · Vite 5 · **bun** · `bun:test` · `bun scripts/verify-*.ts` · Preview MCP for visual acceptance.

---

## Before you start — read these

- **Handoff spec (ground truth):** `docs/handoff/cinematic-all-eras/source.decoded.html`, the **e2 New Deal** section, **lines 1224–1430**. Badge ids `e2-dash` (1224), `e2-party` (1325), `e2-dil` (1341), `e2-rec` (1367), `e2-ver` (1399). Re-anchor with `grep -n 'id="e2-'` if line numbers drift. Read the exact range before touching a screen.
- **Repo guide:** `CLAUDE.md` — GL-8 (no `gameData` in components), "Per-Era Visual Mediums", i18n (all copy via `t()` in en+he), Known Issues #4 (`useStandaloneScreenHeight` — already wired in all four standalone screens; do not re-fix).
- **Precedent plans (structure + posture source):** `docs/plans/2026-07-16-e1-progressive-screen-fidelity.md` is the most directly comparable precedent — a **framed medium** (`newsprint`) went from "single fixed frame" to "per-screen-configurable chrome" via a `newsprintChromeConfig()` + opts-bag TDD task, exactly what this plan does for `federal`. `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md` is the earlier, first-of-its-kind precedent (the `desktopChromeConfig()` original). Where a task below says "per e1 Task N pattern", follow that task's step structure with the e2 specifics given here.
- **Current federal state (per this audit — do not redo):**
  - `FederalFolder.tsx` renders a protruding manila-folder tab (top-left, carries `title`), an engraved "DEPT. OF THE UNION · FILE COPY" seal (top-right), a caption line ("FORM PWK-2 (REV. 1940)" by default), and a `2px solid #2a241a`-bordered form body. This shape is **correct for `e2-dash` only** — the handoff draws the seal + protruding tab **nowhere else**; `e2-party`/`e2-dil` instead draw a plain in-body bordered header box, `e2-rec` draws a plain top-border-only title band with a rotated red ruling stamp in the body, and `e2-ver` draws its own small rounded "CASE №1943-T" tab attached to a differently-toned board background (`#b79f6f`, not the form's `#d7cbad`) — a ScoreBoard-scoped concern, not outer chrome (mirrors e1 Design Decision 8's newsprint clippings-board wash).
  - `.pk-m-federal` in `src/styles/mediums.css:64-69` already: ruled-form-lines + red left-margin rule texture (`::before`), and `mediums.css:302-304` already: `pk-surface` → buff `#e0d6bc` background + `2a241a` border + an inset double-ring "stamped seal" box-shadow, `pk-surface-sheet` → the same inset ring (scoped so ScoreBoard's unconditional inline drop-shadow doesn't hide it), `pk-section-head` → red `#8f2c22` + wider tracking. **A meaningful chunk of ScoreBoard's cream-sheet look is therefore already correct "for free"** via this CSS (unlike e1, which had to add a brand-new cream-sheet override) — the remaining ScoreBoard gap is the case-folder tab, header copy, and per-panel content, not the sheet skin itself.
  - Theme tokens are correct (`eraThemes.ts:92-106`): bg `#d7cbad`, surface `#e0d6bc`, ink `#2a241a`, accent `#2e5d3a` (green, "RECEIVED & FILED"/"FILED ✓" stamps), accent2/danger `#8f2c22` (red, structural-debt/warning ink), Playfair display, radius 0.
  - All six screens already gate `isDesktop`/`isNewsprint` branches and wrap in `<MediumChrome>`; standalone screens use `useStandaloneScreenHeight` (`PartyPick.tsx:30`, `PartyVote.tsx:39`, `PartyDeduction.tsx:35`, `DilemmaModal.tsx:34`), Dashboard/ScoreBoard use `useMediumChromeInfo` (`Dashboard.tsx:230`, `ScoreBoard.tsx:105`). **None of the six currently branch on `kind === 'federal'`** — New Deal today silently falls through to the same generic non-desktop/non-newsprint branch shared with Gilded/Great Society/ACA, which is exactly the gap this plan closes.

### The five screens → components (mapping)

| Handoff badge | Screen name | Component | Wraps `<MediumChrome>` at |
|---|---|---|---|
| `e2-dash` (1224) | National Situation Schedule | `src/components/Dashboard.tsx` | `Dashboard.tsx:332` |
| `e2-party` (1325) | Choose Your Party · Registration | `src/components/PartyPick.tsx` | `PartyPick.tsx:153` |
| `e2-dil` (1341) | Determination Required | `src/components/PartyVote.tsx` | `PartyVote.tsx:87` |
| `e2-rec` (1367) | The Record Reveals · Ruling Issued | `src/components/DilemmaModal.tsx` (RevealScreen) | `DilemmaModal.tsx:522` |
| `e2-ver` (1399) | Verdict Dossier · Case Folder | `src/components/ScoreBoard.tsx` | `ScoreBoard.tsx:181` |

`PartyDeduction.tsx` has **no handoff badge**; Task 15 gives it a *derived* on-medium treatment (e1 Task 13 / e4 Task 16 precedent) — flagged, not handoff-authored.

---

## Design decisions (resolve at plan-approval; recommended resolution in bold)

The mockup is a design sketch of one playthrough; it omits real game features and invents flavor text no data field backs. Default posture: **adopt the handoff's visual language, preserve the game's mechanics (restyle, don't delete).**

1. **Per-screen chrome variation (the outer frame is part of the design).** The handoff gives the seal + protruding folder tab to `e2-dash` only; the other four screens draw a plain bordered form body with their own in-content header. **Resolution: `federalChromeConfig()` with a `variant` union — `'seal'` (dash, current behaviour = default/back-compat: protruding tab + engraved seal + caption line) and `'plain'` (party/dil/rec/ver: no tab, no seal — just the top clearance + the existing `2px solid` bordered form body; each screen draws its own in-body form header, exactly as `NewsprintMasthead`'s `'plain'` variant lets `e1-ver` draw its own case-file header).** Only two variants are needed (fewer than newsprint's five) because four of the five federal screens share the same "plain stamped form, no outer decoration" chrome in the handoff — the visual variety on those four screens lives entirely in their in-body content, not the frame.
2. **Playthrough-specific flavor text must not be hardcoded.** The handoff invents caption-like strings that are really per-dilemma outcome color: `e2-dash`'s per-metric trend captions ("▲ Wagner Act", "▲ employer plans", "Wartime wage caps drive coverage into the workplace — and lock it there.") and `e2-rec`'s rotated ruling stamp text ("EXEMPTED") and headline ("The Job Became The Health Plan."). **Resolution: omit the metric-tile trend captions entirely** (render just the ▲/▼ glyph with no caption text — Design Decision 6 covers the tiles themselves); **the rec headline uses `loc(winningOption.title)`** (data-derived, same as e1 DD2), **and the ruling stamp renders `loc(winningOption.title)` uppercased** (or the option's short label, whichever the type provides) instead of the hardcoded "EXEMPTED" — so a future dilemma with a different winning option automatically gets the correct stamp text. The dash's own form headline ("National Situation Schedule") and §-labels are **era-level, non-outcome copy** (a form title, not a claim about what happened) — those stay as literal i18n keys, same treatment as e1's nameplate scaffolding.
3. **Stake mechanic (dil).** Like e1 (and unlike e4), the handoff SHOWS all three stakes (1356–1359) as inline bordered chips, one shown filled as "Commit" — this is illustrative filler, not a real pre-selection. **Resolution: render the 3 stakes as bordered chips identical in spirit to e1's dil chips (same `stake` state, no default pre-selected — the "commit reads as visual default" emphasis rule stays a *border* emphasis only, never a real selection); skip vote (absent from the mock) stays as a bordered footer chip when `defaultPlayerCount >= 2`.** No mechanic lost; a scored skip is never labelled "Cancel".
4. **Predict-your-party framing (dil).** Handoff shows the raw ruling question + 2 determinations + a "TAX TREATMENT" collateral line + "◆ CYRUS'S TURN". **Resolution: keep the party-prediction mechanic — dilemma topic (or a form-styled "Ruling On {short subject}" line) is the big Playfair headline; the "{PARTY} · predict what it advocated" secondary framing stays, same posture as e1 DD4.**
5. **Features the handoff omits** — deduction screen, replay-as-another-party, WorldComparison, player standings, glossary-linked narrative. **Resolution: keep all, restyled on-medium** (rec: world comparison + replay move below the two-column record, same as e1 DD5; ver: standings stay as another filed sheet).
6. **Metric colours vs. the mock's period-ink tile fills.** Handoff §1 tiles (1236–1239) fill Federal/Labor/Private bars in blue-grey `#35506e`/green `#2e5d3a`/red `#8f2c22` and Debt in red `#8f2c22` — none of these are the app's true data-legend colours (Federal `#3b82f6`, Labor `#10b981`, Private `#f59e0b`, Debt `#f43f5e`). Metric colours are a **data legend** (invariant). **Resolution: keep `metric.color` for label + bar fill (same posture as e1 DD6); adopt the mock's tile framing (`1.5px solid #2a241a` border, Playfair 32px figure, 4px track, danger tile gets a red border+label per the mock's Structural Debt tile) — but per Design Decision 2, drop the mock's per-tile trend caption text (no invented "▲ Wagner Act" flavor).** Entity-graph `RELATION_COLORS` and trajectory lines already match the handoff's exact hex values (`#8b5cf6`/`#10b981`/`#f43f5e`/`#3b82f6` at 1276–1290, `#3b82f6`/`#10b981`/`#f59e0b`/`#f43f5e` at 1300–1314) — no override needed there.
7. **§2 Certified National Indicators.** The mock's 4 tiles (life expectancy 62.9, infant mortality 47, "9% pop. with any coverage", "25% unemployment peak") mix demographic fields that exist on the type (`life_expectancy_us`, `infant_mortality_rate`) with two that likely don't (coverage %, unemployment peak). **Resolution (same rule as e1 DD12): render only the tiles whose data exists on `viewingEra.era_dashboard.demographics`; never invent a figure.** The panel's grid sizes to however many tiles are actually available; omit the panel entirely if none exist yet (pre-catalyst).
8. **§3 "Persons Covered By Employer Plans" chart.** The mock's inline SVG bar chart (1252–1261) is a bespoke 4-bar series (`'35/'40/'43/'45`) that may or may not exist as a `stat_chart` widget in `e_new_deal.ts`. **Resolution: pull the era's relevant `CHART_*` stat-chart widget into this fieldset-styled panel the same way e1 pulls `CHART_LIFE_EXP` (Dashboard.tsx Task 3 Step 3 pattern) — if no matching chart exists yet, omit the panel rather than fabricating one** (same posture as e4 Task 5 Step 2's documented fallback). No invented italic trend caption (Design Decision 2) — if the widget itself doesn't carry one, none is added.
9. **§4 Docket + CASE STATUS box.** Mirrors e1's "In This Edition" + "CASE STATUS" treatment almost exactly (handoff 1265–1268): FILE №N · year rows with CLOSED/NEXT UP chips, then a green-bordered rotated "CASE STATUS — RECEIVED & FILED" box. **Resolution: reuse the `eraDocket` + `casePatchStatusText` pattern from Dashboard's existing newsprint branch (Task 4 Step 1 in the e1 plan) verbatim, restyled in federal ink/border tokens; the CASE STATUS box uses `accent` green (`#2e5d3a`), not red, matching the mock's green box.**
10. **§5/§6 Entity graph + trajectory.** Same framing pattern as e1 Task 4 Step 4 (bordered `rgba(255,255,255,.14)` panels under a red `§N ·` section label, legend row below each SVG). **Resolution: reuse the framing verbatim; widgets render as-is (their internals already read the era's `--pk-*` vars; legends/colours are data legends — untouched).**
11. **ScoreBoard "Case Folder" tab + header.** The mock's ver background (`#b79f6f`, radial `#c4ac7c→#a8905f`) and its rounded top tab ("CASE №1943-T") are **screen-specific**, not the outer `FederalFolder` chrome (which renders `variant:'plain'` here, same as e1 DD8's newsprint clippings board). **Resolution: a ScoreBoard-scoped `isFederal` board-wash div (radial gradient, `aria-hidden`, behind the sheets) + a small rounded pill tab row above the header reading `t('federal_ver_case_no', { id })` — never mutate `--pk-bg`/`ERA_THEMES`.** The cream-sheet look itself is **already correct** via the existing `.pk-m-federal .pk-surface`/`.pk-surface-sheet` CSS (Before-you-start note above) — this task is chrome + header copy, not a new CSS override.
12. **ScoreBoard: single-dilemma mock vs. era aggregate.** The mock's "Verdict On Record" + "CASE №1943-T" is one dilemma; the shipped ScoreBoard aggregates the era (skill invariant, same as e1 DD7). **Resolution: keep the aggregate; header eyebrow reads `t('federal_ver_case_file', { years })`; positions list all `eraVerdicts`, not one.**
13. **World comparison always expanded.** **Resolution (cross-era requirement, already satisfied structurally): ScoreBoard's "How Other Nations Chose" already renders expanded whenever `worldComparison` exists (`ScoreBoard.tsx` — verify, do not re-implement) and `WorldComparison.tsx:13` already defaults `useState(true)` globally since e1 Task 14 landed. This era's ScoreBoard/reveal tasks below are an ACCEPTANCE check for this requirement, not a re-implementation.**
14. **Reel bar.** Stays visible on federal (skill invariant: `hideBar` is desktop-only). `FederalFolder` keeps its internal `paddingTop: CHROME_TOP_CLEARANCE` reservation for both variants.

> Descope cut line (same as e1/e4): Phase 0 + each screen's chrome-wiring/copy step is high value, low risk; the structural rewrites (§-numbered two-column layouts, the bar-chart panel) can defer.

---

## Invariants (every task must hold these)

- **Other five eras unchanged, byte-for-byte.** Every screen edit is inside a `kind === 'federal'` branch; the else-branch is a pure move — confirm via `git diff` reading + **regression screenshots of the same screen in Gilded (engraving, frameless), Managed Care (desktop, framed), AND Progressive (newsprint, framed)** identical to base. Three sibling-era regressions this time (one more than e1, since federal is the third framed medium landed and can now regress two prior framed mediums plus the frameless baseline).
- **GL-8**, **i18n en+he** (keys named `federal_*`; build fails on missing keys), **logical properties / `dir` wrappers** for RTL; flip semantic arrows (`→`→`←`) in Hebrew strings.
- **All mechanics preserved:** 3 stakes, skip vote, party prediction, deductions incl. `is_correct_if_patch_present`, player standings, replay-as-another-party, world comparison, scoring. Handoff is a mockup, not a mechanic spec. No state-machine changes.
- **pk-hook CSS traps:** elements carrying `pk-surface`/`pk-btn-primary`/`pk-section-head` inside the federal branch get **bare classes, no inline background/color/border** (the `!important` rules in `mediums.css:302-304` win anyway — see the exhaustive audit comment at `mediums.css:250-301` before adding new federal CSS); any NEW `mediums.css` rule contesting an inline property needs `!important` **longhands** (never a shorthand — see that same comment's explicit warning about `border: … !important` clobbering `border-color`).
- **Responsive** fluid-first (1200px canvas is a reference): no overflow at **375/768/1280**. **Reduced motion** respected. Metric colours / `RELATION_COLORS` never overridden. No playthrough-specific copy hardcoded (Design Decision 2 — this is the single biggest risk on this era, more than e1/e4, because the handoff's form-copy voice reads as generic but several lines are actually per-dilemma outcome color in disguise).

## Standard verification gate (used by every task)

```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

## Visual verification setup (reused by every screen task)

`__pkApply('federal')` only swaps CSS class+vars — it CANNOT verify chrome/structure. Reach the real era:

1. From **this worktree** (stale-server trap — never the main repo cwd):
   ```bash
   cd "…/.claude/worktrees/era-e2-new-deal" && VITE_DEV_ERA_SWITCHER=true bun run dev --port 3012
   ```
2. **Landmark-check before trusting the browser:** `curl -s localhost:3012/src/components/cinematic/mediums/FederalFolder.tsx | grep federalChromeConfig` (or whatever symbol the task just added) — visuals contradicting code means stale server.
3. Dev era switcher → **New Deal** (era index **2**, reel bar shows "REEL III"), play into the target screen.
4. Screenshot at **375 / 768 / 1280**; toggle `עב` once per screen for RTL.
5. **Regression:** jump to **Gilded** (index 0), **Progressive** (index 1), and **Managed Care** (index 4) and screenshot the same screen — identical to base.

---

## Phase 0 — Chrome foundation

### Task 1: `federalChromeConfig()` — per-screen chrome descriptor (TDD)

**Files:** Modify `src/components/cinematic/mediums/FederalFolder.tsx`; create `src/components/cinematic/mediums/FederalFolder.test.ts`; modify `MediumChrome.tsx` + `mediums/index.ts` (re-export types).

Mirror `newsprintChromeConfig`/`desktopChromeConfig` exactly (e1 Task 1 pattern: failing test → pure descriptor → component consumes it → thread opts through `MediumChrome`).

**Step 1 — failing `bun:test`** for the pure descriptor:

```ts
export type FederalVariant = 'seal' | 'plain'
export interface FederalOpts {
  variant?: FederalVariant   // default 'seal' (back-compat — dash keeps the tab+seal)
}
export interface FederalFolderProps extends FederalOpts { title?: string; caption?: string; children: ReactNode }
export function federalChromeConfig(p: Omit<FederalFolderProps, 'children'>): {
  variant: FederalVariant
  tabLabel: string
  captionLabel: string
}
```

Tests: (a) defaults → `variant:'seal'`, `tabLabel:'Case File'`, `captionLabel:'FORM PWK-2 (REV. 1940)'` (byte-compatible with the current hardcoded fallbacks, `FederalFolder.tsx:37-38`); (b) explicit `title`/`caption` still map through unchanged (current behaviour); (c) `variant:'plain'` still resolves `tabLabel`/`captionLabel` (unused by the render in that mode, but the descriptor stays total or the plan's later components can't destructure it unconditionally); (d) `variant` defaults to `'seal'` when omitted, `'plain'` passes through explicitly.

**Step 2** `bun test src/components/cinematic/mediums/FederalFolder.test.ts` → FAIL (`federalChromeConfig` not exported).

**Step 3 — implement + render variants** in `FederalFolder` (all decorative markup stays `aria-hidden`; the bordered form-body content region — currently `FederalFolder.tsx:112-117` — is unchanged in both variants; both variants keep `paddingTop: CHROME_TOP_CLEARANCE` reserved on the outer flex shell):
- `seal` (handoff `e2-dash`, 1227–1232) — the existing markup unchanged: protruding folder tab (top-start, carries `tabLabel`), engraved seal (top-end), caption line beneath. Byte-identical to today's render when no opts are passed.
- `plain` (handoff `e2-party`/`e2-dil`/`e2-rec`/`e2-ver`) — no tab, no seal, no caption line: just the top-clearance flex shell wrapping the same `2px solid` bordered form body. Each screen draws its own in-body form header (Tasks 5, 7, 9, 11).

**Step 4 — thread through `MediumChrome`** (`MediumChrome.tsx:54-56`), exactly like `newsprint`:

```ts
federal?: Omit<FederalFolderProps, 'children'>
// …
if (kind === 'federal') {
  return <FederalFolder title={title} caption={caption} {...federal}>{children}</FederalFolder>
}
```

**Verify:** `bun test src/components/cinematic/mediums/ && bun run build`. New Deal Dashboard still renders the tab+seal chrome unchanged (no opts passed yet anywhere) — screenshot identical to current `main`.

**Commit:** `feat(federal-chrome): per-screen seal/plain variants via federalChromeConfig (TDD)`

---

## Phase 1 — National Situation Schedule (`e2-dash`, handoff 1224–1322)

### Task 2: Dashboard chrome wiring + gate + header + §1 System Metrics tiles

**Files:** Modify `src/components/Dashboard.tsx`; i18n keys.

**Step 1 — gate.** Next to `isNewsprint` (`Dashboard.tsx:232`) add `const isFederal = kind === 'federal'`.

**Step 2 — chrome.** At `Dashboard.tsx:332-337` pass (`variant:'seal'` is the default so this is really just literal copy, but pass it explicitly for clarity/consistency with the other four screens' explicit `'plain'`):
```tsx
federal={isFederal ? { variant: 'seal', title: t('federal_dash_tab'), caption: t('federal_dash_form') } : undefined}
```
Keys (en/he): `federal_dash_tab: 'National Situation Schedule'` / `'לוח המצב הלאומי'`; `federal_dash_form: 'FORM PWK-2 (REV. 1940)'` / `'טופס PWK-2 (מהדורה 1940)'` (the form-number literal stays untranslated-in-spirit but still routed through `t()` per the i18n rule — same posture as e1 DD1's period-literal masthead scaffolding).

**Step 3 — header.** Extend the header fork at `Dashboard.tsx:347` from `isDesktop ? (…) : (…)` to a three-way `isDesktop ? … : isFederal ? … : …` (final else stays byte-identical — confirm via `git diff`). Federal header (handoff 1228–1231): a bottom-`2px solid` rule block — caption line `t('federal_dash_form')` (10px, `.2em` tracking), headline `t('federal_dash_h1')` (en `'National Situation Schedule'` / he `'לוח המצב הלאומי'`, Playfair 900 `clamp(28px,5vw,40px)`), subline `t('federal_dash_era_line', { years: currentEra.years })` (en `'THE NEW DEAL ERA · {years} · FEDERAL AUTHORITY ASCENDANT'` / he `'עידן הניו דיל · {years} · עליית הסמכות הפדרלית'`). The CASE STATUS chip moves into the §4 docket panel (Task 3 Step 2, same relocation as e1's newsprint header — gate the existing header chip with `!isNewsprint && !isFederal` at `Dashboard.tsx:420`).

**Step 4 — §1 System Metrics tiles** (handoff 1234–1239). Section label `§1 · {t('federal_dash_metrics_label')}` (bare `pk-section-head` — CSS at `mediums.css:304` supplies red + wider tracking). A `FederalMetricTiles` sibling of `NewsprintMetricTiles` (`Dashboard.tsx:164-197`): `grid grid-cols-2 sm:grid-cols-4 gap-3`, each tile `border:'1.5px solid #2a241a'; padding:'11px 12px'` (the Structural Debt tile gets `border-color:'#8f2c22'` + red label per the mock, 1239), label 9px uppercase in `metric.color` (Design Decision 6 — data legend), figure Playfair 800 32px in ink (Debt tile's figure is red per the mock), 4px track `#b6a983` with `metric.color` fill at `value%`. **No trend caption row** (Design Decision 2 — the mock's "▲ rising sharply"/"▲ Wagner Act" lines are omitted, not translated). Values from `state.macroMetrics` via the existing `listMetrics().filter(m => m.founder)` pattern.

**Step 5 — verify** (visual setup above; era index 2, REEL III) + Gilded/Progressive/Managed-Care regression + gate.

**Commit:** `feat(dashboard): federal seal chrome + header + §1 system-metrics tiles (e2)`

### Task 3: Dashboard — §2 indicators, §3 chart panel, §4 docket + case status

**Files:** Modify `src/components/Dashboard.tsx`; i18n.

**Step 1 — §2 Certified National Indicators** (handoff 1241–1247, Design Decision 7). `grid grid-cols-2 sm:grid-cols-4 gap-3`: tiles with `borderInlineStart:'3px solid #2a241a'; paddingInlineStart:10`, Playfair 800 26px figure, 9px `#5a5040` two-line label. Derive from `viewingEra.era_dashboard.demographics` (`life_expectancy_us`, `infant_mortality_rate` — both `LS`, via `loc()`); render only the tiles whose data exists — **do not invent the coverage-% or unemployment-peak figures the mock shows** unless an equivalent field genuinely exists on the type (check `Era['era_dashboard']['demographics']` before adding — if absent, the grid renders with just the 2 available tiles, sizing to the count, same pattern as e1 Task 3 Step 4).

**Step 2 — §3 chart panel** (handoff 1249–1262, Design Decision 8). Section label `§3 · {t('federal_dash_chart_label')}` (en `'Coverage Trend'` / he `'מגמת הכיסוי הביטוחי'` — generic, not the mock's specific "Persons Covered By Employer Plans" framing unless a matching chart confirms that exact series); inside a bordered panel (`border:'1.5px solid #2a241a'; background:'rgba(255,255,255,.12)'; padding:'12px 14px'`) render whichever `stat_chart` widget the era's data actually surfaces for this period (search `dashboardWidgets` the same way `lifeExpWidget`/`gdpSpendWidget` are pulled at `Dashboard.tsx:236-240` — pick by `chartId`, confirm the exact id in `src/data/eras/e_new_deal.ts` before wiring). **If no matching chart exists yet, omit the panel** (Design Decision 8) rather than hand-drawing the mock's bespoke SVG bars. No italic trend caption (Design Decision 2).

**Step 3 — §4 Docket + CASE STATUS** (handoff 1264–1270, Design Decision 9). Reuse the `eraDocket` stacked-row pattern from the e1 newsprint "In This Edition" section (`Dashboard.tsx`'s existing newsprint branch, `:613-664`) verbatim, restyled: `border:'1.5px solid #2a241a'` per row instead of a dashed bottom rule (the mock draws full-bordered boxes, not a rule list, 1266-1267), CLOSED/NEXT UP chips reusing `t('docket_next_up')`/`t('docket_sealed')`/`t('docket_on_record')` in ink/red. Below it, the green `CASE STATUS` box (Design Decision 9): `border:'2px solid #2e5d3a'; color:'#2e5d3a'; padding:9; text-align:center; transform:'rotate(-1.5deg)'` — label `t('dash_case_status')`, value `casePatchStatusText` (reuse verbatim, `Dashboard.tsx:309-312`).

**Step 4 — layout skeleton.** Extend the layout fork at `Dashboard.tsx:487` (`isDesktop ? … : isNewsprint ? … : …`) to a four-way fork adding `isFederal ? … : …` (final else stays byte-identical). Federal layout mirrors the handoff's stacked-§-sections single column at `<lg` and a `flex gap-[22px]` two-up row (§3 chart flex-1.4 beside §4 docket `w-[300px]`) at `lg+` (handoff 1248–1270), followed by the full-width §5/§6 row (Task 4).

**Step 5 — verify** + regression + gate.

**Commit:** `feat(dashboard): federal §2 indicators, §3 chart panel, §4 docket + case status (e2)`

### Task 4: Dashboard — §5 entity graph + §6 trajectory row

**Files:** Modify `src/components/Dashboard.tsx`; i18n.

**Step 1 — §5/§6 row** (handoff 1271–1319, Design Decision 10). Full-width below the §3/§4 row: `flex flex-col lg:flex-row gap-5` — entity graph (`entityWidget`, flex 1) and `MetricTrajectoryWidget` (flex 1.15), each under a `§5 ·`/`§6 ·` red section label (`t('federal_dash_entity')` en `'Institutional Ties — Causal Entity Graph'` / he `'קשרים מוסדיים — גרף ישויות סיבתי'`; `t('federal_dash_trajectory')` en `'Structural Metrics — Era Trajectory'` / he `'מדדים מבניים — מסלול העידן'`), each in a `border:'2px solid #2a241a'; background:'rgba(255,255,255,.14)'; padding:'12px 14px'` panel with the mock's legend row (supported/opposed/profited-from/enacted for the graph; Federal/Labor/Private/Debt for the trajectory — reuse the widgets' own internal legends if they already render one; do not duplicate). Widgets render as-is (data legends untouched). Exclude both from `otherWidgets` on federal, same pattern as `isNewsprint`'s exclusion at `Dashboard.tsx:249`.

**Step 2 — verify** (compare against 1224-1322 at 1280; stack order at 375: header → §1 → §2 → §3 → §4 → §5/§6) + regression + gate + `bun scripts/verify-entity-graph.ts`.

**Commit:** `feat(dashboard): federal §5/§6 entity-graph + trajectory row (e2)`

---

## Phase 2 — Choose Your Party · Registration (`e2-party`, handoff 1325–1338)

### Task 5: PartyPick chrome (plain) + in-body FORM PWK-4 header + intro row

**Files:** Modify `src/components/PartyPick.tsx`; i18n.

**Step 1 — gate + chrome.** Add `const isFederal = kind === 'federal'` next to `isNewsprint` (`PartyPick.tsx:32`). At `:153-163` pass:
```tsx
federal={isFederal ? { variant: 'plain' } : undefined}
```
No tab/seal on this screen (Design Decision 1) — the form header below carries all the identifying copy.

**Step 2 — in-body FORM PWK-4 header + hero gating.** Extend the header fork at `:166` (currently `isDesktop ? … : isNewsprint ? … : …`) to a four-way fork adding `isFederal ? … : …` (final else byte-identical). Federal branch (handoff 1328, drop the 21:9 hero same as e1 DD — the form header supplies the framing): a `border:'2px solid var(--pk-ink)'; padding:'14px 18px'` box, `flex justify-between items-center` — left: caption `t('federal_party_form')` (en `'FORM PWK-4 · PARTY REGISTRATION'` / he `'טופס PWK-4 · רישום מפלגתי'`, 10px `.2em`) + headline `t('federal_party_headline')` (en `'Register The Interest You Represent'` / he `'רשמו את האינטרס שאתם מייצגים'`, Playfair 900 24px); right (text-end, 10px `.14em` `#5a5040`): `t('newsprint_file_line', { n, year, topic })`-style file line reused as `t('federal_party_file_line', { n: fileIdx, year: currentDilemma.year })` (en `'FILE №{n} · {year}'` / he `'תיק מס׳ {n} · {year}'`) on one line + `t('federal_party_assigning', { name: currentVoter.name })` (en `'ASSIGNING: {name}'` / he `'המקצה: {name}'`, name bold ink) on the next.

**Step 3 — intro paragraph.** Below the header box, the existing `party_pick_intro` copy (13px/1.7, `max-w-[920px]`) — reuse verbatim, no new key needed (same string works for federal's voice; only the surrounding chrome differs).

**Step 4 — verify** (form header reads PWK-4/headline/file-line/assigning; hero gone; 375/768/1280 + RTL) + Gilded/Progressive/Managed-Care regression + gate.

**Commit:** `feat(party-pick): federal plain chrome + FORM PWK-4 header + intro row (e2)`

### Task 6: PartyPick — bordered party cards + "FILED ✓" selection + footer

**Files:** Modify `src/components/PartyPick.tsx`; i18n.

**Step 1 — cards** (handoff 1330–1335). Extend the `isNewsprint` inline-style forks in the card grid (`:348-439`) to also check `isFederal`, or introduce a shared `isFederalOrNewsprint` boolean where the two mediums share a treatment — but per Design Decision 1/6 the mock's federal card selection cue is genuinely different (a filled green checkbox-style square + a rotated "FILED ✓" chip, 1333) so give it its own branch:
- Unselected card: `border:'2px solid var(--pk-ink)'; background:'rgba(255,255,255,.1)'` (bare `pk-surface` — the CSS at `mediums.css:302` already supplies this background/border `!important`, so this is effectively free; do not set it inline on the `pk-surface` element per the CSS trap).
- Selected card: `border:'2px solid var(--pk-accent)'` (green `#2e5d3a`) + `background:'rgba(46,93,58,.08)'` via the same outline/child-overlay escape hatch as e1 Task 6 Step 1 (outline, not border/background, since `pk-surface` is `!important`-owned) + a top-end rotated chip `t('party_pick_selected')`-equivalent reading `t('federal_party_filed')` (en `'FILED ✓'` / he `'הוגש ✓'`) in green, `transform:'rotate(-4deg)'`.
- A small `20×20` bordered square before the icon (checkbox affordance, 1331-1334) — decorative, `aria-hidden`, filled green + `✓` when selected.
- "Determination →" line (1331-1334): reuse the existing `party_pick_on_dilemma` row, value in red `#8f2c22` bold, matching the mock's `color:#8f2c22` on the arrow line.

**Step 2 — footer** (handoff 1336). `t('federal_party_footer', { year: currentDilemma.year })` (en `'Registration is binding for this file. Next: certify the {year} position.'` / he `'הרישום מחייב לתיק זה. הבא: אשרו את העמדה משנת {year}.'`); CTA keeps `party_pick_represent` label, green-plate button (`.pk-m-federal .pk-btn-primary` rule, added here per the same one-rule-per-medium pattern as e1 Task 6 Step 2 — `background:#2e5d3a !important; color:#f2e9d3 !important;` — covers every federal primary CTA in one place: party 1336, dil 1361, rec 1392 uses ink not green, see Task 10).

**Step 3 — verify** (unselected cards ink-bordered; selected green + FILED chip; footer per mock) + regression (new CSS rule is `.pk-m-federal`-scoped — still screenshot the 3 sibling eras) + gate.

**Commit:** `feat(party-pick): federal bordered cards + FILED chip + green-plate CTA (e2)`

---

## Phase 3 — Determination Required (`e2-dil`, handoff 1341–1364)

### Task 7: PartyVote chrome (plain) + FORM 1040-H header + photo band + narrative

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — gate + chrome.** Add `isFederal` next to `isNewsprint` (`PartyVote.tsx:41`). At `:87-96` pass `federal={isFederal ? { variant: 'plain' } : undefined}`.

**Step 2 — header block.** Extend the fork at `:99` (`isDesktop ? … : isNewsprint ? … : …`) to a four-way fork with `isFederal ? … : …` (final else byte-identical). Federal branch (handoff 1344): the same `2px solid` bordered header box shape as PartyPick's Task 5 — left: caption `t('federal_dil_form')` (en `'FORM 1040-H · DETERMINATION REQUIRED'` / he `'טופס 1040-H · נדרשת הכרעה'`) + headline `loc(currentDilemma.topic)` (per Design Decision 4, Playfair 900 22px, NOT a bespoke "Ruling On…" line — reuse the real dilemma topic so it never drifts from the data); right: `t('federal_dil_file_line', { n, year })` (en `'FILE №{n} · {year}'`) + a second line naming the determination's subject, e.g. `t('federal_dil_subject')` sourced from the dilemma if a short-subject field exists, else omitted. Party framing + `deduction_locked` chip render as secondary lines below the header box (same posture as e1 DD4/e1 Task 7 Step 2), not inside it.

**Step 3 — photo band** (handoff 1346). 210px `overflow-hidden border:'2px solid var(--pk-ink)' relative`: `<img>` `getDilemmaImagePath` `object-cover` + bottom cream gradient overlay (`linear-gradient(180deg,transparent 55%,rgba(215,203,173,.92))`, using the era's buff bg tone not newsprint's cream) + italic Playfair 13px caption bottom-start = `t('federal_photo_caption', { topic, year })` (generic, derived — same rule as e1 Task 7 Step 3). `onError={hideImageContainerOnError}`.

**Step 4 — narrative** (handoff 1348). Single-column paragraph (no two-column split, unlike newsprint — the mock keeps this one full-width, `max-w-[1000px]`), `GlossaryText` unchanged, 13px/1.8.

**Step 5 — verify** + regression + gate. **Commit:** `feat(party-vote): federal plain chrome + FORM 1040-H header + photo band + narrative (e2)`

### Task 8: PartyVote — two determination options + inline stake chips + Submit footer

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — options** (handoff 1349–1353). Federal label `§ · {t('federal_dil_determination_label')}` (en `'Check One Determination'` / he `'סמנו הכרעה אחת'`). Options render as a `grid grid-cols-1 sm:grid-cols-2 gap-4` of `border:'2px solid var(--pk-ink)'; padding:'16px 18px'; display:flex; gap:14px` cards — a `22×22` bordered square (checkbox affordance, filled ink + `✓` when selected, decorative) beside title (Playfair 800 18px) + description (12px `#4a4232`). Reuse the same selection-cue escape hatch as PartyPick Task 6 (outline, not border, since these ARE `pk-surface`-free plain divs here so inline border is actually safe — confirm each card does NOT carry the `pk-surface` class before deciding whether outline is even needed; if it's a plain `<button>` with no `pk-surface` class, a direct inline border-color swap on select is fine and simpler).

**Step 2 — stake chips** (handoff 1355–1360, Design Decision 3). Inline footer-row group identical in structure to e1 Task 8 Step 2: `Stake:` label (`t('federal_stake_label')`) + three chip buttons `border:'1.5px solid var(--pk-ink)'; padding:'5px 12px'; font-size:11px`, selected chip `background:var(--pk-ink); color:var(--pk-bg)`. Same `stake` state, none pre-selected, `aria-pressed` per chip; keep the disabled-until-option-selected opacity gating and the `mastery_era_note` star line.

**Step 3 — footer** (handoff 1355–1361). Stake group (Step 2) + red `◆ {t('vote_player_turn', { name })}` chip + skip button (bordered chip, existing `party_vote_skip` label, only when `defaultPlayerCount >= 2` — never "Cancel") + primary CTA `t('federal_submit_determination')` (en `'Submit Determination →'` / he `'← הגשת הכרעה'`) as bare `pk-btn-primary` (green plate via Task 6's CSS rule), wired to `handleVote`, disabled until `selected && stake`.

**Step 4 — verify** (cast one hedge + one all-in + one skip on New Deal; scores apply; 3 breakpoints + RTL) + regression + gate (`bun test` covers `scorePartyVote`).

**Commit:** `feat(party-vote): two determinations + inline stake chips + Submit Determination (e2)`

---

## Phase 4 — The Record Reveals · Ruling Issued (`e2-rec`, handoff 1367–1396)

### Task 9: RevealScreen chrome (plain) + ruling headline + rotated stamp + two-column record

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — gate + chrome.** Add `isFederal` next to `isNewsprint` (`DilemmaModal.tsx:36`). At `:522-532` pass `federal={isFederal ? { variant: 'plain' } : undefined}`.

**Step 2 — layout fork.** Extend the fork at `:535` (`isDesktop ? … : isNewsprint ? … : …`) to a four-way fork with `isFederal ? … : …` (final else byte-identical). Federal branch: (a) a bottom-`2px solid`-ruled header band (handoff 1371) — caption `t('federal_rec_ruling_line', { patchId: debt.patch_id })` (en `'RULING ON RECORD · {patchId}'` / he `'פסיקה במרשם · {patchId}'`) + headline **derived from data, never hardcoded** (Design Decision 2): `loc(winningOption.title)`, Playfair 900 `clamp(28px,5vw,40px)`; (b) the rotated ruling stamp (handoff 1370) — `position:absolute` top-end, `border:'4px double #8f2c22'; color:'#8f2c22'; transform:'rotate(-12deg)'`, text = `loc(winningOption.title)` **uppercased via CSS `text-transform:uppercase`** (not a hardcoded "EXEMPTED" string — Design Decision 2), `aria-hidden` (decorative, the same information is legible in the headline); (c) two-column record (handoff 1372): left `lg:flex-[1.5] pe-5` with `borderInlineEnd:'1.5px solid #a89a76'`, right `lg:w-[330px] lg:flex-none ps-5`, stacked below `lg`.

**Step 3 — left column** (handoff 1374–1376): finding prose 13.5px/1.85 = `<GlossaryText text={loc(truth.narrative_reveal)} />` (patch id already appears inline in the narrative per the mock — do not duplicate a second patch-id line unless the narrative text doesn't already carry it); 170px bordered photo (same recipe as Task 7 Step 3, no caption per mock); **debt box**: `border:'2px solid #8f2c22'; background:'rgba(143,44,34,.06)'; padding:'14px 16px'`, label `⚠ {t('federal_rec_debt', { total: signedDebtTotal })}` (en `'Structural Debt Applied — {total}'` / he `'חוב מבני נרשם — {total}'`, reuse the existing `signedDebtTotal` computation, `DilemmaModal.tsx:38`), then the existing metric-modifier rows (reuse the shared map already built for the desktop branch, `:578-597` — colors from `getMetricConfig`, data legend).

**Step 4 — verify** + regression + gate. **Commit:** `feat(reveal): federal plain chrome + ruling headline + rotated stamp + two-column record (e2)`

### Task 10: RevealScreen — right column (positions filed, judgments, Stamp & File) + extras placement

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — Positions Filed** (handoff 1379–1385). Add a federal arm to the `partyPositionsSection` fork (`:48-200`): section label `t('reveal_party_positions')` styled as `t('federal_rec_positions_filed')` (en `'Positions Filed'` / he `'עמדות שהוגשו'`, bare `pk-section-head`), then stacked rows `borderBottom:'1px dashed #a89a76'; padding:'7px 0'; display:flex; justify-content:space-between` — party icon+name 12px start, advocated option 11px `#5a5040` end; the **enacted** party's row bold with `background:rgba(143,44,34,.08)`, name suffixed `✓`, option red bold — same treatment as e1 Task 10 Step 1, restyled in federal tones. Rationale text omitted here (compact mock; full rationale stays on the other mediums' card grid).

**Step 2 — Player Judgments** (handoff 1386–1391). Add a federal arm to `playerJudgmentsSection` (`:243-412`) reusing the shared `judgedPlayers` computation (`:206-241` — **do not refork the scoring math**): rows `border:'1.5px solid #2a241a'; padding:'9px 11px'; display:flex; gap:8px` — player-color dot, name 12px flex-1, stake chip (reuse `STAKE_BADGE`), then `✓ +{voteDelta}` in `#2e5d3a` / `✗ {voteDelta}` in `#8f2c22` / `t('skipped')`; deduction line kept beneath the row, restyled not deleted — same posture as e1 Task 10 Step 2.

**Step 3 — advance button + extras.** Federal advance button (handoff 1392): full-width, `background:'#2a241a'; color:'#e2d8bd'` — this is ink, not the green `pk-btn-primary` plate (mirrors e1's ink "File The Story" escape hatch, Task 10 Step 3) — render as a plain button (no `pk-btn-primary` class) gated on `isFederal`, label `t('federal_rec_stamp_and_file')` (en `'Stamp & File →'` / he `'← חתימה ותיוק'`), `isLastDilemma` still swaps to `t('end_era')`. Structure the federal branch so `revealSideContent`'s world-comparison + replay blocks render **below** the two-column record, full-width (no handoff analog — kept, Design Decision 5).

**Step 4 — verify** (winner row highlighted; per-player ± correct vs scoreboard; replay still enters unscored flow; world comparison present and expanded — Design Decision 13 acceptance) + regression + gate.

**Commit:** `feat(reveal): federal positions-filed/judgments columns + Stamp & File (e2)`

---

## Phase 5 — Verdict Dossier · Case Folder (`e2-ver`, handoff 1399–1430)

### Task 11: ScoreBoard plain chrome + case-folder tab + board wash + case-file header

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — chrome.** Add `isFederal` next to `isNewsprint` (`ScoreBoard.tsx:107`). At `:181-195` pass `federal={isFederal ? { variant: 'plain' } : undefined}` — the mock has **no seal/tab** chrome on ver either (it draws its own small rounded case tab, Design Decision 11).

**Step 2 — board wash** (Design Decision 11). Inside a federal-only branch, render behind the sheets (sibling before the content div, `aria-hidden`, `absolute inset-0 pointer-events-none`, same pattern as the existing `isNewsprint` wash at `ScoreBoard.tsx:201-207`): `background: radial-gradient(ellipse at 75% 8%, #c4ac7c, #a8905f 78%)`. Never touch `--pk-bg`/`ERA_THEMES`.

**Step 3 — case-folder tab** (handoff 1402). A small rounded pill above the header, `aria-hidden` decorative (the same information appears in the header eyebrow below, so hiding it from AT loses nothing): `position:absolute; top:0; insetInlineStart:70px; width:200px; height:34px; background:#a8905f; border:'1px solid #7d6838'; borderBottom:'none'; borderRadius:'8px 8px 0 0'` — text `t('federal_ver_case_no', { id })` where `id` is derived from the era's final dilemma year + a short subject-code fragment (e.g. `{year}-{firstLetterOfPatch}`) — **derive, never hardcode a specific case number** (Design Decision 2 applies here too).

**Step 4 — header** (handoff 1403). In the case-file header block (`:210-243`) add a federal arm: eyebrow line `t('federal_ver_case_file', { years: currentEra.years })` (en `'Case File · {years}'` / he `'תיק חקירה · {years}'`; era aggregate, Design Decision 12), title `t('verdict_title')`, subtitle era name — mostly the existing markup; the classification badge on federal = `border:'2px solid #8f2c22'; color:'#8f2c22'; padding:'6px 12px'; transform:'rotate(3deg)'` reading `t('verdict_classification_value')` (matches "STRUCTURAL · PERMANENT", 1403).

**Step 5 — verify** (ver on New Deal: darker board, rounded case tab, red-rotated classification badge) + **mandatory Gilded regression** (Gilded shares this non-desktop, non-newsprint, non-federal fallback path today — after this task it must still be pixel-identical, since the new branch is `isFederal`-gated) + Progressive + Managed Care regression + gate.

**Commit:** `feat(scoreboard): federal case-folder tab + board wash + case-file header (e2)`

### Task 12: ScoreBoard — Positions Entered, Ledger box, nations acceptance, Close File CTA

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — Positions Entered Into The Record** (handoff 1406–1412). The main case sheet already carries `pk-surface pk-surface-sheet` (`:249`), which already gets the buff background + inset stamped-seal box-shadow from `mediums.css:302-303` — **no new CSS needed here** (Before-you-start note). Add a federal label variant to `SheetLabel`'s heading text (`t('federal_ver_positions')`, en `'Positions Entered Into The Record'` / he `'עמדות שנרשמו במרשם'`) and, on federal, the **enacted** row gets an inline `ENACTED` diamond-double-border chip positioned like the mock's (1409) instead of the existing rotated `EnactedStamp` component (`:70-90`, currently used unconditionally for non-desktop) — gate `EnactedStamp` with `!isDesktop && !isFederal` at its two call sites (`:300`, `:343`) and render the federal inline variant instead (reuse the same visual recipe as `EnactedStamp` but positioned inline per 1409 rather than absolutely at the row's top-end corner).

**Step 2 — Ledger box** (handoff 1418, Design Decision 11). On federal, style the ledger/debt sheet (`:413` region) with the label `⚠ {t('federal_ver_ledger')}` (en `'Ledger — Debt Incurred'` / he `'פנקס — חוב שנרשם'`) and the same +/− metric-delta rows already rendered for other mediums (colors from `getMetricConfig`) — this sheet already inherits the buff/inset-shadow skin via `pk-surface-sheet`, so this step is copy + label only, not new CSS.

**Step 3 — How Other Nations Chose acceptance** (Design Decision 13). Verify the section (`:483-515`-equivalent) still renders **always expanded whenever `worldComparison` exists** — no structural change expected; the cards already carry `pk-surface-sheet` so they inherit the same buff skin automatically. If spacing needs a small nudge to sit above the Close File button per the mock, adjust minimally.

**Step 4 — Close File advance button** (handoff 1428). On federal the CTA is an **outline** button: `background:transparent; color:#8f2c22; border:'1.5px solid #8f2c22'` — render this WITHOUT the `pk-btn-primary` class in the federal arm (mirror of e1 Task 12 Step 2's outline escape hatch, since Task 6's `.pk-m-federal .pk-btn-primary` rule would otherwise force the green plate). Label: `t('federal_ver_advance', { era: nextEraName })` (en `'Close File · Advance To {era} →'` / he `'← סגירת תיק · הלאה אל {era}'`) using the existing `eraList[state.currentEraIndex + 1]` lookup pattern; on the last era fall back to the existing `game_over_title` composition. Same `NEXT_ERA` dispatch. Standings sheet stays — no handoff analog, kept as another filed sheet (Design Decision 5).

**Step 5 — verify** + regression + gate.

**Commit:** `feat(scoreboard): federal positions/ledger copy + nations acceptance + Close File CTA (e2)`

---

## Phase 6 — Coherence, acceptance, docs

### Task 13: PartyDeduction derived federal treatment (no handoff badge)

**Files:** Modify `src/components/PartyDeduction.tsx`; i18n. (e1 Task 13 / e4 Task 16 precedent — derived, flagged, not handoff-authored.)

Add `isFederal` next to `isNewsprint` (`PartyDeduction.tsx:37`); pass `federal={isFederal ? { variant: 'plain' } : undefined}` at `:66-76`. In the non-desktop branch, add a light federal fork mirroring the plain in-body header shape from Tasks 5/7 (`border:'2px solid var(--pk-ink)'; padding:'14px 18px'` box with caption `t('federal_deduction_form')`, en `'FORM PWK-3 · REASONING ON RECORD'` / he `'טופס PWK-3 · הנמקה במרשם'`, + the challenge question as the headline) instead of `DilemmaHero`; option cards keep `pk-surface` with the same outline-based selection cue as PartyPick Task 6 (`outline:'2.5px solid #2e5d3a'` — inline border/background are dead against the `!important` rules); CTA keeps bare `pk-btn-primary` (green plate via Task 6's rule) with the existing `deduction_confirm` label. **All deduction scoring / `is_correct_if_patch_present` logic untouched.** Verify + regression (all 3 sibling eras) + gate.

**Commit:** `feat(party-deduction): derived federal treatment (e2, no handoff badge)`

### Task 14: i18n sweep (Hebrew parity)

**Files:** Modify `src/i18n/index.ts`.

Every `federal_*` key added in Phases 0–6 must exist in BOTH `en` and `he` (build fails otherwise — use that as the gate). Review Hebrew phrasing with the `localization-lead` skill: flip semantic arrows (`→`→`←` — already done in the values proposed above; double-check `federal_submit_determination`, `federal_rec_stamp_and_file`, `federal_ver_advance`), keep form-number literals (`FORM PWK-2`, `FORM 1040-H`, `FORM PWK-4`) as-is in both languages (they're historical document codes, not prose — same posture as e1's untranslated masthead scaffolding, Design Decision 1). Screenshot one federal screen per phase with `עב` toggled. **Commit:** `i18n(e2): Hebrew strings for federal screens`

### Task 15: Full-flow acceptance + sibling-era regression + docs

**Step 1 — real playthrough.** Dev switcher (port 3012, from THIS worktree, landmark-check first) → New Deal, play start→finish: National Situation Schedule → (catalysts) → Party Registration → Deduction → Determination → Record → Verdict. Screenshot every screen at **375/768/1280** and once in RTL. Confirm: all 3 stakes castable + skip; deduction scored; replay-as-another-party works; world comparison expanded; standings correct; 150ms phase fades; `prefers-reduced-motion` respected; reel bar "REEL III" visible on every screen; no console errors; no horizontal overflow.

**Step 2 — sibling-era regression (three eras this time).** Screenshot the same screens in **Gilded (engraving, frameless)**, **Progressive (newsprint, framed)**, AND **Managed Care (desktop, framed)** — byte-identical to base (`git stash`-compare or before/after captures). Extra attention: ScoreBoard (shares the aged-paper `paperFor()` path with Gilded and now also touches the same `mediums.css` audit block that documents federal's `pk-surface`/`pk-surface-sheet` rules) and any file where a fork was extended three- or four-way.

**Step 3 — gate:**
```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

**Step 4 — docs.** Update `CLAUDE.md` "Per-Era Visual Mediums": `FederalFolder` is per-screen-configurable via the `federal={{…}}` opts bag on `MediumChrome` (`federalChromeConfig()`, variants `seal`/`plain`), mirroring the desktop/newsprint precedent; note that most of ScoreBoard's cream-sheet look on federal came "for free" from the existing `mediums.css:302-304` rules, and that only the case-folder tab + header copy needed new work. **Commits:** `docs: document per-screen federal chrome config` + `fix(e2): full-flow acceptance polish`.

---

## Definition of done

- All 5 New Deal screens visibly match the handoff (`e2-dash/party/dil/rec/ver`, lines 1224–1430) at **1280**, reflow with no overflow at **768/375**, and lay out correctly in RTL.
- **The chrome varies per screen** (seal + protruding tab on the dashboard only; plain bordered form body everywhere else, each screen drawing its own in-body form header) — the outer frame is part of the design. The reel bar stays visible on every federal screen.
- **The other five eras are byte-for-byte unchanged** (Gilded, Progressive, AND Managed Care regression screenshots for every screen match base).
- All mechanics preserved: 3 stakes + skip, party prediction, deductions incl. `is_correct_if_patch_present`, standings, world comparison, replay — restyled, never deleted. ScoreBoard stays an era aggregate. "How Other Nations Chose" renders always expanded when data exists; the reveal's `WorldComparison` defaults open on every medium (already true globally since e1 Task 14 — verified, not re-implemented here).
- **No playthrough-specific copy hardcoded** — the rec headline, the ruling stamp text, and the case-folder tab number are all derived from `currentDilemma`/`truth`/`currentEra`, never literal strings copied from one specific mock playthrough (Design Decision 2 — the highest-risk invariant on this era).
- Gate passes; GL-8 intact; no state-machine changes; all copy via `t()` in en+he; metric colours / `RELATION_COLORS` untouched; no playthrough-specific copy hardcoded; reduced-motion intact; no console errors.

## Risk notes / YAGNI guards

- **Do not fork screens per-era** — every change is a `kind === 'federal'` branch; extending an existing `isDesktop ? … : isNewsprint ? … : …` fork three- or four-way must leave the final else byte-identical (read the git diff to confirm each time).
- **The CSS traps are live on this medium**: `.pk-m-federal` already `!important`s `pk-surface` background/border/box-shadow, `pk-surface-sheet` box-shadow, and `pk-section-head` color — inline styles on those properties inside your branch are dead code or silent skin-breakers (see the exhaustive audit comment at `mediums.css:250-301` before adding anything new). Selection cues use `outline`/child overlays or plain non-`pk-surface` inline borders, per the case-by-case calls in Tasks 6 and 8.
- **Design Decision 2 is the highest content-risk item on this era, more than e1/e4**: several of the handoff's form-copy lines *look* like generic period flavor but are actually specific to this one playthrough's winning option (the rec headline, the "EXEMPTED" stamp, the metric-tile trend captions). Every task that touches copy must re-check against `currentDilemma`/`truth.historical_choice_id`/`winningOption` rather than transcribing the mock's literal English string.
- **ScoreBoard (Task 11-12) inherits more "for free" than e1's did**: the buff cream-sheet skin is already correct via existing CSS (unlike e1, which had to add a brand-new `.pk-surface-sheet` override) — resist the urge to add a redundant federal-specific CSS block; the remaining gap is chrome (case-folder tab) and copy only.
- **The handoff is a mockup, not a mechanic spec** — where it omits a real feature (deduction, replay, standings, skip, glossary links), keep the feature and restyle it (Design Decisions 3–5).
- **`__pkApply('federal')` cannot verify chrome** — always reach the real era via the dev switcher; **always landmark-check the dev server from this worktree (port 3012)** before trusting a screenshot.
- **Data-dependent panels degrade by omission** (§2 indicators, §3 chart panel): render only what the era data provides; never fabricate figures (Design Decisions 7–8).


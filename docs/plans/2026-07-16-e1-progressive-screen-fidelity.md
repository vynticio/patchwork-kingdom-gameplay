# Progressive Era (e1) — Screen Fidelity Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use @superpowers:executing-plans to implement this plan task-by-task. TDD the pure helpers with @superpowers:test-driven-development; visual tasks are accepted via the Preview MCP (screenshots), not unit tests. Also read `.claude/skills/implementing-era-designs/SKILL.md` first — its two CSS traps and the stale-server trap all apply verbatim here.

**Goal:** Refine all **5 handoff screens** of the Progressive era (`E_PROGRESSIVE`, the `newsprint` / muckraker-broadsheet medium) — The Situation In Print, Declare Your Interest, Editorial & Opinion, The Record Reveals, Verdict Dossier (Clippings File) — so each matches the design handoff's newspaper look while preserving the game's mechanics and leaving the other five eras byte-for-byte unchanged.

**Architecture:** Same layered system as the e4 plan (`docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md` — read it; this plan copies its posture). The 5 screens are shared React components restyled per-era via `eraThemeVars(id)` + `eraMediumClass(id)`, wrapped in `<MediumChrome kind>` which for `newsprint` delegates to `NewsprintMasthead`. Today `NewsprintMasthead` is a **single fixed frame** (nameplate + dateline, `NewsprintMasthead.tsx:27-86`) but the handoff gives **every screen a different masthead** (full nameplate on dash; "Political Desk" kicker+headline on party; a slim "Editorial & Opinion" rule-row on dil; "— EXTRA · EXTRA —" on rec; **no masthead at all** on ver). This plan adds (1) a per-screen-configurable `NewsprintMasthead` via a pure `newsprintChromeConfig()` descriptor + a `newsprint={{…}}` opts bag on `MediumChrome` — exactly mirroring the shipped `desktopChromeConfig()`/`desktop={{…}}` precedent (`DesktopWindow.tsx:35-53`, `MediumChrome.tsx:43-45`, test `DesktopWindow.test.ts`) — then (2) a `kind === 'newsprint'` content branch per screen. **No screen is forked per-era; every change is gated behind `kind === 'newsprint'` so the non-newsprint path is untouched. No state-machine changes.** The **reel bar STAYS on newsprint** — `hideBar` is desktop-only (skill invariant).

**Tech Stack:** React 18 · TypeScript 5.3 · Tailwind 3.4 · Recharts 2.10 · Vite 5 · **bun** · `bun:test` · `bun scripts/verify-*.ts` · Preview MCP for visual acceptance.

---

## Before you start — read these

- **Handoff spec (ground truth):** `docs/handoff/cinematic-all-eras/source.decoded.html`, the **e1 Progressive** section, **lines 997–1205**. Badge ids `e1-dash` (997), `e1-party` (1096), `e1-dil` (1112), `e1-rec` (1141), `e1-ver` (1175). Re-anchor with `grep -n 'id="e1-'` if line numbers drift. Read the exact range before touching a screen.
- **Repo guide:** `CLAUDE.md` — GL-8 (no `gameData` in components), "Per-Era Visual Mediums", i18n (all copy via `t()` in en+he), Known Issues #4 (`useStandaloneScreenHeight` — already wired in all four standalone screens; do not re-fix).
- **Precedent plan (structure + posture source):** `docs/plans/2026-07-14-e4-managed-care-screen-fidelity.md`. Where a task below says "per e4 Task N pattern", follow that task's step structure with the e1 specifics given here.
- **Current newsprint state (per this audit — do not redo):**
  - `NewsprintMasthead.tsx` renders the correct nameplate ("The Patchwork Clarion", Playfair 900, `clamp(26px,7vw,64px)`), the `3px double #221c12` rule, and the Vol./Report/Price dateline. **Correct for e1-dash only.**
  - `.pk-m-newsprint` in `src/styles/mediums.css:224-227` already: column-rule + speckle texture (`:52-60`), `pk-surface` → transparent bg + 1px `#221c12` border, `pk-surface-sheet` → `box-shadow:none`, `pk-section-head` → red `#a3202c` + 3px double underline, and a global `img { filter: grayscale(1) contrast(1.15) brightness(1.02) !important; }` halftone grade. **The base skin is done; the gaps are structural** (per-screen mastheads, broadsheet layout, editorial framing, copy).
  - Theme tokens are correct (`eraThemes.ts:77-90`): bg `#e4ddca`, ink `#221c12`, accent/danger `#a3202c`, Playfair display, radius 0.
  - All six screens already gate desktop branches via `isDesktop` and wrap in `<MediumChrome>`; standalone screens use `useStandaloneScreenHeight` (`PartyPick.tsx:30`, `PartyVote.tsx:39`, `PartyDeduction.tsx:35`, `DilemmaModal.tsx:34`), Dashboard/ScoreBoard use `useMediumChromeInfo` (`Dashboard.tsx:173`, `ScoreBoard.tsx:105`).

### The five screens → components (mapping)

| Handoff badge | Screen name | Component | Wraps `<MediumChrome>` at |
|---|---|---|---|
| `e1-dash` (997) | The Situation, In Print | `src/components/Dashboard.tsx` | `Dashboard.tsx:233` |
| `e1-party` (1096) | Declare Your Interest | `src/components/PartyPick.tsx` | `PartyPick.tsx:136` |
| `e1-dil` (1112) | Editorial & Opinion | `src/components/PartyVote.tsx` | `PartyVote.tsx:77` |
| `e1-rec` (1141) | The Record Reveals | `src/components/DilemmaModal.tsx` (RevealScreen) | `DilemmaModal.tsx:414` |
| `e1-ver` (1175) | Verdict Dossier · Clippings File | `src/components/ScoreBoard.tsx` | `ScoreBoard.tsx:180` |

`PartyDeduction.tsx` has **no handoff badge**; Task 15 gives it a *derived* on-medium treatment (e4 Task 16 precedent) — flagged, not handoff-authored.

---

## Design decisions (resolve at plan-approval; recommended resolution in bold)

The mockup is a design sketch of one playthrough; it omits real game features. Default posture: **adopt the handoff's visual language, preserve the game's mechanics (restyle, don't delete).**

1. **Per-screen masthead variation (the outer frame is part of the design).** The handoff gives each screen a different masthead. **Resolution: `newsprintChromeConfig()` with a `variant` union — `'nameplate'` (dash, current behaviour = default/back-compat), `'desk'` (party: small kicker + big Playfair headline + file-line), `'section'` (dil: slim 26px section title | file-line row under a double rule), `'extra'` (rec: red "— EXTRA · EXTRA —" kicker + 52px headline + subline), `'plain'` (ver: no masthead — children only).** Fixed nameplate scaffolding ("The Patchwork Clarion", "Established 1875", "Price Two Cents") stays an English period literal (aria-hidden decorative chrome, same as the desktop window's "Start"/menu literals); every *per-screen* string (kicker/headline/file-line) is passed in by the screen via `t('newsprint_*')`.
2. **Editorial headlines are playthrough copy.** "Reform Surges, Yet No National Insurance Stands" (1007) and "The Guild Took The Pen — And Kept It." (1146) are authored editorial lines. **Resolution: dash headline = era-scoped i18n key (`newsprint_dash_headline` — era-level state description, no dilemma outcome leaked); rec headline = `loc(winningOption.title)` (derived from data, never hardcoded).** No dilemma-specific captions hardcoded anywhere; photo captions are `{topic} · {year}` via a placeholder key.
3. **Stake mechanic (dil).** Unlike e4, the handoff SHOWS all three stakes (1130–1133) as inline bordered chips, selected = ink bg / cream text. **Resolution: render the 3 stakes as those chips (same `stake` state, no default pre-selected — keep the "commit reads as visual default" emphasis rule); skip vote (absent from the mock) stays as a bordered footer chip when `defaultPlayerCount >= 2`.** No mechanic lost; a scored skip is never labelled "Cancel".
4. **Predict-your-party framing (dil).** Handoff shows the raw question + 2 editorials. **Resolution: keep the party-prediction mechanic — dilemma topic is the 44px Playfair headline; the "{PARTY} · predict what it advocated" line stays as the secondary framing; the `◆ {NAME}'S TURN` chip renders red in the footer (1134).**
5. **Features the handoff omits** — deduction screen, replay-as-another-party, WorldComparison, player standings, glossary-linked narrative. **Resolution: keep all, restyled on-medium** (rec: world comparison + replay move below the two-column record; ver: standings stay as another filed sheet).
6. **Metric colours vs the mock's ink bars.** Handoff dash tiles (1010–1013) fill bars with ink `#221c12`/red `#a3202c`. Metric colours are a **data legend** (invariant — Federal `#3b82f6`, Labor `#10b981`, Private `#f59e0b`, Debt `#f43f5e`). **Resolution: keep `metric.color` for label + bar fill; adopt the newsprint tile framing (1px ink border, Playfair 30px figure + `/100`, 3px track `#c9bf9f`).** Flagged as a deliberate handoff deviation. Entity-graph `RELATION_COLORS` and trajectory lines already match the handoff — no override.
7. **ScoreBoard: single-dilemma mock vs era aggregate.** The mock's "Case File №1912-L" is one dilemma; the shipped ScoreBoard aggregates the era (skill invariant). **Resolution: keep the aggregate; header shows `Case File · {era years}`; positions list all `eraVerdicts`.**
8. **ScoreBoard clippings board.** The mock's ver background is a darker board (`#c9c0a6`) with cream `#f2ecdb` sheets + shadows + rotation — but `.pk-m-newsprint .pk-surface` currently forces transparent bg and `.pk-surface-sheet` kills the shadow. **Resolution: add later-in-file `.pk-m-newsprint .pk-surface-sheet` overrides in `mediums.css` (cream bg, `#b7ad93` border, restored soft shadow, all `!important` per the audit-comment doctrine) + a ScoreBoard-scoped `isNewsprint` board wash div (radial `#d6cdb2→#bcb298`) behind the sheets — never mutate `--pk-bg`/`ERA_THEMES`.** Rotation/tape/EnactedStamp already exist and match the mock — keep.
9. **World comparison always expanded.** **Resolution (cross-era requirement): ScoreBoard's "How Other Nations Chose" already renders expanded whenever `worldComparison` exists — keep it that way (never behind a tab/toggle/collapse). Additionally Task 14 flips `WorldComparison.tsx:11` `useState(false)` → `useState(true)` (reveal screen, BOTH mediums, collapse button kept) — a global one-time change assigned to this era.**
10. **Reel bar.** Stays visible on newsprint (skill invariant: `hideBar` is desktop-only). `NewsprintMasthead` keeps `paddingTop: CHROME_TOP_CLEARANCE` (`NewsprintMasthead.tsx:39`).
11. **Party-card selection colour.** Mock's selected card uses red `#a3202c` (2.5px border + 5% red tint + red "SELECTED" chip, 1103), not the party colour. **Resolution: on newsprint use the accent-red selected treatment; keep the party colour on the icon/sub-label so party identity stays legible.** Party colours are not a data-legend invariant, but don't remove them entirely.
12. **"State Of The Union" panel (1038–1039).** **Resolution: derive from `viewingEra.era_dashboard.geo_distribution.state_political_geography` via a selector (GL-8 — expose through `useGame()`, not a `gameData` import); render at most 4–5 rows (`**{state}** {one-line status}`); omit the panel when empty.** Same rule for the 3-up indicators strip (1027–1031): derive from `era_dashboard.demographics` (life expectancy + infant mortality exist on the type; the third tile renders only if a chart-derived figure is available — do not invent numbers).

> Descope cut line (same as e4): Phase 0 + each screen's chrome-wiring/copy step is high value, low risk; the structural rewrites (broadsheet columns, two-column record) can defer.

---

## Invariants (every task must hold these)

- **Other five eras unchanged, byte-for-byte.** Every screen edit is inside a `kind === 'newsprint'` branch; the else-branch is a pure move — confirm via `git diff` reading + **regression screenshots of the same screen in Gilded (engraving, frameless) AND Managed Care (desktop, framed)** identical to base.
- **GL-8**, **i18n en+he** (keys named `newsprint_*`; build fails on missing keys), **logical properties / `dir` wrappers** for RTL; flip semantic arrows (`→`→`←`) in Hebrew strings.
- **All mechanics preserved:** 3 stakes, skip vote, party prediction, deductions incl. `is_correct_if_patch_present`, player standings, replay-as-another-party, world comparison, scoring. Handoff is a mockup, not a mechanic spec. No state-machine changes.
- **pk-hook CSS traps:** elements carrying `pk-surface`/`pk-btn-primary`/`pk-section-head` inside the newsprint branch get **bare classes, no inline background/color/border** (the `!important` rules in `mediums.css:224-227` win anyway); any NEW `mediums.css` rule contesting an inline property needs `!important` **longhands** (never a `border:… !important` shorthand) — read the audit comments at `mediums.css:108-223` first.
- **Responsive** fluid-first (1200px canvas is a reference): no overflow at **375/768/1280**. **Reduced motion** respected. Metric colours / `RELATION_COLORS` never overridden. No playthrough-specific copy hardcoded.

## Standard verification gate (used by every task)

```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

## Visual verification setup (reused by every screen task)

`__pkApply('newsprint')` only swaps CSS class+vars — it CANNOT verify chrome/structure. Reach the real era:

1. From **this worktree** (stale-server trap — never the main repo cwd):
   ```bash
   cd "…/.claude/worktrees/era-e1-progressive" && VITE_DEV_ERA_SWITCHER=true bun run dev --port 3011
   ```
2. **Landmark-check before trusting the browser:** `curl -s localhost:3011/src/components/cinematic/mediums/NewsprintMasthead.tsx | grep newsprintChromeConfig` (or whatever symbol the task just added) — visuals contradicting code means stale server.
3. Dev era switcher → **Progressive** (era index **1**, reel bar shows "REEL II"), play into the target screen.
4. Screenshot at **375 / 768 / 1280**; toggle `עב` once per screen for RTL.
5. **Regression:** jump to **Gilded** (index 0) and **Managed Care** (index 4) and screenshot the same screen — identical to base.

---

## Phase 0 — Chrome foundation

### Task 1: `newsprintChromeConfig()` — per-screen masthead descriptor (TDD)

**Files:** Modify `src/components/cinematic/mediums/NewsprintMasthead.tsx`; create `src/components/cinematic/mediums/NewsprintMasthead.test.ts`; modify `MediumChrome.tsx` + `mediums/index.ts` (re-export types).

Mirror `desktopChromeConfig` exactly (e4 Task 1 pattern: failing test → pure descriptor → component consumes it → thread opts through `MediumChrome`).

**Step 1 — failing `bun:test`** for the pure descriptor:

```ts
export type NewsprintVariant = 'nameplate' | 'desk' | 'section' | 'extra' | 'plain'
export interface NewsprintOpts {
  variant?: NewsprintVariant   // default 'nameplate' (back-compat)
  kicker?: string              // desk: small letterspaced line; extra: red "— EXTRA · EXTRA —" line
  headline?: string            // desk (50px) / extra (52px) Playfair headline
  fileLine?: string            // "File №1 · 1912 · {topic}" sub/right line (desk, section, extra)
  sectionTitle?: string        // section variant's 26px Playfair title ("Editorial & Opinion")
  volume?: string; report?: string  // nameplate dateline overrides (default from legacy title/caption)
}
export interface NewsprintMastheadProps extends NewsprintOpts { title?: string; caption?: string; children: ReactNode }
export function newsprintChromeConfig(p: Omit<NewsprintMastheadProps,'children'>): {
  variant: NewsprintVariant; kicker?: string; headline?: string; fileLine?: string
  sectionTitle?: string; volumeLabel: string; reportLabel: string
}
```

Tests: (a) defaults → `variant:'nameplate'`, `volumeLabel:'Vol. II'`, `reportLabel:'Situation Report'`; (b) legacy `title`/`caption` still map to `Vol. II — {title}` / `Situation Report · {caption}` (current `NewsprintMasthead.tsx:28-29` behaviour, byte-compatible); (c) explicit `volume`/`report` override the templated labels; (d) each variant passes its fields through; (e) `'plain'` carries no masthead fields.

**Step 2 — implement + render variants** in `NewsprintMasthead` (all masthead markup stays `aria-hidden` decorative; content region `NewsprintMasthead.tsx:83` unchanged; every variant except `'plain'` keeps `paddingTop: CHROME_TOP_CLEARANCE` — `'plain'` renders children in the same flex shell with only the top clearance, no rule):
- `nameplate` — the existing markup, unchanged (handoff 1000–1004).
- `desk` (1099) — centered, `3px double` bottom rule: kicker (10px, `.3em` tracking, `#5c5344`), headline (Playfair 900, `clamp(28px,5.5vw,50px)`), fileLine (10px uppercase `.16em`, `#443c2e`).
- `section` (1115) — one flex row under a `3px double` bottom rule: sectionTitle (Playfair 900, 26px) start, fileLine (10px uppercase, `#5c5344`) end; stacks below `sm`.
- `extra` (1144) — centered: kicker (Playfair 900, 20px, `.3em`, `#a3202c`), headline (Playfair 900, `clamp(30px,6vw,52px)`), fileLine below; `3px double` bottom rule.
- `plain` — no masthead (ver draws its own case-file header).

**Step 3 — thread through `MediumChrome`** (`MediumChrome.tsx:46-48`), exactly like `desktop`:

```ts
newsprint?: Omit<NewsprintMastheadProps, 'children'>
// …
if (kind === 'newsprint') {
  return <NewsprintMasthead caption={caption} title={title} {...newsprint}>{children}</NewsprintMasthead>
}
```

**Verify:** `bun test src/components/cinematic/mediums/ && bun run build`. All 5 newsprint screens still render the nameplate (no opts passed yet) — screenshot Progressive Dashboard identical to base.

**Commit:** `feat(newsprint-chrome): per-screen masthead variants via newsprintChromeConfig (TDD)`

---

## Phase 1 — The Situation, In Print (`e1-dash`, handoff 997–1093)

### Task 2: Dashboard chrome wiring + newsprint gate + broadsheet skeleton

**Files:** Modify `src/components/Dashboard.tsx`; i18n keys.

**Step 1 — gate.** Next to `isDesktop` (`Dashboard.tsx:174`) add `const isNewsprint = kind === 'newsprint'`.

**Step 2 — chrome.** At `Dashboard.tsx:233-238` pass (reusing the `desktopStatusYear` midpoint helper at `:192-198` — rename it `statusYear` since both mediums now use it):
```tsx
newsprint={isNewsprint ? { variant: 'nameplate', volume: t('newsprint_dash_volume', { era: loc(viewingEra.name) }), report: t('newsprint_dash_report', { year: statusYear }) } : undefined}
```
Keys (en/he): `newsprint_dash_volume: 'Vol. II — {era}'` / `'כרך ב׳ — {era}'`; `newsprint_dash_report: 'Situation Report · {year}'` / `'דוח מצב · {year}'`.

**Step 3 — broadsheet skeleton.** In the layout fork at `Dashboard.tsx:383` extend `isDesktop ? (…) : (…)` to a three-way fork (`isDesktop ? … : isNewsprint ? … : …`); the final else-branch is a **pure move — byte-identical, confirm via git diff**. The newsprint branch (handoff 1005): `flex flex-col lg:flex-row` — left `lg:flex-[1.5]` with `borderInlineEnd: '1px solid #b7ad93'` + `pe-5` (logical, RTL-safe), right `lg:w-[320px] lg:flex-none ps-5`; below both, a full-width bottom row (Task 4). The shared screen-header/CTA rows (`:243-381`) stay; on newsprint the non-desktop header branch is fine as-is (pk-section-head already goes red via CSS) except the case-status chip moves into the right column (Task 4) — gate it with `!isNewsprint` where it currently renders.

**Step 4 — verify** (visual setup above; era index 1, REEL II) + Gilded/Managed-Care regression + gate.

**Commit:** `feat(dashboard): newsprint masthead wiring + broadsheet two-column skeleton (e1)`

### Task 3: Dashboard left column — headline, Live Figures tiles, chart panel, indicators strip

**Files:** Modify `src/components/Dashboard.tsx`; i18n.

**Step 1 — headline** (1007). Top of the left column: Playfair 800, `clamp(22px,3vw,30px)`, `borderBottom: '1px solid #221c12'`, text `t('newsprint_dash_headline')`. Keys: en `'Reform Surges, Yet No National Insurance Stands'` / he `'הרפורמה גואה — אך ביטוח בריאות לאומי אין'` (era-scoped copy, Design Decision 2).

**Step 2 — Live Figures tiles** (1008–1014). Section label `◆ {t('newsprint_dash_live_figures')}` (bare `pk-section-head` — CSS supplies red + double rule); then a `NewsprintMetricTiles` sibling of `DesktopMetricTiles` (`Dashboard.tsx:105-140`): `grid grid-cols-2 gap-2.5`, each tile `border:1px solid #221c12; padding:9px 11px` (plain div, **no pk-surface** — avoids the transparent-bg fight, matches mock), label 9px uppercase in `metric.color` (Design Decision 6), figure Playfair 800 30px + `<span>/100</span>` 12px `#8a7d63`, 3px track `#c9bf9f` with `metric.color` fill at `value%`. Values from `state.macroMetrics` via the existing `listMetrics().filter(m => m.founder)` pattern. On newsprint `metricWidget` renders these tiles instead of `MetricPanelWithPatches` (patch cards stay visible on the Case Board — same scope call as e4 `DesktopMetricTiles`, see its comment `:98-104`).

**Step 3 — chart panel** (1015–1026). Section label `◆ {t('newsprint_dash_chart_label')}` (en `'US Life Expectancy — The Slow Climb'` / he `'תוחלת חיים בארה״ב — הטיפוס האיטי'`); inside a bordered panel (`border:1px solid #221c12; background:rgba(255,255,255,.18); padding:12px 14px`) render the era's life-expectancy stat-chart widget: `dashboardWidgets.find(w => w.type === 'stat_chart' && w.chartData?.chartId === 'CHART_LIFE_EXP')` (same pull-out pattern as `gdpSpendWidget` `:178-186` — exclude it from `otherWidgets` on newsprint). If absent (not yet surfaced by a catalyst), omit the panel. **No italic trend caption** — the mock's "Sanitation and reform lift the margin…" is playthrough copy; omit (skill rule).

**Step 4 — indicators strip** (1027–1031). `grid grid-cols-3 gap-3`: tiles with `borderTop:'2px solid #221c12'`, Playfair 800 24px figure, 9px `#5c5344` label. Derive from `viewingEra.era_dashboard.demographics` (`life_expectancy_us`, `infant_mortality_rate` — both `LS`, render via `loc()`); render only the tiles whose data exists — **do not invent the third ("med schools") figure**; include it only if a chart series value is available via existing selectors (Design Decision 12).

**Step 5 — verify** + regression + gate. **Commit:** `feat(dashboard): newsprint live-figures tiles, chart panel, indicators strip (e1)`

### Task 4: Dashboard right column + bottom graph row

**Files:** Modify `src/components/Dashboard.tsx`; i18n; possibly a small selector in `engine/selectors.ts` + `GameContext.tsx` (GL-8).

**Step 1 — "In This Edition" docket** (1034–1037). Right column, section label `✦ {t('newsprint_dash_in_edition')}` (en `'In This Edition'` / he `'בגיליון זה'`). Render `eraDocket` as stacked rows (not the `DocketCard` grid): row = `borderBottom:'1px dashed #b7ad93'; padding:11px 0`, top line `FILE №{n} · {year}` (9px, `.16em`; red `#a3202c` when `status==='next'`, `#5c5344` otherwise) + `NEXT UP` chip (ink bg `#221c12`, cream text) reusing `t('docket_next_up')`/`t('docket_sealed')`/`t('docket_on_record')`; title Playfair 700 16px. Add key `newsprint_docket_file_no: 'FILE №{n} · {year}'` / `'תיק מס׳ {n} · {year}'`. Non-newsprint docket rendering untouched (`:448-459`).

**Step 2 — State Of The Union** (1038–1039). Section label `◆ {t('newsprint_dash_state_union')}` (en `'State Of The Union'` / he `'מצב המדינות'`). Data: `viewingEra.era_dashboard.geo_distribution.state_political_geography` — check what `useGame()` already exposes; if only `viewingEra` (it is — `viewingEra` is the full `Era`), read it off `viewingEra` directly (no selector needed, no `gameData` import). Render ≤5 rows `<b>{stateId}</b> {loc(one-line status)}` at 11px/1.9; pick the shortest available `LS` field on `StateInfo` (read the type first). **Omit the whole panel if empty.**

**Step 3 — CASE STATUS box** (1040). Inverted box: `border:1px solid #221c12; background:#221c12; color:#e4ddca; text-align:center; padding:10px` — label `t('dash_case_status')` 10px `.16em`, value `casePatchStatusText` (`Dashboard.tsx:211-213`) Playfair 15px. This replaces the header chip on newsprint (Task 2 Step 3 gated it off).

**Step 4 — bottom graph row** (1043–1091). Full-width below the two columns: `flex flex-col lg:flex-row gap-5` — entity graph (`entityWidget`, flex 1) and `MetricTrajectoryWidget` (flex 1.15), each under a `◆` section label (`t('newsprint_dash_entity')` en `'Institutional Ties — Causal Entity Graph'` / he `'קשרים מוסדיים — גרף ישויות סיבתי'`; `t('newsprint_dash_trajectory')` en `'Structural Metrics — Era Trajectory'` / he `'מדדים מבניים — מסלול העידן'`), each in the same bordered `rgba(255,255,255,.22)` panel as Task 3 Step 3. Widgets render as-is (their internals already read `--pk-*` vars; legends/colors are data legends — untouched). Exclude both from `otherWidgets` on newsprint; remaining `otherWidgets` keep the masonry below.

**Step 5 — verify** (compare against 997–1093 at 1280; stack order at 375: left col → right col → graphs) + regression + gate + `bun scripts/verify-entity-graph.ts`.

**Commit:** `feat(dashboard): newsprint edition column, state-of-union, case-status box, graph row (e1)`

---

## Phase 2 — Declare Your Interest (`e1-party`, handoff 1096–1109)

### Task 5: PartyPick chrome (desk masthead) + header/hero gating + intro row

**Files:** Modify `src/components/PartyPick.tsx`; i18n.

**Step 1 — gate + chrome.** Add `const isNewsprint = kind === 'newsprint'` next to `isDesktop` (`PartyPick.tsx:31`). At `:136-141` pass:
```tsx
newsprint={isNewsprint ? {
  variant: 'desk',
  kicker: t('newsprint_party_kicker'),
  headline: t('newsprint_party_headline'),
  fileLine: t('newsprint_file_line', { n: fileNo, year: currentDilemma.year, topic: loc(currentDilemma.topic) }),
} : undefined}
```
`fileNo` = 1-based index of the current dilemma in `eraDocket` (available from `useGame()`; match on topic+year or docket `key`; fall back to omitting `№{n}` if not found — add a second key `newsprint_file_line_no_n` for that case). Keys (en/he): `newsprint_party_kicker: 'The Patchwork Clarion · Political Desk'` / `'פטצ׳וורק קלריון · הדסק הפוליטי'`; `newsprint_party_headline: 'Declare Your Interest'` / `'הכריזו על האינטרס שלכם'`; `newsprint_file_line: 'File №{n} · {year} · {topic}'` / `'תיק מס׳ {n} · {year} · {topic}'`.

**Step 2 — hero + header gating** (1100). The masthead now carries the headline, so on newsprint: skip the 21:9 hero band (`:184-194`) and the eyebrow/h1/now-choosing header block (`:196-236`); instead render one row `flex flex-wrap justify-between items-center gap-4`: intro paragraph (13px/1.7, `max-w-[760px]`) = existing `t('party_pick_intro', …)`, and a **Now Choosing box** (`border:2px solid #221c12; padding:8px 14px; text-align:center`): label `t('party_pick_now_choosing')` 9px red uppercase, name Playfair 800 18px with the player-color dot kept. Restructure the existing `isDesktop ? … : …` header fork into `isDesktop ? … : isNewsprint ? … : …` — final else byte-identical.

**Step 3 — verify** (masthead reads Political Desk / Declare Your Interest / File №… line; hero gone; 375/768/1280 + RTL) + Gilded/Managed-Care regression + gate.

**Commit:** `feat(party-pick): newsprint desk masthead + intro/now-choosing row (e1)`

### Task 6: PartyPick — broadsheet party cards + footer

**Files:** Modify `src/components/PartyPick.tsx`; i18n.

**Step 1 — cards** (1101–1105). The existing 2×2 grid (`:285-358`) already matches the mock's structure (icon + Playfair name + sub-label + description + "On this dilemma →" footer line) and its `pk-surface` class already gets the ink border from CSS. Newsprint deltas, gated inline on `isNewsprint` **without adding inline background/border on the pk-surface element** (CSS trap — the `!important` rules own those):
- Selected card: the current `cardStyle` sets inline border/background/shadow in party color (`:288-299`) — dead code against the CSS on this medium. On newsprint, express selection via a NON-contested property set: `outline: '2.5px solid #a3202c'; outlineOffset: '-2px'` + keep the mock's 5% red tint via a child overlay div (`absolute inset-0 bg-[rgba(163,32,44,.05)] pointer-events-none`) — outline and a child element don't fight the `!important` border/background rules.
- SELECTED chip (`:308-315`): on newsprint force `background:#a3202c; color:'#f2e9d3'` (red, not party color — Design Decision 11). Party color stays on the sub-label (`:334-338`).
- "On this dilemma →" line (`:349-354`): value in red `#a3202c`, bold target in ink — matches 1102.

**Step 2 — footer** (1107). On newsprint the footer note becomes `t('newsprint_party_footer', { year: currentDilemma.year })` (en `'Your faction is set. Next: wager its {year} stance.'` / he `'הסיעה נקבעה. הבא: הימור על עמדתה ב־{year}.'`); the CTA keeps the existing `party_pick_represent` label and its bare `pk-btn-primary` class **minus** the inline background/color when newsprint — add a `.pk-m-newsprint .pk-btn-primary { background:#a3202c !important; color:#f4ecd8 !important; }` rule in `mediums.css` (with a short audit comment: every pk-btn-primary call site sets background/color inline, hence `!important`; radius already 0). This one CSS rule gives every newsprint primary CTA the mock's red-plate button in one place (party 1107, dil 1135, rec 1168 uses ink — see Task 10).

**Step 3 — verify** (all 3 non-selected cards ink-bordered; selected red; footer per mock) + regression (the new CSS rule is scoped `.pk-m-newsprint` — still screenshot Gilded + Managed Care) + gate.

**Commit:** `feat(party-pick): newsprint broadsheet cards + red-plate CTA (e1)`

---

## Phase 3 — Editorial & Opinion (`e1-dil`, handoff 1112–1138)

### Task 7: PartyVote chrome (section masthead) + editorial headline + photo + two-column narrative

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — gate + chrome.** Add `isNewsprint` next to `isDesktop` (`PartyVote.tsx:40`). At `:77-82` pass:
```tsx
newsprint={isNewsprint ? {
  variant: 'section',
  sectionTitle: t('newsprint_dil_section'),
  fileLine: t('newsprint_dil_file_line', { n: fileNo, year: currentDilemma.year }),
} : undefined}
```
Keys: `newsprint_dil_section: 'Editorial & Opinion'` / `'מאמר המערכת'`; `newsprint_dil_file_line: 'File №{n} · {year} · The Question Before Us'` / `'תיק מס׳ {n} · {year} · השאלה שלפנינו'` (`fileNo` per Task 5).

**Step 2 — headline block** (1117–1119). Fork the non-desktop branch (`:158-206`) into `isNewsprint ? … : …` (else byte-identical). Newsprint: skip `DilemmaHero`; render — red eyebrow 11px `.16em` uppercase = `loc(party.name)` + the `deduction_locked` chip (keep both, `:169-181`); h2 Playfair 900 `clamp(28px,4.5vw,44px)` = `loc(currentDilemma.topic)`; secondary lines `t('vote_party_question')` + `t('vote_party_subtitle')` (party-prediction framing kept — Design Decision 4).

**Step 3 — photo band** (1119). 220px `overflow-hidden border border-[#221c12] relative`: `<img>` of `getDilemmaImagePath(currentDilemma.id)` `object-cover` (the medium's global img filter grayscales it — no inline filter) + bottom cream gradient overlay (`linear-gradient(180deg,transparent 60%,rgba(228,221,202,.9))`) + italic Playfair 12px caption bottom-start = `t('newsprint_photo_caption', { topic: loc(currentDilemma.topic), year: currentDilemma.year })` (en `'{topic}. {year}.'` / he `'{topic}. {year}.'`) — generic, derived (Design Decision 2). `onError={hideImageContainerOnError}`.

**Step 4 — two-column narrative** (1120). The `GlossaryText` paragraph (`:199-204`) gets, on newsprint, `columnCount` 2 with `columnGap:34px; columnRule:'1px solid #b7ad93'` from `sm:` up (single column below — use a `sm:[column-count:2]` arbitrary class or a matchMedia-free CSS class in `index.css`). Glossary terms stay clickable.

**Step 5 — verify** + regression + gate. **Commit:** `feat(party-vote): newsprint editorial masthead, headline, photo, two-column narrative (e1)`

### Task 8: PartyVote — Two Editorials options + inline stake chips + Go To Press footer

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — options** (1122–1127). On newsprint the positions label (`:209-216`) reads `t('newsprint_dil_editorials')` (en `'Two Editorials, Opposed'` / he `'שני מאמרי מערכת, זה מול זה'`). Restyle the option buttons (`:239-293`) in a newsprint fork: plain buttons (**drop pk-surface here** — mock cards are borderless except a `borderTop:'3px solid #221c12'`), label `t('newsprint_dil_position', { letter })` (en `'POSITION {letter}'` / he `'עמדה {letter}'`) 10px `#5c5344`, title Playfair 800 19px, description 12px `#3a3224`. Selection cue (mock shows none — Design Decision 4 note): selected gets `borderTopColor:#a3202c` + red label + `aria-pressed` kept; unselected unchanged.

**Step 2 — stake chips** (1129–1134, Design Decision 3). On newsprint replace the 3-card stake panel (`:346-423`) with an inline footer-row group: `Stake:` label (`t('newsprint_stake_label')` en `'Stake:'` / he `'הימור:'`) + three chip buttons `border:1px solid #221c12; padding:5px 12px; font-size:11px`, text `{stakeMeta[lvl].label} ×{STAKE_TABLE[lvl].reward}`; selected chip `background:#221c12; color:#e4ddca`. Same `stake` state, none pre-selected, `aria-pressed` per chip; keep the disabled-until-option-selected opacity gating and the `mastery_era_note` star line.

**Step 3 — footer** (1129–1136). Newsprint footer row: stake group (Step 2) + red `◆ {t('vote_player_turn', { name })}` chip + skip button (bordered chip, existing `party_vote_skip` label + `handleSkip`, only when `defaultPlayerCount >= 2` — **never "Cancel"**) + primary CTA `t('newsprint_go_to_press')` (en `'Go To Press →'` / he `'← לדפוס'`) as bare `pk-btn-primary` (red plate via Task 6's CSS), wired to `handleVote`, disabled until `selected && stake`.

**Step 4 — verify** (cast one hedge + one all-in + one skip on Progressive; scores apply; 3 breakpoints + RTL) + regression + gate (`bun test` covers `scorePartyVote`).

**Commit:** `feat(party-vote): two-editorials options + inline stake chips + Go To Press (e1)`

---

## Phase 4 — The Record Reveals (`e1-rec`, handoff 1141–1172)

### Task 9: RevealScreen chrome (extra masthead) + centered headline + two-column record

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — gate + chrome.** Add `isNewsprint` next to `isDesktop` (`DilemmaModal.tsx:35`). At `:414-419` pass:
```tsx
newsprint={isNewsprint ? {
  variant: 'extra',
  kicker: t('newsprint_rec_kicker'),
  headline: t('newsprint_rec_headline'),
  fileLine: t('newsprint_rec_subline', { topic: loc(currentDilemma.topic), year: currentDilemma.year }),
} : undefined}
```
Keys: `newsprint_rec_kicker: '— EXTRA · EXTRA —'` / `'— מהדורה מיוחדת —'`; `newsprint_rec_headline: 'The Record Reveals'` / `'התיעוד חושף'`; `newsprint_rec_subline: 'What Actually Happened · {topic} · {year}'` / `'מה שקרה בפועל · {topic} · {year}'`.

**Step 2 — layout fork.** Extend the `isDesktop ? … : …` fork (`:421-640`) three-way; final else byte-identical. Newsprint branch: (a) centered story headline (1146) = `loc(winningOption.title)` (Design Decision 2), Playfair 900 `clamp(26px,4vw,40px)`, `borderBottom:'1px solid #221c12'`, centered; (b) two-column record (1148): left `lg:flex-[1.5] pe-5` with `borderInlineEnd:'1px solid #b7ad93'`, right `lg:w-[330px] lg:flex-none ps-5`, stacked below `lg`.

**Step 3 — left column** (1150–1152): finding prose 13px/1.85 = `<GlossaryText text={loc(truth.narrative_reveal)} />`; 170px bordered grayscale photo (same recipe as Task 7 Step 3, no caption per mock); **debt box**: `border:2px solid #a3202c; background:rgba(163,32,44,.06); padding:14px 16px`, label 10px red uppercase `⚠ {t('newsprint_rec_debt', { patch: debt.patch_id, penalty: debt.penalty_points })}` (en `'Structural Debt Applied — Patch {patch} · −{penalty}'` / he `'חוב מבני נרשם — תיקון {patch} · −{penalty}'`), then the existing metric-modifier rows (reuse the desktop branch's map at `:463-484`, colors from `getMetricConfig` — data legend, ▲/▼ red per mock is fine for the glyph but keep the value sign colors honest: positive-debt rows red, reductions muted `#6b5a38`).

**Step 4 — verify** + regression + gate. **Commit:** `feat(reveal): newsprint extra-edition masthead + two-column record + debt box (e1)`

### Task 10: RevealScreen — right column (positions, judgments, File The Story) + extras placement

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — Party Positions** (1155–1161). Add a newsprint arm to the `partyPositionsSection` fork (`:47-156`): section label `t('reveal_party_positions')` (bare pk-section-head), then stacked rows `borderBottom:'1px dashed #b7ad93'; padding:7px 0; display:flex; justify-content:space-between` — party icon+name 12px start, advocated option 11px `#5c5344` end; the **enacted** party's row bold with `background:rgba(163,32,44,.08)`, name suffixed `✓`, option red bold. Rationale text omitted on newsprint (mock is compact; full rationale remains on other mediums — flag with a code comment).

**Step 2 — Player Judgments** (1162–1167). Add a newsprint arm to `playerJudgmentsSection` (`:199-317`) reusing the shared `judgedPlayers` computation (`:162-197` — **do not refork the scoring math**): rows `border:1px solid #221c12; padding:9px 11px; display:flex; gap:8px` — player-color dot, name 12px flex-1, stake chip (reuse `STAKE_BADGE`), then `✓ +{voteDelta}` in `#1b6b3a` / `✗ {voteDelta}` in `#a3202c` / `t('skipped')`; deduction line (`ded` ✓/✗ + `reveal_correct_was`) kept beneath the row in 11px muted — restyled, not deleted.

**Step 3 — advance button + extras.** Newsprint advance button (1168): full-width, `background:#221c12; color:#e4ddca` — this is ink, not the red pk-btn-primary plate; render it as a plain button (no pk-btn-primary class) gated on `isNewsprint`, label `t('newsprint_rec_file_story')` (en `'File The Story →'` / he `'← תיוק הכתבה'`), `isLastDilemma` still swaps to `t('end_era')`. Structure the newsprint branch so `revealSideContent`'s world-comparison + replay blocks (`:346-394`) render **below** the two-column record, full-width (no handoff analog — kept, Design Decision 5).

**Step 4 — verify** (winner row highlighted; per-player ± correct vs scoreboard; replay still enters unscored flow; world comparison present and **expanded by default once Task 14 lands**) + regression + gate.

**Commit:** `feat(reveal): newsprint positions/judgments columns + File The Story (e1)`

---

## Phase 5 — Verdict Dossier · Clippings File (`e1-ver`, handoff 1175–1204)

### Task 11: ScoreBoard plain chrome + case-file header + clippings board + cream sheets

**Files:** Modify `src/components/ScoreBoard.tsx`; `src/styles/mediums.css`; i18n.

**Step 1 — chrome.** Add `isNewsprint` next to `isDesktop` (`ScoreBoard.tsx:106`). At `:180-194` pass `newsprint={isNewsprint ? { variant: 'plain' } : undefined}` — the mock has **no Clarion masthead** on ver; the screen draws its own header.

**Step 2 — header** (1178). In the case-file header block (`:197-229`) add a newsprint arm: eyebrow line `t('newsprint_ver_case_file', { years: currentEra.years })` (en `'Case File · {years}'` / he `'תיק חקירה · {years}'`; era aggregate, not the mock's single-dilemma `№1912-L` — Design Decision 7), title `t('verdict_title')` Playfair 900 32px, subtitle era name — mostly the existing markup; the classification value already renders red on non-desktop (`:226`) which matches `STRUCTURAL — PERMANENT` (1178).

**Step 3 — board wash** (Design Decision 8). Inside the newsprint branch only, render behind the sheets (sibling before the content div, `aria-hidden`, `absolute inset-0 pointer-events-none`): `background: radial-gradient(ellipse at 70% 10%, #d6cdb2, #bcb298 75%)`. Never touch `--pk-bg`/`ERA_THEMES`.

**Step 4 — cream sheets (mediums.css).** The existing rules (`mediums.css:224-225`) force pk-surface transparent and kill the sheet shadow — right for the in-flow screens, wrong for the ver clippings. Append AFTER them (source order matters; add a short audit comment referencing this plan):
```css
.pk-m-newsprint .pk-surface-sheet { background:#f2ecdb !important; border-color:#b7ad93 !important; box-shadow:0 20px 40px -12px rgba(0,0,0,.35) !important; }
```
`pk-surface-sheet` is carried only by ScoreBoard's four filed-sheet cards (`:235`, `:398`, `:441`, `:495`), so no other screen changes. The existing rotations (`rotate(-.5deg)`/`(-1.5deg)`/`(.4deg)`), tape, pinned photo, and `EnactedStamp` (`:70-90`) already match the mock (1180–1193) — keep, no gating needed (they're the non-desktop path).

**Step 5 — verify** (ver on Progressive: darker board, cream rotated sheets with shadows, ENACTED stamp) + **mandatory Gilded regression** (Gilded shares this non-desktop path — the CSS change is `.pk-m-newsprint`-scoped so Gilded must be pixel-identical; screenshot before/after) + Managed Care regression + gate.

**Commit:** `feat(scoreboard): newsprint clippings board + cream filed sheets + case-file header (e1)`

### Task 12: ScoreBoard — nations cards always expanded + outline advance button

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — How Other Nations Chose** (1196–1201). Already renders **always expanded whenever `worldComparison` exists** (`:483-515`) — the cross-era acceptance criterion: *"the international comparison section renders ALWAYS EXPANDED whenever data exists — never behind a tab/toggle/collapse."* Verify it holds; the cards already carry `pk-surface-sheet` + alternating rotation, so Task 11's cream/shadow CSS lands here automatically. No structural change expected — this step is acceptance, plus (if needed) minor spacing to sit above the button per the mock.

**Step 2 — advance button** (1203). On newsprint the CTA is an **outline** button: `background:transparent; color:#a3202c; border:1px solid #a3202c` — since Task 6's `.pk-m-newsprint .pk-btn-primary` rule would force the red plate, render this one WITHOUT the pk-btn-primary class in the newsprint arm (mirror of the existing `isDesktop ? … : …` fork at `:518-542`, extended three-way). Label: `t('newsprint_ver_advance', { era: nextEraName })` (en `'Close File · Advance To {era} →'` / he `'← סגירת תיק · הלאה אל {era}'`) using the `eraList[state.currentEraIndex + 1]` lookup already used by the desktop arm (`:526`); on the last era fall back to the existing `game_over_title` composition. Same `NEXT_ERA` dispatch. Standings sheet (`:439-480`) stays — no handoff analog, kept as another filed sheet (Design Decision 5).

**Step 3 — verify** + regression + gate. **Commit:** `feat(scoreboard): newsprint nations acceptance + outline Close File CTA (e1)`

---

## Phase 6 — Coherence, acceptance, docs

### Task 13: PartyDeduction derived newsprint treatment (no handoff badge)

**Files:** Modify `src/components/PartyDeduction.tsx`; i18n. (e4 Task 16 precedent — derived, flagged, not handoff-authored.)

Add `isNewsprint` next to `isDesktop` (`PartyDeduction.tsx:36`); pass `newsprint={isNewsprint ? { variant: 'section', sectionTitle: t('newsprint_deduction_section'), fileLine: t('newsprint_dil_file_line', { n: fileNo, year: currentDilemma.year }) } : undefined}` at `:56-61`. Key: `newsprint_deduction_section: 'Letters To The Editor'` / `'מכתבים למערכת'`. In the non-desktop branch (`:132-238`), a light newsprint fork: skip `DilemmaHero` (masthead + question carry the context); question panel keeps its bare `pk-surface`/`pk-section-head` classes (CSS skins them — remove nothing else); option cards keep `pk-surface` with the same outline-based selection cue as Task 6 Step 1 (`outline:'2.5px solid #a3202c'` — inline border/background are dead against the `!important` rules); CTA keeps bare `pk-btn-primary` (red plate via Task 6's rule) with the existing `deduction_confirm` label. **All deduction scoring / `is_correct_if_patch_present` logic untouched.** Verify + regression + gate.

**Commit:** `feat(party-deduction): derived newsprint treatment (e1, no handoff badge)`

### Task 14: WorldComparison reveal widget — default expanded (global, both mediums)

**Files:** Modify `src/components/WorldComparison.tsx:11`.

One-line change assigned to this era (cross-era requirement): `useState(false)` → `useState(true)`. The collapse button (`:16-31`) stays — users can still fold it; it just **starts open on every medium**. Verify on the Progressive reveal AND one non-newsprint reveal (Gilded): panel open on mount, toggle still works, no layout overflow at 375. Gate.

**Commit:** `feat(world-comparison): reveal panel expanded by default (global)`

### Task 15: i18n sweep (Hebrew parity)

**Files:** Modify `src/i18n/index.ts`.

Every `newsprint_*` key added in Phases 0–6 must exist in BOTH `en` and `he` (build fails otherwise — use that as the gate). Review Hebrew phrasing with the `localization-lead` skill: flip semantic arrows (`→`→`←` — already done in the values proposed above; double-check `newsprint_go_to_press`, `newsprint_rec_file_story`, `newsprint_ver_advance`), keep period-literal masthead scaffolding untranslated (Design Decision 1). Screenshot one newsprint screen per phase with `עב` toggled. **Commit:** `i18n(e1): Hebrew strings for newsprint screens`

### Task 16: Full-flow acceptance + sibling-era regression + docs

**Step 1 — real playthrough.** Dev switcher (port 3011, from THIS worktree, landmark-check first) → Progressive, play start→finish: Situation → (catalysts) → Party Selection → Deduction → Decision → Record → Verdict. Screenshot every screen at **375/768/1280** and once in RTL. Confirm: all 3 stakes castable + skip; deduction scored; replay-as-another-party works; world comparison expanded; standings correct; 150ms phase fades; `prefers-reduced-motion` respected; reel bar "REEL II" visible on every screen; no console errors; no horizontal overflow.

**Step 2 — sibling-era regression.** Screenshot the same screens in **Gilded (engraving)** AND **Managed Care (desktop)** — byte-identical to base (`git stash`-compare or before/after captures). Extra attention: ScoreBoard (shared non-desktop path + the mediums.css change) and any file where a fork was extended three-way.

**Step 3 — gate:**
```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```

**Step 4 — docs.** Update `CLAUDE.md` "Per-Era Visual Mediums": `NewsprintMasthead` is per-screen-configurable via the `newsprint={{…}}` opts bag on `MediumChrome` (`newsprintChromeConfig()`, variants nameplate/desk/section/extra/plain), mirroring the desktop precedent; note the `.pk-m-newsprint .pk-btn-primary` and `.pk-surface-sheet` cream-override rules. **Commits:** `docs: document per-screen newsprint chrome config` + `fix(e1): full-flow acceptance polish`.

---

## Definition of done

- All 5 Progressive screens visibly match the handoff (`e1-dash/party/dil/rec/ver`, lines 997–1205) at **1280**, reflow with no overflow at **768/375**, and lay out correctly in RTL.
- **The masthead varies per screen** (nameplate / Political Desk / Editorial & Opinion / EXTRA·EXTRA / none) — the outer frame is part of the design. The reel bar stays visible on every newsprint screen.
- **The other five eras are byte-for-byte unchanged** (Gilded AND Managed Care regression screenshots for every screen match base).
- All mechanics preserved: 3 stakes + skip, party prediction, deductions incl. `is_correct_if_patch_present`, standings, world comparison, replay — restyled, never deleted. ScoreBoard stays an era aggregate. "How Other Nations Chose" renders always expanded when data exists; the reveal's WorldComparison defaults open on both mediums.
- Gate passes; GL-8 intact; no state-machine changes; all copy via `t()` in en+he; metric colours / `RELATION_COLORS` untouched; no playthrough-specific copy hardcoded; reduced-motion intact; no console errors.

## Risk notes / YAGNI guards

- **Do not fork screens per-era** — every change is a `kind === 'newsprint'` branch; extending an existing `isDesktop ? … : …` fork three-way must leave the final else byte-identical (read the git diff to confirm each time).
- **The CSS traps are live on this medium**: `.pk-m-newsprint` already `!important`s pk-surface background/border, pk-section-head color/rule, and ALL `<img>` filters — inline styles on those properties inside your branch are dead code or silent skin-breakers. Selection cues use `outline`/child overlays, not border/background.
- **ScoreBoard (Task 11) is the highest regression risk**: it shares the non-desktop path with Gilded and its change touches `mediums.css` — the cream-sheet rule must stay scoped to `.pk-m-newsprint .pk-surface-sheet` and appended after the existing `box-shadow:none` rule (source order decides between equal-specificity `!important` rules).
- **The handoff is a mockup, not a mechanic spec** — where it omits a real feature (deduction, replay, standings, skip, glossary links), keep the feature and restyle it (Design Decisions 3–5, 7).
- **`__pkApply('newsprint')` cannot verify chrome** — always reach the real era via the dev switcher; **always landmark-check the dev server from this worktree (port 3011)** before trusting a screenshot.
- **Data-dependent panels degrade by omission** (State Of The Union, indicators strip, chart panel, nations cards): render only what the era data provides; never fabricate figures.

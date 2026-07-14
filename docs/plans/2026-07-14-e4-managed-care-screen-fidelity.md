# Managed Care Era (e4) — Screen Fidelity Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use @superpowers:executing-plans to implement this plan task-by-task. TDD the pure helpers with @superpowers:test-driven-development; visual tasks are accepted via the Preview MCP (screenshots), not unit tests.

**Goal:** Refine all **5 handoff screens** of the Managed Care era (`E_MANAGED_CARE`, the `desktop` / early-90s-OS medium) — Situation Report, Party Selection Wizard, Decision Required, Historical Record, Verdict Dossier — so each matches the design handoff's 90s-desktop-OS look while preserving the game's mechanics and leaving the other five eras byte-for-byte unchanged.

**Architecture:** The 5 screens are **shared React components** (`Dashboard`, `PartyPick`, `PartyVote`, `DilemmaModal`, `ScoreBoard`) rendered once per era and restyled per-era via `eraThemeVars(id)` + `eraMediumClass(id)`, wrapped in `<MediumChrome kind={mediumKind(id)}>` which for `desktop` delegates to `DesktopWindow`. Today `DesktopWindow` is a **single one-size frame** and the handoff's `<fieldset><legend>` visual language does not exist in code. This plan adds **three foundations** — (1) a per-screen-configurable `DesktopWindow` (literal title, menu on/off, title-bar buttons, desktop icon, clock, a modal-over-dimmed-parent mode, and a tab strip), (2) a shared `DesktopFieldset` primitive, (3) desktop-specific copy keys — then, in each screen, adds a `kind === 'desktop'` content branch that renders the handoff structure. **No screen is forked per-era; every change is gated behind `kind === 'desktop'` so the non-desktop path is untouched.** No state-machine changes.

**Tech Stack:** React 18 · TypeScript 5.3 · Tailwind 3.4 · Recharts 2.10 · Vite 5 · package manager **bun** · unit tests via **`bun:test`** · content gates via `bun scripts/verify-*.ts` · visual acceptance via the Claude Preview MCP.

---

## Before you start — read these

- **Handoff spec (ground truth for every screen):** `docs/handoff/cinematic-all-eras/source.decoded.html`, the **e4 Managed Care** section, **lines 1687–1903**. Badge ids `e4-dash` (1687), `e4-party` (1781), `e4-dil` (1803), `e4-rec` (1830), `e4-ver` (1871). Read the exact range for a screen before touching it — `grep -n 'id="e4-dil"'` to re-anchor if line numbers drift.
- **Repo guide:** `patchwork-kingdom/CLAUDE.md` — the **GL-8 rule** (components never import `gameData`; everything through `useGame()`), the state machine, the "Per-Era Visual Mediums" section (this plan lives inside that system), and the i18n rule (all user-facing strings go through `t()` in both `en` and `he`).
- **Prior art (do NOT rebuild):** the full-fidelity plan `docs/plans/2026-07-07-cinematic-all-eras-full-fidelity.md` established the `MediumKind`/`MediumChrome`/semantic-hook system this plan extends.
- **What already exists and is correct (per the e4 audit — do not redo):**
  - `DesktopWindow.tsx` faithfully renders the raised silver window, navy title bar (`#000080→#1084d0`), `_`/`✕` beveled buttons, underlined-mnemonic menu bar, and the taskbar (rainbow Start + clock). Colors/bevels match the handoff (`#c3c3c3`, bevel `#dfdfdf #404040 #404040 #dfdfdf`).
  - `.pk-m-desktop` inner-surface CSS (`src/styles/mediums.css:146-149`) already recolors `pk-surface`→white two-tone bevel, `pk-btn-primary`→silver raised button, `pk-section-head`→navy. **The base skin is done; the gaps are structural** (fieldsets, per-screen chrome variants, layout order, copy), not color.
  - Theme tokens are correct (`eraThemes.ts:122-137`): bg `#0f8a8a`, surface `#c3c3c3`, accent `#000080`, accent2 `#007000`, danger `#c00000`, Tahoma stack.
- **All six screens already** call `useMediumChromeInfo(currentEra.id)` → `{ kind, isFramelessMedium, rootHeightClass, reelHeightClass }` (`src/hooks/useMediumChromeInfo.ts`) and wrap content in `<MediumChrome kind={kind} caption=… title=…>`. This plan threads one more optional prop through that wrapper.

### The five screens → components (mapping)

| Handoff badge | Screen name | Component | Wraps `<MediumChrome>` at |
|---|---|---|---|
| `e4-dash` (1687) | Situation Report | `src/components/Dashboard.tsx` | `Dashboard.tsx:88` |
| `e4-party` (1781) | Party Selection Wizard | `src/components/PartyPick.tsx` | `PartyPick.tsx:86` |
| `e4-dil` (1803) | Decision Required | `src/components/PartyVote.tsx` | `PartyVote.tsx:74` |
| `e4-rec` (1830) | Historical Record | `src/components/DilemmaModal.tsx` (RevealScreen) | `DilemmaModal.tsx:57` |
| `e4-ver` (1871) | Verdict Dossier | `src/components/ScoreBoard.tsx` | `ScoreBoard.tsx:151` |

`PartyDeduction.tsx` has **no handoff badge** (the handoff's 5 screens don't include it). It's still reachable in the desktop flow; Task 16 gives it a *derived* desktop treatment so the flow stays coherent — flagged, not handoff-authored.

---

## Design decisions (resolve at plan-approval; recommended resolution in bold)

These are the judgment calls where the shipped **game mechanic** and the handoff **mockup** diverge. The mockup is a design sketch; it omits real game features. The default posture is **adopt the handoff's visual language, preserve the game's mechanics** (restyle, don't delete).

1. **Desktop-specific copy.** The handoff uses literal desktop verbs ("OK — Lock In", "Save To Record", "Advance To ACA →") and captions ("Decision Required — File #1 (1973)"). These differ from the shared cross-era copy. **Resolution: add new desktop-only i18n keys and render them via `kind === 'desktop' ? t('desktop_…') : t('…')`.** Other eras keep their existing copy.
2. **Staking mechanic (dil screen).** The handoff collapses the 3-card stake panel to a one-line `<select>` "Commit ×1.0". **Resolution: keep all three stake options (hedge/commit/all-in) but render them on desktop as a compact `<select>` that writes the same `stake` value.** No mechanic lost.
3. **Predict-your-party framing (dil screen).** The handoff shows the raw dilemma question with 2 options; the game asks players to *predict what their party advocated*. **Resolution: keep the party-prediction mechanic. Use the dilemma topic as the modal's bold heading (matches the handoff visually) and keep the "◆ {PLAYER}'S TURN / predict your party" sub-framing as the secondary line.**
4. **Features the handoff omits** — player standings, replay-as-another-party, `WorldComparison` bottom row, deduction lines in the reveal. **Resolution: keep them (they are scored mechanics / engagement-layer instruments), but restyle to the desktop medium** (fieldset framing; world comparison → the handoff's right-column "How Other Nations Chose" box + an optional "World" tab on the verdict). Do **not** delete them.
5. **ScoreBoard physical-dossier styling.** `ScoreBoard.tsx` currently applies cream-paper/felt/rotation/tape styling **unconditionally** (designed for the engraving era). The handoff verdict is a **flat grey File-Properties dialog**. **Resolution: gate every rotation/tape/cream flourish behind `!== 'desktop'` (or behind the existing per-era paper palette) so desktop gets flat bevels; verify the engraving ScoreBoard is unchanged.**
6. **Reel bar.** Every screen renders inside `ReelFrame` (the `◈ PATCHWORK KINGDOM — REEL V` bar); the handoff desktop mockups have no reel bar. **Resolution: optional Task 17 hides only the *visible* reel bar for `desktop` while keeping ReelFrame's height/scroll scaffolding.** Flagged as a global-frame change — confirm before doing it.

> If the user wants to descope, the natural cut line is: do **Phase 0 + the chrome-wiring + fieldset + copy step of each screen** (high value, low risk) and defer the **structural content rewrites** (radio-lists, compact modal, tab strip) and the optional reel-bar task.

---

## Invariants (every task must hold these)

- **Other five eras unchanged, byte-for-byte.** Every `DesktopWindow` default change affects only the `desktop` medium; every screen edit is inside a `kind === 'desktop'` branch. **Acceptance for every screen task includes a screenshot of the same screen in the Gilded era (engraving) proving it is pixel-identical to before.**
- **GL-8:** no `gameData` import in components; read everything from `useGame()`. New derived values go in `selectors.ts` first, then `GameContext.tsx`.
- **i18n:** no literal user-facing strings in JSX — add keys to both `en` and `he` in `src/i18n/index.ts` (`TranslationKey` is inferred; the build fails on undefined keys). Keep `dir={rtl|ltr}` wrappers and logical properties (`ms-/me-/ps-/pe-/start-/end-`).
- **Responsive:** fluid-first. The handoff's 1200px canvas is a *reference*, not a fixed width. Every desktop change must reflow with no horizontal overflow/clipping at **375 / 768 / 1280**.
- **Reduced motion:** any new animation gates on `prefers-reduced-motion` (grain/ken-burns already do).
- Metric colors (Federal `#3b82f6`/`#000080`, Labor `#007000`, Private `#c07000`, Debt `#c00000`) and entity-graph `RELATION_COLORS` are **data legends** — never per-medium override them.

## Standard verification gate (used by most tasks)

```bash
bun run build                                              # tsc + vite — the hard gate
bun test                                                   # pure-logic unit tests
bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts   # after ANY src/data or src/engine change
```

## Visual verification setup (reused by every screen task)

The `__pkApply('desktop')` console helper only swaps CSS class+vars — it does **NOT** render the real `DesktopWindow` chrome. To verify chrome/structure you must reach the real Managed Care era:

1. Start the dev server with the dev era switcher enabled:
   ```bash
   VITE_DEV_ERA_SWITCHER=true bun run dev --port 3002
   ```
   (or set it in `.env.local`; the switcher is gated by `DEV_ERA_SWITCHER_ENABLED` in `src/utils/devMode.ts` and rendered by `DevEraSwitcher.tsx`.)
2. `preview_start` `{name: "Vite Dev Server (worktree)"}` (port 3002).
3. Use the floating **Dev era switcher** to jump to **Managed Care** (era index **4**, "REEL V"), then play into the target screen (Situation Report → Party Selection → Decision → Record → Verdict).
4. Screenshot at **mobile 375 / tablet 768 / desktop 1280** (`preview_resize`). Compare against the handoff lines for that screen.
5. Toggle `עב` (Hebrew/RTL) once per screen to confirm logical-property layout.
6. **Regression check:** jump to **Gilded** (index 0) and screenshot the same screen — must be identical to `main`.

---

## Phase 0 — Chrome + primitive foundations

### Task 1: Make `DesktopWindow` per-screen configurable (TDD the descriptor)

**Files:**
- Modify: `src/components/cinematic/mediums/DesktopWindow.tsx`
- Modify: `src/components/cinematic/mediums/MediumChrome.tsx`
- Test: `src/components/cinematic/mediums/DesktopWindow.test.ts` (create)

**Step 1: Write the failing test** for a pure descriptor that resolves per-screen chrome config (defaults match the handoff: menu OFF, both buttons, no desktop icon):

```ts
// DesktopWindow.test.ts
import { describe, expect, test } from 'bun:test'
import { desktopChromeConfig } from './DesktopWindow'

describe('desktopChromeConfig', () => {
  test('defaults: no menu, no desktop icon, both title buttons, not modal', () => {
    const c = desktopChromeConfig({})
    expect(c.showMenu).toBe(false)
    expect(c.desktopIcon).toBe(false)
    expect(c.buttons).toBe('both')
    expect(c.modal).toBe(false)
    expect(c.tabs).toBeUndefined()
  })
  test('dashboard opts into menu + desktop icon', () => {
    const c = desktopChromeConfig({ showMenu: true, desktopIcon: true })
    expect(c.showMenu).toBe(true)
    expect(c.desktopIcon).toBe(true)
  })
  test('literal title overrides the templated caption', () => {
    expect(desktopChromeConfig({ title: 'Decision Required — File #1 (1973)' }).titleText)
      .toBe('Decision Required — File #1 (1973)')
    expect(desktopChromeConfig({ caption: 'Situation Report' }).titleText)
      .toBe('Patchwork Kingdom — Situation Report [Managed Care]')
  })
  test('buttons="close" and "none" resolve to their glyph sets', () => {
    expect(desktopChromeConfig({ buttons: 'close' }).glyphs).toEqual(['✕'])
    expect(desktopChromeConfig({ buttons: 'none' }).glyphs).toEqual([])
    expect(desktopChromeConfig({ buttons: 'both' }).glyphs).toEqual(['_', '✕'])
  })
})
```

**Step 2:** `bun test src/components/cinematic/mediums/DesktopWindow.test.ts` → FAIL (`desktopChromeConfig` not exported).

**Step 3: Implement.** Extend the props and factor the pure descriptor out:

```ts
export type DesktopButtons = 'both' | 'close' | 'none'
export interface DesktopTab { label: string; active?: boolean }
export interface DesktopWindowProps {
  caption?: string          // legacy fallback subtitle (kept for non-desktop callers)
  title?: string            // literal title-bar text; overrides the templated caption
  showMenu?: boolean        // default false — only the dashboard sets true
  menu?: string[]           // menu words when showMenu (defaults to DEFAULT_MENU)
  buttons?: DesktopButtons  // default 'both'
  desktopIcon?: boolean     // default false — only the dashboard sets true
  clock?: string            // default '10:40 AM'
  modal?: boolean           // default false — dim parent + centered modal card (dil)
  tabs?: DesktopTab[]        // optional tab strip under the title bar (ver)
  children: ReactNode
}

export function desktopChromeConfig(p: Omit<DesktopWindowProps, 'children'>) {
  const titleText = p.title
    ? p.title
    : p.caption
      ? `Patchwork Kingdom — ${p.caption} [Managed Care]`
      : 'Patchwork Kingdom [Managed Care]'
  const buttons = p.buttons ?? 'both'
  const glyphs = buttons === 'none' ? [] : buttons === 'close' ? ['✕'] : ['_', '✕']
  return {
    titleText,
    showMenu: p.showMenu ?? false,
    menuWords: p.menu && p.menu.length ? p.menu : DEFAULT_MENU,
    buttons, glyphs,
    desktopIcon: p.desktopIcon ?? false,
    clock: p.clock ?? '10:40 AM',
    modal: p.modal ?? false,
    tabs: p.tabs,
  }
}
```

Then update the component body to consume `desktopChromeConfig(props)`:
- Wrap the desktop-icon block in `{cfg.desktopIcon && (…)}` (keep the `hidden sm:block`).
- Render the menu bar only when `cfg.showMenu`.
- Map `cfg.glyphs` instead of the hard-coded `['_','✕']`.
- Use `cfg.clock` instead of the literal `10:40 AM`.
- Leave `modal`/`tabs` as no-ops for now (Task 2 implements them) — just accept the props.

**Step 4:** Thread the new opts through `MediumChrome`. Add an optional `desktop?: Omit<DesktopWindowProps,'children'|'caption'>` bag on `MediumChrome` and forward it only in the `desktop` branch (other chromes ignore it):

```ts
export function MediumChrome(
  { kind, title, caption, menu, desktop, children }:
  ChromeOpts & { kind: MediumKind; desktop?: Omit<DesktopWindowProps,'children'>; children: ReactNode },
) {
  // …frameless unchanged…
  if (kind === 'desktop') {
    return <DesktopWindow caption={caption} menu={menu} {...desktop}>{children}</DesktopWindow>
  }
  // …newsprint/federal/greenbar unchanged…
}
```

**Step 5:** `bun test …DesktopWindow.test.ts && bun run build` → PASS + clean.

**Regression note:** flipping the menu default to OFF changes only the Managed-Care screens (no other era uses `desktop`). After this task ALL desktop screens temporarily lose the menu bar — that's expected; the Dashboard opts it back in in Task 4.

**Step 6: Commit** `feat(desktop-chrome): per-screen config (title/menu/buttons/icon/clock) via desktopChromeConfig (TDD)`

---

### Task 2: `DesktopWindow` modal + tab-strip render modes

**Files:** Modify `src/components/cinematic/mediums/DesktopWindow.tsx`

**Step 1 — modal mode** (handoff `e4-dil` lines 1806–1808). When `cfg.modal`, render, instead of the single window:
- a **dimmed parent** backdrop: an `opacity:.5` copy of the window shell with a *grey* title bar `linear-gradient(90deg,#7a7a7a,#a9a9a9)` and no content (aria-hidden), positioned like the normal window;
- a **centered modal card** holding `children`: `background:#c3c3c3; border:2px solid; border-color:#dfdfdf #404040 #404040 #dfdfdf; box-shadow:6px 6px 0 rgba(0,0,0,.35)`, a navy title bar with `cfg.titleText` + `cfg.glyphs`, and the content in `padding:18px 22px`. Constrain width fluidly: `max-width: min(760px, calc(100% - 32px))`, centered, top offset clears `CHROME_TOP_CLEARANCE`.
- Keep the taskbar.

**Step 2 — tab strip** (handoff `e4-ver` lines 1876–1877). When `cfg.tabs`, render, directly under the title bar, a row of bevel tabs. Active tab: `border-color:#fff #808080 #c3c3c3 #fff; border-bottom:none; font-weight:700; position:relative; top:1px`. Inactive: `background:#b0b0b0; border-color:#dfdfdf #808080 #808080 #dfdfdf; color:#404040`. The strip is decorative chrome for now (`aria-hidden`) — the active tab's content is `children`. (Optional functional tab-switching is deferred to Task 14's stretch.)

**Step 3: Verify** with a throwaway story or by reaching the dil/ver screens in Task 9/13 — for now just `bun run build` clean and eyeball via a temporary `modal`/`tabs` prop on the dashboard wrapper (revert after). No permanent screen wiring in this task.

**Step 4: Commit** `feat(desktop-chrome): modal-over-dimmed-parent + tab-strip render modes`

---

### Task 3: `DesktopFieldset` shared primitive

**Files:**
- Create: `src/components/cinematic/mediums/DesktopFieldset.tsx`
- Modify: `src/components/cinematic/mediums/index.ts` (re-export) and `src/components/cinematic/index.ts` if screens import from there.

The handoff's entire desktop language is `<fieldset><legend>` panels (System Metrics, Case Docket, Party Positions, …). One primitive, used only inside `kind === 'desktop'` branches:

```tsx
import type { CSSProperties, ReactNode } from 'react'

/** 90s-OS inset fieldset with a bold legend. Desktop medium only.
 *  minInlineSize:0 stops the fieldset from forcing min-content width in flex/grid. */
export function DesktopFieldset(
  { legend, className, style, children }:
  { legend: ReactNode; className?: string; style?: CSSProperties; children: ReactNode },
) {
  return (
    <fieldset
      className={className}
      style={{ border: '1px solid', borderColor: '#808080 #fff #fff #808080',
               padding: '10px 12px', minInlineSize: 0, ...style }}
    >
      <legend style={{ fontWeight: 700, padding: '0 5px' }}>{legend}</legend>
      {children}
    </fieldset>
  )
}
```

For a **danger** fieldset (Structural Debt Applied, handoff 1841) callers pass `style={{ borderColor:'#c00000 #ffaaaa #ffaaaa #c00000', background:'#ffe0e0' }}` and a red legend.

**Verify:** `bun run build` clean. **Commit** `feat(desktop-chrome): DesktopFieldset legend primitive`.

---

## Phase 1 — Situation Report (`e4-dash`, handoff 1687–1778)

### Task 4: Dashboard chrome wiring + header + fieldset framing

**Files:** Modify `src/components/Dashboard.tsx`; add i18n keys in `src/i18n/index.ts`.

**Step 1 — chrome.** At the `<MediumChrome>` wrap (`Dashboard.tsx:88`) pass the desktop opts so the dashboard is the *only* screen with the menu bar + desktop icon:
```tsx
desktop={{ title: t('desktop_dash_title'), showMenu: true, desktopIcon: true, clock: '10:40 AM' }}
```
Add keys: `desktop_dash_title: 'Situation Report'` (en) / `'דוח מצב'` (he).

**Step 2 — header** (handoff 1697). Add a `kind === 'desktop'` header branch: h1 `t('desktop_dash_h1')` = "National Health System"; subtitle `{loc(viewingEra.name)} · {viewingEra.years} · {t('desktop_dash_status', { year })}` where `year` is the era's "status as of" year (use the latest docket/indicator year available in `state`, or the era's mid-year). Move the "N patches on record" chip to a **raised inset bevel** on desktop (`border-color:#808080 #fff #fff #808080; background:#c3c3c3`) instead of the accent-border chip (`Dashboard.tsx:127-145`). Keep the non-desktop header exactly as-is.

**Step 3 — fieldset framing.** Wrap the four dashboard regions in `DesktopFieldset` **only when desktop**, with the handoff legends:
- System Metrics (1698) · National Health Spending (% of GDP) (1707) · Case Docket (1721) · Institutional Ties — Entity Graph (1729) · Structural Metrics — Era Trajectory (1750).
Keep the existing `◈ SectionHeading`/masonry for non-desktop. Add legend copy keys (`desktop_dash_legend_metrics`, `…_spending`, `…_docket`, `…_entity`, `…_trajectory`) in en+he.

**Step 4 — Case Docket indicators line** (handoff 1725, currently omitted per audit). Inside the desktop docket fieldset, append `t('desktop_dash_indicators')` rendered with the era's demographics (`era_dashboard.demographics`) — e.g. "Indicators, 1985: Life exp. 74.7 yrs · NHE $425B · Uninsured 31M". Pull values from `useGame()` derived state; do not import `gameData`.

**Step 5 — verify** (visual setup above): desktop dashboard shows a menu-barred window, a `Case Files` icon, fieldset-framed panels with legends, the h1/subtitle/indicators. Non-desktop dashboards and the **Gilded** dashboard are unchanged. `bun run build && bun scripts/verify-content.ts`.

**Step 6: Commit** `feat(dashboard): desktop menu/icon chrome + fieldset panels + indicators (e4)`

### Task 5: Dashboard — 4-up System Metrics tile row + GDP bar chart

**Files:** Modify `src/components/Dashboard.tsx` (+ possibly a small desktop-only sub-component co-located in the file).

**Step 1 — metric tiles** (handoff 1699–1704). Inside the System Metrics fieldset, when desktop, render a fixed 4-column grid of white-bevel tiles: colored label (FEDERAL AUTHORITY `#000080` / LABOR PROTECTION `#007000` / PRIVATE MARKET `#a06000` / STRUCTURAL DEBT `#c00000`), a 30px value, and a mini progress bar (`height:14px; border:1px solid #808080; background:#fff`, fill in the label color at `value%`). Source the four values from the same derived metrics the current `MetricPanelWithPatches` reads (via `useGame()`), so numbers stay live. Collapse to 2 columns `<sm`. Non-desktop keeps `MetricPanelWithPatches`.

**Step 2 — GDP bar chart** (handoff 1707–1720). Inside the "National Health Spending (% of GDP)" fieldset (desktop only), render an inline SVG bar chart from the era's `CHART_HEALTH_SPEND_GDP` series (already in `e_managed_care.ts`; reach it via the existing chart selector, not a `gameData` import): 4 bars (1973/1980/1985/1993), last bar red, a `13.4%` callout, italic caption `t('desktop_dash_spending_caption')` = "Costs outrun every other nation — the market grows faster than the cure." `viewBox` fluid, `width:100%`. If wiring the real series is heavy, render the existing `StatChartWidget` inside the fieldset as a fallback and note the deviation with `log`.

**Step 3 — verify** at 3 breakpoints + Gilded regression. `bun run build && bun scripts/verify-content.ts`.

**Step 4: Commit** `feat(dashboard): 4-up metric tiles + GDP bar chart in desktop fieldsets (e4)`

### Task 6: Dashboard — entity graph + trajectory framing + layout order

**Files:** Modify `src/components/Dashboard.tsx`, `src/components/widgets/EntityGraphWidget.tsx`, `src/components/widgets/MetricTrajectoryWidget.tsx`.

**Step 1 — layout order** (handoff): on desktop, arrange the panels as the handoff does — metrics row (full width), then a row of [spending chart (flex 1.4) | Case Docket (300px)], then a row of [entity graph | trajectory]. Use `flex flex-wrap gap` that stacks `<lg`. Non-desktop keeps the masonry (`columns-1 sm:columns-2 xl:columns-3`).

**Step 2 — entity graph** (handoff 1729–1749). The handoff shows a **central enacted-outcome hub + 4 satellites** (HMO Act '73 at top-center, Industry/Medical/Labor/Public around it), colored edges, and a legend row (supported/opposed/profited from/enacted). Confirm the current `EntityGraphWidget` pentagon can render this hub-and-spoke for e4 (audit notes it uses a rigid pentagon with a side panel). If it already draws 4 parties + enacted node with `RELATION_COLORS` edges, just add `pk-surface`/fieldset framing + the legend row; **do not** change `RELATION_COLORS`. If it can't, add a desktop legend row beneath it and defer node-topology changes (note via `log`).

**Step 3 — trajectory** (handoff 1750–1771). Frame `MetricTrajectoryWidget` in the "Structural Metrics — Era Trajectory" fieldset on desktop; add the legend row (Federal/Labor/Private/Debt) and italic caption `t('desktop_dash_trajectory_caption')` = "Private market power now leads every metric — labor protection slips back." Keep the 4-series/dashed-debt spec and spoiler-safety.

**Step 4 — verify** + Gilded regression + `bun scripts/verify-entity-graph.ts`.

**Step 5: Commit** `feat(dashboard): desktop panel order + entity/trajectory fieldset framing (e4)`

---

## Phase 2 — Party Selection Wizard (`e4-party`, handoff 1781–1800)

### Task 7: PartyPick chrome + wizard header + radio-list

**Files:** Modify `src/components/PartyPick.tsx`; i18n keys.

**Step 1 — chrome.** At `PartyPick.tsx:86` pass `desktop={{ title: t('desktop_party_title', { year: currentDilemma.year }), showMenu: false, buttons: 'close' }}`. Key: `desktop_party_title: 'Party Selection Wizard — File #{n} ({year})'` (derive `{n}` from the dilemma's index in the era, or drop to `({year})` if the index isn't readily available).

**Step 2 — hero off + wizard header** (handoff 1787). On desktop: drop the 21:9 hero band (`PartyPick.tsx:93-103`); render a 34px navy circle "?" badge + h2 `t('desktop_party_headline')` = "Which interest will you represent?" + subtitle naming the current player (`currentVoter`). Keep the non-desktop hero+headline unchanged.

**Step 3 — radio-list** (handoff 1788–1793). On desktop, replace the 2×2 card grid (`PartyPick.tsx:156-229`) with a single white-bevel box containing 4 stacked rows: radio bullet + emoji + bold name + grey sublabel + position line. The **selected** row gets the navy highlight (`background:#000080; color:#fff; margin:0 -2px`) and a filled radio. Rows are buttons (dispatch the same `SELECT_PARTY_FOR_DILEMMA` payload). Preserve keyboard focus/roving-tabindex a11y. Non-desktop keeps the card grid.

**Step 4 — verify** (Party Selection at 3 breakpoints, RTL, Gilded regression). `bun run build`.

**Step 5: Commit** `feat(party-pick): desktop wizard header + radio-list (e4)`

### Task 8: PartyPick — ℹ info strip + Back/Next footer + pass-scrim

**Files:** Modify `src/components/PartyPick.tsx`; i18n.

**Step 1 — ℹ strip** (handoff 1794). On desktop add the yellow info strip (`background:#ffffe1; border:1px solid #808080`) with `t('desktop_party_info')` = "ℹ Your bloc is locked for this dilemma. Next, you'll predict what it advocated in {year}."

**Step 2 — footer** (handoff 1795). On desktop render two `pk-btn-primary` bevel buttons: "< Back" (`t('desktop_back')`) and "Next > ({party})" (`t('desktop_party_next', { party })`). "Next" dispatches the existing "represent" action; "Back" returns to the prior step if one exists, else disabled. Non-desktop keeps the single "Represent {party} →".

**Step 3 — pass-device scrim.** The pass screen returns *before* `MediumChrome` (`PartyPick.tsx:32-66`) with hard-coded gold styling, so it's off-medium. On desktop, restyle the scrim to a neutral 90s-OS dialog (grey `#c3c3c3` panel, navy title bar, bevel "Continue" button) or at minimum drop the gold film palette. Keep non-desktop scrim as-is.

**Step 4 — verify** + Gilded regression. `bun run build`.

**Step 5: Commit** `feat(party-pick): desktop info strip, Back/Next footer, on-medium pass screen (e4)`

---

## Phase 3 — Decision Required (`e4-dil`, handoff 1803–1827)

### Task 9: PartyVote as a modal + two-column split + radio options

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — modal chrome.** At `PartyVote.tsx:74` pass `desktop={{ title: t('desktop_dil_title', { year: currentDilemma.year }), modal: true, buttons: 'close', showMenu: false }}` so Task 2's modal-over-dimmed-parent renders. Key `desktop_dil_title: 'Decision Required — File #{n} ({year})'`.

**Step 2 — two-column split** (handoff 1810–1820). On desktop, inside the modal, render left (340px, flex-none `<sm` full-width) = the dilemma image (`getDilemmaImagePath`) in a plain bevel frame + italic caption `t('desktop_dil_caption')`; right (flex 1) = the question + options + stake. Drop the full-width `DilemmaHero` (`PartyVote.tsx:80-86`) on desktop. Add the navy "?" badge + bold heading = `loc(currentDilemma.topic)` (per Design Decision 3). Keep the party-prediction sub-line ("◆ {PLAYER}'S TURN") as the secondary framing.

**Step 3 — radio options** (handoff 1815–1818). On desktop, render the two vote options as a white-bevel box with 2 stacked radio labels (bold title + grey description), selected one gets the filled radio. Same `CAST_PARTY_VOTE`/selection wiring as the current A/B cards (`PartyVote.tsx:133-187`). Non-desktop keeps the cards.

**Step 4 — verify** (Decision screen; confirm the dimmed parent + drop-shadow modal reads correctly; 3 breakpoints + RTL + Gilded regression). `bun run build`.

**Step 5: Commit** `feat(party-vote): desktop modal + two-column split + radio options (e4)`

### Task 10: PartyVote — compact stake `<select>` + Cancel / OK—Lock In

**Files:** Modify `src/components/PartyVote.tsx`; i18n.

**Step 1 — compact stake** (handoff 1819, Design Decision 2). On desktop, replace the 3-card stake panel (`PartyVote.tsx:189-266`) with an inline row: `Stake:` label + a bevel `<select>` whose options are the same three stakes (Hedge ×0.5 / Commit ×1.0 / All-In ×1.75) writing the same `stake` value + a "◆ {PLAYER}'S TURN" chip. Preserve default = Commit. **No stake option removed.** Non-desktop keeps the 3-card panel.

**Step 2 — footer** (handoff 1822). On desktop render "Cancel" (`t('desktop_cancel')`, returns/aborts per existing skip semantics if `defaultPlayerCount >= 2`, else disabled) + "OK — Lock In" (`t('desktop_lock_in')`, dispatches the existing cast). Non-desktop keeps optional Skip + "Cast This Prediction".

**Step 3 — verify** + Gilded regression. Confirm all three stakes still score correctly (`bun test` covers `scorePartyVote`; do a manual all-in + hedge cast in the preview).

**Step 4: Commit** `feat(party-vote): compact desktop stake select + Cancel/OK-Lock-In (e4)`

---

## Phase 4 — Historical Record (`e4-rec`, handoff 1830–1868)

### Task 11: RevealScreen desktop two-column record + flat hero + debt fieldset

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — chrome.** At `DilemmaModal.tsx:57` pass `desktop={{ title: t('desktop_rec_title', { year: currentDilemma.year }), buttons: 'none', showMenu: false }}` (handoff 1834 shows no title-bar button).

**Step 2 — two-column layout** (handoff 1836–1862). On desktop, replace the vertical `max-w-4xl` stack with a two-column split: left (flex 1.5) = flat 180px bevel hero (drop the Ken-Burns seal overlay `DilemmaModal.tsx:64-130` on desktop) + headline + finding prose in a white-bevel box + red debt fieldset; right (330px) = Party Positions fieldset + Player Judgments fieldset + "Save To Record" button. Stack `<lg`.

**Step 3 — headline + debt fieldset** (handoff 1839, 1841). Headline on desktop = `t('desktop_rec_headline')` (a bespoke record line, e.g. "The Market Won. Care Became A Margin.") rather than the raw winning-option title. Wrap the structural-debt block in a **danger** `DesktopFieldset` with legend `⚠ {t('desktop_rec_debt')} · {signedTotal}` where `signedTotal` is the summed metric delta (e.g. −12). Keep the ▲/▼ metric rows.

**Step 4 — verify** (Record screen; 3 breakpoints; RTL; Gilded regression). `bun run build && bun scripts/verify-content.ts`.

**Step 5: Commit** `feat(reveal): desktop two-column record + flat hero + debt fieldset (e4)`

### Task 12: RevealScreen — Party Positions / Player Judgments fieldsets + Save To Record

**Files:** Modify `src/components/DilemmaModal.tsx`; i18n.

**Step 1 — Party Positions** (handoff 1846–1853). On desktop, render the positions as a right-column `DesktopFieldset` "Party Positions" list; the **enacted** party row gets the navy highlight (`#000080`, white text) — not the emerald "✓ WON" card grid (`DilemmaModal.tsx:207-277`). Non-desktop keeps the grid.

**Step 2 — Player Judgments** (handoff 1854–1860). On desktop, render players as a `DesktopFieldset` "Player Judgments" list (color dot + name + ✓/✗ and points). Keep the underlying results (stake/deduction data stays available; on desktop show the compact ✓ +16 / ✗ −12 form). Non-desktop keeps "How players did".

**Step 3 — extras + button.** On desktop, move `WorldComparison` (`DilemmaModal.tsx:393-396`) and the replay-as-another-party block (`398-432`) *below* the two-column record (they have no `e4-rec` analog but are real mechanics — Design Decision 4) or collapse them behind a small toggle; do not delete. Primary advance button on desktop = "Save To Record" (`t('desktop_rec_save')`) styled as `pk-btn-primary`.

**Step 4 — verify** + Gilded regression. `bun run build`.

**Step 5: Commit** `feat(reveal): desktop Party Positions + Player Judgments fieldsets + Save To Record (e4)`

---

## Phase 5 — Verdict Dossier (`e4-ver`, handoff 1871–1902)

### Task 13: ScoreBoard flat File-Properties skin (gate off physical-dossier styling)

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — chrome + tabs.** At `ScoreBoard.tsx:151` pass `desktop={{ title: t('desktop_ver_title', { id: fileId }), buttons: 'close', showMenu: false, tabs: [{label:t('desktop_ver_tab_verdict'),active:true},{label:t('desktop_ver_tab_world')},{label:t('desktop_ver_tab_ledger')}] }}` (handoff 1875–1877). `fileId` e.g. "#1973-H".

**Step 2 — gate off physical styling** (Design Decision 5). On desktop, disable the rotations/tape/cream `paperFor()`/`sheetBase` treatment (`ScoreBoard.tsx:116-121,141-149,186-343`) — render flat grey `#c3c3c3` bevel panels instead (reuse `DesktopFieldset`/white bevels). The engraving/other-era paper look must be **unchanged** — gate every flourish behind `kind !== 'desktop'` (or behind the existing per-era palette selector). This is the biggest regression-risk task: screenshot the **Gilded** ScoreBoard before and after and confirm identical.

**Step 3 — header** (handoff 1879). On desktop the subtitle = the dilemma question `loc(currentDilemma.topic)`; the classification badge = a red-bordered box "STRUCTURAL · PERMANENT" (`t('desktop_ver_class')`) using `·` not `—`.

**Step 4 — verify** + Gilded regression (mandatory). `bun run build`.

**Step 5: Commit** `feat(scoreboard): desktop flat File-Properties skin + tab strip + header (e4)`

### Task 14: ScoreBoard — positions table, inline [ENACTED], ledger box, "How Other Nations Chose", Advance button

**Files:** Modify `src/components/ScoreBoard.tsx`; i18n.

**Step 1 — positions table** (handoff 1882–1888). On desktop render "Positions Entered Into The Record" as a bevel box; the enacted row uses the `#ffe8cc` background with inline red `[ENACTED]` text — replace the rotated `EnactedStamp` (`ScoreBoard.tsx:70-90`) on desktop. Below it, a "Finding" block = `loc(historical_truth_node.narrative_reveal)`.

**Step 2 — ledger box** (handoff 1894). On desktop render a flat red box `#ffe0e0`/`#c00000` "Ledger — Debt Incurred" with the +/− metric deltas (drop the rotated cream sheet on desktop).

**Step 3 — How Other Nations Chose** (handoff 1895). On desktop render the right-column box "HOW OTHER NATIONS CHOSE" with the single Netherlands line from `world_comparison` (the ERISA/HMO dilemma supplies it). If `world_comparison` is absent for a given dilemma, hide the box (don't fabricate). Player **Standings** (`ScoreBoard.tsx:345-386`) has no handoff analog — keep it but place it after the properties panel on desktop (Design Decision 4).

**Step 4 — Advance button** (handoff 1898). On desktop the primary button = "Advance To {nextEraName} →" (`t('desktop_ver_advance', { era })`); on the last era, fall back to the existing end-of-game label. Wire to the existing `next_era` dispatch.

**Step 5 — (stretch, optional) functional tabs.** Make the Verdict/World/Ledger tab strip actually switch which section is visible (verdict panel / world-comparison / ledger). If skipped, the strip stays decorative with Verdict active — `log` the deferral.

**Step 6 — verify** + Gilded regression + `bun scripts/verify-content.ts`.

**Step 7: Commit** `feat(scoreboard): desktop positions table, inline ENACTED, ledger, nations box, Advance (e4)`

---

## Phase 6 — Coherence, acceptance, docs

### Task 15: i18n sweep (Hebrew parity)

**Files:** Modify `src/i18n/index.ts`.
Ensure every `desktop_*` key added in Phases 1–5 has a Hebrew (`he`) counterpart with correct RTL-friendly phrasing (the `art-director`/`localization-lead` skills can advise). `bun run build` fails on any missing key — use that as the gate. Screenshot one desktop screen with `עב` toggled. **Commit** `i18n(e4): Hebrew strings for desktop screens`.

### Task 16: PartyDeduction derived desktop treatment (no handoff badge)

**Files:** Modify `src/components/PartyDeduction.tsx`.
No handoff reference exists (Design Decision / mapping note). Give it a *derived* desktop look consistent with the others: `desktop={{ title: t('desktop_deduction_title', { year }), showMenu: false, buttons: 'close' }}`, wrap the challenge in a `DesktopFieldset` "Deduction", and use `pk-btn-primary` bevel buttons. Keep all deduction scoring/`is_correct_if_patch_present` logic intact. Verify + Gilded regression. **Commit** `feat(party-deduction): derived desktop treatment (e4, no handoff badge)`.

### Task 17 (OPTIONAL — confirm first): hide the reel bar on desktop

**Files:** Modify `src/components/cinematic/ReelFrame.tsx` (+ the screens' `<ReelFrame>` props).
The handoff desktop has no reel bar (Design Decision 6). Add a `hideBar?: boolean` (or `bare`) prop to `ReelFrame` that renders the layout/scroll scaffolding but not the visible `◈ … REEL V` bar; pass it when `kind === 'desktop'`. Keep `CHROME_TOP_CLEARANCE` correct (if the bar is hidden, the desktop window can start higher). **This changes the global frame — get explicit sign-off before doing it.** Verify all desktop screens + every non-desktop era's reel bar unchanged. **Commit** `feat(cinematic): optional bare reel frame for desktop medium (e4)`.

### Task 18: Full-flow acceptance + docs

**Step 1 — real playthrough.** With the dev switcher, play Managed Care start→finish: Situation Report → Party Selection → Decision → Record → Verdict, screenshotting each at **375/768/1280** and once in RTL. Confirm: 150ms phase fades intact; `prefers-reduced-motion` disables grain/ken-burns; Case Board dock still opens; no console errors; **no horizontal overflow at any breakpoint**.
**Step 2 — regression sweep.** Play one full non-desktop era (Gilded) and screenshot the same five screens — confirm identical to `main`.
**Step 3 — gate:**
```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```
**Step 4 — docs.** Update `patchwork-kingdom/CLAUDE.md` "Per-Era Visual Mediums" section: note that `DesktopWindow` is per-screen-configurable via the `desktop={{…}}` opts bag on `MediumChrome`, and that `DesktopFieldset` is the desktop panel primitive. **Commit** `docs: document per-screen desktop chrome config + DesktopFieldset` and `fix(e4): full-flow acceptance polish`.

---

## Definition of done

- All 5 Managed Care screens visibly match the handoff (`e4-dash/party/dil/rec/ver`, lines 1687–1903) on **desktop 1280**, and reflow with no overflow/clipping at **tablet 768** and **phone 375**; RTL (`עב`) lays out correctly.
- The desktop chrome varies per screen: menu bar + desktop icon on the dashboard only; menu-less wizard (party); modal-over-dimmed-parent (dil); no title button (rec); tab strip (ver). Fieldset-with-legend panels throughout.
- **The other five eras are byte-for-byte unchanged** (Gilded regression screenshots for every screen match `main`).
- All game mechanics preserved: three stakes still selectable and scored; party-prediction + deduction intact; player standings, world comparison, and replay retained (restyled, not deleted).
- `bun run build`, `bun test`, `bun scripts/verify-content.ts`, `bun scripts/verify-entity-graph.ts` all pass. GL-8 intact (no `gameData` in components). No new state-machine phases. All copy via `t()` in en+he. Reduced-motion intact. No console errors.

## Risk notes / YAGNI guards

- **Do not fork the screens per-era.** Every change is a `kind === 'desktop'` branch inside the shared component; the non-desktop path is untouched. Forking violates DRY and the established medium system.
- **The menu-default flip (Task 1) briefly hides the menu on all desktop screens** until Task 4 re-enables it on the dashboard — expected; don't "fix" it elsewhere.
- **ScoreBoard (Task 13) is the highest regression risk** because its physical-dossier styling is currently unconditional and shared with the engraving era — gate every flourish and screenshot Gilded before/after.
- **The handoff is a mockup, not a mechanic spec.** Where it omits a real feature (standings, replay, world comparison, the deduction screen, the full stake panel), keep the feature and restyle it — see Design Decisions 2–5. Do not delete scored mechanics to match a sketch.
- **`__pkApply('desktop')` cannot verify chrome** (it only swaps CSS class+vars) — always reach the real era via the dev switcher for chrome/structure acceptance.

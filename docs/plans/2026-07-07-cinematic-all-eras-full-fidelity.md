# Cinematic Screens (All Eras) — Full-Fidelity, Responsive Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Bring every era's screens up to the `Patchwork Kingdom - Cinematic Screens (All Eras)` handoff by adding the bespoke *per-medium chrome* (newspaper masthead, stamped federal folder, green-bar mainframe shell, 90s desktop-OS window + taskbar, film-plate sprockets, modern card shell) on top of the already-shipped per-era colour/font/texture layer — so each of the ~30 era×screen instances reads as an artifact of its own time, **and is fully responsive** (the handoff's 1200px canvas is a reference width, not a fixed layout).

**Architecture:** The screens are **shared React components** rendered once per era and restyled per era via CSS custom properties (`eraThemeVars(id)`) + a texture class (`eraMediumClass(id)`). We keep that DRY spine and add one new composition layer: a `MediumKind` discriminator drives a `<MediumChrome>` wrapper that supplies each era's distinctive *outer frame*, plus a small set of **semantic inner-surface classes** (`pk-surface`, `pk-section-head`, `pk-btn-primary`, `pk-rule`, `pk-figure`) that the medium CSS restyles (bevels, double rules, ASCII bars, rounded cards). Screen *content* stays shared; only the frame and surface treatment vary by medium. Every frame is authored fluid-first (Tailwind responsive prefixes, logical properties, `flex-wrap`, `grid` `minmax`, `clamp`) so it collapses gracefully to tablet and phone. No state-machine changes.

**Tech Stack:** React 18 · TypeScript 5.3 · Tailwind 3.4 · Recharts 2.10 · Vite 5 · package manager **bun** · tests via **`bun:test`** (Bun built-in) · content gates via `bun scripts/verify-*.ts` · visual acceptance via the Claude Preview MCP.

---

## Before you start — read these

- **Handoff spec (THE ground truth for every screen):** `~/Downloads/Patchwork Kingdom - Cinematic Screens (All Eras).html`. This is a *self-contained bundled page* — the actual design is embedded in a `<script type="__bundler/template">` tag (URL/entity-escaped) and its images are base64 resources. You cannot read it directly; **Task 1 decodes it** into a readable `docs/handoff/cinematic-all-eras/source.decoded.html` and that decoded file is what every later task cites. Ignore the `<x-dc>`/`<helmet>`/bundler scaffolding — read the inline markup + styles as the spec. **Do not** port any bundler/`support.js`/`<x-dc>` wrapper into the app build.
  - This supersedes the older `design_handoff_cinematic_screens_v2/*.dc.html`. The screen set and mediums are identical; if the two ever disagree, **this `.html` wins**.
- **Repo guide:** `patchwork-kingdom/CLAUDE.md` — the **GL-8 rule** (components never import `gameData`; everything through `useGame()`), the state machine, and the "Adding a New Era" verifier checklist.
- **What already exists (do NOT rebuild):**
  - Cinematic primitives: `src/components/cinematic/{FilmGrain,ReelFrame,DilemmaHero,index}.tsx`.
  - Per-era theme data: `src/data/eraThemes.ts` — `ERA_THEMES`, `eraThemeVars(id)`, `eraMediumClass(id)`, and the `mediumClass` field (values `pk-m-engraving|newsprint|federal|greenbar|desktop|modern`).
  - Per-era texture CSS: `src/styles/mediums.css` (imported at the top of `src/index.css`) — the background texture layer for all six mediums, already wired onto the six themed screen roots.
  - Widgets: `src/components/widgets/{EntityGraphWidget,MetricTrajectoryWidget,...}.tsx`; selectors `selectOrgEntityGraph`, `RELATION_COLORS`, `selectMetricTrajectory` in `src/engine/selectors.ts`.
  - Case Board overlay: `src/components/CaseBoard.tsx` (cork-board + red string from `PATCH_DEPENDENCIES`). Per the handoff §2 this board is **identical in every era** — it is *not* a per-medium screen.
  - Start/title screen: `src/components/PlayerSetup.tsx` — intentionally locked to the Gilded steel-engraving look ("REEL I · THE GILDED AGE AWAITS"); it does **not** switch medium.
- **The six themed screens** (each has a root `<div>` carrying `eraThemeVars(currentEra.id | viewingEra.id)` + `eraMediumClass(...)`):
  `Dashboard.tsx`, `PartyPick.tsx`, `PartyVote.tsx`, `PartyDeduction.tsx`, `DilemmaModal.tsx`, `ScoreBoard.tsx`.

### Handoff line map (badge id → line in the **decoded** `docs/handoff/cinematic-all-eras/source.decoded.html` after Task 1)

Badge ids are the stable anchor — always `grep -n 'id="e4-dash"'` rather than trusting a number, but this map orients you:

| Era | dash | party | dil | rec | ver |
|---|---|---|---|---|---|
| e0 Gilded | 744 | 850 | 874 | 910 | 946 |
| e1 Progressive | 997 | 1096 | 1112 | 1141 | 1175 |
| e2 New Deal | 1224 | 1325 | 1341 | 1367 | 1399 |
| e3 Great Society | 1449 | 1543 | 1565 | 1594 | 1632 |
| e4 Managed Care | 1687 | 1781 | 1803 | 1830 | 1871 |
| e5 ACA | 1922 | 2003 | 2022 | 2042 | 2072 |

`#start` = line 536, `#board` = line 607 (decoded file is ~2111 lines). Read the relevant range before styling a screen.

### Responsiveness (non-negotiable — applies to every visual task)

The handoff renders on a **fixed 1200px canvas** (the Case Board is 2440px). That is a **reference width, not a layout contract**. Every screen, frame, and chrome element you build must be **fluid-first** and match the existing app's responsive conventions:

- Treat 1200px as the desktop reference; scale down cleanly to **tablet (768)** and **phone (375)**. Never hard-code `width:1200px` / fixed pixel screen widths — use `max-width`, `%`, `flex-wrap`, `grid` `repeat(auto-fit, minmax(...))`, and `clamp()` for fluid type/spacing.
- Use **logical properties** (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`) and keep the `dir={rtl|ltr}` wrappers — RTL (`עב`) must still lay out correctly at every breakpoint.
- Multi-column handoff layouts **stack** on narrow widths (Tailwind `sm:`/`lg:`/`xl:` prefixes, matching how `Dashboard` already does `columns-1 sm:columns-2 xl:columns-3`).
- Medium chrome must degrade sensibly (see per-task notes): the desktop-OS window drops its icon column and title-bar caption truncates on phones; the newspaper masthead single-columns; the Case Board stays horizontally scrollable with a visible scroll affordance and momentum/touch scrolling.
- **Respect `prefers-reduced-motion`** (grain/ken-burns already gate on it — keep any new animation gated too).

**Every screen/chrome task's visual acceptance runs at all three breakpoints** via `preview_resize` (`preset: 'mobile'` 375×812, `'tablet'` 768×1024, `'desktop'` 1280×800) — a task is not done until it reads correctly and has no overflow/clipping at each.

### Standard verification gate (used by nearly every task)

```bash
# type-check + production build (the hard gate — must pass)
bun run build
# content integrity (run after ANY change under src/data or src/engine)
bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
# pure-logic unit tests
bun test
```

Visual acceptance uses the Preview MCP: start the dev server (`.claude/launch.json` → "Vite Dev Server (worktree)", port 3002), drive to the target screen, and screenshot **at all three breakpoints** (`preview_resize` mobile 375 / tablet 768 / desktop 1280). Because screens are re-themable by swapping the root's `pk-m-*` class + `--pk-*` vars, you can preview any era's chrome from the first reachable dashboard using the `window.__pkApply(name)` helper documented in **Task 3** — you do not have to play through six eras for every check. A visual task is done only when it matches the handoff on desktop **and** reflows without overflow/clipping on tablet and phone.

---

## Phase 0 — Foundations: medium discriminator + verification helper

### Task 1: Decode + vendor the handoff into the repo (durable readable reference)

The ground-truth `.html` is a bundled page (design embedded in a `<script type="__bundler/template">`, JSON/entity-escaped). Decode it to readable HTML and vendor that — docs only, never imported into the app build.

**Files:**
- Create: `scripts/decode-handoff.mjs`
- Create: `docs/handoff/cinematic-all-eras/source.decoded.html`
- Create: `docs/handoff/cinematic-all-eras/NOTES.md`

**Step 1:** Write `scripts/decode-handoff.mjs` (extract the template script, unescape, drop the `<script src=...>` bundler ref):

```js
import { readFileSync, writeFileSync } from 'fs'
const SRC = process.env.HOME + '/Downloads/Patchwork Kingdom - Cinematic Screens (All Eras).html'
const html = readFileSync(SRC, 'utf8')
const m = html.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/)
if (!m) throw new Error('template script not found')
let tpl = m[1].trim()
if (tpl.startsWith('"')) tpl = JSON.parse(tpl)            // it is a JSON-quoted string
tpl = tpl.replace(/<script src="[0-9a-f-]+"><\/script>/g, '<!-- bundler runtime omitted -->')
writeFileSync('docs/handoff/cinematic-all-eras/source.decoded.html', tpl)
console.log('wrote', tpl.length, 'chars')
```

**Step 2:** Run it:

```bash
mkdir -p docs/handoff/cinematic-all-eras
bun scripts/decode-handoff.mjs
# Expected: "wrote ~328540 chars"
```

**Step 3:** Verify the decoded file is readable and the line map matches:

```bash
grep -n 'id="e4-dash"' docs/handoff/cinematic-all-eras/source.decoded.html   # ~1687
grep -c 'id="e' docs/handoff/cinematic-all-eras/source.decoded.html          # 36+ (all screens present)
```

Write `docs/handoff/cinematic-all-eras/NOTES.md` with: the badge-id line map table above; "Ground truth = `~/Downloads/Patchwork Kingdom - Cinematic Screens (All Eras).html`; this file is its decoded template, docs-only, regenerate with `bun scripts/decode-handoff.mjs`."; and "1200px canvas is a REFERENCE width — all implementation must be responsive (see plan)."

**Step 4: Commit**

```bash
git add scripts/decode-handoff.mjs docs/handoff/cinematic-all-eras
git commit -m "docs: decode + vendor cinematic (all eras) handoff as readable reference"
```

---

### Task 2: `MediumKind` discriminator (TDD)

A typed enum lets chrome components `switch` exhaustively instead of string-matching `mediumClass`.

**Files:**
- Modify: `src/data/eraThemes.ts`
- Test: `src/data/eraThemes.test.ts` (create)

**Step 1: Write the failing test**

```ts
// src/data/eraThemes.test.ts
import { describe, expect, test } from 'bun:test'
import { mediumKind, ERA_THEMES } from './eraThemes'

describe('mediumKind', () => {
  test('maps each era id to its medium kind', () => {
    expect(mediumKind('E_GILDED')).toBe('engraving')
    expect(mediumKind('E_PROGRESSIVE')).toBe('newsprint')
    expect(mediumKind('E_NEW_DEAL')).toBe('federal')
    expect(mediumKind('E_GREAT_SOCIETY')).toBe('greenbar')
    expect(mediumKind('E_MANAGED_CARE')).toBe('desktop')
    expect(mediumKind('E_ACA_ERA')).toBe('modern')
  })

  test('falls back to engraving for unknown ids', () => {
    expect(mediumKind('NOPE')).toBe('engraving')
  })

  test('every theme declares a kind that matches its mediumClass', () => {
    for (const t of Object.values(ERA_THEMES)) {
      expect(t.mediumClass).toBe(`pk-m-${t.kind}`)
    }
  })
})
```

**Step 2: Run it, expect fail**

Run: `bun test src/data/eraThemes.test.ts`
Expected: FAIL — `mediumKind` / `kind` not exported.

**Step 3: Implement**

In `src/data/eraThemes.ts`: add the type + a `kind` field to `EraTheme` and to each of the six themes, then export the selector.

```ts
export type MediumKind =
  | 'engraving' | 'newsprint' | 'federal' | 'greenbar' | 'desktop' | 'modern'

// add to the EraTheme interface:
//   /** Discriminated medium, drives <MediumChrome>. Always `pk-m-${kind}`. */
//   kind: MediumKind

// add `kind:` to each theme (values, in ERA_THEMES order):
//   E_GILDED -> 'engraving'   E_PROGRESSIVE -> 'newsprint'
//   E_NEW_DEAL -> 'federal'   E_GREAT_SOCIETY -> 'greenbar'
//   E_MANAGED_CARE -> 'desktop'  E_ACA_ERA -> 'modern'

export function mediumKind(eraId: string): MediumKind {
  return (ERA_THEMES[eraId as EraId] ?? ERA_THEMES.E_GILDED).kind
}
```

Keep `mediumClass` as-is (still `pk-m-${kind}`); `eraMediumClass()` is unchanged.

**Step 4: Run tests + build**

Run: `bun test src/data/eraThemes.test.ts && bun run build`
Expected: PASS + clean build.

**Step 5: Commit**

```bash
git add src/data/eraThemes.ts src/data/eraThemes.test.ts
git commit -m "feat(theme): add MediumKind discriminator + mediumKind(id) selector"
```

---

### Task 3: Persist the `__pkApply` preview helper as a dev utility

So reviewers can preview any medium from any reachable screen (no six-era playthrough).

**Files:**
- Create: `docs/handoff/cinematic-all-eras/preview-apply.js`

**Step 1:** Save the era-reskin snippet (used in the prior session) so it is reproducible. It defines `window.__pkThemes` (the six `{cls,bg,surface,ink,accent,accent2,danger,body,disp,r}` records, values copied verbatim from `ERA_THEMES`) and `window.__pkApply(name)` which swaps the `pk-m-*` class + all `--pk-*` vars on `document.querySelector('[class*="pk-m-"]')`. (Full snippet: copy from this plan's companion or re-derive from `ERA_THEMES`.)

**Step 2:** Add a one-line pointer in `docs/handoff/cinematic-all-eras/NOTES.md`: "Paste `preview-apply.js` into the Preview console, then call `__pkApply('desktop')` etc. to preview any medium's chrome without playing through. Re-run at each `preview_resize` breakpoint."

**Step 3: Commit**

```bash
git add docs/handoff/cinematic-all-eras/preview-apply.js docs/handoff/cinematic-all-eras/NOTES.md
git commit -m "docs: add preview reskin helper for medium QA"
```

---

## Phase 1 — Semantic inner-surface hooks (additive, zero visual change)

Give the shared screens stable class hooks so medium CSS can restyle *inner* surfaces (bevels, rules, figures) without re-touching markup later. **Additive only** — keep all existing inline `var(--pk-*)` styles; add classes alongside. Medium CSS only activates under a `.pk-m-*` ancestor, so with no medium rules yet the look is byte-for-byte unchanged.

**Semantic vocabulary (final — do not invent more):**

| class | goes on | today's look (unchanged) |
|---|---|---|
| `pk-surface` | every card/panel using `background: var(--pk-surface)` | flat surface |
| `pk-section-head` | the `◈ SECTION` headers (`SectionHeading`, eyebrows) | tracked uppercase accent |
| `pk-btn-primary` | primary CTA buttons | accent bg / bg-colored text |
| `pk-rule` | horizontal divider rules | 1px accent/ink line |
| `pk-figure` | big metric numbers (`/100`) | Playfair number |

### Task 4: Add semantic classes to `Dashboard.tsx`

**Files:** Modify `src/components/Dashboard.tsx`

**Step 1:** Add `className="pk-surface"` to the docket file cards (the `<div>` with `background: 'var(--pk-surface)'`, ~line 180) and to `MetricPanelWithPatches` card roots (in `src/components/widgets/MetricPanelWithPatches.tsx` and `WidgetCard.tsx`). Add `className="pk-section-head ..."` to `SectionHeading` (line 13) and the eyebrow. Add `pk-btn-primary` to the CTA buttons using `primaryBtnStyle`. Add `pk-figure` to the big metric numbers inside `MetricPanelWidget.tsx`.

**Step 2: Build + visual no-change check**

Run: `bun run build`, then preview the Gilded dashboard and screenshot.
Expected: **identical** to current Gilded dashboard (no medium CSS exists yet).

**Step 3: Commit**

```bash
git add src/components/Dashboard.tsx src/components/widgets/*.tsx
git commit -m "refactor(dashboard): add semantic medium hooks (no visual change)"
```

### Task 5: Add semantic classes to `PartyPick.tsx`
### Task 6: Add semantic classes to `PartyVote.tsx` + `PartyDeduction.tsx`
### Task 7: Add semantic classes to `DilemmaModal.tsx`
### Task 8: Add semantic classes to `ScoreBoard.tsx`

Each of Tasks 5–8 follows the **same three steps** as Task 4, scoped to that file: put `pk-surface` on option/party/position/sheet cards, `pk-section-head` on section labels, `pk-btn-primary` on the primary CTA(s), `pk-rule` on divider lines, `pk-figure` on any large numerals. **Gate for each:** `bun run build` passes AND a Gilded-era screenshot of that screen is visually identical to before. Commit per file:

```bash
git commit -m "refactor(<screen>): add semantic medium hooks (no visual change)"
```

> After Phase 1, run the full gate (`bun run build && bun test`) once and screenshot all six themed screens in Gilded to confirm zero regression before any chrome is added.

---

## Phase 2 — The `<MediumChrome>` composition layer

One wrapper that supplies each era's distinctive *outer frame*, chosen by `MediumKind`. Screens opt in by wrapping their inner content. The wrapper renders its `children` for every medium; only `desktop`, `newsprint`, `federal`, and `greenbar` add framing elements. `engraving` and `modern` render children in a light shell (film sprockets / rounded padding).

### Task 9: `MediumChrome` skeleton + `engraving`/`modern` (TDD the switch, verify visually)

**Files:**
- Create: `src/components/cinematic/mediums/MediumChrome.tsx`
- Create: `src/components/cinematic/mediums/index.ts`
- Test: `src/components/cinematic/mediums/MediumChrome.test.tsx`
- Modify: `src/components/cinematic/index.ts` (re-export)

**Step 1: Write the failing test** (render-smoke via bun:test + happy-dom is heavy; instead unit-test the pure `chromeParts(kind)` helper the component uses):

```tsx
// MediumChrome.test.tsx
import { describe, expect, test } from 'bun:test'
import { chromeParts } from './MediumChrome'

describe('chromeParts', () => {
  test('desktop declares a titlebar + taskbar', () => {
    const p = chromeParts('desktop', { title: 'Situation Report' })
    expect(p.hasTitlebar).toBe(true)
    expect(p.hasTaskbar).toBe(true)
  })
  test('newsprint declares a masthead, no taskbar', () => {
    const p = chromeParts('newsprint', { title: 'The Muckraker' })
    expect(p.hasMasthead).toBe(true)
    expect(p.hasTaskbar).toBe(false)
  })
  test('engraving/modern are frameless shells', () => {
    expect(chromeParts('engraving', {}).frameless).toBe(true)
    expect(chromeParts('modern', {}).frameless).toBe(true)
  })
})
```

**Step 2:** Run `bun test src/components/cinematic/mediums/MediumChrome.test.tsx` → FAIL (module missing).

**Step 3: Implement** `chromeParts(kind, opts)` (pure descriptor) + the `MediumChrome` component that consumes it:

```tsx
import type { ReactNode } from 'react'
import type { MediumKind } from '../../../data/eraThemes'

export interface ChromeOpts { title?: string; caption?: string; menu?: string[] }
export interface ChromeParts {
  frameless: boolean; hasTitlebar: boolean; hasMenubar: boolean
  hasMasthead: boolean; hasFolderTab: boolean; hasSprockets: boolean; hasTaskbar: boolean
}
export function chromeParts(kind: MediumKind, _o: ChromeOpts): ChromeParts {
  const base = { frameless:false, hasTitlebar:false, hasMenubar:false,
    hasMasthead:false, hasFolderTab:false, hasSprockets:false, hasTaskbar:false }
  switch (kind) {
    case 'desktop':   return { ...base, hasTitlebar:true, hasMenubar:true, hasTaskbar:true }
    case 'newsprint': return { ...base, hasMasthead:true }
    case 'federal':   return { ...base, hasFolderTab:true }
    case 'greenbar':  return { ...base, hasSprockets:true }
    case 'engraving':
    case 'modern':    return { ...base, frameless:true }
  }
}

export function MediumChrome(
  { kind, title, caption, menu, children }:
  ChromeOpts & { kind: MediumKind; children: ReactNode },
) {
  const p = chromeParts(kind, { title, caption, menu })
  if (p.frameless) return <>{children}</>          // engraving / modern: no extra frame
  // desktop/newsprint/federal/greenbar delegate to their sub-chrome (Tasks 10–13),
  // each of which wraps {children}. Start as a pass-through; fill in per task.
  return <>{children}</>
}
```

**Step 4:** Run `bun test ...MediumChrome.test.tsx && bun run build` → PASS + clean.

**Step 5: Commit**

```bash
git add src/components/cinematic/mediums src/components/cinematic/index.ts
git commit -m "feat(chrome): MediumChrome skeleton + chromeParts descriptor (TDD)"
```

### Task 10: `DesktopWindow` chrome (Managed Care) — the hardest, do it first

**Files:**
- Create: `src/components/cinematic/mediums/DesktopWindow.tsx`
- Modify: `MediumChrome.tsx` (delegate `desktop` → `DesktopWindow`)

Reference handoff **lines 1201–1292** (`#e4-dash`). Reproduce, as real markup:

- teal desktop already comes from `.pk-m-desktop` bg; render a **raised silver window**: `border:2px solid; border-color:#dfdfdf #404040 #404040 #dfdfdf; background:#c3c3c3`.
- **title bar** 26px: `background:linear-gradient(90deg,#000080,#1084d0); color:#fff; font-weight:700`, left caption `Patchwork Kingdom — {caption} [Managed Care]`, right the `_`/`✕` beveled buttons (`border-color:#fff #404040 #404040 #fff`).
- **menu bar**: `File Edit View Report Help` (underlined first letters), `border-bottom:1px solid #808080`.
- `children` render inside `padding:14px 16px`.
- **taskbar** pinned bottom 36px: `Start` button (bevel + 4-colour flag glyph) + right-aligned clock chip.

**Responsive (required):** desktop widths show the full window with `inset` margins + icon column; below `sm`, drop the desktop icon column, let the title-bar caption truncate (`text-ellipsis overflow-hidden whitespace-nowrap`), shrink the window to full-bleed with small margins, and keep the menu bar `flex-wrap`. The taskbar stays pinned bottom and the clock chip hides below `sm` if space is tight. No horizontal overflow at 375px.

**Verify:** preview → `__pkApply('desktop')` on the dashboard → at **mobile/tablet/desktop** (`preview_resize`) screenshot shows a titled silver window with menu bar + Start taskbar framing the metrics, no clipping. Build passes. **Commit** `feat(chrome): 90s desktop-OS window + taskbar (Managed Care)`.

### Task 11: `NewsprintMasthead` chrome (Progressive)

**Files:** Create `src/components/cinematic/mediums/NewsprintMasthead.tsx`; delegate in `MediumChrome`.

Reference handoff **lines 511–609** (`#e1-dash`). Add above `children`: a **nameplate** (Playfair 900 ~40px black, e.g. era-titled "THE NATIONAL RECORD"), a **dateline rule** (double `border-top/border-bottom` hairlines with `VOL · YEAR · PRICE 2¢` micro row), and set the content region to read as columns (the `.pk-m-newsprint` column rules already hint this). Halftone treatment on hero images is a CSS filter on `.pk-m-newsprint img` (grayscale + contrast) added in Phase 3. **Verify** via `__pkApply('newsprint')`; commit `feat(chrome): muckraker masthead (Progressive)`.

### Task 12: `FederalFolder` chrome (New Deal)

**Files:** Create `src/components/cinematic/mediums/FederalFolder.tsx`; delegate in `MediumChrome`.

Reference handoff **lines 738–838** (`#e2-dash`). Add a **manila folder tab** (protruding top-left tab, `background:var(--pk-surface)`, uppercase file label) and an **engraved seal** motif (SVG circle stamp) near the header; wrap `children` in a bordered "form" area. The red left-margin rule already comes from `.pk-m-federal`. **Verify** via `__pkApply('federal')`; commit `feat(chrome): stamped federal folder (New Deal)`.

### Task 13: `GreenbarShell` chrome (Great Society)

**Files:** Create `src/components/cinematic/mediums/GreenbarShell.tsx`; delegate in `MediumChrome`.

Reference handoff **lines 963–1056** (`#e3-dash`). The sprocket strips already come from `.pk-m-greenbar::after`; this shell adds the **`==== SECTION ====` ASCII band** header treatment and a monospace print header line (`RUN DATE · PAGE 001`). Inset `children` between the 26px sprocket margins (`padding-inline: 34px`). **Verify** via `__pkApply('greenbar')`; commit `feat(chrome): mainframe green-bar shell (Great Society)`.

---

## Phase 3 — Per-medium inner-surface CSS

Now that screens carry semantic classes (Phase 1) and chrome exists (Phase 2), restyle inner surfaces per medium in `src/styles/mediums.css`. Each rule is scoped `.pk-m-<x> .pk-<hook>` so it only affects that era.

### Task 14: Desktop inset bevels

**Files:** Modify `src/styles/mediums.css`

Add:
```css
.pk-m-desktop .pk-surface { background:#fff; border:2px solid; border-color:#808080 #fff #fff #808080; border-radius:0; }
.pk-m-desktop .pk-btn-primary { background:#c3c3c3; color:#000; border:2px solid; border-color:#fff #404040 #404040 #fff; }
.pk-m-desktop .pk-section-head { color:#000080; }
.pk-m-desktop .pk-figure { color:#000; }
```
**Verify:** `__pkApply('desktop')` → cards are beveled inset boxes, CTA is a raised system button. Build passes. **Commit** `style(desktop): inset bevel surfaces`.

### Task 15: Newsprint double-rules + halftone
```css
.pk-m-newsprint .pk-section-head { border-bottom:3px double #221c12; padding-bottom:4px; color:#a3202c; }
.pk-m-newsprint .pk-surface { background:transparent; border:1px solid #221c12; }
.pk-m-newsprint img { filter: grayscale(1) contrast(1.15) brightness(1.02); }
```
**Verify** `__pkApply('newsprint')`; commit `style(newsprint): double rules + halftone images`.

### Task 16: Federal stamped fields
```css
.pk-m-federal .pk-surface { background:#e0d6bc; border:1px solid #2a241a; box-shadow: inset 0 0 0 3px #e0d6bc, inset 0 0 0 4px #8f2c22; }
.pk-m-federal .pk-section-head { color:#8f2c22; letter-spacing:.2em; }
```
**Verify** `__pkApply('federal')`; commit `style(federal): stamped form fields`.

### Task 17: Green-bar ASCII bars + terminal figures
```css
.pk-m-greenbar .pk-figure { font-family: VT323, monospace; }
.pk-m-greenbar .pk-section-head::before { content:"== "; }
.pk-m-greenbar .pk-section-head::after  { content:" =="; }
.pk-m-greenbar .pk-surface { background:#edf3e6; border:1px solid #1e2a1c; }
```
**Verify** `__pkApply('greenbar')`; commit `style(greenbar): ASCII sections + VT323 figures`.

### Task 18: Modern rounded cards + soft shadow
```css
.pk-m-modern .pk-surface { background:#fff; border:1px solid #e2e8f0; border-radius:12px; box-shadow:0 1px 3px rgba(15,23,42,.08); }
.pk-m-modern .pk-btn-primary { border-radius:10px; box-shadow:0 1px 2px rgba(37,99,235,.35); }
.pk-m-modern .pk-section-head { color:#2563eb; letter-spacing:.06em; }
```
**Verify** `__pkApply('modern')`; commit `style(modern): rounded cards + soft shadow`.

> Engraving needs no inner-surface rules (its film look is already correct); skip.

---

## Phase 4 — Wire `<MediumChrome>` into each screen + per-era fidelity pass

For each screen, wrap the inner content (inside `ReelFrame`) with `<MediumChrome kind={mediumKind(eraId)} title=... caption=... />`, then walk all six eras and fix fidelity against the handoff. **Each screen is one task; each has a per-era verification checklist.**

### Task 19: Dashboard × 6 eras
**Files:** Modify `src/components/Dashboard.tsx`
1. Import `mediumKind` from `../data/eraThemes` and `MediumChrome` from `./cinematic`.
2. Wrap the content block (currently the `<div className="relative px-4 pt-12 ...">`) in `<MediumChrome kind={mediumKind(themeEraId)} caption={t('dash_meta_situation',{years:viewingEra.years})} title={loc(viewingEra.name)}>…</MediumChrome>`.
3. **Verify each era** (handoff dash lines from the map): `__pkApply('engraving'|'newsprint'|'federal'|'greenbar'|'desktop'|'modern')` → screenshot at **mobile/tablet/desktop** (`preview_resize`) → compare to handoff and confirm each reflows with no overflow/clipping. Fix spacing/hooks until each reads correctly at every breakpoint. Metric colours stay universal (Federal blue / Labor green / Private amber / Debt rose).
4. `bun run build` + `bun scripts/verify-content.ts`. **Commit** `feat(dashboard): per-era medium chrome, all six eras`.

### Task 20: PartyPick × 6 eras  (handoff `-party` lines)
### Task 21: PartyVote + PartyDeduction × 6 eras  (handoff `-dil` lines)
### Task 22: DilemmaModal / Record Reveal × 6 eras  (handoff `-rec` lines)
### Task 23: ScoreBoard / Verdict Dossier × 6 eras  (handoff `-ver` lines)

Tasks 20–23 mirror Task 19: import + wrap inner content in `<MediumChrome>`, then a six-era screenshot pass against the mapped handoff lines **at mobile/tablet/desktop each** (fix any overflow/stacking), then build + verifier + commit (`feat(<screen>): per-era medium chrome, all six eras`). Screen-specific notes:
- **Reveal/Verdict** keep their rose "Structural Debt Applied" callout and `ENACTED` stamp — on light mediums (newsprint/federal) the stamp uses the medium's red (`#a3202c`/`#8f2c22`); ensure the stamp stays legible.
- **Party/Dilemma** heroes: confirm `DilemmaHero` grading (`theme.heroFilter`) plus the Phase-3 newsprint halftone read correctly together (halftone should win for Progressive).

---

## Phase 5 — Shared screens fidelity polish

### Task 24: Start / title screen vs `#start` (line 50)
**Files:** Modify `src/components/PlayerSetup.tsx`
Diff the live Gilded title screen against handoff `#start`: eyebrow copy, 96px Playfair title, ornament rule + `◆`, italic tagline, "How A Round Works" 3 steps + pull-quote, "Who's Playing?" card (color-dot player rows, dashed +Add, hot-seat helper, amber CTA), footer "REEL I · THE GILDED AGE · 1875 AWAITS". Fix gaps only; **stays Gilded-locked** (no medium switch). Build + screenshot. **Commit** `polish(start): match #start handoff fidelity`.

### Task 25: Case Board vs `#board` (line 121)
**Files:** Modify `src/components/CaseBoard.tsx`
Confirm against handoff §2 + `#board`: 2440px horizontally-scrollable felt, header bar + legend + "✕ Collapse", six era column headers (current era in amber), on-record / current / sealed card states, **red string derived from `PATCH_DEPENDENCIES[id].enables`** (not hard-coded coords), "◉ You are here" flag, and a docked `📌 Case Board` toggle on every screen. Board is **identical in every era** — no medium skin. **Responsive:** the board keeps its intrinsic wide field but lives in a horizontally-scrollable container with touch/momentum scrolling and a visible scroll affordance; the header bar and legend `flex-wrap` and the "✕ Collapse" stays reachable at 375px; the dock tab is thumb-sized on mobile. Fix only real gaps. Build + screenshot expanded + collapsed at **mobile/tablet/desktop**. **Commit** `polish(case-board): match #board handoff fidelity + responsive scroll`.

---

## Phase 6 — Dashboard net-new widgets fidelity + final acceptance

### Task 26: Entity-graph pentagon rigidity + medium framing
**Files:** Modify `src/components/widgets/EntityGraphWidget.tsx`
Handoff shows a **rigid pentagon** (4 parties + enacted outcome) with typed edges coloured by `RELATION_COLORS`, a legend of present relation types, and emoji-in-tinted-circle nodes. If the current widget is an organic force layout, pin the five nodes to fixed pentagon coordinates (top = enacted outcome). Ensure it sits inside the era's medium surface (fieldset on desktop, bordered box on newsprint). Add `pk-surface` to its card. **Verify** across mediums via `__pkApply`. Build + `bun scripts/verify-entity-graph.ts`. **Commit** `feat(entity-graph): rigid pentagon + medium framing`.

### Task 27: Trajectory chart medium framing
**Files:** Modify `src/components/widgets/MetricTrajectoryWidget.tsx`
Confirm the 4-line series (Federal `#3b82f6`, Labor `#10b981`, Private `#f59e0b`, Debt `#f43f5e` **dashed**) from `selectMetricTrajectory`, legend, one point per elapsed era, spoiler-safe (only up to current era). Add `pk-surface`. On desktop it should read inside a fieldset; on modern, a rounded card. **Commit** `polish(trajectory): medium framing + dashed debt line`.

### Task 28: Full-flow acceptance (real playthrough, no reskin shortcut)
Play a real session start→finish through **at least eras I, IV, and V** (engraving, green-bar, desktop — the most divergent), screenshotting Dashboard → PartyPick → Dilemma → Reveal → Verdict in each. Confirm: 150ms phase fades intact, RTL (`עב` toggle) still lays out with logical properties, `prefers-reduced-motion` disables grain/ken-burns, Case Board dock opens on every screen, no console errors.

Run the full gate:
```bash
bun run build && bun test && bun scripts/verify-content.ts && bun scripts/verify-entity-graph.ts
```
**Commit** any final fixes: `fix(cinematic): full-flow acceptance polish across eras`.

### Task 29: Update project docs
**Files:** Modify `patchwork-kingdom/CLAUDE.md`
Add a short "Per-era mediums" subsection: `ERA_THEMES[id].kind` + `mediumKind(id)` drive `<MediumChrome>`; texture in `src/styles/mediums.css`; inner surfaces restyled via semantic hooks (`pk-surface`/`pk-section-head`/`pk-btn-primary`/`pk-rule`/`pk-figure`); Start screen and Case Board are era-invariant. Note the `__pkApply` QA helper. **Commit** `docs: document per-era medium system`.

---

## Definition of done

- `bun run build`, `bun test`, `bun scripts/verify-content.ts`, `bun scripts/verify-entity-graph.ts` all pass.
- All six eras, across Dashboard / PartyPick / Dilemma / Reveal / Verdict, visibly match the handoff medium (screenshots captured in Task 28) at **desktop 1280, tablet 768, and phone 375** — no horizontal overflow or clipping at any breakpoint.
- Start screen matches `#start`; Case Board matches `#board` (wide field in a responsive horizontal-scroll container); both era-invariant.
- No fixed `width:1200px`/pixel screen widths shipped — layouts are fluid (`max-width`/`%`/`clamp`/`flex-wrap`/`grid minmax`).
- No `gameData` imported in components (GL-8 intact); no new state-machine phases; RTL (`עב`) lays out correctly at every breakpoint; reduced-motion intact; no console errors.

## Risk notes / YAGNI guards

- **Do not** fork the six screens into per-era copies — that violates DRY and multiplies maintenance. One shared component + `MediumChrome` + medium CSS is the whole strategy.
- **Do not** port the bundler runtime / `<x-dc>` / `support.js` scaffolding into the app — the decoded file is a *reference*, not source to paste.
- **Responsive is not optional.** The handoff's fixed 1200px canvas is a reference width; shipping any fixed-width screen fails the Definition of Done. Author fluid-first and verify at all three breakpoints.
- Phase 1 must be a true no-op visually; if any Gilded screenshot changes, a semantic class leaked a style — fix before proceeding.
- Keep metric colours (Federal/Labor/Private/Debt) and entity-graph `RELATION_COLORS` universal across mediums — they are data legends, not decoration.

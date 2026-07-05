# Responsive-First (Mobile-First) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make Patchwork Kingdom fully usable and legible on a 375px phone-portrait viewport (and not broken at 320px), by converting the desktop-first UI to a mobile-first layout — including dedicated mobile layouts for the heavy SVG visualizations.

**Architecture:** Tailwind mobile-first — base classes target the narrowest screen (phone), `sm:`/`md:`/`lg:` prefixes scale *up*. The three data-viz surfaces (PatchChain, EntityGraph, and the timeline chart) get purpose-built small-screen layouts rather than a shrunk desktop view. A small unit-tested geometry helper module and a `useElementWidth` hook let the SVG widgets size to their container instead of using hardcoded pixels.

**Tech Stack:** React 18 + TypeScript 5.3 + Tailwind 3.4 + Recharts 2.10 + Vite 5. Package manager: **bun** (not npm). Unit tests run with the built-in **`bun test`**. Visual verification uses the `preview_*` tools.

---

## Conventions — read before starting

### Breakpoint policy (mobile-first)

Default Tailwind breakpoints are kept (no config change needed):

| Prefix | min-width | Target device |
|--------|-----------|---------------|
| *(none)* | 0 | **Phone portrait — the primary target. Author base styles here.** |
| `sm:` | 640px | Large phone landscape / small tablet |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Desktop |

**The rule:** every layout decision is written narrow-first. A bare class (e.g. `grid-cols-1`, `text-3xl`) must be correct at 375px; `sm:`/`md:`/`lg:` variants only *widen* the design. Never rely on a `sm:`+ class as the only definition of something — the base must stand alone at 320–375px.

### Two verification mechanisms

1. **`bun test`** — for the pure geometry helpers in `src/utils/responsive.ts` only (real TDD; no DOM). Scope every run to the file so worktree copies aren't picked up:
   ```bash
   bun test src/utils/responsive.test.ts
   ```
2. **The `preview_*` visual harness** — for every component/layout change (the bulk of this plan). CSS/layout correctness cannot be unit-tested here; it is verified by rendering at real viewports. The canonical loop for a visual task:
   ```
   preview_start (name: "Vite Dev Server (worktree)")   # once, port 3002
   preview_resize (preset: "mobile")                      # 375×812
   preview_eval  window.location.reload()                 # if no HMR
   preview_snapshot / preview_inspect / preview_screenshot # observe
   ```
   For the 320px check use `preview_resize {width: 320, height: 720}`. For tablet/desktop use presets `tablet` (768) and `desktop` (1280). RTL/Hebrew is checked by toggling language in-app (the ⇄ button) — logical `start-`/`end-` classes must not break when `dir="rtl"`.

**Verification-before-completion:** a task is done only when (a) `bun run build` passes (this runs `tsc && vite build` — the type-check), (b) the stated preview observation is confirmed, and (c) the change is committed. Never claim a task passes without the build output and the preview evidence in front of you. See @superpowers:verification-before-completion.

### Type-check command

```bash
bun run build      # tsc + vite build — the project's only type-check
```
There is no lint step. `bun run dev` serves on port 3002 (see `.claude/launch.json`).

### What is deliberately NOT in scope

- `src/components/InteractiveMap.tsx` is **dead code** (defined, never imported/mounted). Task 15 applies a cheap, forward-looking responsive fix but does **not** invest in a full redesign. Do not wire it into any phase.
- No new npm/bun dependencies are introduced by this plan. `bun test` is built into bun 1.3.6.

---

## Task 0: Branch/worktree setup & baseline

**Files:** none (environment only)

**Step 1: Create an isolated branch (or worktree) for this work**

We are currently on `main`. Do not commit responsive work directly to `main`.

```bash
git checkout -b responsive-first
```
(Or, if using @superpowers:using-git-worktrees, create the worktree now and run everything below inside it.)

**Step 2: Confirm a clean baseline build**

Run: `bun install && bun run build`
Expected: install completes; `tsc && vite build` finishes with **no type errors** and writes `dist/`.

**Step 3: Start the preview server and capture a "before" screenshot at 375px**

- `preview_start` with name `"Vite Dev Server (worktree)"`.
- `preview_resize` preset `mobile`.
- `preview_screenshot` — save mentally as the "before" state (expect: horizontal overflow / cramped header on the setup or dashboard screen).

**Step 4: Commit the branch point (no code yet — skip if nothing to commit).**

---

## Task 1: Pure responsive-geometry helpers (TDD with `bun test`)

**REQUIRED SUB-SKILL:** @superpowers:test-driven-development

**Files:**
- Create: `src/utils/responsive.ts`
- Create (test): `src/utils/responsive.test.ts`
- Modify: `tsconfig.json` (exclude test files from the build type-check)

**Step 1: Exclude test files from the build so `tsc` doesn't try to type-check `bun:test`**

`tsconfig.json` currently has `"include": ["src"]` and no `exclude`. Add an `exclude` key so `bun run build` ignores `*.test.ts` (which import the `bun:test` module tsc doesn't know about).

In `tsconfig.json`, change:
```json
  "include": ["src"]
}
```
to:
```json
  "include": ["src"],
  "exclude": ["src/**/*.test.ts", "src/**/*.test.tsx"]
}
```

**Step 2: Write the failing tests**

Create `src/utils/responsive.test.ts`:
```ts
import { describe, expect, test } from 'bun:test'
import { clamp, fitCellSize } from './responsive'

describe('clamp', () => {
  test('returns the value when already in range', () => {
    expect(clamp(5, 0, 10)).toBe(5)
  })
  test('raises values below min', () => {
    expect(clamp(-3, 0, 10)).toBe(0)
  })
  test('lowers values above max', () => {
    expect(clamp(42, 0, 10)).toBe(10)
  })
})

describe('fitCellSize', () => {
  test('divides the container width across the columns', () => {
    // 13 US-map columns across ~360px of content → 27px cells (floor of 27.6)
    expect(fitCellSize(360, 13, { min: 24, max: 42 })).toBe(27)
  })
  test('never exceeds max on a wide desktop container', () => {
    expect(fitCellSize(2000, 13, { min: 24, max: 42 })).toBe(42)
  })
  test('never drops below min on a very narrow container', () => {
    expect(fitCellSize(120, 13, { min: 24, max: 42 })).toBe(24)
  })
  test('falls back to max before the container is measured (width 0)', () => {
    expect(fitCellSize(0, 13, { min: 24, max: 42 })).toBe(42)
  })
})
```

**Step 3: Run the tests to verify they fail**

Run: `bun test src/utils/responsive.test.ts`
Expected: FAIL — `Cannot find module './responsive'` (file does not exist yet).

**Step 4: Write the minimal implementation**

Create `src/utils/responsive.ts`:
```ts
// Pure geometry helpers for the mobile-first responsive pass.
// No DOM or React imports — unit-testable with `bun test`.

/** Clamp `n` into the inclusive range [min, max]. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

/**
 * Size (px) of one of `cols` equal cells that together fill `containerWidth`,
 * clamped to [opts.min, opts.max].
 *
 * Returns `opts.max` when the container has not been measured yet
 * (`containerWidth <= 0`) so the first paint uses the full desktop size instead
 * of collapsing to the minimum.
 */
export function fitCellSize(
  containerWidth: number,
  cols: number,
  opts: { min: number; max: number },
): number {
  if (containerWidth <= 0 || cols <= 0) return opts.max
  return clamp(Math.floor(containerWidth / cols), opts.min, opts.max)
}
```

**Step 5: Run the tests to verify they pass**

Run: `bun test src/utils/responsive.test.ts`
Expected: PASS — all 7 tests green.

**Step 6: Confirm the build still type-checks**

Run: `bun run build`
Expected: no type errors (test file is excluded; `responsive.ts` compiles).

**Step 7: Commit**

```bash
git add src/utils/responsive.ts src/utils/responsive.test.ts tsconfig.json
git commit -m "feat(responsive): add unit-tested geometry helpers (clamp, fitCellSize)"
```

---

## Task 2: `useElementWidth` hook (container measurement)

**Files:**
- Create: `src/hooks/useElementWidth.ts`

**Step 1: Write the hook**

Create `src/hooks/useElementWidth.ts`:
```ts
import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Measure a container's content-box width and keep it updated as the element
 * resizes (via ResizeObserver). Returns `[ref, width]`; attach `ref` to the
 * element you want to measure. `width` is 0 until the first measurement, so
 * callers should provide a sensible fallback (see fitCellSize / clamp).
 */
export function useElementWidth<T extends HTMLElement = HTMLDivElement>(): [
  React.RefObject<T>,
  number,
] {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) setWidth(entry.contentRect.width)
    })
    observer.observe(el)
    setWidth(el.getBoundingClientRect().width)
    return () => observer.disconnect()
  }, [])

  return [ref, width]
}
```

**Step 2: Type-check**

Run: `bun run build`
Expected: no type errors. (The hook is unused for now — that's fine; Tasks 12 & 15 consume it. If `noUnusedLocals` were on it would still pass because nothing imports it yet.)

**Step 3: Commit**

```bash
git add src/hooks/useElementWidth.ts
git commit -m "feat(responsive): add useElementWidth container-measurement hook"
```

---

## Task 3: Layout header — keep it from overflowing on phones

**Files:**
- Modify: `src/components/Layout.tsx`

**Problem:** the header is one non-wrapping flex row (brand · era name · per-player scores · language toggle). At 375px with 4 players and party badges the row can overflow, and the era-name span has no `truncate`.

**Step 1: Truncate the era name and tighten the player cluster on mobile**

In `src/components/Layout.tsx`:

Change the era-name span (currently):
```tsx
          <span className="font-mono text-xs truncate" style={{ color: 'var(--era-accent)' }}>{loc(currentEra.name)}</span>
```
It already has `truncate` — leave it. Instead, change the player-score cluster container (currently):
```tsx
        <div className="flex items-center gap-3 flex-shrink-0">
```
to:
```tsx
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink min-w-0 overflow-x-auto">
```

And change each per-player row wrapper (currently):
```tsx
              <div key={p.id} className="flex items-center gap-1.5">
```
to add `flex-shrink-0`:
```tsx
              <div key={p.id} className="flex items-center gap-1.5 flex-shrink-0">
```

**Step 2: Verify at 375px and 320px with 4 players**

- Start the game with 4 players (PlayerSetup → add 4 names) and advance to the Dashboard so the header shows scores.
- `preview_resize` preset `mobile` (375). `preview_screenshot`.
  Expected: header stays on one line, no content pushed off-screen; era name truncates with `…` if long; the score cluster scrolls horizontally rather than overflowing the page.
- `preview_resize {width: 320, height: 720}`. `preview_screenshot`.
  Expected: still no page-level horizontal scrollbar caused by the header.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/Layout.tsx
git commit -m "fix(responsive): keep Layout header from overflowing on phones"
```

---

## Task 4: MiniDashboard → full-width bottom sheet on phones

**Files:**
- Modify: `src/components/MiniDashboard.tsx`

**Problem:** panel is a fixed `w-72` (288px) popover anchored bottom-start — 77% of a 375px screen, overflows 320px.

**Step 1: Make the panel a full-width bottom sheet on mobile, keep the desktop popover**

In `src/components/MiniDashboard.tsx`, change the panel div (currently):
```tsx
      <div
        className="fixed bottom-[44px] start-4 z-50 w-72 bg-ink-900 border border-ink-700 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
```
to:
```tsx
      <div
        className="fixed z-50 bg-ink-900 border border-ink-700 shadow-2xl
                   inset-x-2 bottom-[44px] max-h-[70vh] overflow-y-auto rounded-t-lg
                   sm:inset-x-auto sm:start-4 sm:w-72 sm:max-h-none sm:overflow-visible sm:rounded-none"
        onClick={e => e.stopPropagation()}
      >
```

**Step 2: Verify**

- Advance to the Dashboard; open the 📊 metrics button in the TimelineFooter to show the MiniDashboard.
- `preview_resize` preset `mobile`; `preview_screenshot`.
  Expected: the panel spans nearly the full width (small side gutters), sits above the footer toolbar, and scrolls internally if the patch list is long — no clipping, no page overflow.
- `preview_resize` preset `desktop`; `preview_screenshot`.
  Expected: unchanged 288px popover anchored bottom-start.
- Toggle to Hebrew (⇄) and re-open on mobile: sheet still spans width; `start-4`/`inset-x-2` behave under `dir="rtl"`.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/MiniDashboard.tsx
git commit -m "fix(responsive): MiniDashboard becomes a full-width bottom sheet on phones"
```

---

## Task 5: GlossaryPanel → full-width drawer on phones

**Files:**
- Modify: `src/components/GlossaryPanel.tsx`

**Problem:** drawer is a fixed `w-80` (320px) — 85% of a 375px screen with no room to dismiss.

**Step 1: Make the drawer full-width on mobile, `w-80` from `sm:` up**

In `src/components/GlossaryPanel.tsx`, change the panel wrapper `className` (currently begins):
```tsx
      className={`fixed top-0 end-0 h-full w-80 bg-ink-900 border-s border-ink-700 z-40 flex flex-col transition-transform duration-300 ${
```
to:
```tsx
      className={`fixed top-0 end-0 h-full w-full sm:w-80 bg-ink-900 border-s border-ink-700 z-40 flex flex-col transition-transform duration-300 ${
```

(The existing `translate-x-full` / `-translate-x-full` slide logic is relative to the element's own width, so it keeps working at full width. The App-level click-outside backdrop is under the panel and still dismisses it.)

**Step 2: Verify**

- On the Dashboard, open the 📖 glossary button in the TimelineFooter.
- `preview_resize` preset `mobile`; `preview_snapshot` + `preview_screenshot`.
  Expected: drawer covers the full width, its ✕ close button is reachable in the header, the term list scrolls, and the search box fits. Closing (✕ or backdrop tap) fully hides it (slides off-screen).
- `preview_resize` preset `desktop`; `preview_screenshot`.
  Expected: unchanged 320px right-side drawer.
- Toggle Hebrew: drawer anchors to the logical end (`end-0`) and slides correctly.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/GlossaryPanel.tsx
git commit -m "fix(responsive): GlossaryPanel becomes a full-width drawer on phones"
```

---

## Task 6: PartyVote — stake buttons stack on phones

**Files:**
- Modify: `src/components/PartyVote.tsx`

**Problem:** the three stake buttons use `grid grid-cols-3` with no responsive variant → ~96px columns at 375px, "HEDGE / COMMIT / ALL-IN" labels crush.

**Step 1: Stack the stake grid on mobile**

In `src/components/PartyVote.tsx`, change (currently):
```tsx
          <div className="grid grid-cols-3 gap-2">
```
to:
```tsx
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
```

**Step 2: Verify**

- Advance a dilemma to the PARTY_VOTE screen (pick a party, pass the deduction).
- `preview_resize` preset `mobile`; select an option so the stake block enables; `preview_screenshot`.
  Expected: three stake buttons stacked vertically, each full-width, all labels and the `+win / ×penalty` line fully readable.
- `preview_resize` preset `desktop`; `preview_screenshot`.
  Expected: three side-by-side columns as before.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/PartyVote.tsx
git commit -m "fix(responsive): stack PartyVote stake buttons on phones"
```

---

## Task 7: Dashboard — widget grid & era context bar

**Files:**
- Modify: `src/components/Dashboard.tsx`

**Problem:** the widget grid uses `minmax(280px, 1fr)` which overflows a ~343px content box at 375 with padding, and can force a 280px column wider than a 320px screen. The era-context bar (`flex justify-between`) can crowd its CTA on mobile.

**Step 1: Make the grid min-track never exceed the container**

In `src/components/Dashboard.tsx`, change the widget-grid style (currently):
```tsx
        <div
          className="grid gap-3 auto-rows-[160px]"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
        >
```
to:
```tsx
        <div
          className="grid gap-3 auto-rows-[160px]"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))' }}
        >
```
(`min(100%, 280px)` = the widget is at most the container width, so a single column at 320–375 fills the row instead of overflowing.)

**Step 2: Let the era-context bar wrap on mobile**

Change the context-bar wrapper (currently):
```tsx
        <div className="flex items-center justify-between mb-4">
```
to:
```tsx
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
```

**Step 3: Verify**

- On the Dashboard, `preview_resize` preset `mobile`; `preview_screenshot` and `preview_inspect` the grid container.
  Expected: widgets are a single full-width column, no horizontal overflow; the "DASHBOARD — N patches" label and the CTA button ("PROCEED TO CATALYST →" or "START DILEMMA →", or the coming-soon card + Skip) wrap onto two lines instead of colliding.
- `preview_resize {width: 320}`: still no page-level horizontal scroll from the grid.
- `preview_resize` preset `desktop`: multi-column grid as before.

**Step 4: `bun run build`** → no type errors.

**Step 5: Commit**

```bash
git add src/components/Dashboard.tsx
git commit -m "fix(responsive): Dashboard grid fits phones; era bar wraps"
```

---

## Task 8: ScoreBoard — stack the progress bar under each player on phones

**Files:**
- Modify: `src/components/ScoreBoard.tsx`

**Problem:** each player row is a single flex line holding rank, dot, name (`flex-1`), progress bar (`flex-1`), a "N terms collected" label, and the score — six items that crush and overflow at 375px.

**Step 1: Restructure the row to wrap the bar+terms onto their own line on mobile**

In `src/components/ScoreBoard.tsx`, replace the entire player-row block (currently):
```tsx
            {sortedPlayers.map((player, i) => (
              <div key={player.id} className="flex items-center gap-4">
                <span className="font-mono text-xs text-ink-500 w-6">{RANK_LABELS[i]}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm text-ink-200 flex-1">{player.name}</span>
                <div className="flex-1 bg-ink-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${maxScore > 0 ? (player.score / maxScore) * 100 : 0}%`,
                      backgroundColor: player.color,
                    }}
                  />
                </div>
                <span className="font-mono text-xs text-amber-600">
                  {Object.keys(player.termStates).length} {t('glossary_terms_collected')}
                </span>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score}
                </span>
              </div>
            ))}
```
with:
```tsx
            {sortedPlayers.map((player, i) => (
              <div key={player.id} className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-mono text-xs text-ink-500 w-6">{RANK_LABELS[i]}</span>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                <span className="font-mono text-sm text-ink-200 flex-1 min-w-0 truncate">{player.name}</span>
                {/* Bar + terms: their own full-width line on phones, inline from sm: up */}
                <div className="basis-full order-last flex items-center gap-3 sm:basis-0 sm:flex-1 sm:order-none">
                  <div className="flex-1 bg-ink-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${maxScore > 0 ? (player.score / maxScore) * 100 : 0}%`,
                        backgroundColor: player.color,
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs text-amber-600 whitespace-nowrap">
                    {Object.keys(player.termStates).length} {t('glossary_terms_collected')}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold" style={{ color: player.color }}>
                  {player.score}
                </span>
              </div>
            ))}
```

**Step 2: Verify**

- Reach an ERA_SCORE_BOARD (finish an era's dilemmas), or temporarily route to it.
- `preview_resize` preset `mobile`; `preview_screenshot`.
  Expected each row: line 1 = rank · dot · name · score; line 2 (full width) = progress bar + "N terms collected". Nothing clipped; long names truncate.
- `preview_resize` preset `desktop`; `preview_screenshot`.
  Expected: the original single-line layout (rank · dot · name · bar · terms · score).

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/ScoreBoard.tsx
git commit -m "fix(responsive): stack ScoreBoard progress bar under player on phones"
```

---

## Task 9: DilemmaModal reveal — let the busy per-player rows wrap

**Files:**
- Modify: `src/components/DilemmaModal.tsx`

**Problem:** each per-player result row (`flex items-center gap-3`) packs dot · name · party icon · deduction badge · stake badge · vote badge into one line — crushes at 375px.

**Step 1: Allow that row to wrap**

In `src/components/DilemmaModal.tsx`, find the per-player result row (currently):
```tsx
                <div key={player.id} className="border border-ink-700 p-3">
                  <div className="flex items-center gap-3">
```
and change the inner row to wrap:
```tsx
                <div key={player.id} className="border border-ink-700 p-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
```

(The party-positions grid already uses `grid-cols-1 sm:grid-cols-2`, and the container is `max-w-2xl mx-auto px-4` — both already fine on mobile. Only the result row needs the wrap.)

**Step 2: Verify**

- Reach a DILEMMA_REVEAL for a migrated era (E_GILDED has party content). Vote through it with 2–4 players.
- `preview_resize` preset `mobile`; `preview_snapshot` + `preview_screenshot`.
  Expected: each player result row wraps its badges onto a second line rather than overflowing; the structural-debt block, metric deltas, and "what won" cards all read cleanly in a single column.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/DilemmaModal.tsx
git commit -m "fix(responsive): wrap DilemmaModal per-player result rows on phones"
```

---

## Task 10: WorldComparison — auto-fitting country grid

**Files:**
- Modify: `src/components/WorldComparison.tsx`

**Problem:** the country grid uses `repeat(${entries.length}, minmax(0, 1fr))` — with 3+ countries each column is <100px at 375px and the flag+name+metrics jam.

**Step 1: Replace the fixed N-column track with an auto-fitting one**

In `src/components/WorldComparison.tsx`, change the grid style (currently):
```tsx
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: `repeat(${comparison.entries.length}, minmax(0, 1fr))`,
            }}
          >
```
to:
```tsx
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
            }}
          >
```
(`auto-fit` + `min(100%, 150px)` yields 1 column at 320px, ~2 at 375px, and up to N on desktop — never a sub-100px column, never overflow.)

**Step 2: Verify**

- Reach a DILEMMA_REVEAL whose `historical_truth_node.world_comparison` is populated, and expand the "World comparison" section.
- `preview_resize` preset `mobile`; `preview_screenshot`.
  Expected: country cards drop to one column at 320px and ≤2 at 375px, each card legible (flag, name, years, metric rows). No horizontal overflow.
- `preview_resize` preset `desktop`; `preview_screenshot`.
  Expected: cards sit side-by-side (up to the number of countries).

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/WorldComparison.tsx
git commit -m "fix(responsive): auto-fit WorldComparison country grid on phones"
```

---

## Task 11: TimelineFooter — responsive chart height

**Files:**
- Modify: `src/components/TimelineFooter.tsx`

**Problem:** the expanded chart uses a hardcoded `style={{ height: 140 }}`, eating a fixed 140px regardless of screen height.

**Step 1: Use a viewport-relative clamp for the chart height**

In `src/components/TimelineFooter.tsx`, change (currently):
```tsx
          <div className="border-t border-ink-800" style={{ height: 140 }}>
```
to:
```tsx
          <div className="border-t border-ink-800" style={{ height: 'clamp(96px, 18vh, 150px)' }}>
```
(The inner `ResponsiveContainer width="100%" height="100%"` already fills whatever height this box provides.)

**Step 2: Verify**

- On the Dashboard, expand the timeline (▲ timeline button) so the chart shows.
- `preview_resize` preset `mobile` (812 tall) then `{width: 375, height: 640}` (short landscape-ish).
  Expected: chart height shrinks on the shorter viewport (~115px) but never below 96px; axis labels and lines stay visible; the footer never covers more than a small band.
- `preview_resize` preset `desktop`: chart is ~150px as before.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/TimelineFooter.tsx
git commit -m "fix(responsive): make TimelineFooter chart height viewport-relative"
```

---

## Task 12: EntityGraphWidget — measure the container instead of hardcoded 500×320

**Files:**
- Modify: `src/components/widgets/EntityGraphWidget.tsx`

**Problem:** the force layout and viewBox use hardcoded `W = 500`, `H = 320`. The SVG scales (`width="100%"` + viewBox), but the *simulation* runs at 500×320 and gets letterboxed on a narrow container, wasting vertical space and shrinking nodes.

**Step 1: Drive dimensions from the measured container width**

In `src/components/widgets/EntityGraphWidget.tsx`:

Replace the imports/constants at the top (currently):
```tsx
import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import { RELATION_COLORS } from '../../engine/selectors'
import type { DashboardWidget, EntityNode, RelationType } from '../../types'

const NODE_RADIUS = 18

const W = 500
const H = 320
```
with:
```tsx
import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import { useElementWidth } from '../../hooks/useElementWidth'
import { clamp } from '../../utils/responsive'
import { RELATION_COLORS } from '../../engine/selectors'
import type { DashboardWidget, EntityNode, RelationType } from '../../types'

const NODE_RADIUS = 18
```

Then, inside the component, replace the simulation setup (currently):
```tsx
  const { orgEntityGraph, loc, t } = useGame()
  const { nodes, edges } = orgEntityGraph
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null)

  const simNodes = useForceSimulation(nodes, edges, W, H)
```
with:
```tsx
  const { orgEntityGraph, loc, t } = useGame()
  const { nodes, edges } = orgEntityGraph
  const [selectedNode, setSelectedNode] = useState<EntityNode | null>(null)

  // Size the graph to its container: full width, with a taller aspect on narrow
  // phones so nodes aren't cramped. Falls back to 500×320 before first measure.
  const [canvasRef, canvasW] = useElementWidth<HTMLDivElement>()
  const W = canvasW > 0 ? Math.round(canvasW) : 500
  const H = clamp(Math.round(W * 0.7), 240, 340)

  const simNodes = useForceSimulation(nodes, edges, W, H)
```

Then attach the ref to the SVG's container div. Change (currently):
```tsx
      {/* SVG canvas */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
        >
```
to:
```tsx
      {/* SVG canvas */}
      <div ref={canvasRef} className="flex-1 min-h-0 relative overflow-hidden">
        <svg
          width="100%"
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ maxWidth: '100%' }}
        >
```

**Step 2: Verify**

- Reach a Dashboard where the Entity Graph widget has ≥2 nodes and ≥1 edge (later eras once relationships are authored; E_GILDED after its dilemmas). If empty, the widget shows the "No connections mapped yet" state — that's fine and already responsive.
- `preview_resize` preset `mobile`; `preview_screenshot`.
  Expected: the graph fills the widget width, nodes spread across the taller canvas (not squished into a 500×320 letterbox), labels/emoji legible, legend + node-detail panel stack below without overflow.
- `preview_resize` preset `desktop`; `preview_screenshot`.
  Expected: graph looks essentially as before at the widget's natural width.

**Step 3: `bun run build`** → no type errors.

**Step 4: Commit**

```bash
git add src/components/widgets/EntityGraphWidget.tsx
git commit -m "feat(responsive): size EntityGraph to its container via useElementWidth"
```

---

## Task 13: PatchChain — dedicated vertical mobile layout

This is the largest task. The desktop corkboard SVG is ~1564px wide and cannot be made legible by scaling. On phones we render a **vertical, stacked, HTML** layout instead: eras top-to-bottom; within each era, catalyst pills and patch cards as full-width cards; dependencies shown as "leads to →" chips. The desktop SVG is unchanged and simply hidden below `md`.

**Files:**
- Modify: `src/components/PatchChain.tsx`

**Step 1: Read the current file top-to-bottom first**

The component computes `byEra`, `catalystsByAnchorPatch`, `patchPositions`, then renders one `<div className="pk-corkboard overflow-x-auto p-3"><svg>…</svg></div>`, followed by a legend and a `selectedCatalystId` dossier card. You will (a) wrap the existing SVG board in `hidden md:block`, (b) add a new `md:hidden` vertical layout that reuses the same data + `selectedCatalystId` state, and (c) leave the legend and dossier shared below both.

**Step 2: Add a label lookup and hide the desktop board below `md`**

In `src/components/PatchChain.tsx`, change the opening of the returned JSX (currently):
```tsx
  return (
    <div>
      <div className="pk-corkboard overflow-x-auto p-3">
        <svg
          width={svgW}
          height={svgH}
```
to:
```tsx
  // patchId → human label, for the mobile "leads to" chips
  const patchLabel = (id: string): string => PATCH_DEPENDENCIES[id]?.label ?? id

  return (
    <div>
      {/* Desktop / tablet: the evidence-board SVG (unchanged), hidden on phones */}
      <div className="hidden md:block pk-corkboard overflow-x-auto p-3">
        <svg
          width={svgW}
          height={svgH}
```

Find the closing of that board `</svg></div>` (immediately before the `{/* Legend */}` comment):
```tsx
        </svg>
      </div>

      {/* Legend */}
```
and insert the entire mobile layout between the board's closing `</div>` and the Legend. Replace those lines with:
```tsx
        </svg>
      </div>

      {/* Phones: vertical stacked chain — eras top-to-bottom */}
      <div className="md:hidden pk-corkboard p-3 space-y-5">
        {ERA_ORDER_ALL.map(eraId => {
          const patches = byEra[eraId] ?? []
          if (patches.length === 0) return null
          const meta = eraMeta[eraId]
          const accent = meta?.visualIdentity.accentColor ?? '#94a3b8'
          return (
            <section key={eraId}>
              {/* Era header — washi-tape style */}
              <div
                className="inline-flex items-center gap-1.5 px-2 py-1 mb-2 font-mono text-[11px] font-bold tracking-wide"
                style={{ backgroundColor: accent + '2b', border: `1px solid ${accent}cc`, color: accent }}
              >
                {meta?.icon ? <span>{meta.icon}</span> : null}
                <span>{ERA_LABELS[eraId] ?? eraId}</span>
              </div>

              <div className="space-y-2">
                {patches.map(pid => {
                  const node = PATCH_DEPENDENCIES[pid]
                  const isActive = activePatchIds.has(pid)
                  const anchoredCats = catalystsByAnchorPatch[pid] ?? []
                  return (
                    <div key={pid} className="space-y-2">
                      {/* Catalyst pills anchored above this patch */}
                      {anchoredCats.map(cat => {
                        const isEncountered = state.dashboardWidgets.some(
                          w => w.id === `widget_catalyst_${cat.id}`,
                        )
                        const catActive = cat.connectedPatchIds.some(p => activePatchIds.has(p))
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            disabled={!isEncountered}
                            onClick={() =>
                              isEncountered &&
                              setSelectedCatalystId(selectedCatalystId === cat.id ? null : cat.id)
                            }
                            className={`w-full text-start flex items-center gap-2 px-2.5 py-1.5 border transition-colors ${
                              catActive
                                ? 'border-violet-400 bg-violet-950/40'
                                : 'border-violet-700/60 bg-violet-950/20'
                            } ${isEncountered ? 'hover:border-violet-300 cursor-pointer' : 'opacity-70 cursor-default'}`}
                          >
                            <span className="text-violet-300">⚡</span>
                            <span className="font-mono text-[10px] text-violet-300 flex-shrink-0">{cat.year}</span>
                            <span className="font-mono text-[11px] font-bold text-violet-100 leading-tight">
                              {shortCatalystLabel(cat.titleEn)}
                            </span>
                          </button>
                        )
                      })}

                      {/* Patch card */}
                      <div
                        className={`flex border ${
                          isActive
                            ? 'border-rose-700 bg-rose-950/20'
                            : 'border-dashed border-ink-700 bg-ink-900'
                        }`}
                      >
                        <div
                          className="w-1 flex-shrink-0"
                          style={{ backgroundColor: isActive ? '#f43f5e' : accent }}
                        />
                        <div className="flex-1 min-w-0 p-2.5">
                          <div className={`font-mono text-[9px] tracking-wide ${isActive ? 'text-rose-300' : 'text-ink-500'}`}>
                            {pid}
                          </div>
                          <div className={`font-mono text-xs font-bold leading-tight ${isActive ? 'text-white' : 'text-ink-200'}`}>
                            {node?.label}
                          </div>
                          {node?.enables && node.enables.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {node.enables.map(targetId => {
                                const chainActive = isActive && activePatchIds.has(targetId)
                                return (
                                  <span
                                    key={targetId}
                                    className={`font-mono text-[9px] px-1.5 py-0.5 border ${
                                      chainActive
                                        ? 'border-rose-700 text-rose-300'
                                        : 'border-ink-700 text-ink-500'
                                    }`}
                                  >
                                    → {patchLabel(targetId)}
                                  </span>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {/* Legend */}
```

**Step 3: Confirm the desktop wrapper still closes correctly**

The outer `<div>` opened at the top of the return still wraps: the `hidden md:block` board, the new `md:hidden` list, the legend, and the dossier. Do not remove the outer `<div>` or the trailing legend/dossier blocks — they are shared.

**Step 4: Type-check**

Run: `bun run build`
Expected: no type errors. (`node.enables`, `node.label`, `catalystsByAnchorPatch`, `shortCatalystLabel`, `ERA_LABELS`, `eraMeta` are all already in scope.)

**Step 5: Verify at all four viewports**

- Advance to a Dashboard with ≥1 active patch (finish at least one E_GILDED dilemma so a patch is confirmed).
- `preview_resize` preset `mobile`; `preview_screenshot` + `preview_snapshot`.
  Expected: **no** wide horizontal SVG; instead a vertical list — era headers, catalyst pills, and patch cards stacked full-width. Active patches have a rose left-spine + solid border; pending patches are dashed. "→ leads to" chips list downstream patches. Encountered catalyst pills are tappable.
- Tap an encountered catalyst pill; `preview_snapshot`.
  Expected: the shared dossier card (`selectedCatalystId`) opens below with the CatalystCardWidget — same behavior as desktop.
- `preview_resize` preset `tablet` (768) and `desktop` (1280); `preview_screenshot`.
  Expected: the original corkboard SVG reappears (the vertical list is hidden at `md`+). No double-rendering visible.
- `preview_resize {width: 320}`: vertical list still fits, no page overflow.

**Step 6: Commit**

```bash
git add src/components/PatchChain.tsx
git commit -m "feat(responsive): dedicated vertical PatchChain layout for phones"
```

---

## Task 14: EraIntro & remaining flow screens — polish + RTL fix

**Files:**
- Modify: `src/components/EraIntro.tsx`
- (Verify only, likely no change: `src/components/PartyPick.tsx`, `src/components/PartyDeduction.tsx`, `src/components/CatalystGate.tsx`, `src/components/PlayerSetup.tsx`, `src/components/GameOver.tsx`)

**Step 1: Fix the physical-direction class in EraIntro (RTL correctness)**

`src/components/EraIntro.tsx:86` uses `right-4` (physical) for the language toggle — it should be logical so it flips under Hebrew RTL. Change (currently):
```tsx
        className="fixed top-4 right-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors z-10"
```
to:
```tsx
        className="fixed top-4 end-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors z-10"
```

**Step 2: Scale down the two oversized EraIntro icons on phones (optional but recommended)**

Change the cinematic icon (currently):
```tsx
            <div
              className="text-7xl"
```
to:
```tsx
            <div
              className="text-6xl sm:text-7xl"
```
And the info-card icon (currently):
```tsx
          <div className="text-5xl mb-4">{meta.icon}</div>
```
to:
```tsx
          <div className="text-4xl sm:text-5xl mb-4">{meta.icon}</div>
```

**Step 3: Verify the untouched flow screens are already OK at 375px**

Walk the whole hot-seat flow on `preview_resize` preset `mobile`, `preview_screenshot` at each, and confirm no overflow / clipping:
- **PlayerSetup** (name entry) — inputs fit, add/remove buttons reachable.
- **EraIntro** cinematic + info card — title/tagline wrap; language toggle sits at the logical end in both EN and HE.
- **CatalystGate** — the `text-7xl md:text-9xl` year fits a 4-digit year at 375; title/narrative wrap.
- **PartyPick** — the party grid is single-column (`grid-cols-1 md:grid-cols-2`); dilemma text readable.
- **PartyDeduction** — options stack full-width; question readable.
- **GameOver** — final standings + patch album fit; medals don't overflow.

If any of these overflows, apply the same patterns used above (base `grid-cols-1`, `flex-wrap`, `max-w-*` already caps width, add `truncate`/`min-w-0` where a flex child won't shrink) and note the change in the commit. If all are clean, no code change beyond Steps 1–2.

**Step 4: `bun run build`** → no type errors.

**Step 5: Commit**

```bash
git add src/components/EraIntro.tsx
# add any other flow-screen files you had to touch in Step 3
git commit -m "fix(responsive): EraIntro RTL toggle + phone icon scaling; verify flow screens"
```

---

## Task 15: InteractiveMap — cheap forward-looking responsive fix (dead code)

**Context:** `InteractiveMap` is **not mounted anywhere** (grep: only its own definition). We do **not** redesign it. But it consumes live `era_dashboard.geo_distribution` data and may be reintroduced, so we apply a low-cost fix using the already-tested `fitCellSize` helper so it can't overflow if remounted. If you prefer strict YAGNI, you may instead skip this task and simply record in the commit/PR that the file is dead — either is acceptable. The steps below do the cheap fix.

**Files:**
- Modify: `src/components/InteractiveMap.tsx`

**Step 1: Compute a responsive cell size from the container width**

In `src/components/InteractiveMap.tsx`, change the imports (currently):
```tsx
import { useGame } from '../store/GameContext'
import { stateGrid, mapCellSize, mapGap } from '../data/map'
```
to:
```tsx
import { useGame } from '../store/GameContext'
import { stateGrid, mapCellSize, mapGap } from '../data/map'
import { useElementWidth } from '../hooks/useElementWidth'
import { fitCellSize } from '../utils/responsive'
```

Change the dimension setup (currently):
```tsx
  const svgW = 13 * mapCellSize
  const svgH = 9 * mapCellSize
  const size = mapCellSize - mapGap * 2
```
to:
```tsx
  const [mapRef, mapW] = useElementWidth<HTMLDivElement>()
  const cell = fitCellSize(mapW, 13, { min: 22, max: mapCellSize })
  const svgW = 13 * cell
  const svgH = 9 * cell
  const size = cell - mapGap * 2
```

Change the map column wrapper + `x`/`y` math. First the wrapper (currently):
```tsx
      <div className="flex-1 min-w-0">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full" style={{ maxHeight: 380 }}>
```
to:
```tsx
      <div ref={mapRef} className="flex-1 min-w-0">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full" style={{ maxHeight: 380 }}>
```
Then the per-cell coordinates (currently):
```tsx
            const x = col * mapCellSize + mapGap
            const y = row * mapCellSize + mapGap
```
to:
```tsx
            const x = col * cell + mapGap
            const y = row * cell + mapGap
```

**Step 2: Type-check**

Run: `bun run build`
Expected: no type errors. (Because the component is unmounted there is no preview to observe; the `fitCellSize` behavior is already covered by Task 1's unit tests.)

**Step 3: Commit**

```bash
git add src/components/InteractiveMap.tsx
git commit -m "fix(responsive): make InteractiveMap cell size container-relative (dead code, defensive)"
```

---

## Task 16: Full-flow verification pass at every breakpoint

**Files:** none unless stragglers are found (then fix + re-commit per the patterns above)

**REQUIRED SUB-SKILL:** @superpowers:verification-before-completion

**Step 1: Fresh build**

Run: `bun run build`
Expected: clean `tsc && vite build`, no errors.

**Step 2: Play the full hot-seat flow at 375px (primary target)**

`preview_resize` preset `mobile`, then walk every phase end to end with 3–4 players:
`SETUP → ERA_INTRO → CATALYST_GATE → DASHBOARD (+MiniDashboard, +GlossaryPanel, +expanded timeline, +PatchChain vertical) → PARTY_PICK → PARTY_DEDUCTION → PARTY_VOTE → DILEMMA_REVEAL (+WorldComparison) → ERA_SCORE_BOARD → … → GAME_OVER`.

At each phase run `preview_console_logs (level: "error")` and `preview_screenshot`. **Expected:** no runtime errors; no element clipped or pushed off-screen; no page-level horizontal scrollbar anywhere.

**Step 3: Spot-check the extremes**

- `preview_resize {width: 320, height: 720}` on Dashboard, PartyVote, ScoreBoard, DilemmaModal reveal — confirm nothing overflows at the narrow bound.
- `preview_resize` preset `tablet` (768) and `desktop` (1280) — confirm the desktop experience is unchanged (PatchChain SVG board back, multi-column grids, anchored MiniDashboard popover).

**Step 4: RTL pass**

Toggle Hebrew (⇄) and repeat Step 2's key screens on `mobile`. **Expected:** drawers/sheets anchor to the correct logical side; the EraIntro language toggle sits at the logical end; no left/right mirroring bugs.

**Step 5: Capture proof + final unit-test run**

- `bun test src/utils/responsive.test.ts` → all green.
- `preview_screenshot` the Dashboard (vertical PatchChain) and the DILEMMA_REVEAL at `mobile` as the "after" proof to share with the user.

**Step 6: Fix any stragglers found, then commit**

```bash
git add -A
git commit -m "test(responsive): full-flow mobile verification pass at 320/375/768/1280"
```

---

## Done criteria

- [ ] `bun run build` passes (tsc + vite build, no errors).
- [ ] `bun test src/utils/responsive.test.ts` passes.
- [ ] The full hot-seat flow is playable and legible at **375px** with no horizontal overflow and no console errors.
- [ ] Nothing breaks at **320px**; desktop (1280) is visually unchanged from before.
- [ ] PatchChain shows a vertical stacked layout on phones and the SVG corkboard on `md`+.
- [ ] EntityGraph sizes to its container; MiniDashboard and GlossaryPanel are full-width sheets/drawers on phones.
- [ ] RTL/Hebrew layout is correct at 375px.
- [ ] `InteractiveMap`'s dead-code status is recorded (fixed defensively or explicitly noted).

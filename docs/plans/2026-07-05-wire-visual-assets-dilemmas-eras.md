# Wire Generated Visual Assets into Dilemmas & Era Gates Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make the already-generated era hero images and dilemma scene images actually render in `EraIntro` (era gate) and the dilemma flow (`PartyPick`, `DilemmaModal`), which currently show only emoji/text and ignore the art on disk.

**Architecture:** The asset files already follow a deterministic naming convention keyed off existing data IDs (`eraId.toLowerCase()`, `dilemmaId.toLowerCase()`). Add one small pure-function module (`src/utils/assetPaths.ts`) to compute dilemma image paths from `currentDilemma.id`, populate the pre-existing (currently `null`) `heroImagePath` field in `eraMeta.ts` for the 6 eras that have hero art, then render `<img>` banners in the three components with `onError` fallback so a future dilemma/era without generated art degrades gracefully instead of showing a broken image icon.

**Tech Stack:** React 18 + TypeScript, Tailwind CSS, `bun:test` for the pure-function test.

---

## Ground truth (verified on disk before writing this plan)

- `public/images/eras/{id}_hero.jpg` exists for all 6 eras: `e_gilded`, `e_progressive`, `e_new_deal`, `e_great_society`, `e_managed_care`, `e_aca_era`.
- `public/images/dilemmas/{id}.jpg` exists for all 16 dilemmas, 1:1 matching `dilemma.id.toLowerCase()` (e.g. `D_E0_VAX` → `d_e0_vax.jpg`).
- `src/data/eraMeta.ts` already declares `media.heroImagePath: string | null` on `EraMediaAssets` (line 13) — every era currently has it hardcoded to `null` (lines 50, 79, 108, 137, 166, 195 as of this writing). This is the field the era gate should read.
- `Dilemma` (`src/types/index.ts:157`) has no image field at all, and no component references `/images/...` anywhere in `src/` — confirmed via `grep -rn "images/eras\|images/dilemmas" src/` returning nothing.
- `src/components/EraIntro.tsx` (era gate) renders only `meta.icon` (emoji) — no image.
- `src/components/PartyPick.tsx` (first dilemma screen) renders only text — no image. It already has a working `<img>` + `onError` fallback pattern for party SVGs (lines 64-70) to copy.
- `src/components/DilemmaModal.tsx` (dilemma reveal screen) renders only text — no image.
- Character portraits, patch icons, and the 5 missing per-era parallax cinematic scenes are **out of scope** for this plan — the user's ask is specifically dilemmas and era gates. Character/patch art wiring can be a follow-up plan.

---

## Task 1: Add the dilemma image path helper

**Files:**
- Create: `src/utils/assetPaths.ts`
- Test: `src/utils/assetPaths.test.ts`

**Step 1: Write the failing test**

```ts
import { describe, expect, test } from 'bun:test'
import { getDilemmaImagePath } from './assetPaths'

describe('getDilemmaImagePath', () => {
  test('lowercases the dilemma id into the generated-asset path', () => {
    expect(getDilemmaImagePath('D_E0_VAX')).toBe('/images/dilemmas/d_e0_vax.jpg')
  })
  test('handles multi-underscore ids', () => {
    expect(getDilemmaImagePath('D_E1_SHEPPARD_TOWNER')).toBe('/images/dilemmas/d_e1_sheppard_towner.jpg')
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/utils/assetPaths.test.ts`
Expected: FAIL - `Cannot find module './assetPaths'`

**Step 3: Write minimal implementation**

```ts
export function getDilemmaImagePath(dilemmaId: string): string {
  return `/images/dilemmas/${dilemmaId.toLowerCase()}.jpg`
}
```

**Step 4: Run test to verify it passes**

Run: `bun test src/utils/assetPaths.test.ts`
Expected: PASS (2 tests)

**Step 5: Commit**

```bash
git add src/utils/assetPaths.ts src/utils/assetPaths.test.ts
git commit -m "feat: add dilemma image path helper"
```

---

## Task 2: Populate `heroImagePath` in eraMeta.ts

**Files:**
- Modify: `src/data/eraMeta.ts`

**Step 1: Replace each era's `heroImagePath: null` with its real path**

Six one-line edits (all inside each era's `media: { ... }` block):

- `E_GILDED` (currently line 50): `heroImagePath: null,` -> `heroImagePath: '/images/eras/e_gilded_hero.jpg',`
- `E_PROGRESSIVE` (currently line 79): -> `heroImagePath: '/images/eras/e_progressive_hero.jpg',`
- `E_NEW_DEAL` (currently line 108): -> `heroImagePath: '/images/eras/e_new_deal_hero.jpg',`
- `E_GREAT_SOCIETY` (currently line 137): -> `heroImagePath: '/images/eras/e_great_society_hero.jpg',`
- `E_MANAGED_CARE` (currently line 166): -> `heroImagePath: '/images/eras/e_managed_care_hero.jpg',`
- `E_ACA_ERA` (currently line 195): -> `heroImagePath: '/images/eras/e_aca_era_hero.jpg',`

**Step 2: Type-check**

Run: `bun run build`
Expected: no new TypeScript errors (field type is already `string | null`, so a string literal satisfies it).

**Step 3: Commit**

```bash
git add src/data/eraMeta.ts
git commit -m "feat: populate era hero image paths"
```

---

## Task 3: Render the hero image on the era gate

**Files:**
- Modify: `src/components/EraIntro.tsx:82-137` (the "info card" screen - the second screen shown after the cinematic splash is tapped away)

**Step 1: Add the banner image above the card content**

Insert immediately after the opening `<div className="w-full max-w-2xl">` (line 91), before the era-index badge row (line 92):

```tsx
{meta.media.heroImagePath && (
  <div className="mb-4 border overflow-hidden aspect-[16/9]" style={{ borderColor: 'var(--era-accent)' }}>
    <img
      src={meta.media.heroImagePath}
      alt={loc(meta.media.heroImageAlt)}
      className="w-full h-full object-cover"
      onError={(e) => { (e.target as HTMLImageElement).closest('div')!.style.display = 'none' }}
    />
  </div>
)}
```

This follows the existing `onError` graceful-degradation pattern already used for party SVGs in `PartyPick.tsx:64-70` - if an era is added later without generated art, the block just disappears instead of showing a broken-image icon.

**Step 2: Manual verification (no automated test - this is a render/visual change)**

Run: `bun run dev`, open the app, click through `PlayerSetup` -> tap the cinematic splash to reach the info-card screen for `E_GILDED`. Confirm the hero image renders above the era-index badge, inside the accent-colored border, cropped to 16:9 via `object-cover`.

Advance through eras (or temporarily set `state.currentEraIndex` via React DevTools) to spot-check at least one more era, e.g. `E_ACA_ERA`.

**Step 3: Commit**

```bash
git add src/components/EraIntro.tsx
git commit -m "feat: render era hero image on era gate"
```

---

## Task 4: Render the dilemma image on the party-pick screen

**Files:**
- Modify: `src/components/PartyPick.tsx:43-51`

**Step 1: Import the helper and add the banner**

Add import at top:

```tsx
import { getDilemmaImagePath } from '../utils/assetPaths'
```

Insert the banner right after the opening `<div className="w-full max-w-3xl">` (line 45), before the `party_pick_step` label (line 46):

```tsx
<div className="mb-4 border border-ink-700 overflow-hidden aspect-[21/9]">
  <img
    src={getDilemmaImagePath(currentDilemma.id)}
    alt=""
    className="w-full h-full object-cover"
    onError={(e) => { (e.target as HTMLImageElement).closest('div')!.style.display = 'none' }}
  />
</div>
```

`alt=""` because the image is decorative - the dilemma's narrative text (`the_historical_dilemma`, rendered just below) already carries the content for screen readers.

**Step 2: Manual verification**

Run: `bun run dev`, play through to the first dilemma of `E_GILDED` (`D_E0_VAX`). Confirm the banner shows `d_e0_vax.jpg` above the topic heading. Confirm layout doesn't break in Hebrew (`dir="rtl"`) - the image row has no directional content, so it should be unaffected, but check visually.

**Step 3: Commit**

```bash
git add src/components/PartyPick.tsx
git commit -m "feat: render dilemma scene image on party-pick screen"
```

---

## Task 5: Render the dilemma image on the reveal screen

**Files:**
- Modify: `src/components/DilemmaModal.tsx:20-23`

**Step 1: Import the helper and add the banner**

Add import at top:

```tsx
import { getDilemmaImagePath } from '../utils/assetPaths'
```

Insert right after the opening `<div className="max-w-2xl mx-auto px-4 py-8 pb-24">` (line 22), before the `{/* -- Party positions -- */}` comment (line 24):

```tsx
<div className="mb-6 border border-ink-700 overflow-hidden aspect-[21/9]">
  <img
    src={getDilemmaImagePath(currentDilemma.id)}
    alt=""
    className="w-full h-full object-cover"
    onError={(e) => { (e.target as HTMLImageElement).closest('div')!.style.display = 'none' }}
  />
</div>
```

**Step 2: Manual verification**

Run: `bun run dev`, play through `D_E0_VAX` to the reveal screen. Confirm the same scene image reappears at the top of the reveal, above the party-positions grid.

**Step 3: Commit**

```bash
git add src/components/DilemmaModal.tsx
git commit -m "feat: render dilemma scene image on reveal screen"
```

---

## Task 6: Full regression pass

**Step 1: Type-check the whole project**

Run: `bun run build`
Expected: exits 0, no TypeScript errors.

**Step 2: Run the full test suite**

Run: `bun test`
Expected: all tests pass, including the new `assetPaths.test.ts`.

**Step 3: Manual pass through the dev server**

Run: `bun run dev`. For at least 3 dilemmas spanning different eras (e.g. `D_E0_VAX`, `D_E3_MEDICAID_FEDERAL`, `D_E5_MANDATE`) and at least 2 era gates (`E_GILDED`, `E_MANAGED_CARE`):
- Confirm the era hero image and dilemma scene image render correctly (no broken-image icons, no layout shift breaking surrounding text).
- Toggle EN/HE language and confirm RTL layout is unaffected by the new image blocks.
- Temporarily rename one image file on disk (e.g. `d_e0_vax.jpg` -> `d_e0_vax.jpg.bak`) and reload to confirm the `onError` fallback hides the block cleanly instead of showing a broken-image icon, then rename it back.

**Step 4: Commit (if any fixes were needed)**

```bash
git add -A
git commit -m "fix: address regressions from asset wiring pass"
```

(Skip this commit if no fixes were needed.)

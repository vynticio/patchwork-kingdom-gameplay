# Plan 10 — Graphic Asset Prompt Generator

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a Bun script that traverses all game content and generates a detailed, ready-to-use AI image prompt for every visual asset the game needs. Outputs a Markdown manifest (for humans) and a JSON file (for tooling). No manual cataloguing — the script derives everything from `gameData` and `eraMeta`.

**Why this is a process, not a component:** Graphic assets are created outside the codebase (Midjourney, DALL-E, Stable Diffusion, or a human illustrator). The generator's job is to make that handoff precise: every prompt must specify era, style reference, subject, mood, and technical constraints. The manifest is the brief that an artist or AI image tool receives.

**When to run:** After Plan 07 (Era Visual Identity) is complete and `eraMeta` includes font/palette info per era. The visual identity data feeds directly into prompt style specifications. Running it before Plan 07 will still produce useful prompts, but the style fields will be generic.

**Dependency:** None for the script itself. Recommended to run after Plan 07 for best style specificity.

**Output files (not committed to game source — committed to `docs/assets/`):**
- `docs/assets/asset-manifest.md` — human-readable list with prompts and status
- `docs/assets/prompts.json` — machine-readable for any tooling
- `docs/assets/asset-checklist.md` — which assets exist (by `public/` path) vs. which are missing

---

## Task AP-1: Define the asset categories and prompt templates

**Context:** The game needs visual assets in 5 categories. Each has a fixed prompt structure that the generator fills from game data.

### Category 1 — Era Hero Images
One per era. Full-width cinematic image shown on the cinematic intro screen.

**Prompt template:**
```
[STYLE] A [MEDIUM], [ERA-PERIOD] scene depicting [ERA-SUBJECT], 
[MOOD]. [COLOR_PALETTE]. Highly detailed, historically accurate, 
cinematic composition, no text, no watermarks. 
Aspect ratio: 16:9. Resolution: 1920×1080.
```

Variables per era:
- `STYLE`: derived from `eraMeta.visualIdentity.fontHeading` (e.g. Playfair Display → "engraving style, cross-hatching")
- `ERA-PERIOD`: `era.years`
- `ERA-SUBJECT`: hand-authored per era (not in current data; see Task AP-2)
- `MOOD`: hand-authored per era
- `COLOR_PALETTE`: derived from `eraMeta.visualIdentity` accent and gradient colors

### Category 2 — Character Portraits
One per character per era (evolution portrait). Square crop, consistent framing across eras.

**Prompt template:**
```
[STYLE] Portrait of [CHARACTER-ROLE] in [ERA-PERIOD] America, 
[PHYSICAL-CONTEXT]. Institutional authority visible in posture and dress. 
[ERA-MOOD]. No background clutter. Square composition 1:1.
```

Variables:
- `CHARACTER-ROLE`: derived from `character.entity_type` + `evolution.displayed_name`
- `ERA-PERIOD`: from era
- `PHYSICAL-CONTEXT`: from `evolution.meta_vibe` (paraphrased)

### Category 3 — Organization Logos
One per organization-type character. Stylized period-appropriate institutional mark.

**Prompt template:**
```
Institutional emblem or seal for a [ORGANIZATION-TYPE] in [ERA-PERIOD] America. 
[STYLE]. Simple, bold, period-accurate typography if any. 
Transparent background. Square format 512×512.
```

### Category 4 — Patch / Event Illustrations
One per structural patch. Small icon-scale illustration representing the institutional change.

**Prompt template:**
```
[STYLE] symbolic icon representing [PATCH-CONCEPT] in American healthcare policy, 
[ERA-PERIOD]. Abstract-to-semi-representational. 
Monochromatic with [ERA-ACCENT-COLOR] highlight. Square 512×512.
```

### Category 5 — Dilemma Scene Images (optional)
One per dilemma. A scene depicting the moment of contested decision.

**Prompt template:**
```
[STYLE] Historical scene: [DILEMMA-TOPIC] debate, [ERA-PERIOD] America. 
Two or more figures representing opposing institutional interests. 
[ERA-MOOD]. Documentary photography style or period illustration. 16:9.
```

---

## Task AP-2: Add per-era prompt metadata to eraMeta

**File:** `src/data/eraMeta.ts`

Each era needs 3 hand-authored fields that the script uses to fill prompt templates:

**Step 1:** Add to `EraDisplayMeta`:

```typescript
export interface EraPromptMeta {
  heroSubject: string       // what the hero image depicts (en only — prompts are English)
  heroMood: string          // atmospheric descriptor
  characterStyle: string    // period-specific visual style for portraits
  illustrationStyle: string // e.g. "woodblock print", "halftone photograph", "oil painting"
}

// Add to EraDisplayMeta:
promptMeta: EraPromptMeta
```

**Step 2:** Fill in `promptMeta` for all 6 eras:

```typescript
E_GILDED: {
  // ...existing fields...
  promptMeta: {
    heroSubject: 'an industrial factory floor with workers, steam machinery, and patent medicine advertisements on the walls',
    heroMood: 'gritty, smoky, industrial optimism shadowed by exploitation',
    characterStyle: 'formal Victorian portrait, gaslight shadows, heavy wool and silk',
    illustrationStyle: 'steel engraving, cross-hatching, monochrome with amber highlights',
  },
},
E_PROGRESSIVE: {
  promptMeta: {
    heroSubject: 'a reformers\' meeting hall with charts, graphs, and newspaper headlines about public health',
    heroMood: 'earnest, institutional, urgent but hopeful',
    characterStyle: 'Edwardian formal, high collar, wire-rim glasses, civic gravitas',
    illustrationStyle: 'halftone newspaper illustration, sepia-toned, documentary realism',
  },
},
E_NEW_DEAL: {
  promptMeta: {
    heroSubject: 'a government public works building under construction, WPA mural style, workers and bureaucrats side by side',
    heroMood: 'monumental, collective determination, cautious optimism',
    characterStyle: 'Depression-era formal wear, determined expression, utilitarian',
    illustrationStyle: 'WPA poster art, flat bold colors, geometric forms, heroic scale',
  },
},
E_GREAT_SOCIETY: {
  promptMeta: {
    heroSubject: 'a congressional signing ceremony with civil rights leaders and elderly citizens looking on',
    heroMood: 'triumphant but incomplete, the gap between promise and delivery visible',
    characterStyle: '1960s business formal, optimistic affect, civil-era idealism',
    illustrationStyle: 'mid-century modernism, clean lines, editorial illustration style',
  },
},
E_MANAGED_CARE: {
  promptMeta: {
    heroSubject: 'a corporate boardroom with insurance actuarial charts, HMO brochures, and cost-benefit spreadsheets',
    heroMood: 'clinical efficiency masking human cost, the aesthetics of managerial rationality',
    characterStyle: '1980s power suit, confident and numerical, slightly predatory',
    illustrationStyle: 'corporate graphic design circa 1985, teal and burgundy, sans-serif precision',
  },
},
E_ACA_ERA: {
  promptMeta: {
    heroSubject: 'a healthcare.gov webpage alongside a protest sign and a hospital billing statement — three things existing at once',
    heroMood: 'fragmented optimism, bureaucratic complexity barely contained',
    characterStyle: 'contemporary professional, diverse, exhausted idealism',
    illustrationStyle: 'flat digital illustration, contemporary icon aesthetic, muted modern palette',
  },
},
```

**Step 3:** Type-check:
```bash
bun run build
```

**Step 4:** Commit:
```bash
git add src/data/eraMeta.ts
git commit -m "feat(asset-prompts): add promptMeta to eraMeta for all 6 eras"
```

---

## Task AP-3: Write the prompt generator script

**File:** Create `scripts/generate-asset-prompts.ts`

**Step 1:** Create the `scripts/` directory:
```bash
mkdir -p scripts
```

**Step 2:** Write the script. It imports game data directly (this is a build-time script, not a component — GL-8 does not apply here):

```typescript
#!/usr/bin/env bun
/**
 * Asset Prompt Generator
 * Run: bun scripts/generate-asset-prompts.ts
 * Output: docs/assets/asset-manifest.md, docs/assets/prompts.json, docs/assets/asset-checklist.md
 */

import { gameData, eraOrder } from '../src/data/gameData'
import { eraMeta } from '../src/data/eraMeta'
import { existsSync } from 'fs'
import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

interface AssetPrompt {
  id: string
  category: 'era_hero' | 'character_portrait' | 'org_logo' | 'patch_icon' | 'dilemma_scene'
  label: string
  expectedPath: string       // relative to /public
  prompt: string
  negativePrompt: string
  aspectRatio: '16:9' | '1:1' | '4:3'
  eraId: string
  sourceId: string
}

const prompts: AssetPrompt[] = []

// ── Era Hero Images ────────────────────────────────────────────────────────────
for (const eraId of eraOrder) {
  const era = gameData.timeline.eras[eraId]
  const meta = eraMeta[eraId]
  if (!meta?.promptMeta) continue

  const { heroSubject, heroMood, illustrationStyle, characterStyle } = meta.promptMeta
  const palette = `${meta.visualIdentity.accentColor} as dominant accent, ${meta.visualIdentity.gradientFrom} background`

  prompts.push({
    id: `era_hero_${eraId}`,
    category: 'era_hero',
    label: `Era Hero: ${era.name.en} (${era.years})`,
    expectedPath: `images/eras/${eraId.toLowerCase()}_hero.jpg`,
    prompt: `${illustrationStyle} — ${heroSubject}. ${heroMood}. Color palette: ${palette}. Highly detailed, historically accurate, cinematic composition, no text, no watermarks.`,
    negativePrompt: 'text, watermark, modern elements, cartoonish, anime, photograph (if illustration style), illustration (if photo style)',
    aspectRatio: '16:9',
    eraId,
    sourceId: eraId,
  })
}

// ── Character Portraits ────────────────────────────────────────────────────────
for (const [charId, character] of Object.entries(gameData.registry.characters)) {
  for (const [eraId, evolution] of Object.entries(character.evolution_history)) {
    const era = gameData.timeline.eras[eraId]
    const meta = eraMeta[eraId]
    if (!era || !meta?.promptMeta) continue

    const { characterStyle, illustrationStyle } = meta.promptMeta
    const roleDescription = `${character.entity_type === 'organization' ? 'institutional representative of' : 'individual occupying the role of'} ${evolution.displayed_name.en}`

    prompts.push({
      id: `char_portrait_${charId}_${eraId}`,
      category: 'character_portrait',
      label: `Portrait: ${evolution.displayed_name.en} in ${era.name.en}`,
      expectedPath: `images/characters/${charId}_${eraId.toLowerCase()}.jpg`,
      prompt: `${illustrationStyle} portrait of ${roleDescription} in ${era.years} America. ${evolution.meta_vibe.en}. ${characterStyle}. No background clutter. Square composition.`,
      negativePrompt: 'modern clothing, anachronistic elements, text, watermark, full body (bust only)',
      aspectRatio: '1:1',
      eraId,
      sourceId: charId,
    })
  }
}

// ── Organization Logos ─────────────────────────────────────────────────────────
const orgCharacters = Object.entries(gameData.registry.characters)
  .filter(([, c]) => c.entity_type === 'organization' || c.entity_type === 'political_party')

for (const [charId, character] of orgCharacters) {
  // Use earliest era evolution for the base logo
  const firstEraId = Object.keys(character.evolution_history)[0]
  const evolution = character.evolution_history[firstEraId]
  const era = gameData.timeline.eras[firstEraId]
  const meta = eraMeta[firstEraId]
  if (!era || !meta?.promptMeta) continue

  prompts.push({
    id: `org_logo_${charId}`,
    category: 'org_logo',
    label: `Org Logo: ${character.name}`,
    expectedPath: `images/orgs/${charId.toLowerCase()}_logo.png`,
    prompt: `Institutional emblem or seal for ${evolution.displayed_name.en}, a ${character.entity_type.replace('_', ' ')} in ${era.years} America. ${meta.promptMeta.illustrationStyle}. Simple, bold, period-accurate. Transparent background. No literal depictions of people.`,
    negativePrompt: 'photographs, realistic faces, modern design, watermark, text other than stylized monogram',
    aspectRatio: '1:1',
    eraId: firstEraId,
    sourceId: charId,
  })
}

// ── Patch Icons ────────────────────────────────────────────────────────────────
for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
  const meta = eraMeta[eraId]
  if (!meta?.promptMeta) continue

  for (const dilemma of Object.values(era.dilemmas)) {
    const debt = dilemma.historical_truth_node.structural_debt_generated
    const concept = debt.patch_name.en

    prompts.push({
      id: `patch_icon_${debt.patch_id}`,
      category: 'patch_icon',
      label: `Patch Icon: ${concept}`,
      expectedPath: `images/patches/${debt.patch_id.toLowerCase()}.png`,
      prompt: `${meta.promptMeta.illustrationStyle} symbolic icon representing "${concept}" in American healthcare policy, ${era.years}. Abstract to semi-representational. Monochromatic with ${meta.visualIdentity.accentColor} highlight. Square format.`,
      negativePrompt: 'realistic, photographic, text, watermark, faces',
      aspectRatio: '1:1',
      eraId,
      sourceId: debt.patch_id,
    })
  }
}

// ── Dilemma Scene Images ───────────────────────────────────────────────────────
for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
  const meta = eraMeta[eraId]
  if (!meta?.promptMeta) continue

  for (const dilemma of Object.values(era.dilemmas)) {
    prompts.push({
      id: `dilemma_scene_${dilemma.id}`,
      category: 'dilemma_scene',
      label: `Dilemma Scene: ${dilemma.topic.en}`,
      expectedPath: `images/dilemmas/${dilemma.id.toLowerCase()}.jpg`,
      prompt: `${meta.promptMeta.illustrationStyle} — historical scene depicting the debate over "${dilemma.topic.en}", ${era.years} America. ${meta.promptMeta.heroMood}. Two or more figures representing opposing institutional interests. No text overlays.`,
      negativePrompt: 'text, watermark, anachronistic elements, cartoonish',
      aspectRatio: '16:9',
      eraId,
      sourceId: dilemma.id,
    })
  }
}

// ── Output ─────────────────────────────────────────────────────────────────────
mkdirSync('docs/assets', { recursive: true })

// JSON
writeFileSync('docs/assets/prompts.json', JSON.stringify(prompts, null, 2))
console.log(`✓ Written docs/assets/prompts.json — ${prompts.length} prompts`)

// Markdown manifest
const categoryOrder = ['era_hero', 'character_portrait', 'org_logo', 'patch_icon', 'dilemma_scene'] as const
const categoryLabels: Record<string, string> = {
  era_hero: 'Era Hero Images',
  character_portrait: 'Character Portraits',
  org_logo: 'Organization Logos',
  patch_icon: 'Patch Icons',
  dilemma_scene: 'Dilemma Scene Images',
}

let md = `# Asset Prompt Manifest\n\nGenerated: ${new Date().toISOString()}\nTotal assets: ${prompts.length}\n\n`
md += `> Copy each prompt verbatim into your image generation tool. Negative prompts are listed separately.\n\n`
md += `---\n\n`

for (const cat of categoryOrder) {
  const group = prompts.filter(p => p.category === cat)
  md += `## ${categoryLabels[cat]} (${group.length})\n\n`
  for (const p of group) {
    const exists = existsSync(join('public', p.expectedPath))
    const status = exists ? '✅ EXISTS' : '⬜ MISSING'
    md += `### ${status} — ${p.label}\n`
    md += `**Path:** \`public/${p.expectedPath}\`  \n`
    md += `**Ratio:** ${p.aspectRatio}  \n\n`
    md += `**Prompt:**\n\`\`\`\n${p.prompt}\n\`\`\`\n\n`
    md += `**Negative prompt:**\n\`\`\`\n${p.negativePrompt}\n\`\`\`\n\n---\n\n`
  }
}

writeFileSync('docs/assets/asset-manifest.md', md)
console.log('✓ Written docs/assets/asset-manifest.md')

// Checklist
const missing = prompts.filter(p => !existsSync(join('public', p.expectedPath)))
const present = prompts.filter(p => existsSync(join('public', p.expectedPath)))

let checklist = `# Asset Checklist\n\nGenerated: ${new Date().toISOString()}\n\n`
checklist += `**${present.length}/${prompts.length} assets present**\n\n`
checklist += `## Missing (${missing.length})\n\n`
for (const p of missing) {
  checklist += `- [ ] \`public/${p.expectedPath}\` — ${p.label}\n`
}
checklist += `\n## Present (${present.length})\n\n`
for (const p of present) {
  checklist += `- [x] \`public/${p.expectedPath}\` — ${p.label}\n`
}

writeFileSync('docs/assets/asset-checklist.md', checklist)
console.log('✓ Written docs/assets/asset-checklist.md')
console.log(`\nSummary: ${present.length} present, ${missing.length} missing`)
```

**Step 3:** Add the script to `package.json` scripts:

```json
"generate-prompts": "bun scripts/generate-asset-prompts.ts"
```

**Step 4:** Commit:
```bash
git add scripts/generate-asset-prompts.ts package.json
git commit -m "feat(asset-prompts): add generate-asset-prompts script"
```

---

## Task AP-4: Run the generator and verify output

**Step 1:** Run the generator:
```bash
bun run generate-prompts
```

Expected output:
```
✓ Written docs/assets/prompts.json — N prompts
✓ Written docs/assets/asset-manifest.md
✓ Written docs/assets/asset-checklist.md
Summary: 0 present, N missing
```

**Step 2:** Open `docs/assets/asset-manifest.md`. Verify:
- One entry per era hero (6 total)
- One entry per character × era evolution
- One entry per organization character (logos)
- One entry per patch (one per dilemma)
- One entry per dilemma scene

**Step 3:** Spot-check one prompt — pick Era 1 (E_GILDED) hero. Verify the prompt includes the era years, the subject from `promptMeta.heroSubject`, and the style from `promptMeta.illustrationStyle`.

**Step 4:** Commit the generated output files:
```bash
git add docs/assets/
git commit -m "feat(asset-prompts): initial generated asset manifest and checklist"
```

---

## Task AP-5: Document the asset delivery workflow

**File:** Create `docs/assets/DELIVERY_GUIDE.md`

```markdown
# Asset Delivery Guide

## How to add a new asset

1. Generate the image using the prompt from `asset-manifest.md`.
2. Export at the specified resolution and aspect ratio.
3. Place the file at the `Path` listed in the manifest (e.g. `public/images/eras/e_gilded_hero.jpg`).
4. Run `bun run generate-prompts` — the checklist will show the asset as ✅ EXISTS.
5. Reference the path in `eraMeta` (for era heroes) or the relevant data file.

## Naming conventions

- Use `snake_case` for all filenames.
- Era IDs match the game data keys (e.g. `e_gilded`, `e_progressive`).
- Character IDs match `gameData.registry.characters` keys.
- Patch IDs match `structural_debt_generated.patch_id` values.

## Re-running the generator

Run any time game data changes:
```bash
bun run generate-prompts
```

The generator is idempotent — running it again does not remove or overwrite existing assets.

## Prompt usage

Prompts are optimized for Midjourney v6 syntax by default.  
For DALL-E 3: remove the aspect ratio suffix, add "detailed illustration" at the end.  
For Stable Diffusion XL: use the negative prompt field in the UI.
```

**Commit:**
```bash
git add docs/assets/DELIVERY_GUIDE.md
git commit -m "docs(asset-prompts): add asset delivery guide"
```

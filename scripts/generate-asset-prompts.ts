#!/usr/bin/env bun
/**
 * Asset Prompt Generator
 * Run: bun run generate-prompts
 * Output: docs/assets/asset-manifest.md, docs/assets/prompts.json, docs/assets/asset-checklist.md
 *
 * This is a build-time script — GL-8 does not apply here.
 * It imports game data directly to derive every visual asset the game needs.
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
  expectedPath: string   // relative to /public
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

  const { heroSubject, heroMood, illustrationStyle } = meta.promptMeta
  const palette = `${meta.visualIdentity.accentColor} as dominant accent, dark ${meta.visualIdentity.gradientFrom} background`

  prompts.push({
    id: `era_hero_${eraId}`,
    category: 'era_hero',
    label: `Era Hero: ${era.name.en} (${era.years})`,
    expectedPath: `images/eras/${eraId.toLowerCase()}_hero.jpg`,
    prompt: `${illustrationStyle} — ${heroSubject}. ${heroMood}. Color palette: ${palette}. Highly detailed, historically accurate, cinematic composition, no text, no watermarks. Aspect ratio 16:9.`,
    negativePrompt: 'text, watermark, modern elements, cartoonish, anime',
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
    const roleType = character.entity_type === 'organization'
      ? 'institutional representative of'
      : 'individual occupying the role of'
    const roleDesc = `${roleType} ${evolution.displayed_name.en}`

    prompts.push({
      id: `char_portrait_${charId}_${eraId}`,
      category: 'character_portrait',
      label: `Portrait: ${evolution.displayed_name.en} in ${era.name.en}`,
      expectedPath: `images/characters/${charId}_${eraId.toLowerCase()}.jpg`,
      prompt: `${illustrationStyle} portrait of ${roleDesc} in ${era.years} America. ${evolution.meta_vibe.en}. ${characterStyle}. No background clutter. Square composition.`,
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
  const firstEraId = Object.keys(character.evolution_history)[0]
  if (!firstEraId) continue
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
if (present.length > 0) {
  checklist += `\n## Present (${present.length})\n\n`
  for (const p of present) {
    checklist += `- [x] \`public/${p.expectedPath}\` — ${p.label}\n`
  }
}

writeFileSync('docs/assets/asset-checklist.md', checklist)
console.log('✓ Written docs/assets/asset-checklist.md')
console.log(`\nSummary: ${present.length} present, ${missing.length} missing`)

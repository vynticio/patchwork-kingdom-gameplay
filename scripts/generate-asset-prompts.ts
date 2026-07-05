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
  category: 'era_hero' | 'character_portrait' | 'org_logo' | 'patch_icon' | 'dilemma_scene' | 'parallax_scene' | 'parallax_layer'
  label: string
  expectedPath: string   // relative to /public
  prompt: string
  negativePrompt: string
  aspectRatio: '16:9' | '1:1' | '4:3' | '32:9'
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

// ── Cinematic Parallax Scenes ────────────────────────────────────────────────────
// Each era is authored as a single cinematic long-shot composed of six structural
// elements (period+style, distant background, left/right midground lateral assets,
// separate legible text panels, foreground, placed character sprites, atmospherics).
// From one spec the generator emits BOTH:
//   1. a composed "parallax_scene" master prompt — the full cinematic brief, and
//   2. four spec-consistent "parallax_layer" production prompts (sky / farBg /
//      midGround / foreground) that map onto the real render slots in
//      public/images/parallax/, keeping every layer faithful to the master vision.
// The lateral assets, text panels and sprites are always described as DISTINCT,
// independently-movable assets so the parallax rig can separate their depth planes.
interface ParallaxSceneSpec {
  style:      string   // 1. Period & artistic render style
  skyLayer:   string   //    sky/atmosphere band (drives the sky layer)
  distantBg:  string   // 2. Distant background layer (deep perspective, scale)
  midLeft:    string   // 3a. Midground lateral asset — LEFT
  midRight:   string   // 3b. Midground lateral asset — RIGHT
  panels:     string   // 3c. Posters / text panels as SEPARATE, legible assets
  foreground: string   // 4. Foreground layer spanning the width
  sprites:    string   // 5. Active character sprites in motion, placed between planes
  atmospherics: string // 6. Atmospherics & lighting that unify the layers
}

const PARALLAX_SCENES: Record<string, ParallaxSceneSpec> = {
  E_GILDED: {
    style:      'An ultra-wide, highly detailed 19th-century steel engraving with dense cross-hatching, monochrome tonal print warmed by amber gaslight highlights, depicting an American industrial mill district at dusk, 1882 — gritty industrial optimism shadowed by exploitation',
    skyLayer:   'Overcast industrial sky, orange-grey coal smoke and steam drifting upward across an amber-tinged darkness, low sooty sun',
    distantBg:  'a hazy skyline of brick factory smokestacks belching coal smoke over a river, tenement rooftops and church spires receding into soot',
    midLeft:    'a five-storey brick textile mill facade with arched iron-framed windows glowing from within, an external fire-escape ladder and a timber loading dock, workers visible as silhouettes at the glass',
    midRight:   'an ornate cast-iron druggist and patent-medicine emporium beside a fraternal "sick-benefit society" lodge hall with a columned entrance',
    panels:     'as separate, legible engraved broadside panels distinct from the buildings — a patent-medicine bill reading "DR. KILMER\'S SWAMP-ROOT · CURES ALL ILLS", a poster "RADAM\'S MICROBE KILLER", and a lodge placard "ODD FELLOWS MUTUAL AID — SICK BENEFITS 5¢/WK"',
    foreground: 'a rugged cobblestone street spanning the full width with a horse-drawn delivery cart, stacked wooden crates and barrels, a gaslit iron lamppost and gutter puddles catching the light',
    sprites:    'mill workers in flat caps trudging toward the gate (left), a top-hatted factory owner conferring with a frock-coated physician outside the druggist (right/midground), and a newsboy hawking papers beside a shawled woman carrying a sick child (foreground)',
    atmospherics: 'drifting coal smoke and steam, pooled amber gaslight, dusty shafts of light cutting between the buildings, soot-heavy air',
  },
  E_PROGRESSIVE: {
    style:      'An ultra-wide halftone newspaper-illustration in muted sepia and blue-grey ink-dot texture, documentary realism, depicting a Progressive-Era civic street at pre-dawn, 1912 — earnest, urgent but hopeful',
    skyLayer:   'A cold pre-dawn steel-grey sky with mist and locomotive steam diffusing upward, first thin shafts of early sun',
    distantBg:  'a receding city skyline crowned by a great iron-and-glass railway trainshed and a domed state capitol, mist and engine steam rising between them',
    midLeft:    'a settlement-house public-health tenement clinic with a stone stoop and a signboard, sanitary inspectors gathered on the steps',
    midRight:   'a grand insurance-company headquarters flanked by a state-legislature portico with Corinthian columns and ledger-grid windows',
    panels:     'as separate, legible easel-and-kiosk panels distinct from the buildings — a reform broadsheet "COMPULSORY HEALTH INSURANCE — A.A.L.L. STANDARD BILL", a mortality chart "TYPHOID DEATHS PER 1,000", and a newspaper headline board "DOCTORS SPLIT ON STATE PLAN"',
    foreground: 'a wet cobbled boulevard with streetcar tracks spanning the width, a public drinking fountain, bundled newspaper stacks and an upturned soapbox',
    sprites:    'a woman reformer in a long coat addressing a small crowd from the soapbox (midground), physicians in bowler hats arguing over a pamphlet (right), and a labor organizer handing out leaflets beside a visiting nurse with a black medical bag (foreground)',
    atmospherics: 'cold diffuse pre-dawn mist, drifting steam, fine halftone grain, thin low-angle sunbeams',
  },
  E_NEW_DEAL: {
    style:      'An ultra-wide WPA poster illustration with flat bold color blocks, geometric heroic forms and a silkscreen texture, depicting a New Deal public-works and public-health scene, 1938 — monumental collective determination and cautious optimism',
    skyLayer:   'Heroic storm clouds breaking to release a dramatic shaft of light, deep greens and ochres, god-rays fanning down',
    distantBg:  'a river valley with a monumental concrete dam and power-line towers marching to the horizon under the breaking sky',
    midLeft:    'an unfinished federal county-hospital facade with raw-stone classical columns wrapped in scaffolding, a crane arm swinging a beam',
    midRight:   'a red-brick union hall beside a Social Security field office with bold geometric signage and a queue at the door',
    panels:     'as separate, legible WPA-style poster panels distinct from the buildings — "WORK · SECURITY — SOCIAL SECURITY ACT 1935", "GROUP HOSPITALIZATION 3¢ A DAY — BLUE CROSS", and a mural banner "HEALTH IS A PUBLIC TRUST"',
    foreground: 'a gravel-and-plank construction floor spanning the width with wheelbarrows, stacked steel beams, a surveyor\'s tripod and coiled cable',
    sprites:    'hard-hatted workers carrying a steel beam in heroic silhouette (left), a federal administrator and a labor leader shaking hands over unrolled blueprints (midground), and a Depression-era family queuing at the field office beside a WPA public-health nurse (foreground)',
    atmospherics: 'dramatic god-rays through breaking cloud, flat poster-graphic shadows, drifting construction dust and haze',
  },
  E_GREAT_SOCIETY: {
    style:      'An ultra-wide mid-century-modern editorial illustration with clean lines, flat optimistic color and a subtle print texture, depicting a Great Society civic ceremony on the Capitol grounds, 1965 — triumphant but visibly incomplete',
    skyLayer:   'A deep clear federal-blue sky with an American flag rippling at the top of the frame, bright civic daylight',
    distantBg:  'the US Capitol dome and flanking white-marble wings against the blue, a distant modernist hospital tower on the skyline',
    midLeft:    'a white-marble government portico where a signing ceremony proceeds under the colonnade, television news cameras on tripods',
    midRight:   'a modernist community hospital and a newly-integrated waiting-room wing with a "MEDICARE ENROLLMENT" storefront office',
    panels:     'as separate, legible banner and placard assets distinct from the buildings — "MEDICARE · MEDICAID — 1965", a civil-rights placard "HEALTH CARE IS A RIGHT", and a clinic sign "NOW SERVING ALL PATIENTS"',
    foreground: 'wide white-marble steps spanning the width with a microphone-clustered podium, scattered enrollment leaflets and rows of folding chairs',
    sprites:    'a president-figure signing at a desk with elderly citizens looking on beneath the portico (mid-left), civil-rights leaders and a nurse escorting an elderly couple (mid-right), and a young volunteer with enrollment clipboards crossing the steps (foreground)',
    atmospherics: 'crisp bright civic daylight, clean modernist shadows, faint flashbulb glints from the press',
  },
  E_MANAGED_CARE: {
    style:      'An ultra-wide 1980s corporate graphic-design render in teal and burgundy with sans-serif precision, a glossy airbrush finish over a faint grid texture, depicting a finance-district hospital-and-insurance plaza at blue hour, 1985 — clinical efficiency masking human cost',
    skyLayer:   'A cold blue-black night sky reflected across mirrored corporate-tower facades, a distant hospital sign glowing',
    distantBg:  'a night skyline of glass-and-steel towers reflecting one another in cold blue-black, sign-light haze along the horizon',
    midLeft:    'a mirrored-glass HMO corporate tower with a lit lobby, a revolving door and an abstract logo wall (no real brand)',
    midRight:   'a hospital admitting wing under an illuminated "EMERGENCY" canopy beside a billing-office window with actuarial charts glowing inside',
    panels:     'as separate, legible backlit brochure and billboard panels distinct from the buildings — "MANAGED CARE — MORE CARE, LESS COST", "CHOOSE YOUR NETWORK PROVIDER", and a spreadsheet screen "COST PER MEMBER PER MONTH"',
    foreground: 'a polished granite plaza floor in deep perspective spanning the width with a chrome brochure rack, bollards, a bus-stop bench and a rain sheen',
    sprites:    'suited executives with briefcases striding across the plaza (left), a physician and an insurance actuary reviewing a clipboard under the ER canopy (right), and a worried patient at the billing window beside a hurrying courier (foreground)',
    atmospherics: 'cold neon and fluorescent glow pooling on wet reflective surfaces, blue-hour haze, sign-light casting colored pools between the planes',
  },
  E_ACA_ERA: {
    style:      'An ultra-wide contemporary flat digital illustration with clean icon-style shapes and a muted modern palette accented in cyan, subtle gradient grain, depicting a present-day healthcare enrollment plaza, 2014 — fragmented optimism, bureaucratic complexity barely contained',
    skyLayer:   'A flat diffuse overcast sky with soft screen-glow accents, thin cyan gradient haze',
    distantBg:  'an overcast suburban skyline of medical office parks and a data-server building, a small capitol dome on the far horizon',
    midLeft:    'a modern glass clinic and navigator enrollment storefront with digital signage and an accessibility ramp',
    midRight:   'a hospital finance office beside a pharmacy and an oversized smartphone kiosk displaying an enrollment app',
    panels:     'as separate, legible screen-and-sign assets distinct from the buildings — "HEALTHCARE.GOV — ENROLL NOW", a protest placard "COVERAGE FOR ALL", and a hospital statement "AMOUNT DUE: $4,812.00 — OUT OF NETWORK"',
    foreground: 'a wide sidewalk plaza spanning the width with a bus shelter carrying an insurance ad, a laptop on a folding enrollment table, bollards and a bike rack',
    sprites:    'a navigator helping an applicant at the enrollment table (midground), a small cluster of sign-carrying protesters (left), and a family reading a hospital bill beside a delivery courier (foreground)',
    atmospherics: 'flat diffuse overcast daylight, soft glowing screen light, thin gradient haze, cyan UI accents',
  },
}

// Composed master cinematic prompt — the full six-element scene brief per era.
function composeParallaxScene(s: ParallaxSceneSpec): string {
  return (
    `${s.style}. ` +
    `The deep distant background layer shows ${s.distantBg}. ` +
    `A prominent midground lateral asset on the LEFT: ${s.midLeft}. ` +
    `On the RIGHT: ${s.midRight}. ` +
    `Poster and text panels are rendered ${s.panels}. ` +
    `The wide foreground layer, spanning the full frame: ${s.foreground}. ` +
    `Multiple active character sprites in motion are placed in the deep perspective space between the midground assets and the foreground — ${s.sprites} — every figure rendered as a distinct, active sprite separate from the buildings. ` +
    `Atmospherics and lighting: ${s.atmospherics}. ` +
    `Broad, deep, ultra-wide cinematic long-shot explicitly composed for multi-layer parallax, each depth plane and lateral asset separable; no watermarks, no modern logos.`
  )
}

// The four production layers map onto the real render slots. Each is derived from the
// same spec so it stays faithful to the master scene, and each still carries the
// technical constraints the parallax rig needs (tileable band, silhouette-friendly,
// legible over text overlay).
const LAYER_TECH = 'Ultra-wide panoramic banner (2560×720px), seamlessly tileable horizontally. Silhouette-friendly mid-to-dark palette that keeps bright UI text overlaid on top legible. Isolated depth plane on a transparent or flat background for parallax compositing.'

const parallaxLayerDescs = (s: ParallaxSceneSpec): Record<string, string> => ({
  sky:        `${s.style}. Sky / atmosphere plane only: ${s.skyLayer}. ${s.atmospherics}`,
  farBg:      `${s.style}. Distant background plane only: ${s.distantBg}`,
  midGround:  `${s.style}. Midground plane: on the left, ${s.midLeft}; on the right, ${s.midRight}; with separate legible text panels ${s.panels} — panels drawn as their own distinct elements`,
  foreground: `${s.style}. Foreground plane: ${s.foreground}. Distinct active character sprites in the near space, each a separable element: ${s.sprites}`,
})

for (const [eraId, spec] of Object.entries(PARALLAX_SCENES)) {
  // 1 — composed master cinematic scene
  prompts.push({
    id:           `parallax_scene_${eraId}`,
    category:     'parallax_scene',
    label:        `Cinematic Parallax Scene: ${eraId}`,
    expectedPath: `images/parallax/${eraId.toLowerCase()}_scene.jpg`,
    prompt:       composeParallaxScene(spec),
    negativePrompt: 'watermark, real brand logos, flat single-plane composition, cropped square, blurry mush, text outside the designated panels',
    aspectRatio:  '32:9',
    eraId,
    sourceId:     `parallax_scene_${eraId}`,
  })

  // 2 — four spec-consistent production layers
  for (const [layerName, desc] of Object.entries(parallaxLayerDescs(spec))) {
    prompts.push({
      id:           `parallax_${eraId}_${layerName}`,
      category:     'parallax_layer',
      label:        `Parallax: ${eraId} — ${layerName}`,
      expectedPath: `images/parallax/${eraId.toLowerCase()}_${layerName}.png`,
      prompt:       `${desc}. ${LAYER_TECH} No text or logos embedded except the legible panels noted above.`,
      negativePrompt: 'unwanted watermarks, real brand logos, photorealistic, bright washed-out background, white sky, light-coloured ground',
      aspectRatio:  '32:9',
      eraId,
      sourceId:     `parallax_${eraId}_${layerName}`,
    })
  }
}

// ── Output ─────────────────────────────────────────────────────────────────────
mkdirSync('docs/assets', { recursive: true })

// JSON
writeFileSync('docs/assets/prompts.json', JSON.stringify(prompts, null, 2))
console.log(`✓ Written docs/assets/prompts.json — ${prompts.length} prompts`)

// Markdown manifest
const categoryOrder = ['era_hero', 'character_portrait', 'org_logo', 'patch_icon', 'dilemma_scene', 'parallax_scene', 'parallax_layer'] as const
const categoryLabels: Record<string, string> = {
  era_hero: 'Era Hero Images',
  character_portrait: 'Character Portraits',
  org_logo: 'Organization Logos',
  patch_icon: 'Patch Icons',
  dilemma_scene: 'Dilemma Scene Images',
  parallax_scene: 'Cinematic Parallax Scenes (composed six-element master brief)',
  parallax_layer: 'Parallax Layer Art (spec-consistent production layers)',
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

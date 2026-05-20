#!/usr/bin/env bun
/**
 * B-1: Split gameData.ts into per-era modules.
 * Run once: bun scripts/split-game-data.ts
 * After running: update gameData.ts to import the era files.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs'

const src = readFileSync('src/data/gameData.ts', 'utf-8')
const lines = src.split('\n')

// 1-indexed line numbers (verified with Python against the actual file)
const eras = [
  { id: 'E_GILDED',        keyLine: 796,  endLine: 1163 },
  { id: 'E_PROGRESSIVE',   keyLine: 1166, endLine: 1476 },
  { id: 'E_NEW_DEAL',      keyLine: 1479, endLine: 1846 },
  { id: 'E_GREAT_SOCIETY', keyLine: 1849, endLine: 2196 },
  { id: 'E_MANAGED_CARE',  keyLine: 2199, endLine: 2565 },
  { id: 'E_ACA_ERA',       keyLine: 2568, endLine: 2935 },
]

mkdirSync('src/data/eras', { recursive: true })

for (const { id, keyLine, endLine } of eras) {
  // Slice inner lines: 1-indexed [keyLine+1 .. endLine-1] → 0-indexed [keyLine .. endLine-2]
  const innerLines = lines.slice(keyLine, endLine - 1)

  // Remove the 6-space indent that was present inside gameData.timeline.eras
  const deIndented = innerLines.map(l =>
    l.startsWith('      ') ? l.slice(6) : l
  )

  const out = [
    "import type { Era } from '../../types'",
    '',
    `export const ${id}: Era = {`,
    ...deIndented,
    '}',
    '',
  ].join('\n')

  const filename = `src/data/eras/${id.toLowerCase()}.ts`
  writeFileSync(filename, out)
  console.log(`✓ ${filename}  (${innerLines.length} inner lines)`)
}

console.log('\nDone. Now update src/data/gameData.ts to import the era files.')

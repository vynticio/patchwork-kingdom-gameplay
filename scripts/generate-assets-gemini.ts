#!/usr/bin/env bun
/**
 * Gemini Image Asset Generator
 *
 * Reads the prompts produced by `bun run generate-prompts` (docs/assets/prompts.json)
 * and renders each one into an actual image file under `public/` using Google's
 * Gemini image model (a.k.a. "Nano Banana", model id `gemini-2.5-flash-image`).
 *
 * Setup:
 *   1. Get an API key from https://aistudio.google.com/apikey
 *   2. Add it to a `.env` file at the repo root:  GEMINI_API_KEY=your_key_here
 *      (Bun loads .env automatically. .env is gitignored.)
 *
 * Usage:
 *   bun run generate-assets                       # generate every MISSING asset
 *   bun run generate-assets --force               # regenerate everything (overwrite)
 *   bun run generate-assets --category=parallax_scene
 *   bun run generate-assets --era=E_GILDED,E_ACA_ERA
 *   bun run generate-assets --id=parallax_scene_E_GILDED
 *   bun run generate-assets --dry-run             # print the plan, generate nothing
 *   bun run generate-assets --limit=5 --concurrency=3
 *   bun run generate-assets --concurrency=1 --delay=1000   # slowest / safest pacing
 *   bun run generate-assets --model=gemini-2.5-flash-image # Nano Banana (default)
 *
 * Pacing: never fires all requests at once — at most `--concurrency` (default 2) are
 * in flight, and request starts are spaced ≥ `--delay` ms apart (default 500).
 *
 * This is a build-time script — GL-8 does not apply.
 */

import { existsSync, mkdirSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'

// ── Types (mirror scripts/generate-asset-prompts.ts output) ─────────────────────
interface AssetPrompt {
  id: string
  category: string
  label: string
  expectedPath: string   // relative to /public
  prompt: string
  negativePrompt: string
  aspectRatio: string    // e.g. '16:9' | '1:1' | '4:3' | '32:9'
  eraId: string
  sourceId: string
}

// ── CLI parsing ─────────────────────────────────────────────────────────────────
function parseArgs(argv: string[]) {
  const flags: Record<string, string | boolean> = {}
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue
    const [k, v] = arg.slice(2).split('=')
    flags[k] = v === undefined ? true : v
  }
  return flags
}
const args = parseArgs(process.argv.slice(2))

const csv = (v: unknown): string[] =>
  typeof v === 'string' ? v.split(',').map(s => s.trim()).filter(Boolean) : []

const FORCE = Boolean(args.force)
const DRY_RUN = Boolean(args['dry-run'])
// "Nano Banana" — Google's GA image model id is `gemini-2.5-flash-image`.
const MODEL = typeof args.model === 'string' ? args.model : 'gemini-2.5-flash-image'
const LIMIT = typeof args.limit === 'string' ? parseInt(args.limit, 10) : Infinity
// Max requests in flight at any moment (default 2 — conservative for image-model rate limits).
const CONCURRENCY = typeof args.concurrency === 'string' ? Math.max(1, parseInt(args.concurrency, 10)) : 2
// Minimum gap between the START of consecutive requests, to smooth out bursts (ms).
const DELAY_MS = typeof args.delay === 'string' ? Math.max(0, parseInt(args.delay, 10)) : 500
const FILTER_CATEGORIES = csv(args.category)
const FILTER_ERAS = csv(args.era)
const FILTER_IDS = csv(args.id)
const PROMPTS_PATH = 'docs/assets/prompts.json'
const PUBLIC_DIR = 'public'

// ── Gemini supported aspect ratios — map ours onto the nearest supported one ─────
// gemini-2.5-flash-image supports: 1:1 2:3 3:2 3:4 4:3 4:5 5:4 9:16 16:9 21:9
const SUPPORTED_RATIOS = new Set(['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'])
function mapAspectRatio(ratio: string): string {
  if (SUPPORTED_RATIOS.has(ratio)) return ratio
  // 32:9 (our ultra-wide parallax banners) → widest supported
  if (ratio === '32:9') return '21:9'
  return '16:9' // safe default
}

// ── Env / key ────────────────────────────────────────────────────────────────────
const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
if (!API_KEY && !DRY_RUN) {
  console.error('✗ GEMINI_API_KEY not set. Add it to a .env file at the repo root:')
  console.error('    GEMINI_API_KEY=your_key_here')
  console.error('  Get a key at https://aistudio.google.com/apikey')
  process.exit(1)
}

// ── Load prompts ─────────────────────────────────────────────────────────────────
if (!existsSync(PROMPTS_PATH)) {
  console.error(`✗ ${PROMPTS_PATH} not found. Run \`bun run generate-prompts\` first.`)
  process.exit(1)
}
const allPrompts: AssetPrompt[] = JSON.parse(await Bun.file(PROMPTS_PATH).text())

// ── Build the work list ──────────────────────────────────────────────────────────
let queue = allPrompts.filter(p => {
  if (FILTER_IDS.length && !FILTER_IDS.includes(p.id)) return false
  if (FILTER_CATEGORIES.length && !FILTER_CATEGORIES.includes(p.category)) return false
  if (FILTER_ERAS.length && !FILTER_ERAS.includes(p.eraId)) return false
  if (!FORCE && existsSync(join(PUBLIC_DIR, p.expectedPath))) return false
  return true
})
if (Number.isFinite(LIMIT)) queue = queue.slice(0, LIMIT)

const skipped = allPrompts.length - queue.length
console.log(`Model: ${MODEL} (Nano Banana)`)
console.log(`Assets to generate: ${queue.length}  (skipping ${skipped} — filtered or already present)`)
console.log(`Pacing: max ${CONCURRENCY} request(s) in flight, ≥${DELAY_MS}ms between request starts — not all at once.`)
if (queue.length === 0) {
  console.log('Nothing to do. Use --force to regenerate existing assets.')
  process.exit(0)
}

if (DRY_RUN) {
  for (const p of queue) {
    console.log(`  • ${p.id}  →  public/${p.expectedPath}  [${p.aspectRatio} → ${mapAspectRatio(p.aspectRatio)}]`)
  }
  console.log(`\nDry run — no images generated. Remove --dry-run to execute.`)
  process.exit(0)
}

// ── Gemini image call (REST, dependency-free) ────────────────────────────────────
const ENDPOINT = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`

interface GeminiPart {
  text?: string
  inlineData?: { mimeType: string; data: string }
}

async function generateImage(p: AssetPrompt): Promise<{ mimeType: string; bytes: Buffer }> {
  const aspect = mapAspectRatio(p.aspectRatio)
  const promptText =
    `${p.prompt}\n\nComposition: ${aspect} aspect ratio.` +
    (p.negativePrompt ? `\nAvoid: ${p.negativePrompt}.` : '')

  const body = {
    contents: [{ role: 'user', parts: [{ text: promptText }] }],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: { aspectRatio: aspect },
    },
  }

  const MAX_ATTEMPTS = 4
  let lastErr: unknown
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(`${ENDPOINT(MODEL)}?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const text = await res.text()
        // 429 / 5xx are retryable; 4xx (except 429) are not
        if (res.status === 429 || res.status >= 500) {
          throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`)
        }
        throw Object.assign(new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`), { fatal: true })
      }

      const json = await res.json()
      const parts: GeminiPart[] = json?.candidates?.[0]?.content?.parts ?? []
      const imagePart = parts.find(part => part.inlineData?.data)
      if (!imagePart?.inlineData) {
        const textPart = parts.find(part => part.text)?.text
        throw new Error(`No image in response${textPart ? ` (model said: ${textPart.slice(0, 160)})` : ''}`)
      }
      return {
        mimeType: imagePart.inlineData.mimeType,
        bytes: Buffer.from(imagePart.inlineData.data, 'base64'),
      }
    } catch (err: any) {
      lastErr = err
      if (err?.fatal) break
      if (attempt < MAX_ATTEMPTS) {
        const backoff = 1000 * 2 ** (attempt - 1)
        console.log(`    retry ${attempt}/${MAX_ATTEMPTS - 1} in ${backoff}ms — ${err.message}`)
        await new Promise(r => setTimeout(r, backoff))
      }
    }
  }
  throw lastErr
}

// ── Run with a strict shared-queue pool + global throttle ────────────────────────
// A shared cursor guarantees at most CONCURRENCY requests are ever in flight, and
// the pool is self-balancing (a worker that finishes early pulls the next item
// instead of idling). A global throttle spaces out request *starts* so we never
// fire a burst, even at CONCURRENCY > 1.
let done = 0
let failed = 0
let cursor = 0
let nextStartAt = 0
const failures: { id: string; error: string }[] = []
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

// Reserve the next allowed start time so request starts are globally spaced by DELAY_MS.
async function throttle() {
  if (DELAY_MS <= 0) return
  const now = Date.now()
  const startAt = Math.max(now, nextStartAt)
  nextStartAt = startAt + DELAY_MS
  if (startAt > now) await sleep(startAt - now)
}

async function worker() {
  while (true) {
    const i = cursor++
    if (i >= queue.length) return
    const p = queue[i]
    const outPath = join(PUBLIC_DIR, p.expectedPath)
    await throttle()
    try {
      const { bytes } = await generateImage(p)
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, bytes)
      done++
      console.log(`✓ [${done + failed}/${queue.length}] ${p.id} → public/${p.expectedPath} (${(bytes.length / 1024).toFixed(0)} KB)`)
    } catch (err: any) {
      failed++
      failures.push({ id: p.id, error: err?.message ?? String(err) })
      console.log(`✗ [${done + failed}/${queue.length}] ${p.id} — ${err?.message ?? err}`)
    }
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker))

console.log(`\nDone. ${done} generated, ${failed} failed.`)
if (failures.length) {
  console.log('Failures:')
  for (const f of failures) console.log(`  - ${f.id}: ${f.error}`)
  console.log('\nRe-run to retry just the failures (present files are skipped automatically).')
  process.exit(1)
}
console.log('Run `bun run generate-prompts` to refresh the asset checklist (assets now show ✅).')

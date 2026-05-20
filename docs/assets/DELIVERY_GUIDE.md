# Asset Delivery Guide

## How to add a new asset

1. Generate the image using the prompt from `asset-manifest.md`.
2. Export at the specified resolution and aspect ratio.
3. Place the file at the `Path` listed in the manifest (e.g. `public/images/eras/e_gilded_hero.jpg`).
4. Run `bun run generate-prompts` — the checklist will update to show ✅ EXISTS.
5. Reference the path in `eraMeta` (for era heroes: `media.heroImagePath`) or the relevant data file.

## Naming conventions

- Use `snake_case` for all filenames.
- Era IDs match the game data keys (e.g. `e_gilded`, `e_progressive`).
- Character IDs match `gameData.registry.characters` keys.
- Patch IDs match `structural_debt_generated.patch_id` values.
- Dilemma IDs match `era.dilemmas` keys.

## Re-running the generator

Run any time game data changes:

```bash
bun run generate-prompts
```

The generator is idempotent — running it again does not remove or overwrite existing assets.

## Prompt usage

Prompts are written for Midjourney v6 syntax by default.

**For DALL-E 3:** Remove the aspect ratio suffix. Add "detailed illustration" at the end.

**For Stable Diffusion XL:** Use the negative prompt field in the SD UI. Append `--ar 16:9` or `--ar 1:1` at the prompt end for Midjourney.

**For human illustrators:** The prompt serves as a creative brief. The `label`, `aspectRatio`, and `category` fields define deliverable specs.

## Asset categories

| Category | Count per game | Format | Ratio |
|---|---|---|---|
| Era Hero Images | 6 | JPG | 16:9 |
| Character Portraits | 1 per character × era | JPG | 1:1 |
| Organization Logos | 1 per org/party character | PNG (transparent) | 1:1 |
| Patch Icons | 1 per dilemma | PNG | 1:1 |
| Dilemma Scene Images | 1 per dilemma | JPG | 16:9 |

## Integration checklist

After placing a new asset:

- [ ] File is in `public/images/...` (not `src/`) so Vite serves it at `/images/...`
- [ ] `eraMeta[eraId].media.heroImagePath` is updated for era hero images
- [ ] `bun run build` passes (TypeScript still clean)
- [ ] `bun run generate-prompts` shows the asset as ✅ EXISTS

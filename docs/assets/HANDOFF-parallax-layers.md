# HANDOFF — Parallax Layer Asset Pipeline (resume here)

*Written 2026-07-02. A previous session generated 69 of 87 assets from `docs/assets/prompts.json`. This doc lets a fresh session continue the remaining 18 parallax layers exactly where we stopped.*

## Current status

**DONE (verified at their `expectedPath` under `public/`):**

- 6 era heroes → `public/images/eras/` (Pollinations, 1015×580)
- 18 character portraits → `public/images/characters/` (Pollinations, 768×768)
- 16 dilemma scenes → `public/images/dilemmas/` (Pollinations)
- 6 parallax scene fallbacks → `public/images/parallax/*_scene.jpg` (Pollinations, 1448×407)
- 16 patch icons + 1 org logo → `public/images/patches/`, `public/images/orgs/` (hand-coded SVGs rasterized via cairosvg; generator source kept in the session scratchpad, regenerate-able)
- Parallax layers 1–6 of 24:
  - `e_gilded_sky.png`, `e_gilded_farBg.png`, `e_gilded_midGround.png`, `e_gilded_foreground.png`
  - `e_progressive_sky.png`, `e_progressive_farBg.png`

**REMAINING (18 layers, in this order):**

1. `parallax_E_PROGRESSIVE_midGround` → `images/parallax/e_progressive_midGround.png` ← **NEXT (prompt 7 of 24)**
2. `parallax_E_PROGRESSIVE_foreground`
3. `parallax_E_NEW_DEAL_sky` / `farBg` / `midGround` / `foreground`
4. `parallax_E_GREAT_SOCIETY_sky` / `farBg` / `midGround` / `foreground`
5. `parallax_E_MANAGED_CARE_sky` / `farBg` / `midGround` / `foreground`
6. `parallax_E_ACA_ERA_sky` / `farBg` / `midGround` / `foreground`

To re-check status at any time:

```python
# run from patchwork-kingdom/
import json, os
prompts = json.load(open('docs/assets/prompts.json'))
missing = [x['id'] for x in prompts if not os.path.exists(os.path.join('public', x['expectedPath']))]
```

## The workflow (user-in-the-loop, one layer at a time)

The user generates each image manually in Gemini / ChatGPT and downloads it to `~/Downloads`. The session needs the **Downloads folder mounted** (request via `request_cowork_directory` with path `~/Downloads`).

Per layer:

1. Pull the layer's prompt from `docs/assets/prompts.json` (category `parallax_layer`, match by id) and **append the OPACITY block** for its layer type (templates below). Show prompt + negative prompt to the user in a code block for copy-paste.
2. User generates it, then replies with the downloaded filename (sometimes partial, e.g. "Gemini_Generated_Image_xyz" or "on ChatGPT Image Jul 2..."). Find it in Downloads (`ls -lat` newest, or grep the name; extension is `.png`).
3. Process with `scripts/key_checkerboard.py` (see below) writing directly to `public/<expectedPath>`.
4. Verify visually: composite the result over a magenta background, downscale to ~760px, view it. Check: art intact, checker gone, transparency where expected.
5. Report done + show the next prompt.

## OPACITY blocks per layer type (append to the manifest prompt)

- **sky**: `OPACITY: this is the rearmost plane — render it 100% opaque edge to edge, no transparent or alpha regions anywhere, no checkerboard pattern. No text or logos embedded.`
- **farBg**: `OPACITY: isolated depth plane for parallax compositing — the skyline and everything below it fully opaque, but the entire area ABOVE the skyline silhouette must be 100% transparent alpha (no sky, no clouds, no color), so the sky layer behind shows through. Output as PNG with real transparency. No text or logos embedded.`
- **midGround**: `OPACITY: isolated midground depth plane — ONLY the buildings on the left and right sides are opaque; the entire center gap between them and everything above the rooflines must be 100% transparent alpha so the skyline and sky layers behind show through. Output as PNG with real transparency. No text or logos embedded except the legible panels noted above.`
- **foreground**: `OPACITY: isolated foreground depth plane — ONLY the ground strip along the bottom and the figures/props standing on it are opaque; everything above the ground and between the figures must be 100% transparent alpha so all layers behind show through. Output as PNG with real transparency. No text or logos embedded.`

Also strip the manifest's own line "Isolated depth plane on a transparent or flat background for parallax compositing." when replacing it with an OPACITY block, and extend the negative prompt with terms like `painted sky, opaque background, transparency checkerboard`.

## Processing learnings (hard-won, don't rediscover)

- **Gemini renders FAKE transparency**: a literal checkerboard painted in the pixels (white ~255 / grey ~193-205 squares), alpha channel fully opaque. `scripts/key_checkerboard.py` converts it to real alpha. ChatGPT tends to return plain opaque RGB (fine for sky layers; flatten to RGB and save).
- Keying thresholds that work: `chroma < 14 AND lum > 183`, morphological closing (checker squares touch only at corners → label with 8-connectivity), drop components < 400 px. **Do not loosen thresholds globally** — light grey pixels inside figures/clothing get eaten (verified failure).
- **Glow-over-checker** (lamp halos etc.) won't key out. Fix locally: inside a hand-picked box, `alpha = clip((195 - luminance) * 4.5, 0, 255)` — glow fades naturally, dark hardware stays opaque. `--lamp x0 y0 x1 y1` flag in the script.
- Faint semi-alpha checker residue (~25% opacity) near smoke/haze edges is acceptable — invisible once composited over the sky layer.
- Verify EVERY output over magenta before moving on; two artifacts were only caught that way.
- Preserve the user's downloaded originals in Downloads; always key from the original, not from a previously-written output.
- Chrome download quirks (only relevant if resuming the automated Pollinations pipeline): downloads sometimes stall as `.com.google.Chrome.*` temp files (bytes are complete — copy and rename); repeated programmatic downloads get silently blocked per-origin (the aistudio.google.com origin had multi-download permission; image.pollinations.ai got blocked after 1).

## Automated fallback (if the user stops manual generation)

Pollinations (image.pollinations.ai) is free/no-login and was used for all the non-layer assets: URL pattern
`https://image.pollinations.ai/prompt/<urlencoded prompt>?width=W&height=H&nologo=true&seed=42`
driven via Chrome (claude-in-chrome MCP): navigate a tab to any pollinations URL once, then run an injected async JS runner that fetches each URL and triggers `<a download>` clicks; poll a `window.__status` object. Caveats: max served width ~1448px, no real transparency (checkerboard keying still needed), occasional `application/json` rate-limit responses (retry), and AI-Studio playground image models are gated on both user accounts ("Upgrade to unlock Nano Banana") — which is also why the repo's `bun run generate-assets` 429s.

## Open items besides the 18 layers

- Tiny Gemini sparkle watermark bottom-right of `e_gilded_sky.png` — offer to crop/inpaint at the end.
- WPA-era Pollinations images (new-deal dilemmas/scenes) have garbled poster text — user may want selective regeneration.
- `e_progressive_farBg.png` is a full street scene rather than a pure skyline plane (user's choice of render) — revisit if it fights the midground visually.

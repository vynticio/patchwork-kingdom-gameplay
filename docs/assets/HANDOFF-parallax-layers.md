# HANDOFF — Parallax Layer Asset Pipeline (COMPLETE — 2026-07-05)

*Written 2026-07-02, closed out 2026-07-05. All 87/87 assets in `docs/assets/prompts.json` are now generated and verified at their `expectedPath` under `public/`, including all 24 parallax layers across all 6 eras. Nothing left to resume — this doc is kept for the workflow/keying notes below, useful if any asset ever needs regenerating.*

**Additional lessons from finishing the last 18 layers (2026-07-05):**
- AI Studio's Nano Banana 2 Lite hits a hard daily quota after roughly 10-14 image generations on a single Google account in one session ("You've reached your rate limit" → "You've reached your quota for the day"). The fix is simply switching to a different logged-in Google account (`/u/0/`, `/u/1/`, etc.) and starting a fresh chat — each account has its own independent daily quota. The paid "Nano Banana 2" (non-Lite) model requires a linked billing API key and is not a usable fallback without one.
- Individual prompt failures ("Failed to generate content: permission denied" / "An internal error has occurred.") are usually transient — clicking "Rerun this turn" once or twice resolves them. This is unrelated to the daily quota wall above, which fails consistently no matter how many times you retry.
- **Text/sign panels get eaten by the checkerboard keying far more often than expected.** Any legible panel, billboard, protest sign, or storefront sign rendered in a light/white tone reads as "checkerboard" to the keying heuristic and gets punched transparent along with the real background. This happened on `e_great_society_farBg` (a whole marble building), `e_great_society_midGround`, `e_managed_care_midGround`, `e_aca_era_midGround`, and `e_aca_era_foreground` (ad panel, protest signs, bikes, newspaper all eaten in one pass). **Always composite the keyed result over magenta and visually diff it against the original before accepting** — don't just check the reported transparency percentage. Fix by identifying the eaten prop's bounding box in the original (pre-keyed) image and force-restoring `alpha=255` in that box on the output, rather than trying to globally retune thresholds (which risks eating real artwork elsewhere, per the original note below).
- When the standard threshold (chroma<14, lum>183) leaves heavy residual checker texture (not clean holes, but a visible salt-and-pepper haze), the source image's checker tone is simply darker than usual (seen as low as lum~145-165). Rerunning the keying inline with a lowered `lum>145`–`150` threshold (and component min size ~200) cleans this up without eating dark figures — but re-verify over magenta afterward since this can occasionally eat legitimately light-colored small props (a bike rack was eaten this way once and had to be patched back).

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

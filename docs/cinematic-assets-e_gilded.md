# Cinematic Assets — E_GILDED (The Gilded Age, 1875–1891)

Six PNG files to generate and drop into `public/assets/cinematic/e_gilded/`.  
After saving each file, add the matching `pngPath` line to its element in [src/remotion/sceneData/e_gilded.tsx](../../src/remotion/sceneData/e_gilded.tsx).

---

## How the layer system works

Each element is a `<div>` wrapper whose size and position are computed from layout percentages
against the live viewport. The PNG is rendered as `width:100% height:100%` inside that wrapper —
the **browser scales the image to fit the wrapper**, regardless of the PNG's own pixel dimensions.

**The entrance animation (slide-top, slide-bottom, etc.) moves the wrapper div, not the image.**
So a sky PNG that is 1920×702 px slides in from above at 1080p, but at 1280×720 it would be
scaled down to 1280×468 px and still slide in correctly — same code, browser handles the scaling.

**Recommended pixel dimensions** (at **1920 × 1080** reference) are for 1:1 sharpness. Smaller
files work fine, just softer. Larger files waste memory.

**Parallax layers need extra width** — `factories_far` has `w:200%` and `x:-50%`, so its wrapper
is 3840 px wide. The camera pans horizontally across it, so the full width of the PNG is used.
A narrower image would be stretched and look blurry.

**Transparency rule:**
- `sky.png` — **opaque** background (sky IS the background)
- All other layers — **transparent** PNG (elements float over layers below)

---

## After generating

Open `src/remotion/sceneData/e_gilded.tsx` and add `pngPath` to each element:

```ts
// example
{
  id: 'sky',
  pngPath: '/assets/cinematic/e_gilded/sky.png',
  // ... rest unchanged
}
```

---

## 1 · sky.png

**Save to:** `public/assets/cinematic/e_gilded/sky.png`  
**Size:** 1920 × 702 px  
**Background:** opaque (no transparency needed)  
**pngPath value:** `/assets/cinematic/e_gilded/sky.png`

### Prompt

```
Panoramic industrial sky circa 1880 America. Heavy coal and factory smoke 
filling the air. Dark amber-orange furnace glow at the horizon. Layered 
grey-brown smog clouds drifting across. Near-black at zenith fading to 
dark amber at the horizon line. No ground or building features visible — 
sky only. Steel engraving illustration style with amber and sepia tonal 
range. Cinematic widescreen panorama. No text, no watermarks.
```

**Negative prompt:** `blue sky, daylight, modern, photographic, colour photography, text, watermark, signature`

**Style guidance:** Think Thomas Moran meets Gustave Doré — dark industrial romanticism. The dominant tones are deep charcoal, burnt sienna, and amber. Think soot and furnace light, not sunset beauty.

---

## 2 · factories_far.png

**Save to:** `public/assets/cinematic/e_gilded/factories_far.png`  
**Size:** 3840 × 702 px (2× viewport width — parallax layer)  
**Background:** transparent PNG  
**pngPath value:** `/assets/cinematic/e_gilded/factories_far.png`

### Prompt

```
Distant row of Gilded Age brick factory silhouettes, circa 1880 America. 
Tight cluster of tall industrial buildings of varying heights. Multiple 
smokestacks per building, thin trails of smoke rising. Buildings packed 
shoulder-to-shoulder across the full width of the image. Pure dark 
silhouettes — near-black to very dark brown, no interior detail, no 
windows lit. Occupies the lower 80% of the image, upper portion empty 
(transparent). Continuous unbroken skyline. Steel engraving silhouette 
style. Transparent PNG background.
```

**Negative prompt:** `lit windows, colour, photographic, modern buildings, sky fill, white background, text, watermark`

**Style guidance:** These are pure shapes — dark monolithic forms against nothing. No lighting on the buildings themselves, just the silhouette mass. The top of the image should be fully transparent so the sky layer shows behind it.

---

## 3 · factories_mid.png

**Save to:** `public/assets/cinematic/e_gilded/factories_mid.png`  
**Size:** 4224 × 594 px (2.2× viewport width — parallax layer, moves faster than far layer)  
**Background:** transparent PNG  
**pngPath value:** `/assets/cinematic/e_gilded/factories_mid.png`

### Prompt

```
Mid-ground row of Gilded Age factory facades, circa 1880 American 
industrial street, closer view than background layer. Brick factory 
buildings, closer and larger than background. Arched windows in 
regular grid rows, slightly visible as dark recesses. Iron fire escapes 
on exterior walls. Thick prominent smokestacks. Slight amber glow 
through some windows. Very dark brown-black silhouettes with minimal 
interior detail. Buildings occupy the lower 85% of image height. 
Upper portion transparent. Continuous building row from edge to edge. 
Steel engraving illustration style. Transparent PNG background.
```

**Negative prompt:** `bright windows, daylight, modern, colour photography, white background, text, watermark, people visible`

**Style guidance:** Slightly more detail than the far layer — you can hint at window grids and fire escapes, but keep it dark. These buildings feel closer, heavier, more oppressive. The tonal range is dark chocolate brown to near-black.

---

## 4 · street.png

**Save to:** `public/assets/cinematic/e_gilded/street.png`  
**Size:** 1920 × 346 px  
**Background:** transparent PNG  
**pngPath value:** `/assets/cinematic/e_gilded/street.png`

### Prompt

```
Dark cobblestone street foreground, 1880s American industrial city. 
Worn grey-brown stone cobblestones with visible mortar lines. Slight 
amber reflective sheen from off-screen gas lamp glow. Flat overhead 
ground-level view showing texture. No people, no vehicles, just the 
road surface. Fills the full lower portion of the image. Very dark 
tones — dark grey-brown with amber highlights in the mortar lines. 
Steel engraving style. Transparent PNG background above the street 
surface.
```

**Negative prompt:** `asphalt, modern road, white background, bright, colour photography, people, vehicles, text`

**Style guidance:** The street is the floor. Dark, textured, uniform. Amber only as accent in the mortar lines. Think Dickensian alley floor texture.

---

## 5 · horse_cart.png

**Save to:** `public/assets/cinematic/e_gilded/horse_cart.png`  
**Size:** 346 × 216 px  
**Background:** transparent PNG  
**pngPath value:** `/assets/cinematic/e_gilded/horse_cart.png`

### Prompt

```
Side-view silhouette of a horse-drawn wooden delivery cart, 1880s 
American city. One draft horse facing left, pulling a rectangular 
wooden box cart. Large spoked wooden wheels visible. Leather harness 
connecting horse to cart. Horse in walking stance. Dark brown-black 
silhouette with visible detail — horse musculature, cart planks, 
wheel spokes, harness straps. No driver or passenger visible. 
Fits within frame with small ground margin at bottom. Steel 
engraving silhouette style. Transparent PNG background.
```

**Negative prompt:** `colour, photographic, driver, people riding, white background, motorised vehicle, text, watermark`

**Style guidance:** Clean side-profile silhouette. The horse and cart together should read as one connected unit. Wheel spokes should be clearly defined against the transparent background.

---

## 6 · workers.png

**Save to:** `public/assets/cinematic/e_gilded/workers.png`  
**Size:** 1056 × 302 px  
**Background:** transparent PNG  
**pngPath value:** `/assets/cinematic/e_gilded/workers.png`

### Prompt

```
Five factory worker silhouettes standing on a Gilded Age sidewalk, 
1880s America. Working-class men in Victorian dress — long coats, 
top hats, work caps, one carrying a small bag. Varied heights, 
spaced across the width of the image. Mix of side-profile and 
three-quarter-view poses. Standing still, not walking. Figures 
occupy the lower 90% of image height. Dark brown-black silhouettes. 
Steel engraving silhouette style. Transparent PNG background.
```

**Negative prompt:** `women, modern clothing, colour, photographic, white background, action poses, running, text, watermark`

**Style guidance:** These are the anonymous masses — workers who have no names in the historical record. They should feel like shadows, witnesses to the era rather than protagonists. Silhouettes only, no faces.

---

## Image generation tips

- **Model:** Midjourney v6 / DALL-E 3 / Stable Diffusion XL all work
- **For Midjourney:** append `--ar` matching the pixel ratio, e.g. `--ar 64:23` for `factories_far` (3840:1404 ≈ 64:23), `--no text watermark signature`
- **For transparency:** generate opaque, then remove background with `rembg`, Photoshop, or remove.bg — silhouette layers are ideal for this
- **Consistency:** run all 6 prompts in the same session/seed if the model supports it, to keep visual style unified
- **Colour grading after generation:** all images benefit from a dark amber grade — pull shadows to #1a0800, pull highlights to #c84800, desaturate blues completely

---

## Wiring checklist

After generating and saving all 6 PNGs:

- [ ] `sky.png` saved → add `pngPath` to `sky` element
- [ ] `factories_far.png` saved → add `pngPath` to `factories_far` element
- [ ] `factories_mid.png` saved → add `pngPath` to `factories_mid` element
- [ ] `street.png` saved → add `pngPath` to `street` element
- [ ] `horse_cart.png` saved → add `pngPath` to `horse_cart` element
- [ ] `workers.png` saved → add `pngPath` to `workers` element
- [ ] Run `bun run build` to verify no TypeScript errors
- [ ] Test in browser — each element should show PNG instead of SVG fallback automatically

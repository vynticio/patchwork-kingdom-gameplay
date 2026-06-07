# Playtest Critique — Cinematics & Investigation Dashboard
**Date:** 2026-06-07
**Session:** Full round played (2 players, E_GILDED: setup → cinematic → catalyst 1880 → dashboard → party pick → deduction → vote → reveal → catalyst 1887 → dashboard). Both players scored +20.

---

## What works

- The core loop (party pick → deduction → vote → unconditional reveal) is coherent and the reveal screen is the strongest screen in the game: four party positions with won/lost, "What Actually Happened" with citation link, patch card, unscored replay options.
- The E_GILDED parallax assembles beautifully — layered entrance, drifting horse cart, era info card floating over the live scene.
- Metrics respond to the patch (Federal Authority 50→62, Labor Protection 50→42, Debt 0→8) and new widgets accumulate on the dashboard, giving a real sense of the system growing.

---

## Flow criticisms

### F1 — Deduction answer gets zero feedback *(highest pedagogical priority)*
After SUBMIT ANSWER the game jumps straight to the vote. You never learn whether your deduction was right, which option was correct, or why. Points silently appear in the header. This directly undermines Framework Principle 1 ("participants learn by being wrong") — being wrong is invisible.
**Fix:** In the reveal's "How Players Did", decompose each player's score: deduction ✓/✗ (+10) with the correct answer restated, vote ✓/✗ (+10). Optionally a brief inline flash ("Answer locked — revealed after the vote") at submit time so the silence feels intentional.

### F2 — Patch card uses template vocabulary
The structural debt card reads "royal treasury or federal power: +12", "social cohesion or labor protection: -8". "Royal treasury" is generic-framework leakage; the dashboard metrics are named Federal Authority / Labor Protection / Private Market Power / Institutional Debt.
**Fix:** Map patch impact lines to the registered metric display names, and render them as the same colored bars/deltas the metric panel uses.

### F3 — Hot-seat pass adds friction without secrecy
Player 2 answers the identical dilemma with identical options immediately after watching Player 1 do it. The pass-device screen also has a rendering bug: "PASS DEVICE TO" is illegible over the backdrop and the READY button label renders doubled/overlapped.
**Fix:** (a) fix contrast/overlap on the pass screen; (b) consider collecting all players' party picks up front, then showing each party's deduction in sequence — less repetition, and the vote becomes simultaneous-feeling.

### F4 — Catalyst gate inconsistency + legibility
The first catalyst (1880) rendered on a solid dark background; the second (1887) rendered over the parallax backdrop where the fade-in text is nearly unreadable (grey on busy engraving). Same component, two appearances.
**Fix:** Pick one: opaque catalyst background everywhere, or backdrop + a much stronger scrim (e.g. rgba(0,0,0,0.85) behind the text column). Consistency matters more than which one.

---

## Cinematics improvements

### C1 — Text contrast on the splash
"The Gilded Age" is orange-on-orange sky; "ERA 1/6 · 1875–1891" and "tap anywhere to continue" are nearly invisible. The current full-screen vignette isn't enough where the title sits.
**Fix:** A radial scrim behind the text block (dark center fading out), title in the parchment/off-white palette with a 1px dark stroke or drop shadow, and "tap anywhere to continue" at ≥60% opacity with a slow pulse.

### C2 — Emoji gear clashes with the engraved art style
The glossy ⚙️ emoji floats over a 19th-century engraving. Same issue on the info card.
**Fix:** Replace with a monochrome engraved-style SVG ornament per era (the asset-prompt-generator flow can produce these alongside the scene layers).

### C3 — Figures are buried in the street layer
Workers' feet are clipped inside the brick courses and one worker collides with the horse cart (z-order overlap around x≈860). The "street" reads as a wall the men are standing inside.
**Fix:** In `sceneData/e_gilded.tsx`, raise the workers/cart baseline so feet sit on the top edge of the street layer, and order foreground sprites so the cart passes behind static figures (or vice versa) with a few px of separation.

### C4 — Backdrop persistence is paying cost without payoff
The 0.62 dim veil makes the backdrop effectively invisible behind the dashboard (which has its own opaque panels anyway), yet the Remotion player keeps animating — CPU spent on something no one sees.
**Fix:** Either (a) mount the scene only for ERA_INTRO / pass-device / catalyst phases, or (b) keep it everywhere but pause playback (`introMode`-style frame freeze) outside those phases.

### C5 — Asset weight
`sky.png` 3.0MB + `factories_far.png` 2.6MB. First paint of the cinematic stutters on cold load.
**Fix:** Convert layers to WebP (sky can drop to ~250KB at q80; it's behind everything and slightly blurred anyway). Preload the next era's layers during the era scoreboard.

---

## Investigation dashboard improvements

### D1 — Chart rendering is unreliable *(bug)*
Stat charts mounted with only the era-marker dots and no series line; the line drew only after an unrelated click. After returning from the reveal, the life-expectancy chart was empty again until the timeline toggle forced a re-render.
**Fix:** The draw animation appears gated on a mount/interaction event that doesn't refire. Make the line render deterministically on data, animate only as enhancement (e.g. Recharts `isAnimationActive` keyed to first mount, not to interaction).

### D2 — Full-history spoilers *(highest design priority)*
In Era 1 the stat charts and the timeline footer plot the complete series to ~2020. The player can see how everything ends before any structural cause is revealed. This collides with the framework's prediction-based learning loop — the trajectories ARE the answers.
**Fix:** Clip series at the current era's end year. Render the future as fog: hidden, or a faint dotted continuation without values. Each era transition then *extends* the charts — which turns the metric reveal itself into a payoff moment.

### D3 — Causal Entity Graph is an empty box
"1n · 0e" after a patch was applied and three org characters are on the board. The biggest panel on screen shows nothing for the entire first era.
**Fix:** Seed it from revealed content — org character cards become nodes, the applied patch becomes an edge annotation — or keep the widget hidden until ≥2 nodes exist. An empty flagship widget reads as broken.

### D4 — Character cards are clipped and inert
Text cuts mid-sentence ("His title says 'Dr.' but no medical license is on the wall…") with no expand affordance; clicking the card does nothing; clicking the actor chip shows only a name+epithet banner.
**Fix:** Card click → modal with full description, era-evolution history, and (once unlocked) the deduction trail. The clipped teaser is fine *as* a teaser if it's clearly clickable.

### D5 — Metric deltas are invisible at the moment they matter
Returning from the reveal, the bars have silently moved (50→62 etc.). Nothing connects the patch you just saw to the movement.
**Fix:** On dashboard re-entry after a patch, animate bars from old→new values and show a delta badge (▲12) that fades after a few seconds. This is the cheapest way to make "patches move the system" felt.

### D6 — Layout & copy polish
- Masonry leaves large holes (empty column right of the life-expectancy chart; dead space under character cards).
- Catalyst cards accumulate as full-width siblings of character cards — past catalysts should compress into a compact "event log" stack.
- "THE INVESTIGATION DASHBOARD — 10 WIDGETS ACTIVE" is developer copy; players don't count widgets. Say what changed instead: "2 new signals since the last decision."

---

## Suggested priority order

1. D2 (spoilers) — pedagogical integrity
2. F1 (deduction feedback) — learning loop
3. D1 (chart render bug) — perceived quality
4. F2 + C1 + F4 (vocabulary + legibility) — quick wins
5. D5 (metric deltas), C3 (figure placement), D4 (character modal)
6. C4/C5 (perf), D3 (entity graph), F3 (hot-seat restructure), D6 (layout)

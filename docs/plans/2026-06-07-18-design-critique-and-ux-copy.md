# Design Critique & UX Copy Review — Patchwork Kingdom
**Date:** 2026-06-07
**Method:** `/design:design-critique` + `/design:ux-copy`, every screen played live at localhost:4321 (2-player hot-seat, E_GILDED).
**Gaming lens:** `rbergman/dark-matter-marketplace` → the `dm-game` skill suite. The repo is a Claude Code plugin marketplace, not a UI kit, so the reference applied is its game-design *methodology*: the 5-Component Filter (Clarity, Motivation, Response, Satisfaction, Fit), the three cognitive pillars (Perception → Attention → Memory), the Experience Triangle (Mechanics / Fiction / Feedback), and the juice checklist.

---

## Overall Impression

This is a genuinely original "serious game" with a strong fiction layer (engraved Gilded-Age parallax, actuarial dashboard) and a defensible learning loop. The biggest opportunities are not visual polish — they're three structural issues the game's *own* design doctrine (CLAUDE.md) already prohibits, plus a consistency problem where the same component renders differently depending on where you meet it.

Through the dm-game Experience Triangle, the **Fiction** and **Mechanics** vertices are strong; **Feedback** is the weak vertex — the system frequently changes state without telling the player it happened, or tells them in developer language.

---

## 🔴 Cross-cutting findings (fix these first)

### X1 — The Glossary Quiz is a factual-recall reward, which the framework forbids
The "Historical Term Quiz" ("What did the Supreme Court establish in Jacobson v. Massachusetts (1905)?", +10 for the right multiple-choice) is a trivia mechanic. CLAUDE.md's Replication Template carries an explicit **"do not add factual memory rewards"** warning, and the Feedback Log records that an earlier trivia minigame was removed for exactly this reason — it teaches players to memorise facts instead of reasoning about structure.

*dm-game read (5-Component / Motivation):* the quiz's outcome affects score (Motivation ✓) but rewards the wrong cognition. It trains recall, not the causal-reasoning loop the rest of the game is built on.

**Recommendation:** Either remove the scored quiz, or convert it from recall to inference — instead of "what did the ruling establish?", ask "given the patches active so far, which structural pressure made this ruling likely?" Keep the glossary itself as a free reference (no points). This is a design decision for you, not a copy fix — flagging because it directly contradicts the project doctrine.

### X2 — Future-era spoilers persist in the Glossary panel
The chart spoiler was fixed last session, but the Glossary panel in Era 1 (Gilded Age, 1875–1891) still lists `Medicare`, `Health Maintenance Organization (HMO)`, `ERISA preemption`, `individual mandate`, `Medicaid coverage gap`. These name the outcomes of dilemmas the player hasn't reached. Same pedagogical problem the chart-clipping fix solved.
**Recommendation:** Gate glossary terms by `unlockedAtEraIndex <= currentEraIndex` (mirror the `selectRevealHorizonYear` pattern). Terms appear as the eras that introduce them are reached.

### X3 — "Patches move the system" is never *felt* on the dashboard
Returning from a reveal, metric bars have silently moved (Federal Authority 50→62, Labor 50→42, Debt 0→8) and a new patch sits under "Active Structural Patches" with zero transition. The causal link between the decision and the system shift — the literal thesis of the game — is invisible.

*dm-game read (game-feel / juice + Memory pillar):* this is the single highest-leverage juice opportunity. A state change with no feedback channel fails the Satisfaction component and doesn't survive into Memory.

**Recommendation:** On dashboard re-entry after a patch, count-animate the bars old→new and show a delta badge (`▲12`) that fades after ~3s. The reveal already shows the deltas in words; echo them on the board where the player will see the consequence accumulate.

---

## Per-Screen Critique

### 1. Setup / Landing
**Works:** Clear value prop, the three-paragraph pitch is well-written, player colour dots are a nice touch.
| Finding | Severity | Recommendation |
|---|---|---|
| Three dense paragraphs before the only action ("Begin the Era") is a wall of text at the highest-bounce moment | 🟡 | Lead with the one-liner ("Six eras. Fifteen real decisions. One system no one designed."), collapse pitch 2–3 behind a "How it works" expander or move into the existing tutorial |
| Metrics/Glossary footer buttons are present at Setup but do nothing meaningful pre-game | 🟢 | Hide the footer until the first era loads |

### 2. Era Intro — Cinematic splash
**Works:** After last session's scrim fix this is the showpiece — parchment title, sepia gear, drifting cart, everything legible.
| Finding | Severity | Recommendation |
|---|---|---|
| No audio. The dm-game juice checklist treats sound as a primary feedback channel; an engraving this atmospheric with silence leaves the Satisfaction component half-empty | 🟡 | One ambient loop per era (Gilded Age: distant factory hum + cart) would do enormous work for very little cost |
| "tap anywhere to continue" can be missed; players may wait for the animation to "finish" | 🟢 | The pulse helps; consider revealing it only after the entrance animation settles (~3s) so it reads as "ready now" |

### 3. Era Intro — Info card
**Works:** Clean hierarchy, "Historical Context" framing is good.
| Finding | Severity | Recommendation |
|---|---|---|
| "Begin Investigation →" vs the splash's implicit tap — two CTAs to enter the same era reads as a double gate | 🟢 | Acceptable, but consider merging: splash → info card is two taps before any play |

### 4. Catalyst Gate
**Works:** Now consistent (scrim fix), the staged 1880 → headline → narrative reveal has real drama. Strong Fiction vertex.
| Finding | Severity | Recommendation |
|---|---|---|
| The disabled "Continue" button during the 4.2s stagger gives no progress signal — looks broken, not deliberate | 🟡 | Add a subtle progress hint (the timed reveal could fill the button border) or let a tap skip-to-end |
| "⚡ BREAKING HISTORICAL EVENT" — the lightning bolt + "BREAKING" is news-ticker tone that slightly undercuts the archival gravity of the rest | 🟢 | See copy table |

### 5. Investigation Dashboard
**Works:** The masonry of widgets genuinely feels like an analyst's desk; charts now render deterministically and clip to era.
| Finding | Severity | Recommendation |
|---|---|---|
| **Causal Entity Graph is empty** ("1n · 0e") for the entire first era — the largest panel shows nothing | 🔴 | Seed nodes from the org character cards + patch edges, or hide the widget until ≥2 nodes exist. An empty flagship panel reads as broken (Perception pillar: players blame the UI) |
| Character cards clip mid-sentence with no expand affordance; clicking does nothing | 🟡 | Card → modal with full bio + era evolution. The clipped teaser is fine *if* it's visibly clickable |
| "THE INVESTIGATION DASHBOARD — 10 WIDGETS ACTIVE" is developer copy; players don't count widgets | 🟢 | See copy table |
| Past catalyst cards accumulate as full-width siblings of character cards; masonry leaves large holes | 🟢 | Compress resolved catalysts into a compact "event log" stack |
| The "BEGIN DILEMMA →" CTA (top-right) is the most important action but sits visually equal to a widget header | 🟡 | Anchor it; it's the through-line of the whole screen |

### 6. Party Pick
**Works:** Four factions with clear structural one-liners; this is the cleanest screen in the game. Excellent Clarity.
| Finding | Severity | Recommendation |
|---|---|---|
| No indication of *why* you'd pick one party over another for scoring — all four feel equivalent at selection time | 🟢 | Fine by design (you're scored on reading *your* party), but a one-line "you'll predict what THIS faction advocated" would set the frame |

### 7. Party Deduction
**Works:** The "think like your party" framing is exactly the cognition the game wants.
| Finding | Severity | Recommendation |
|---|---|---|
| Selecting an option then SUBMIT gives no "answer locked" beat — it jumps to the vote. Player doesn't know the deduction is even scored until the reveal | 🟡 | A brief "Answer locked — revealed after the vote" confirmation makes the silence intentional (the reveal now decomposes it, per last session) |
| Three options with no visual weight difference; the correct-reasoning one isn't telegraphed (correctly) but neither is the *type* of reasoning being tested | 🟢 | Acceptable |

### 8. Party Vote
**Works:** "Predict your party — not the country" is a sharp, necessary reminder. SKIP option respects multiplayer.
| Finding | Severity | Recommendation |
|---|---|---|
| Vote options show a sub-label faction ("Public Health Authority", "Individual Liberty Coalition") that can be confused with the *player's* chosen party | 🟡 | Visually distinguish "who advocated this option" from "your lens" — different label style or an explicit "advocated by:" prefix |

### 9. Pass-device screen
**Works:** Now legible after the scrim fix; clean handoff.
| Finding | Severity | Recommendation |
|---|---|---|
| Same screen used for party-pick handoff and deduction handoff with identical copy — players lose track of what they're about to do | 🟢 | Add a one-line "Next: pick your party" / "Next: your deduction" subtitle |

### 10. Reveal
**Works:** The strongest screen. Four party positions with won/lost, "What Actually Happened" with citation, patch card with named-metric deltas (fixed last session), per-player Deduction/Vote decomposition, unscored replay. This screen alone justifies the game.
| Finding | Severity | Recommendation |
|---|---|---|
| It's long — four positions + narrative + patch + results + world comparison + replay all stacked. On first reveal it's a lot to parse | 🟢 | Consider a subtle section rhythm (the dm-game pacing note: peaks need valleys) — maybe collapse World Comparison by default (it already is) and let the patch card be the visual climax |
| "STRUCTURAL DEBT CREATED" in alarm-red is good, but it competes with the genuinely-bad-news framing — debt isn't always bad for every party | 🟢 | Keep; the tension is intentional |

### 11. Era Scoreboard / Game Over
*(Not re-captured this pass — flagged from copy.)* "The Final Ledger" and "The patches you allowed define the system future generations inherit" is excellent thematic copy. `game_over_subtitle` hardcodes "two eras" — will read wrong once more than two eras ship.
**Recommendation:** Interpolate the actual era count.

---

## Visual Hierarchy (global)

- **What draws the eye first** on the dashboard: the bright amber "BEGIN DILEMMA" button (correct — it's the action) competes with the equally-bright chart series. Mostly working.
- **Reading flow:** the actor chips → metric panel → charts → cards is a reasonable Z, but the empty Entity Graph creates a dead zone right in the primary scan path.
- **Emphasis:** metric *changes* are under-emphasised (X3); patch *creation* is well-emphasised on the reveal but not echoed on the board.

## Consistency

| Element | Issue | Recommendation |
|---|---|---|
| Catalyst gate background | Was solid vs parallax in two appearances (fixed last session — verify it holds for all 6 eras as scenes are added) | Keep the inline scrim pattern for every era |
| CTA verb tense | "Begin the Era", "Begin Investigation", "Begin This Dilemma", "Begin dilemma" — four "Begin"s for four different scopes | Differentiate (see copy table) |
| "Deduction" terminology | UI says "Party Deduction" / "Think like your party" / "A question for your party" — three names for one step | Pick one term and use it everywhere |
| Title casing | Mix of "Title Case", "UPPERCASE TRACKING", and "sentence case" across headers | Codify: UPPERCASE-tracked for section labels, Title Case for screen titles |

## Accessibility (quick pass — full audit available via `/design:accessibility-review`)

- **Contrast:** post-scrim splash text passes; the muted `ink-500/600` body copy on `ink-950` (e.g. dashboard widget subtitles, "1n · 0e") is borderline — verify ≥4.5:1.
- **Colour-only meaning:** metric bars and party identity lean on colour alone. The dm-game accessibility pillar (colorblind) wants a second channel — the won/✓ marks help on the reveal; add icons/labels on the metric bars.
- **Touch targets:** the footer Metrics/Glossary/timeline buttons are small (~28px); below the 44px comfortable target if this ever ships to touch.
- **Motion:** the parallax + count-up animations should respect `prefers-reduced-motion`.

## What Works Well
- The Fiction layer is exceptional — the engraving aesthetic is coherent and the parallax sells the era.
- The party-lens mechanic is a legitimately clever way to teach structural reasoning without moralising.
- The reveal screen's decomposition (party positions + your deduction + your vote + what actually happened) is model serious-game feedback design.
- Post-last-session, the chart-clipping and scrim fixes already closed the worst offenders.

## Priority Recommendations
1. **Resolve the Glossary Quiz (X1)** — it contradicts the project's own anti-trivia doctrine. Convert to inference or de-score it.
2. **Gate glossary terms by era (X2) + animate metric deltas (X3)** — the two remaining "the system teaches by reveal, not by spoiler/silence" gaps.
3. **Seed or hide the Causal Entity Graph (Dashboard)** — the empty flagship panel is the most "broken-looking" thing in an otherwise polished UI.
4. **Add one ambient audio loop per era** — highest feel-per-effort on the cinematic.
5. **Unify the four "Begin" CTAs and the "Deduction" naming** — cheap consistency win.

---

# UX Copy Review

Tone target: **archival, dry-witted, second-person analyst** — the existing voice ("One system that no one designed", "The Final Ledger") is excellent and should be the standard. Below: only the strings worth changing.

| Key | Current | Recommended | Why |
|---|---|---|---|
| `widgets_active` (dashboard header) | "THE INVESTIGATION DASHBOARD — 10 WIDGETS ACTIVE" | "THE INVESTIGATION DASHBOARD — 2 NEW SIGNALS SINCE YOUR LAST DECISION" (or just drop the count) | Players don't count widgets; surface what *changed* |
| `breaking_news` | "⚡ BREAKING HISTORICAL EVENT" | "FROM THE RECORD — {year}" or "DISPATCH · {year}" | Matches archival voice; the lightning/"BREAKING" is modern news-ticker tone |
| `start_game` | "Begin the Era →" | "Enter the First Era →" | Distinguish from the other three "Begin"s |
| `begin_investigation` | "Begin Investigation →" | "Open the Dashboard →" | Names the actual destination |
| `start_dilemma_cta` | "Begin dilemma" | "Confront the Decision →" | More evocative, distinct verb |
| `proceed_to_dilemma` / step 3 | "Party Deduction" / "Think like your party" / "A question for your party" | Standardise on **"Read Your Party"** everywhere | One name for one step (consistency) |
| `deduction_confirm` | "Submit answer" | "Lock In Reasoning" | "Submit" is generic; this is a reasoning step, and "lock in" sets up the reveal |
| `vote_party_subtitle` | "Predict your party — not the country." | Keep — it's perfect | — |
| `party_vote_confirm` | "Confirm vote" | "Cast This Prediction" | "Vote" implies you're choosing what *should* happen; the game is prediction |
| Pass screen (party) | "Pass device to {name}" + "Ready" | "Pass the device to {name}" + "Next: pick your party" subtitle | Disambiguate the two handoff contexts |
| Pass screen (deduction) | same | "Pass the device to {name}" + "Next: your deduction" | — |
| Glossary quiz title | "Historical Term Quiz" | *(pending X1 — if kept as inference)* "Structural Inference" | Re-aligns the mechanic name with the cognition |
| `glossary_correct` | "Correct! +10 points" | If converted: "That's the structural read. +10" | Rewards reasoning language, not recall |
| `game_over_subtitle` | "...navigated two eras..." | "...navigated {n} eras of American healthcare history..." | Hardcoded count breaks past 2 eras |
| `no_state_selected` | "Click a state on the map to see details" | "Select a state to inspect its regulations" | "see details" is vague; name the payload |
| Empty Entity Graph | *(no copy — renders "1n · 0e")* | If shown empty: "No connections mapped yet — resolve a dilemma to draw the first link." | Empty-state pattern: what it is + why empty + how to fill |
| `dismiss_catalyst` | "Continue to Investigation" | "Continue →" | Shorter; the prior screen already named the destination |

### Microcopy additions (currently missing)
- **Deduction submitted toast:** "Reasoning locked. Revealed after the vote." — fills the silent gap (Deduction screen finding).
- **Metric delta badges:** "▲ Federal Authority +12" — the felt-consequence copy for X3.
- **Reduced-motion / first-load loading:** none needed yet, but if era assets get heavier, "Assembling the era…" fits the voice.

### Localization notes (en → he, RTL)
- The game already ships Hebrew; the dry-archival register survives translation but the **puns/wit** ("The Final Ledger", "One system no one designed") need a transcreation pass, not literal translation — flag these keys for a native reviewer.
- "▲/▼" delta arrows are direction-neutral and safe in RTL; keep numerals LTR-embedded.
- "Begin/Enter/Open/Confront" differentiation relies on English verb variety — Hebrew may collapse some; give the translator the *intent* (scope: game / era / dashboard / dilemma) not just the word.

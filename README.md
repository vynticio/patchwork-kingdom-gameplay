# Patchwork Kingdom

**A causal history of American healthcare — played as a game.**

Patchwork Kingdom is a local hot-seat strategy game for 1–3 players. You navigate six historical eras of the US healthcare system, making judgments on real decisions that shaped it. The catch: history happens regardless of what you choose. You're scored not on changing the outcome, but on how well you predicted what structural forces would cause.

---

## The Core Mechanic

Every turn, a historical dilemma is presented — a real decision point where the outcome wasn't predetermined. You vote on what you think actually happened. Then the historical record is revealed.

- **Correct prediction** → you earn points
- **Wrong prediction** → history still happened; you pay a small penalty and learn why

The world always moves. The patches accumulate. The structural debt compounds. By the end of the game, you can see — concretely — why the menu of options available in 2024 is so narrow.

---

## Gameplay Loop

```
Era Intro → (Catalyst Event) → Investigation Dashboard
  → For each dilemma:
      Select players (1–3 hot-seat)
      → Character Registry (deduction challenge)
      → Historical Dilemma Vote (secret, hot-seat)
      → Reveal (what actually happened + structural patch applied)
  → Era Score Board
→ Next Era
```

Each era ends with a set of **structural patches** permanently applied to the system — the institutional residue of resolved dilemmas. Patches shift four macro-metrics visible throughout the game:

| Metric | Tracks |
|--------|--------|
| Federal Authority | State capacity to regulate healthcare |
| Labor Protection | Worker bargaining power over benefits |
| Private Market Power | Concentration of private insurance/hospital control |
| Institutional Debt | Accumulated structural constraints on future reform |

---

## Six Eras

| # | Era | Years | Status |
|---|-----|-------|--------|
| 1 | The Gilded Age | 1875–1891 | ✅ Playable |
| 2 | The Progressive Era | 1910–1920 | ✅ Playable |
| 3 | The New Deal | 1929–1945 | 🔨 In research |
| 4 | The Great Society | 1960–1968 | 🔨 In research |
| 5 | The Managed Care Era | 1973–1993 | 🔨 In research |
| 6 | The ACA Era | 2009–2020 | 🔨 In research |

---

## Running Locally

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run dev
```

Open `http://localhost:3000`. No backend, no accounts — runs entirely in the browser.

```bash
bun run build    # production build
bun run preview  # preview the build
```

---

## Features

- **Hot-seat multiplayer** — up to 3 players share one device; a pass-screen prevents vote peeking
- **Per-dilemma player count** — choose 1–3 players per dilemma; great for mixed groups
- **Character Registry** — five recurring institutional actors (the AMA, insurance industry, labor unions, patent medicine industry, railroad corporations) evolve across eras; each dilemma includes a deduction challenge about why a character behaves the way they do
- **Catalyst Events** — breaking historical events (the Flexner Report, the Wagner Act, etc.) fire between eras, unlocking new charts and dashboard data
- **Interactive Map** — SVG tilegram of US states showing political geography per era
- **Historical Charts** — Recharts line graphs tracking US vs. global trends in life expectancy, infant mortality, medical school counts, and more
- **Clickable Glossary** — highlighted terms in all narrative text open quiz cards for bonus points
- **Bilingual** — full English/Hebrew support with RTL layout

---

## What This Is Not

This is not a policy simulator. You cannot change history. The structural patches are what actually happened. The game's question is not "what should we have done?" — it's "given the institutional logic of each era, why did each actor do what they did?"

The system is the protagonist.

---

## Tech Stack

React 18 · TypeScript · Tailwind CSS · Recharts · Vite · Bun

---

## Project Structure

```
src/
  data/gameData.ts     # All game content — eras, dilemmas, characters, glossary
  engine/              # Pure scoring and state-selection functions
  store/               # useReducer state machine + React context
  components/          # One component per game phase
  i18n/                # EN/HE translation strings
docs/
  vault/               # Historical research: sources, quotes, patch reasoning
  plans/               # Implementation plans for remaining eras
```

See [CLAUDE.md](CLAUDE.md) for architecture details and contribution conventions.

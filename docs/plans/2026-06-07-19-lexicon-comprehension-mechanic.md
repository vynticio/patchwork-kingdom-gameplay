# The Lexicon — A Comprehension Mechanic for Unfamiliar Phrases
**Date:** 2026-06-07
**Status:** Design proposal (not yet built)
**Frameworks:** dm-game `player-ux` (Perception→Attention→Memory, progressive disclosure), `experience-design` (Experience Triangle), `motivation-design` (collection, reward psychology), `game-feel` (juice). Doctrine: CLAUDE.md Pedagogical Principles 1–3 and the anti-recall-reward warning.

---

## The problem this solves

The text is dense with unfamiliar phrases — *police power*, *preemption clause*, *fee-for-service*, *premium death spiral*, *patent medicine*. The current glossary does one thing: it opens a scored **structural-inference** challenge ("which structural pressure made this likely?").

That's the right *mastery* layer — but it assumes the player already knows what the words mean. A player who doesn't know what "preemption" is cannot reason about "ERISA preemption." We have a mastery test with no comprehension step beneath it.

**The gap:** comprehension (what does this phrase mean?) and inference (why does it matter structurally?) are two different cognitions. We reward the second and provide nothing for the first.

**The constraint that makes this hard:** CLAUDE.md forbids factual-memory rewards. So we cannot simply score "did you memorise this definition." Vocabulary learning has to be made a *game* without rewarding rote recall.

**The resolution (the core design principle):** Comprehension is always **free and frictionless** — never gated, never scored. The only thing ever scored is *reasoning* — and the one place we can legitimately score comprehension is when it takes the form of **inferring meaning from context**, which is a reading skill, not a memory test. "Learn by being wrong" (Principle 1) applies to *guessing a meaning from the sentence*, not to recalling a definition.

---

## The mechanic: a four-rung comprehension ladder

Each unfamiliar phrase is an object that climbs four states. The player's collected phrases form their personal **Lexicon**.

```
 UNSEEN ──first appears──▶ ENCOUNTERED ──first tap──▶ READ THE ROOM ──reveal──▶ UNDERSTOOD ──opt.──▶ MASTERED
  (in text)                 (telegraphed)             (guess meaning           (free gloss        (structural
                                                       from context)            forever after)     inference, scored)
```

### Rung 1 — Encounter (Perception pillar)
The first time a *new* phrase appears in any text, its dotted underline **draws itself in** once (a ~400ms left-to-right animation) and a faint "✦ new" dot sits beside it. This is pure telegraphing: *there is something learnable here*. Subsequent appearances are static. Respects `prefers-reduced-motion` (no draw, just the dot).

*Why:* dm-game player-ux — if the player never *perceives* the affordance, every downstream rung fails. One-time motion catches attention without nagging.

### Rung 2 — Read the Room (the core new mechanic — comprehension by inference)
First tap on a never-seen phrase does **not** dump a definition. It asks:

> **"From the sentence, what do you think this means?"**
> *(2–3 short plain-language paraphrases)*

The player infers meaning from the surrounding text — a genuine reading skill — then submits. The real plain-language gloss is then revealed (the reveal is the payoff, regardless of whether they guessed right). This is "learn by being wrong" applied to comprehension: a wrong guess is the educational event, and it's framed as *reading*, not *remembering*, so it stays inside the doctrine.

- Reward: **+2 for engaging** (small, flat — paid for *participating in the inference*, not for being right), OR a "+3 close reading" if right. Tunable; see Scoring.
- It can never punish: there's no penalty, and the gloss always teaches.

*Why:* this is the rung that literally "makes the player understand unfamiliar phrases from the text" — the user's stated goal. It's also the only comprehension step we're allowed to score, because inferring-from-context is reasoning.

### Rung 3 — Understood (free reference, forever)
Once seen, every later tap shows the gloss **instantly, no challenge** — frictionless reference. The gloss has two lines:

1. **Plain meaning** — one sentence, no jargon. *"Fee-for-service: doctors are paid for each procedure or visit, not for keeping you well."*
2. **Why it's in your Lexicon** — its structural role. *"This payment structure hardened into a patch in the New Deal era and still shapes every later dilemma."*

That second line is what makes vocabulary serve the **system-is-protagonist** principle: you learn the word *and* its function in the patch chain in the same breath.

### Rung 4 — Mastered (optional, scored — the existing layer)
After comprehension, the phrase offers the **Structural Inference** challenge already built (+10 for the structural read). This is now correctly *sequenced beneath comprehension*: you can't be asked why a concept matters until you know what it is. A correct inference stamps the phrase **Mastered** in the Lexicon.

---

## The Lexicon (motivation layer)

Collected phrases live in a per-player **Lexicon** — the renamed glossary panel — showing state per term:

```
THE GILDED AGE            ▓▓▓░  3 / 4 understood
  ✦ patent medicine        ● Mastered
  ✦ police power           ● Understood
  ✦ Jacobson v. Mass.      ● Understood
    structural debt        ○ Unseen
```

Collection/completion is intrinsically motivating (motivation-design) **without** being a recall test — you advance a phrase by *engaging* with it, not by passing a memory check. A per-era ribbon ("3/4 understood") gives a soft completion goal that rewards curiosity. No phrase is ever *required*; the Lexicon is an invitation, not a gate.

**Echo (spaced reinforcement):** when an already-Understood phrase reappears in a *later* era, a one-time subtle marker notes it, and where its meaning has structural consequences, a half-line shows the shift ("fee-for-service — now the thing HMOs were built to fight"). Authentic spaced re-encounter is how vocabulary actually sticks, and "meaning shifts with structural context" is the game's whole thesis in miniature.

---

## Why this is doctrine-legal (the scoring economy)

| Action | Cognition | Scored? | Justification |
|---|---|---|---|
| Reading the gloss | comprehension (reference) | **No** | Learning a word must never be gated or rewarded — that's the recall trap |
| Read the Room guess | inferring meaning from context | **+2 / +3** (small) | Reading-inference is reasoning, not recall; "learn by being wrong" |
| Structural Inference | causal/structural reasoning | **+10** (dominant) | The framework's only fully-blessed scorable action |
| Echo re-encounter | recognition in new context | **No** | Reinforcement, not a test |

The point economy keeps **structural reasoning the dominant score source** (10 ≫ 2–3), so the incentive still points players at the cognition the whole game is about. Comprehension is the cheap on-ramp, not the prize. This also closes a balance risk: vocabulary clicking can never become a point farm.

---

## How this maps to the Experience Triangle

- **Mechanics** — tap → guess-from-context → gloss → optional inference. Four small, legible interactions.
- **Fiction** — you are an analyst *building a working vocabulary of the system*; the Lexicon is your field notebook.
- **Feedback** — the draw-in telegraph, the reveal, the "understood" stamp, the ribbon filling. Each rung fires a feedback channel (the weak vertex from the earlier critique gets reinforced here).

---

## What changes vs. today

**Data model** — `GlossaryTerm` gains three authored fields (no schema breakage; all optional with fallbacks):
```ts
interface GlossaryTerm {
  term: LS
  gloss: LS                 // NEW — one-sentence plain meaning (Rung 3 line 1)
  structural_role?: LS      // NEW — "why it's in your Lexicon" (Rung 3 line 2)
  context_guess?: {         // NEW — Read the Room (Rung 2); absent ⇒ skip straight to gloss
    options: { text: LS; is_plausible_reading: boolean }[]
  }
  quiz: { question: LS; options: GlossaryQuizOption[] }  // unchanged — Rung 4
}
```

**State** — each player's term state moves from a flat `collectedTermIds: string[]` to `Record<termId, 'encountered'|'understood'|'mastered'>`. The era-gating (`glossaryTermUnlockEra`) and the inference quiz stay exactly as-is.

**Components** — `GlossaryQuiz` becomes a small router over the rung the term is on; `GlossaryPanel` → `Lexicon` with state badges + per-era ribbon. New: a lightweight `GlossPopover` for the frictionless Rung-3 read.

**Authoring** — write `gloss` + `structural_role` for all 13 terms (and `context_guess` for the ones worth a guess beat). This is the bulk of the work and is pure content.

---

## Phased build plan

1. **Rung 3 first (highest value, lowest risk).** Add `gloss` + `structural_role`, render a frictionless popover on tap. Instantly fixes "I don't know this word" with zero scoring questions. Ship this alone and it's already a win.
2. **Lexicon panel** — state badges + per-era ribbon (motivation).
3. **Rung 2 Read the Room** — the guess-from-context beat + `context_guess` content. The signature mechanic.
4. **Rung 1 telegraph + Echo** — the draw-in animation and recurrence markers (juice/reinforcement).

Each phase is independently shippable and independently testable.

---

## Open decisions (your call)

1. **Score the Read the Room guess, or keep it +0?** +2/+3 reinforces engagement but adds a second small score source; +0 keeps the economy maximally pure. *Recommendation: +2 flat for engaging, no right/wrong bonus — rewards participation in reading-inference without making it a quiz.*
2. **Make Rung 4 (inference) require Rung 3 (comprehension) first, or keep them independent?** Sequencing is pedagogically correct but adds a gate. *Recommendation: require it — it's the whole point that you can't reason about a word you don't understand.*
3. **Build all four rungs, or ship Rung 3 + Lexicon and stop?** The first two phases solve the user's literal request ("understand unfamiliar phrases"); Rungs 1–2 are the game-ification on top.

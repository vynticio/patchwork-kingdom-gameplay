# Entity Graph — Feature Intent & Future Enhancement

**Status:** Intent captured 2026-07-01 (brainstorming, no implementation yet).
**Supersedes the *purpose* framing of:** [`2026-06-29-entity-graph-design.md`](2026-06-29-entity-graph-design.md),
[`2026-06-29-entity-graph-relationships.md`](2026-06-29-entity-graph-relationships.md).
Those docs still describe the current typed-relationship build; this one records what the
feature is *for* and the direction future work should take.

---

## Why this document exists

The "Causal Entity Graph" widget was built and filled with typed relationships, but a review
of *what it means for the gameplay* concluded that it was a good-looking social-network
readout that did not yet pull its weight pedagogically. This document records the redefined
intent agreed in that review, so future enhancement builds toward a coherent target instead
of adding features to an unexamined widget.

It also records one governing rule the maintainer asked to make explicit and permanent:
**every change to gameplay or content must be reflected in the graph.** See
[The governing invariant](#the-governing-invariant-content--graph-parity).

---

## What the feature is today (current build)

- Widget: [`EntityGraphWidget.tsx`](../../src/components/widgets/EntityGraphWidget.tsx),
  fed by [`selectOrgEntityGraph`](../../src/engine/selectors.ts) (`src/engine/selectors.ts`).
- **Nodes** = the recurring characters + institutional entities from
  [`orgs.ts`](../../src/data/orgs.ts) (AMA, Blue Cross, insurers, patent/legitimate medicine,
  labor & business groups, FDR/LBJ/Nixon/Obama, landmark laws).
- **Edges** = ~44 hand-authored `revealed_relationships` on each `Dilemma`
  (`src/types/index.ts`), typed `supported · opposed · enacted · affiliated · profited_from ·
  blocked`, color-coded with directional arrowheads.
- **Reveal rule:** a node/edge appears only once its dilemma's structural-debt patch enters
  `state.activePatchIds` — no spoilers; the graph accrues as the player advances.
- A second, older builder [`selectEntityGraph`](../../src/engine/selectors.ts) (patch /
  catalyst / era nodes) is still wired into context as `entityGraph` but nothing renders it —
  dead weight, tied to Known Issue #2 (`deduction_challenge` references) in the project
  `CLAUDE.md`.

### Gaps the review found
1. **Not in the learning loop** — a passive reveal that catalogues *what happened*; nothing is
   predicted, staked, or scored on it.
2. **Nodes carry a stance but no interest** — it recaps *that* actors clashed, not *why*.
3. **Flat cumulative blob** — edges accumulate but you cannot read *evolution across eras*,
   which is the Layer-4 payload the framework cares most about.
4. **Floats free of the structural-debt thesis** — deliberately severed from the patch chain.

---

## What the feature MEANS (the redefinition)

The entity graph is the game's **consolidation surface** — not a test, not a social feed, but
the one screen where a player who has worked through scattered dilemmas across the eras can
step back and read the *standing structure* of the system:

> who the persistent actors are, what each one structurally **wants**, how they **stand toward
> each other**, and how that configuration has **shifted era to era**.

This makes **"the system is the protagonist"** (methodology Principle 3) into a literal, readable
object, and fuses the Engagement-Layer **Instrument 1 model object** with the **Instrument 4
collection ledger** — *without testing the player.* Its contribution to the learning loop is
indirect but real: it holds the whole accumulated model in view so the player's **next**
party-vote prediction is better reasoned. It never asks "what happened?" — that stays the
forbidden factual-recall register (methodology mechanic warning).

---

## Design decisions (locked via 2026-07-01 brainstorming)

| Dimension | Decision |
|---|---|
| **Role in the loop** | Consolidation / recap. **No scoring, no prediction on the graph.** |
| **Entities (nodes)** | **Blend:** the 4 constant parties (`labor_consumer`, `medical_profession`, `private_industry`, `public_health`) **+** key orgs **+** laws, as peer nodes. |
| **Relations (edges)** | **Blend:** *derived* party alignment (parties that advocated the same option are aligned) from `party_positions` **+** *authored* org/law stances from `revealed_relationships`. |
| **Interests** | **Added to every node** — the current gap. Party interest = its constant core line, with per-dilemma `rationale` as "the interest in that era's words"; org/law interest = one authored line each. |
| **Evolution across eras** | **Per-node dossier timeline.** The main graph stays cumulative; clicking a node opens its era-by-era track record (interest + who it allied with / opposed). Volatile per-era party alignments live in the dossier, not as permanent main-graph edges. |
| **Reveal timing** | Unchanged — a node/edge surfaces when its dilemma's patch activates. |

### Why derive rather than author
Party↔party alignment and party→law support/opposition **fall out of existing data**
(`party_positions[*].advocated_option_id` and the dilemma's historical choice). Deriving them
means they can never drift out of sync with the dilemmas — see the invariant below. Only the
*interest lines* and *org/law stances* are hand-authored.

---

## The governing invariant: content ⇄ graph parity

> **Every change to gameplay or content must be reflected in the entity graph.**
> The graph is a *derived view of the game's content*, not a separate artifact. If content and
> graph disagree, the graph is wrong.

This is the single rule future enhancement must protect. Concretely, when you touch content:

| You change… | The graph must… |
|---|---|
| **A dilemma's `party_positions`** | recompute derived alignments (allies/conflicts) for that dilemma and in every affected party dossier. |
| **A dilemma's historical choice / patch** | update which alignment camp "won" and re-time when the dilemma's nodes/edges reveal. |
| **A dilemma's `revealed_relationships`** | add/remove/retype the corresponding authored edges. |
| **Add an org / law / politician** (`orgs.ts`) | surface it as a node with an **interest** line and its relations; give it a dossier entry per era of `presence`. |
| **Add or reorder an era** | keep the 4 party nodes constant; slot the era's new orgs/laws in; extend every dossier timeline. |
| **Add a new party interest / rename a party** | update the constant core-interest line and the derived alignment labels. |

**Design consequence — derive by default.** The more of the graph that is *computed* from
`party_positions`, `historical_truth_node`, and `orgs.ts` `presence`, the more parity is
automatic. Reserve hand-authoring for what genuinely cannot be derived (interest prose, the
org/law stance edges that aren't implied by a party vote). Anything hand-authored needs a spot
on the authoring checklist so it is not forgotten.

**Authoring checklist (fold into "Adding a New Era" / "Adding a Dilemma"):**
- [ ] Every new actor in dilemma text exists as a node (party, or entry in `orgs.ts`).
- [ ] Every new node has an interest line (constant for parties; authored for orgs/laws).
- [ ] `revealed_relationships` cover the authored stances the dilemma introduces.
- [ ] `party_positions` are complete for all four parties (so derived alignment is correct).
- [ ] A law that generates a patch carries `related_patch_id` (bridges graph ↔ patch chain).
- [ ] `bun run build` passes; a preview playthrough shows the new nodes/edges/dossier entries
      appear at the right era in EN and HE.

---

## Open decisions (deferred, not blocking the intent)

1. **Politicians as nodes vs. law-dossier occupants.** FDR / LBJ / Nixon / Obama each act in
   exactly one era, so their standalone dossiers are one line. Either keep them as nodes or
   fold them into the enacting law's dossier ("enacted by …"). The visualization makes the
   thin-ness visible.
2. **Spine ↔ occupant `affiliated` edges.** Party `labor_consumer` and org `IG_LABOR`
   (likewise `medical_profession` ↔ `ORG_AMA`) are two nodes for one interest — the framework's
   "positions occupied by individuals." Decide whether to draw an explicit `affiliated` edge
   ("the org speaks for the party") or leave them separate.
3. **Party core-interest lines:** newly authored constant strings vs. auto-summarised from the
   per-dilemma rationales.
4. **Derived alignment edges on the main graph:** keep transient (current dilemma only, as in
   the interactive spec) vs. accumulate. The blob-density observation argues for transient +
   visually separating the party spine from the org/law satellites.

---

## Current → intended gap (build backlog, when planning resumes)

- Add an `interest` field to graph nodes; author org/law interest lines; supply party core
  interest lines.
- Extend the graph feed to include the 4 party nodes and derive their alignment + party→law
  edges from `party_positions` / `historical_truth_node`.
- Build the per-node **dossier timeline** (interest + era-by-era allies/opponents/relations).
- Retire the dead `selectEntityGraph` builder and its `entityGraph` context wiring; resolve
  Known Issue #2 (`deduction_challenge` selector references).
- Decide the four open items above.

---

## Reference: the interactive spec (the stepper)

The intended behavior was demonstrated with an interactive stepper built from the real era
data (16 dilemmas × 6 eras): stepping a dilemma activates its patch, reveals its nodes/edges,
shows the derived party alignment for that dilemma with the historical winner marked, and lets
you click any node for its cross-era dossier. Treat that stepper as the **canonical picture of
the target experience** — the production widget should feel like it. (The mockup can be
regenerated on request; it is not checked in as running code.)

---

## Related docs
- Methodology & engagement layer: parent [`CLAUDE.md`](../../../CLAUDE.md) (Layers 4–5,
  Instruments 1 & 4, the factual-memory mechanic warning).
- Project architecture & GL-8 rule: [`CLAUDE.md`](../../CLAUDE.md).
- Patch chain (the sanctioned "toy," distinct from this recap): `src/data/patches.ts`,
  `PatchChain` visualization.

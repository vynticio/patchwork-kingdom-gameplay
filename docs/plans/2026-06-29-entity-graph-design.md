# Entity Graph: Related Entities + Typed Relationships — Design

**Status:** Approved 2026-06-29. Next step: writing-plans → implementation.

## Problem

The "Causal Entity Graph" dashboard widget (`selectOrgEntityGraph` → `EntityGraphWidget`)
currently shows only the 3 recurring registry characters (`C_PATENT_DOC`, `C_LABOR_LEADER`,
`C_RAILROAD_CORP`) connected by generic co-involvement edges. It converges to 3 nodes by the
Progressive era and never grows, and the edges carry no meaning beyond "argued the same
dilemma." Meanwhile the authored institutional cast (AMA, Blue Cross, insurers, labor,
politicians, landmark laws) lives only as org cards and never enters the graph.

Goal: as each dilemma resolves, fill the graph with the **related entities** and their
**typed relationships** as edges.

## Decisions (locked via brainstorming)

1. **Nodes = characters + `orgs.ts` institutions/laws/politicians** (not patches/catalysts —
   those live in the PatchChain DAG).
2. **Edges = authored, typed relationships declared per dilemma**, revealed when that dilemma
   resolves (its structural-debt patch becomes active).
3. **Edge-driven node appearance** — a node appears only when it is an endpoint of a revealed
   relationship. No orphan nodes.
4. **Fixed relationship-type enum** mapped to colors + bilingual i18n labels (optional
   per-edge free-text override).

## Architecture

**Data location (Approach 1):** authored edges live on the `Dilemma` object as
`revealed_relationships`, co-located with `characters_involved`/`party_positions`, so
"reveal on resolution" is automatic.

### Data model (`src/types/index.ts`)
```ts
export type RelationType =
  | 'supported' | 'opposed' | 'enacted'
  | 'affiliated' | 'profited_from' | 'blocked';

export interface EntityRelationship {
  from: string;   // 'C_*' (registry character) or 'ORG_*|IG_*|POL_*|LAW_*' (orgs.ts)
  to: string;
  type: RelationType;
  label?: LS;      // optional override; else the type's i18n label is used
}
// Dilemma gains:  revealed_relationships?: EntityRelationship[]
```

### Node resolution (unified)
A resolver maps any entity id → `{ id, nodeType, label, emoji, color }`:
- `C_*` → `gameData.registry.characters`; label/emoji from the era's `evolution_history`
  (`displayed_name`, `avatar_emoji`); nodeType `organization` if `entity_type` is
  organization/political_party, else `character`.
- `ORG_/IG_/POL_/LAW_*` → `institutionalEntities` (`name`, `emoji`); colored by node kind
  (institution / politician / law).
- Node ids namespaced `char_*` vs `org_*` so the two systems never collide.

### Selector (`selectOrgEntityGraph`)
Iterate dilemmas in eras `0..currentEraIndex`; for each whose patch is in
`state.activePatchIds`, collect `revealed_relationships`. **Nodes** = union of all endpoints.
**Edges** = the typed relationships (deduped by `from|to|type`). This **replaces** the old
generic co-involvement edges.

### Rendering (`EntityGraphWidget`)
- Edge stroke colored by `type`: supported=emerald, opposed=rose, enacted=blue,
  affiliated=gray, profited_from=violet, blocked=orange; small directional arrowhead (from→to).
- Node detail panel unchanged; edge select/hover surfaces the relationship label.
- Legend lists relationship types present.

### i18n
`relation_supported` … `relation_blocked` in `en`/`he` (default edge labels). Free-text
override only where a dilemma needs a richer phrase.

### Overlap handling
Person↔institution duplication (e.g. `C_PATENT_DOC` vs `ORG_AMA`) is made explicit with an
`affiliated` edge rather than hidden — reads as "the person speaks for the institution."

## Content (authoring)
`revealed_relationships` for all 15 dilemmas (~2–4 edges each), referencing the existing
`characters.ts` + `orgs.ts` cast. Example — D_E3_PRICE_CONTROLS (Medicare):
`POL_LBJ —enacted→ LAW_MEDICARE`, `C_PATENT_DOC —opposed→ LAW_MEDICARE`,
`C_PATENT_DOC —affiliated→ ORG_AMA`, `C_RAILROAD_CORP —profited_from→ LAW_MEDICARE`.
Where a dilemma has no law/org node, edges connect the involved actors with a stance type.

## Out of scope (YAGNI)
- Patch and catalyst nodes (PatchChain DAG already covers them).
- Free-text edge labels beyond the optional override.
- Merging the person/institution nodes (kept separate, linked by `affiliated`).

## Verification
No unit-test runner → `bun run build` (tsc) + preview playthrough confirming the graph fills
with colored, typed, directional edges as dilemmas resolve, in both EN and HE.

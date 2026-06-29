# Entity Graph Relationships Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (or superpowers:subagent-driven-development) to implement this plan task-by-task. **Work on the `main` branch** (the user works on main; no worktree). Model: Sonnet subagents.

**Goal:** Fill the Causal Entity Graph with the related institutions/laws/politicians/characters and the authored, typed relationships each dilemma reveals — so the graph grows and *means something* as dilemmas resolve.

**Architecture:** Authored `revealed_relationships` live on each `Dilemma`; they surface when that dilemma's patch is active. `selectOrgEntityGraph` builds nodes from relationship endpoints (edge-driven, no orphans) and typed, color-coded edges; `EntityGraphWidget` renders them with directional arrowheads, a relation-type legend, and a per-node relationship list. Approved design: `docs/plans/2026-06-29-entity-graph-design.md`.

**Tech Stack:** React 18 + TS 5.3 + Tailwind + d3-force (existing `useForceSimulation`), `bun`. **No unit-test runner** — verify with `bun run build` (tsc), throwaway `bun` assertion scripts for pure selector logic (deleted before commit), and the browser preview. Bilingual EN/HE via `LS`.

**GL-8 rule:** components never import `gameData`; the graph flows through `useGame()` → `orgEntityGraph` (already wired).

---

## Task 1: Types

**Files:**
- Modify: `src/types/index.ts`

**Step 1: Add the relationship types** near the entity-graph types (after `EntityEdge`):
```ts
export type RelationType =
  | 'supported' | 'opposed' | 'enacted'
  | 'affiliated' | 'profited_from' | 'blocked';

export interface EntityRelationship {
  from: string;   // 'C_*' (registry character) | 'ORG_*|IG_*|POL_*|LAW_*' (orgs.ts)
  to: string;
  type: RelationType;
  label?: LS;      // optional override; else the type's i18n label is used
}
```

**Step 2: Extend `EntityEdgeType`** — add `| 'entity_relationship'`. **Add to `EntityEdge`:** `relationType?: RelationType`.

**Step 3: Add to `Dilemma`** (after `priming_widget?`): `revealed_relationships?: EntityRelationship[]`.

**Step 4: Verify** — `bun run build` → PASS (no usages yet; just type additions).

**Step 5: Commit** — `git commit -am "feat(entity-graph): types for authored entity relationships"`.

---

## Task 2: i18n relation labels

**Files:**
- Modify: `src/i18n/index.ts`

**Step 1:** Add to BOTH `en` and `he` (near the entity/widget strings): default edge labels + a detail header.
```ts
// en
relation_supported: 'supported', relation_opposed: 'opposed', relation_enacted: 'enacted',
relation_affiliated: 'affiliated with', relation_profited_from: 'profited from', relation_blocked: 'blocked',
entity_relationships_label: 'Relationships',
// he
relation_supported: 'תמך/ה ב', relation_opposed: 'התנגד/ה ל', relation_enacted: 'חוקק/ה',
relation_affiliated: 'משויך/ת ל', relation_profited_from: 'הרוויח/ה מ', relation_blocked: 'חסם/ה',
entity_relationships_label: 'קשרים',
```

**Step 2:** `bun run build` → PASS. **Commit** — `git commit -am "feat(entity-graph): i18n relation-type labels"`.

---

## Task 3: Author `revealed_relationships` on all 15 dilemmas

**Files:**
- Modify: `src/data/eras/e_gilded.ts`, `e_progressive.ts`, `e_new_deal.ts`, `e_great_society.ts`, `e_managed_care.ts`, `e_aca_era.ts`

**Rule:** add a `revealed_relationships: [...]` array to each dilemma. Reference ids that exist: characters `C_PATENT_DOC | C_LABOR_LEADER | C_RAILROAD_CORP`, and institutions present in `src/data/orgs.ts`. Where a dilemma has a relevant `LAW_*`/`ORG_*` node, point stance edges at it; otherwise use actor↔actor stance edges. Affiliate each involved character to the institution they front. **Verify every id against `characters.ts`/`orgs.ts` before writing — a typo'd id will simply not render.** Grounded starting set (adjust to each dilemma's `narrative_reveal` if needed):

**e_gilded.ts**
- `D_E0_VAX`: `{C_PATENT_DOC,ORG_PATENT_MED,affiliated}`, `{C_LABOR_LEADER,ORG_PATENT_MED,opposed}`
- `D_E0_RAILROAD`: `{C_RAILROAD_CORP,C_LABOR_LEADER,opposed}`
- `D_E0_PATENT_MED`: `{C_PATENT_DOC,ORG_PATENT_MED,affiliated}`

**e_progressive.ts**
- `D_E1_NHI`: `{C_PATENT_DOC,ORG_AMA,affiliated}`, `{ORG_AMA,C_LABOR_LEADER,opposed}`, `{IG_BUSINESS,C_LABOR_LEADER,opposed}`, `{C_RAILROAD_CORP,IG_BUSINESS,affiliated}`
- `D_E1_FLEXNER_MONOPOLY`: `{C_PATENT_DOC,ORG_AMA,affiliated}`, `{ORG_AMA,ORG_PATENT_MED,opposed}`

**e_new_deal.ts**
- `D_E2_SS_HEALTH`: `{POL_FDR,LAW_SSA,enacted}`, `{ORG_AMA,LAW_SSA,blocked}`, `{C_PATENT_DOC,ORG_AMA,affiliated}`, `{C_LABOR_LEADER,IG_LABOR,affiliated}`
- `D_E2_TAX_EXEMPT`: `{C_RAILROAD_CORP,ORG_BLUE_CROSS,supported}`, `{IG_LABOR,ORG_BLUE_CROSS,supported}`, `{C_LABOR_LEADER,IG_LABOR,affiliated}`

**e_great_society.ts**
- `D_E3_PRICE_CONTROLS`: `{POL_LBJ,LAW_MEDICARE,enacted}`, `{ORG_AMA,LAW_MEDICARE,opposed}`, `{C_PATENT_DOC,ORG_AMA,affiliated}`, `{C_RAILROAD_CORP,LAW_MEDICARE,profited_from}`
- `D_E3_MEDICAID_FEDERAL`: `{POL_LBJ,LAW_MEDICARE,enacted}`, `{IG_LABOR,LAW_MEDICARE,supported}`, `{C_LABOR_LEADER,IG_LABOR,affiliated}`, `{C_RAILROAD_CORP,LAW_MEDICARE,profited_from}`

**e_managed_care.ts**
- `D_E4_HMO_FORPROFIT`: `{POL_NIXON,LAW_HMO_ACT,enacted}`, `{C_RAILROAD_CORP,LAW_HMO_ACT,profited_from}`, `{ORG_AMA,LAW_HMO_ACT,opposed}`, `{C_PATENT_DOC,ORG_AMA,affiliated}`
- `D_E4_ERISA`: `{C_RAILROAD_CORP,ORG_PRIVATE_INSURERS,affiliated}`, `{IG_LABOR,ORG_PRIVATE_INSURERS,opposed}`, `{C_LABOR_LEADER,IG_LABOR,affiliated}`
- `D_E4_CLINTONCARE`: `{ORG_PRIVATE_INSURERS,IG_LABOR,opposed}`, `{ORG_AMA,IG_LABOR,opposed}`, `{C_PATENT_DOC,ORG_AMA,affiliated}`, `{C_LABOR_LEADER,IG_LABOR,affiliated}`

**e_aca_era.ts**
- `D_E5_PUBLIC_OPTION`: `{POL_OBAMA,LAW_ACA,enacted}`, `{C_PATENT_DOC,ORG_PRIVATE_INSURERS,affiliated}`, `{ORG_PRIVATE_INSURERS,LAW_ACA,profited_from}`, `{C_LABOR_LEADER,LAW_ACA,supported}`
- `D_E5_MEDICAID_OPTIONAL`: `{POL_OBAMA,LAW_ACA,enacted}`, `{C_LABOR_LEADER,LAW_ACA,supported}`, `{C_RAILROAD_CORP,LAW_ACA,profited_from}`
- `D_E5_MANDATE`: `{C_PATENT_DOC,ORG_PRIVATE_INSURERS,affiliated}`, `{ORG_PRIVATE_INSURERS,LAW_ACA,supported}`

Each tuple is `{ from: '<id>', to: '<id>', type: '<RelationType>' }`. No `label` needed (defaults from i18n).

**Step: Verify** — `bun run build` → PASS. **Commit** — `git commit -am "content(entity-graph): authored relationships for all dilemmas"`.

---

## Task 4: Node resolver + selector rewrite

**Files:**
- Modify: `src/engine/selectors.ts` (`selectOrgEntityGraph`)
- Create+delete: `scripts/_verify_graph.ts` (throwaway)

**Step 1: Add a unified node resolver** (module scope in selectors.ts; `institutionalEntities` is already imported):
```ts
function resolveEntityNode(id: string, eraId: string, eraIndex: number): EntityNode | null {
  if (id.startsWith('C_')) {
    const char = gameData.registry.characters[id];
    if (!char) return null;
    const evo = char.evolution_history[eraId] ?? Object.values(char.evolution_history)[0];
    const isOrg = char.entity_type === 'organization' || char.entity_type === 'political_party';
    return {
      id: `char_${id}`, type: isOrg ? 'organization' : 'character',
      label: evo?.displayed_name ?? { en: id, he: id }, emoji: evo?.avatar_emoji,
      color: isOrg ? '#3b82f6' : '#f59e0b', eraIndex,
    };
  }
  const ent = institutionalEntities[id];
  if (!ent) return null;
  const color = ent.kind === 'politician' ? '#10b981' : ent.kind === 'law' ? '#94a3b8' : '#3b82f6';
  return { id: `org_${id}`, type: 'organization', label: ent.name, emoji: ent.emoji, color, eraIndex };
}
```

**Step 2: Rewrite `selectOrgEntityGraph`** to be relationship-driven:
```ts
const RELATION_COLORS: Record<RelationType, string> = {
  supported: '#10b981', opposed: '#f43f5e', enacted: '#3b82f6',
  affiliated: '#6b7280', profited_from: '#8b5cf6', blocked: '#f59e0b',
};

export function selectOrgEntityGraph(state: GameState): { nodes: EntityNode[]; edges: EntityEdge[] } {
  const nodes: EntityNode[] = []; const edges: EntityEdge[] = [];
  const nodeSet = new Set<string>(); const edgeSet = new Set<string>();
  const active = new Set(state.activePatchIds);
  const add = (n: EntityNode | null) => { if (n && !nodeSet.has(n.id)) { nodes.push(n); nodeSet.add(n.id); } };

  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i];
    const era = gameData.timeline.eras[eraId];
    if (!era) continue;
    for (const dilemma of Object.values(era.dilemmas)) {
      if (!active.has(dilemma.historical_truth_node.structural_debt_generated.patch_id)) continue;
      for (const rel of dilemma.revealed_relationships ?? []) {
        const a = resolveEntityNode(rel.from, eraId, i);
        const b = resolveEntityNode(rel.to, eraId, i);
        if (!a || !b) continue;            // skip dangling refs
        add(a); add(b);
        const edgeId = `rel_${rel.from}_${rel.to}_${rel.type}`;
        if (edgeSet.has(edgeId)) continue;
        edgeSet.add(edgeId);
        edges.push({
          id: edgeId, source: a.id, target: b.id,
          type: 'entity_relationship', relationType: rel.type, weight: 1.5,
        });
      }
    }
  }
  return { nodes, edges };
}
```
Import `RelationType` and `EntityRelationship` types if needed; keep `RELATION_COLORS` exported for the widget (or re-derive there).

**Step 3: Throwaway verification** — create `scripts/_verify_graph.ts`:
```ts
import { gameData } from '../src/data/gameData';
import { institutionalEntities } from '../src/data/orgs';
// 1) every revealed_relationships id resolves to a real character or institutionalEntity
let bad = 0;
for (const era of Object.values(gameData.timeline.eras))
  for (const d of Object.values(era.dilemmas))
    for (const r of d.revealed_relationships ?? [])
      for (const id of [r.from, r.to])
        if (!(id.startsWith('C_') ? gameData.registry.characters[id] : institutionalEntities[id])) {
          console.log('DANGLING id:', id, 'in', d.id); bad++;
        }
console.log(bad === 0 ? 'PASS: all relationship ids resolve' : `FAIL: ${bad} dangling`);
process.exit(bad === 0 ? 0 : 1);
```
Run: `bun scripts/_verify_graph.ts` → expect `PASS`. Fix any dangling ids in the era files. Then `rm scripts/_verify_graph.ts`.

**Step 4:** `bun run build` → PASS. **Commit** — `git commit -am "feat(entity-graph): relationship-driven node + typed-edge selector"`.

---

## Task 5: Render typed edges in `EntityGraphWidget`

**Files:**
- Modify: `src/components/widgets/EntityGraphWidget.tsx`

**Step 1: Color edges by `relationType`.** Define the same `RELATION_COLORS` map (or import from selectors). In the edge `<line>` render, set `stroke={RELATION_COLORS[edge.relationType] ?? '#4b5563'}` and add `markerEnd` for direction. Add `<defs>` with one small arrowhead `<marker>` per relation color (id e.g. `arrow-supported`), and pick the marker by `edge.relationType`.

**Step 2: Relation-type legend.** Replace the static `LEGEND_ITEMS` with the set of relation types actually present in `edges` (map each `relationType` → its color + `t('relation_'+type)` label).

**Step 3: Per-node relationship list.** In the selected-node detail panel, list the node's relationships: for each edge touching `selectedNode.id`, show `t('relation_'+edge.relationType)` + the other node's `loc(label)` (look up the other node in `nodes`). Header `t('entity_relationships_label')`. (This satisfies "surface the relationship" without edge hit-testing.)

**Step 4: Node color by kind** already comes from `node.color` (set in the resolver) — confirm the circle uses `node.color`.

**Step 5: Verify** — `bun run build` → PASS. Preview: play the first dilemma to resolution, open the dashboard, confirm the entity graph shows colored, directional, typed edges (e.g. an `affiliated` gray edge and an `opposed` rose edge), the legend lists the present relation types, and selecting a node lists its relationships. Toggle EN/HE.

**Step 6: Commit** — `git commit -am "feat(entity-graph): typed colored edges, arrowheads, legend, node relationship list"`.

---

## Task 6: Full verification

**Step 1:** `bun run build` clean.
**Step 2:** Preview playthrough across ≥2 eras: confirm the graph **grows** as dilemmas resolve (more nodes/edges each era), institutions/laws/politicians appear (not just the 3 characters), edges are color-coded by relation type with arrowheads, no orphan nodes, no dangling-id gaps. Confirm EN⇄HE labels + RTL.
**Step 3:** Update `patchwork-kingdom/CLAUDE.md` Known Issues if the entity-graph note is now stale.
**Step 4:** Commit any fixes.

---

## Notes / refinements vs. the design doc
- Edge meaning is surfaced via **color + legend + per-node relationship list** rather than per-edge hover hit-testing (cleaner in a force-directed widget; same information).
- Politician/law nodes use `EntityNodeType: 'organization'` with distinct colors (green/slate); extending `EntityNodeType` with `'politician'|'law'` is optional polish, not required.
- Character nodes are labeled by their **earliest revealed era** identity (first-add-wins dedup) — consistent with how the graph already treated recurring characters.

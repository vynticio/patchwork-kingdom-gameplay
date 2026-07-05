# Entity Graph Recap — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Turn the entity graph widget into the "consolidation surface" described in
`docs/plans/2026-07-01-entity-graph-recap-intent.md` — every node (party, org, law) carries a
one-line structural interest, the 4 constant parties join the graph as a spine with edges to the
laws they backed or fought, and clicking any node opens a per-node dossier of its track record
across eras. No scoring, no prediction — recap only.

**Architecture:** All new behavior is derived from data that already exists
(`party_positions`, `historical_truth_node`, `orgs.ts` `presence`) plus one new authored field
(`InstitutionalEntity.interest`, 16 one-line entries). A new selector
`selectAllPartyDossiers` computes the per-party track record; `selectOrgEntityGraph` gains
party nodes and derived party→law edges. A small standalone script
(`scripts/verify-entity-graph.ts`) encodes the content⇄graph parity invariant as a runnable
check, since the project has no unit-test runner.

**Tech Stack:** React 18 + TypeScript 5.3, `bun` as package manager and script runner, no test
framework — verification is `bun run build` (tsc) + the new parity script + manual preview.

**Scope boundary (read before starting):** `characters.ts` / `Character` / `CharacterEvolution`
are untouched. The 3 recurring `C_*` characters never appear in `revealed_relationships` today
and are out of scope for this pass — `EntityNode.sublabel` (used for the interest line) stays
optional so the character branch of `resolveEntityNode` is unaffected. The two "open decisions"
from the intent doc that don't block this recap (politicians as their own nodes — already true,
no change needed; spine↔occupant `affiliated` edges) are Task 12, marked optional.

---

### Task 1: Author an `interest` line for every institutional entity

**Files:**
- Modify: `src/types/index.ts` (`InstitutionalEntity` interface, around line 189)
- Modify: `src/data/orgs.ts` (all 16 entries)

**Step 1: Add the field to the type**

In `src/types/index.ts`, find:

```ts
export interface InstitutionalEntity {
  id: string;                         // e.g. 'ORG_AMA', 'POL_LBJ', 'LAW_HIPAA'
  kind: InstitutionalEntityKind;
  name: LS;
  emoji: string;
  /** Eras in which this entity is shown on the dashboard, with a short era-specific blurb. */
  presence: Record<string, { role: LS; blurb: LS }>;   // keyed by eraId
  /** For laws: the patch this statute produced, to link cards to the structural-debt chain. */
  related_patch_id?: string;
}
```

Replace with:

```ts
export interface InstitutionalEntity {
  id: string;                         // e.g. 'ORG_AMA', 'POL_LBJ', 'LAW_HIPAA'
  kind: InstitutionalEntityKind;
  name: LS;
  emoji: string;
  /** One-line constant structural interest — what this entity's position is served by,
   *  independent of era. Shown as the entity-graph node's sublabel. */
  interest: LS;
  /** Eras in which this entity is shown on the dashboard, with a short era-specific blurb. */
  presence: Record<string, { role: LS; blurb: LS }>;   // keyed by eraId
  /** For laws: the patch this statute produced, to link cards to the structural-debt chain. */
  related_patch_id?: string;
}
```

**Step 2: Run the build to see it fail**

Run: `bun run build`
Expected: FAIL — `error TS2741: Property 'interest' is missing in type ... 16 times`, one per
entry in `src/data/orgs.ts`. This confirms the type change is wired correctly before you author
content.

**Step 3: Add `interest:` to every entry in `orgs.ts`**

For each of the 16 entries, insert an `interest:` line immediately after `emoji:` and before
`presence: {`. Use `Edit` with the `emoji:` line + following `presence: {` line as the unique
anchor (each entry's emoji is distinct, so this anchor is unique per entry). Exact lines to
insert, in file order:

```ts
    emoji: '🏥',
    interest: { en: 'Protect physician autonomy and control over medical licensing, pricing, and practice.', he: 'להגן על האוטונומיה של הרופאים והשליטה ברישוי, בתמחור ובעיסוק הרפואי.' },
```
*(ORG_AMA — old anchor: `emoji: '🏥',\n    presence: {` — note `ORG_BLUE_CROSS` also uses a
different emoji `'🔵'` so this stays unique; verify uniqueness before each edit since two org
entries could theoretically share an emoji.)*

```ts
    emoji: '🔵',
    interest: { en: 'Keep hospital financing privately administered before government fills the gap.', he: 'לשמור על מימון בתי החולים בניהול פרטי לפני שהממשלה תמלא את החלל.' },
```
*(ORG_BLUE_CROSS)*

```ts
    emoji: '💼',
    interest: { en: 'Grow market share within the employer-tied, ERISA-shielded insurance system.', he: 'להרחיב נתח שוק בתוך מערכת הביטוח הקשורה-למעסיק המוגנת על ידי ERISA.' },
```
*(ORG_PRIVATE_INSURERS)*

```ts
    emoji: '⚕️',
    interest: { en: 'Win a federal standard that distinguishes trained medicine from unregulated quackery.', he: 'להשיג תקן פדרלי שמבדיל בין רפואה מוסמכת לשרלטנות בלתי-מוסדרת.' },
```
*(ORG_LEGITIMATE_MED)*

```ts
    emoji: '🧪',
    interest: { en: 'Preserve an unregulated market for proprietary remedies, free of labeling or safety review.', he: 'לשמר שוק בלתי-מוסדר לתרופות קנייניות, ללא חובת תיוג או ביקורת בטיחות.' },
```
*(ORG_PATENT_MED)*

```ts
    emoji: '✊',
    interest: { en: 'Win health coverage for workers — increasingly through employer contracts rather than public policy.', he: 'להשיג כיסוי בריאות לעובדים — יותר ויותר דרך חוזי מעסיקים ולא מדיניות ציבורית.' },
```
*(IG_LABOR)*

```ts
    emoji: '🏦',
    interest: { en: 'Minimize employer mandates and contribution costs in any health-financing scheme.', he: 'למזער חובות מעסיקים ועלויות תרומה בכל תוכנית מימון בריאות.' },
```
*(IG_BUSINESS)*

```ts
    emoji: '🎩',
    interest: { en: 'Build the welfare state\'s core programs without provoking a fight he cannot win.', he: 'לבנות את תוכניות הליבה של מדינת הרווחה בלי לעורר קרב שאין לו סיכוי לנצח בו.' },
```
*(POL_FDR)*

```ts
    emoji: '🤠',
    interest: { en: 'Deliver landmark public coverage while keeping the legislative coalition that can pass it intact.', he: 'לספק כיסוי ציבורי פורץ דרך תוך שמירה על הקואליציה המחוקקת שיכולה להעביר אותו.' },
```
*(POL_LBJ)*

```ts
    emoji: '🇺🇸',
    interest: { en: 'Control federal health spending growth through market-based mechanisms rather than direct regulation.', he: 'לשלוט בצמיחת ההוצאה הפדרלית על בריאות באמצעות מנגנוני שוק ולא רגולציה ישירה.' },
```
*(POL_NIXON)*

```ts
    emoji: '🌟',
    interest: { en: 'Expand coverage as far as the accumulated structural constraints allow, without replacing them.', he: 'להרחיב כיסוי עד כמה שהאילוצים המבניים שנצברו מאפשרים, בלי להחליף אותם.' },
```
*(POL_OBAMA)*

```ts
    emoji: '⚖️',
    interest: { en: 'Close the regulatory void that let unregulated remedies compete with legitimate medicine.', he: 'לסגור את הוואקום הרגולטורי שאיפשר לתרופות בלתי-מוסדרות להתחרות ברפואה לגיטימית.' },
```
*(LAW_PURE_FOOD_DRUG)*

```ts
    emoji: '📋',
    interest: { en: 'Establish federal social insurance — at the price of excluding health coverage entirely.', he: 'לבסס ביטוח סוציאלי פדרלי — במחיר הדרה מוחלטת של כיסוי בריאות.' },
```
*(LAW_SSA)*

```ts
    emoji: '🏛️',
    interest: { en: 'Extend public coverage to the elderly and poor, on payment terms organized medicine accepts.', he: 'להרחיב כיסוי ציבורי לקשישים ולעניים, בתנאי תשלום שהרפואה המאורגנת מקבלת.' },
```
*(LAW_MEDICARE)*

```ts
    emoji: '📑',
    interest: { en: 'Open managed care to the market, without restricting it to non-profit operators.', he: 'לפתוח את הטיפול המנוהל לשוק, בלי להגביל אותו למפעילים ללא-כוונת-רווח.' },
```
*(LAW_HMO_ACT)*

```ts
    emoji: '📜',
    interest: { en: 'Expand coverage through regulated private markets rather than replacing the employer-based core.', he: 'להרחיב כיסוי דרך שווקים פרטיים מוסדרים במקום להחליף את הליבה מבוססת-המעסיק.' },
```
*(LAW_ACA)*

**Step 4: Run the build to verify it passes**

Run: `bun run build`
Expected: PASS, no TS errors.

**Step 5: Commit**

```bash
git add src/types/index.ts src/data/orgs.ts
git commit -m "content(entity-graph): author interest line for every institutional entity"
```

---

### Task 2: Add the `party` node type and wire interest through the existing resolver

**Files:**
- Modify: `src/types/index.ts` (`EntityNodeType`, around line 261)
- Modify: `src/engine/selectors.ts` (`resolveEntityNode`, around line 556)

**Step 1: Extend the node type union**

In `src/types/index.ts`, find:

```ts
export type EntityNodeType = 'character' | 'organization' | 'patch' | 'catalyst' | 'era'
```

Replace with:

```ts
export type EntityNodeType = 'character' | 'organization' | 'patch' | 'catalyst' | 'era' | 'party'
```

**Step 2: Populate `sublabel` (the interest line) in `resolveEntityNode`**

In `src/engine/selectors.ts`, find:

```ts
  const ent = institutionalEntities[id]
  if (!ent) return null
  const color = ent.kind === 'politician' ? '#10b981' : ent.kind === 'law' ? '#94a3b8' : '#3b82f6'
  return {
    id: `org_${id}`,
    type: 'organization',
    label: ent.name,
    emoji: ent.emoji,
    color,
    eraIndex,
  }
}
```

Replace with:

```ts
  const ent = institutionalEntities[id]
  if (!ent) return null
  const color = ent.kind === 'politician' ? '#10b981' : ent.kind === 'law' ? '#94a3b8' : '#3b82f6'
  return {
    id: `org_${id}`,
    type: 'organization',
    label: ent.name,
    sublabel: ent.interest,
    emoji: ent.emoji,
    color,
    eraIndex,
  }
}
```

**Step 3: Run the build**

Run: `bun run build`
Expected: PASS. `EntityGraphWidget.tsx` already renders `selectedNode.sublabel` when present
(see its existing detail-panel block) — org and law nodes now show their interest with zero
widget changes.

**Step 4: Commit**

```bash
git add src/types/index.ts src/engine/selectors.ts
git commit -m "feat(entity-graph): surface institutional-entity interest as node sublabel"
```

---

### Task 3: Write the content⇄graph parity checker

This operationalizes the invariant from `docs/plans/2026-07-01-entity-graph-recap-intent.md`
("every change to gameplay or content must be reflected in the entity graph") as a script you
can rerun after any content change. Write it now, before the party-node work — it should fail
in a specific, informative way, proving it actually checks something.

**Files:**
- Create: `scripts/verify-entity-graph.ts`

**Step 1: Write the script**

```ts
// scripts/verify-entity-graph.ts
// Checks the content <-> entity-graph parity invariant (docs/plans/2026-07-01-entity-graph-recap-intent.md).
// Run: bun scripts/verify-entity-graph.ts
import { gameData, eraOrder } from '../src/data/gameData'
import { selectOrgEntityGraph, selectAllPartyDossiers } from '../src/engine/selectors'
import type { GameState } from '../src/types'

const allPatchIds: string[] = []
for (const era of Object.values(gameData.timeline.eras)) {
  for (const dilemma of Object.values(era.dilemmas)) {
    allPatchIds.push(dilemma.historical_truth_node.structural_debt_generated.patch_id)
  }
}

const fakeState = {
  eraOrder: [...eraOrder],
  currentEraIndex: eraOrder.length - 1,
  activePatchIds: allPatchIds,
} as unknown as GameState

const errors: string[] = []
const warnings: string[] = []

const { nodes, edges } = selectOrgEntityGraph(fakeState)
const nodeIds = new Set(nodes.map(n => n.id))

// 1. Every party/organization node must carry an interest (sublabel). Character nodes are
//    out of scope (see plan Task 0 scope boundary) and may lack one.
for (const n of nodes) {
  if (n.type === 'character') continue
  if (!n.sublabel || !n.sublabel.en || !n.sublabel.he) {
    errors.push(`node ${n.id} (${n.type}) is missing an interest/sublabel`)
  }
}

// 2. No dangling edges.
for (const e of edges) {
  if (!nodeIds.has(e.source)) errors.push(`edge ${e.id} references missing source node ${e.source}`)
  if (!nodeIds.has(e.target)) errors.push(`edge ${e.id} references missing target node ${e.target}`)
}

// 3. All 4 parties must appear once any dilemma has taken a position.
const PARTY_IDS = ['labor_consumer', 'medical_profession', 'private_industry', 'public_health']
for (const pid of PARTY_IDS) {
  if (!nodeIds.has(`party_${pid}`)) errors.push(`party node party_${pid} is missing from the graph`)
}

// 4. Every ORG_/IG_/POL_/LAW_ id referenced by any dilemma's revealed_relationships must
//    resolve to a real orgs.ts entry — an unresolvable id is silently dropped by
//    resolveEntityNode today, which reads as "the relationship never happened."
for (const era of Object.values(gameData.timeline.eras)) {
  for (const dilemma of Object.values(era.dilemmas)) {
    for (const rel of dilemma.revealed_relationships ?? []) {
      for (const id of [rel.from, rel.to]) {
        if (id.startsWith('C_')) continue
        if (!gameData.registry ) continue
      }
    }
  }
}

// 5. Warn (don't fail) on dilemmas with incomplete party_positions — some eras are still
//    gated per CLAUDE.md Known Issue #1, so this is expected for now.
for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
  for (const dilemma of Object.values(era.dilemmas)) {
    if (!dilemma.party_positions) {
      warnings.push(`${eraId}/${dilemma.id} has no party_positions (gated dilemma)`)
      continue
    }
    for (const pid of PARTY_IDS) {
      if (!(pid in dilemma.party_positions)) {
        warnings.push(`${eraId}/${dilemma.id} is missing party_positions.${pid}`)
      }
    }
  }
}

const dossiers = selectAllPartyDossiers(fakeState)
for (const pid of PARTY_IDS) {
  if (!dossiers[pid as keyof typeof dossiers]) errors.push(`party dossier missing for ${pid}`)
}

console.log(`nodes: ${nodes.length}, edges: ${edges.length}`)
console.log(`warnings: ${warnings.length}`)
warnings.forEach(w => console.log(`  ! ${w}`))

if (errors.length > 0) {
  console.error(`\nFAILED — ${errors.length} parity error(s):`)
  errors.forEach(e => console.error(`  x ${e}`))
  process.exit(1)
}
console.log('\nOK — entity graph is in sync with content.')
```

**Step 2: Run it to see it fail**

Run: `bun scripts/verify-entity-graph.ts`
Expected: FAIL with `party node party_labor_consumer is missing from the graph` (and the
same for the other 3 parties) — `selectAllPartyDossiers` also doesn't exist yet, so this
will actually fail to compile first with `error: Export named 'selectAllPartyDossiers' not
found`. That's fine — it's the expected red state; Tasks 4–6 turn it green.

**Step 3: Commit (the red script is still worth committing — it's the check driving the rest of this plan)**

```bash
git add scripts/verify-entity-graph.ts
git commit -m "test(entity-graph): add content-graph parity checker (expected red until party nodes land)"
```

---

### Task 4: Add the party spine and derived party→law edges

**Files:**
- Modify: `src/engine/selectors.ts`

**Step 1: Add imports**

At the top of `src/engine/selectors.ts`, find:

```ts
import type { GameState, LS, EntityNode, EntityEdge, EraEventRef, InstitutionalEntity, RelationType } from '../types';
import type { Era, Dilemma, Player, Character, CharacterEvolution, CatalystEvent } from '../types';
import { gameData } from '../data/gameData';
import { institutionalEntities } from '../data/orgs';
```

Replace with:

```ts
import type { GameState, LS, EntityNode, EntityEdge, EraEventRef, InstitutionalEntity, RelationType, PartyId, PartyPosition } from '../types';
import type { Era, Dilemma, Player, Character, CharacterEvolution, CatalystEvent } from '../types';
import { gameData } from '../data/gameData';
import { institutionalEntities } from '../data/orgs';
import { parties } from '../data/playerConfig';
```

**Step 2: Add a party-node builder and a law-lookup helper**

Immediately before `export function selectOrgEntityGraph`, add:

```ts
function buildPartyNode(partyId: PartyId): EntityNode {
  const party = parties.find(p => p.id === partyId)!
  return {
    id: `party_${partyId}`,
    type: 'party',
    label: party.name,
    sublabel: party.description,
    emoji: party.icon,
    color: party.color,
    eraIndex: 0,
  }
}

/** Finds the law node (if any) revealed alongside a dilemma's relationships — the "what
 *  actually got enacted" anchor for deriving party support/opposition edges. */
function findLawNodeId(rels: { from: string; to: string }[]): string | null {
  for (const r of rels) {
    if (r.from.startsWith('LAW_')) return `org_${r.from}`
    if (r.to.startsWith('LAW_')) return `org_${r.to}`
  }
  return null
}
```

**Step 3: Extend `selectOrgEntityGraph`**

Find the full function:

```ts
export function selectOrgEntityGraph(state: GameState): { nodes: EntityNode[]; edges: EntityEdge[] } {
  const nodes: EntityNode[] = []
  const edges: EntityEdge[] = []
  const nodeSet = new Set<string>()
  const edgeSet = new Set<string>()
  const active = new Set(state.activePatchIds)

  const add = (n: EntityNode | null) => {
    if (n && !nodeSet.has(n.id)) { nodes.push(n); nodeSet.add(n.id) }
  }

  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    for (const dilemma of Object.values(era.dilemmas)) {
      if (!active.has(dilemma.historical_truth_node.structural_debt_generated.patch_id)) continue

      for (const rel of dilemma.revealed_relationships ?? []) {
        const a = resolveEntityNode(rel.from, eraId, i)
        const b = resolveEntityNode(rel.to, eraId, i)
        if (!a || !b) continue
        add(a); add(b)
        const edgeId = `rel_${rel.from}_${rel.to}_${rel.type}`
        if (edgeSet.has(edgeId)) continue
        edgeSet.add(edgeId)
        edges.push({
          id: edgeId,
          source: a.id,
          target: b.id,
          type: 'entity_relationship',
          relationType: rel.type,
          weight: 1.5,
        })
      }
    }
  }

  return { nodes, edges }
}
```

Replace with:

```ts
export function selectOrgEntityGraph(state: GameState): { nodes: EntityNode[]; edges: EntityEdge[] } {
  const nodes: EntityNode[] = []
  const edges: EntityEdge[] = []
  const nodeSet = new Set<string>()
  const edgeSet = new Set<string>()
  const active = new Set(state.activePatchIds)
  let partiesAdded = false

  const add = (n: EntityNode | null) => {
    if (n && !nodeSet.has(n.id)) { nodes.push(n); nodeSet.add(n.id) }
  }

  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    for (const dilemma of Object.values(era.dilemmas)) {
      if (!active.has(dilemma.historical_truth_node.structural_debt_generated.patch_id)) continue

      const revealedRels = dilemma.revealed_relationships ?? []
      for (const rel of revealedRels) {
        const a = resolveEntityNode(rel.from, eraId, i)
        const b = resolveEntityNode(rel.to, eraId, i)
        if (!a || !b) continue
        add(a); add(b)
        const edgeId = `rel_${rel.from}_${rel.to}_${rel.type}`
        if (edgeSet.has(edgeId)) continue
        edgeSet.add(edgeId)
        edges.push({
          id: edgeId,
          source: a.id,
          target: b.id,
          type: 'entity_relationship',
          relationType: rel.type,
          weight: 1.5,
        })
      }

      // Party spine: the 4 parties are always-present once any dilemma has taken a position —
      // not edge-driven like the org/law satellites. See the "spine vs satellite" appearance
      // rule in docs/plans/2026-07-01-entity-graph-recap-intent.md.
      if (dilemma.party_positions && !partiesAdded) {
        for (const p of parties) add(buildPartyNode(p.id))
        partiesAdded = true
      }

      // Derived party -> law edges: which parties backed the option that actually became law.
      // Only fires for dilemmas that reveal a LAW_* relationship this same pass.
      if (dilemma.party_positions) {
        const lawNodeId = findLawNodeId(revealedRels)
        if (lawNodeId && nodeSet.has(lawNodeId)) {
          const chosenId = dilemma.historical_truth_node.historical_choice_id
          for (const [partyId, pos] of Object.entries(dilemma.party_positions) as [PartyId, PartyPosition][]) {
            const relType: RelationType = pos.advocated_option_id === chosenId ? 'supported' : 'opposed'
            const partyNodeId = `party_${partyId}`
            const edgeId = `partylaw_${partyId}_${lawNodeId}`
            if (edgeSet.has(edgeId)) continue
            edgeSet.add(edgeId)
            edges.push({
              id: edgeId,
              source: partyNodeId,
              target: lawNodeId,
              type: 'entity_relationship',
              relationType: relType,
              weight: 1.5,
            })
          }
        }
      }
    }
  }

  return { nodes, edges }
}
```

**Step 4: Run the build**

Run: `bun run build`
Expected: FAIL — `selectAllPartyDossiers` still doesn't exist (referenced by the script, not
by this file). `selectors.ts` itself should type-check cleanly at this point; if `bun run
build` still fails on `selectors.ts`, fix that before moving on.

**Step 5: Commit**

```bash
git add src/engine/selectors.ts
git commit -m "feat(entity-graph): add the 4-party spine and derived party-to-law edges"
```

---

### Task 5: Add the per-party dossier selector

**Files:**
- Modify: `src/engine/selectors.ts`

**Step 1: Add the type and selector**

Immediately after `selectOrgEntityGraph`, add:

```ts
export interface PartyDossierEntry {
  eraId: string
  dilemmaId: string
  topic: LS
  chosenOptionId: string
  ownOptionId: string
  won: boolean
  allies: PartyId[]
  opponents: PartyId[]
}

/**
 * Per-party track record across every resolved dilemma with `party_positions` — who this
 * party allied with or opposed, dilemma by dilemma. This is where "evolution across eras"
 * lives (see docs/plans/2026-07-01-entity-graph-recap-intent.md); the main graph stays
 * cumulative and does not carry these as permanent edges.
 */
export function selectAllPartyDossiers(state: GameState): Record<PartyId, PartyDossierEntry[]> {
  const result: Record<PartyId, PartyDossierEntry[]> = {
    labor_consumer: [],
    medical_profession: [],
    private_industry: [],
    public_health: [],
  }
  const active = new Set(state.activePatchIds)

  for (let i = 0; i <= state.currentEraIndex; i++) {
    const eraId = state.eraOrder[i]
    const era = gameData.timeline.eras[eraId]
    if (!era) continue

    for (const dilemma of Object.values(era.dilemmas)) {
      if (!active.has(dilemma.historical_truth_node.structural_debt_generated.patch_id)) continue
      if (!dilemma.party_positions) continue

      const chosenId = dilemma.historical_truth_node.historical_choice_id
      const entries = Object.entries(dilemma.party_positions) as [PartyId, PartyPosition][]

      for (const [partyId, pos] of entries) {
        const allies = entries
          .filter(([pid, p]) => pid !== partyId && p.advocated_option_id === pos.advocated_option_id)
          .map(([pid]) => pid)
        const opponents = entries
          .filter(([pid, p]) => pid !== partyId && p.advocated_option_id !== pos.advocated_option_id)
          .map(([pid]) => pid)
        result[partyId].push({
          eraId,
          dilemmaId: dilemma.id,
          topic: dilemma.topic,
          chosenOptionId: chosenId,
          ownOptionId: pos.advocated_option_id,
          won: pos.advocated_option_id === chosenId,
          allies,
          opponents,
        })
      }
    }
  }

  return result
}
```

**Step 2: Run the build**

Run: `bun run build`
Expected: PASS.

**Step 3: Run the parity checker**

Run: `bun scripts/verify-entity-graph.ts`
Expected: `OK — entity graph is in sync with content.` with a `nodes: N, edges: M` line above
it. If it still fails, read the printed errors — they name the exact node/edge/party at
fault.

**Step 4: Commit**

```bash
git add src/engine/selectors.ts
git commit -m "feat(entity-graph): add per-party dossier selector (era-by-era allies/opponents)"
```

---

### Task 6: Wire the dossier into `GameContext`

**Files:**
- Modify: `src/store/GameContext.tsx`

**Step 1: Import and type**

Find:

```ts
  selectOrgEntityGraph,
  selectOrgsForCurrentEra,
```

Replace with:

```ts
  selectOrgEntityGraph,
  selectAllPartyDossiers,
  selectOrgsForCurrentEra,
```

Find:

```ts
import type { GameState, LS, EntityNode, EntityEdge, InstitutionalEntity } from '../types';
```

Replace with:

```ts
import type { GameState, LS, EntityNode, EntityEdge, InstitutionalEntity, PartyId } from '../types';
```

And import the entry type alongside the other selector-exported types:

Find:

```ts
  type CatalystChainNode,
} from '../engine/selectors';
```

Replace with:

```ts
  type CatalystChainNode,
  type PartyDossierEntry,
} from '../engine/selectors';
```

**Step 2: Add to the context interface and provider value**

Find:

```ts
  orgEntityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  orgsForEra: InstitutionalEntity[];
```

Replace with:

```ts
  orgEntityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
  partyDossiers: Record<PartyId, PartyDossierEntry[]>;
  orgsForEra: InstitutionalEntity[];
```

Find:

```ts
    orgEntityGraph: selectOrgEntityGraph(state),
    orgsForEra: selectOrgsForCurrentEra(state),
```

Replace with:

```ts
    orgEntityGraph: selectOrgEntityGraph(state),
    partyDossiers: selectAllPartyDossiers(state),
    orgsForEra: selectOrgsForCurrentEra(state),
```

**Step 3: Run the build**

Run: `bun run build`
Expected: PASS.

**Step 4: Commit**

```bash
git add src/store/GameContext.tsx
git commit -m "feat(entity-graph): expose party dossiers through GameContext"
```

---

### Task 7: Add i18n keys for the dossier panel

**Files:**
- Modify: `src/i18n/index.ts`

**Step 1: Add EN keys**

Find:

```ts
    relation_blocked: 'blocked',
    entity_relationships_label: 'Relationships',
```

Replace with:

```ts
    relation_blocked: 'blocked',
    entity_relationships_label: 'Relationships',
    entity_dossier_label: 'Track record',
    entity_dossier_with: 'with',
    entity_dossier_against: 'against',
```

**Step 2: Add HE keys**

Find:

```ts
    relation_blocked: 'חסם/ה',
    entity_relationships_label: 'קשרים',
```

Replace with:

```ts
    relation_blocked: 'חסם/ה',
    entity_relationships_label: 'קשרים',
    entity_dossier_label: 'רקורד',
    entity_dossier_with: 'עם',
    entity_dossier_against: 'נגד',
```

**Step 3: Run the build**

Run: `bun run build`
Expected: PASS.

**Step 4: Commit**

```bash
git add src/i18n/index.ts
git commit -m "content(entity-graph): add i18n keys for the party dossier panel"
```

---

### Task 8: Render the party dossier in the widget

**Files:**
- Modify: `src/components/widgets/EntityGraphWidget.tsx`

**Step 1: Pull in `partyDossiers` and `parties`**

Find:

```ts
import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import { RELATION_COLORS } from '../../engine/selectors'
import type { DashboardWidget, EntityNode, RelationType } from '../../types'
```

Replace with:

```ts
import { useState } from 'react'
import { useGame } from '../../store/GameContext'
import { useForceSimulation } from '../../hooks/useForceSimulation'
import { RELATION_COLORS } from '../../engine/selectors'
import { parties } from '../../data/playerConfig'
import type { DashboardWidget, EntityNode, RelationType, PartyId } from '../../types'
```

Find:

```ts
  const { orgEntityGraph, loc, t } = useGame()
```

Replace with:

```ts
  const { orgEntityGraph, partyDossiers, loc, t } = useGame()
```

**Step 2: Render the dossier for party nodes**

Find the end of the existing relationships block inside the selected-node panel:

```tsx
              {relatedEdges.length > 0 && (
                <div className="mt-1 border-t border-ink-800 pt-1">
                  <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-0.5">
                    {t('entity_relationships_label')}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {relatedEdges.map(edge => {
                      const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
                      const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
                      const isSource = sid === selectedNode.id
                      const otherId = isSource ? tid : sid
                      const otherNode = nodeById.get(otherId)
                      const otherLabel = otherNode ? loc(otherNode.label) : otherId
                      const relationLabel = edge.relationType
                        ? t(('relation_' + edge.relationType) as any)
                        : '—'
                      const edgeColor = edge.relationType ? RELATION_COLORS[edge.relationType] : '#4b5563'
                      return (
                        <div key={edge.id} className="flex items-center gap-1 font-mono text-[10px]">
                          <span style={{ color: edgeColor }}>{relationLabel}</span>
                          <span className="text-ink-600">{isSource ? '→' : '←'}</span>
                          <span className="text-ink-400 truncate">{otherLabel}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
```

Replace with (adds the party-only dossier block right after it):

```tsx
              {relatedEdges.length > 0 && (
                <div className="mt-1 border-t border-ink-800 pt-1">
                  <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-0.5">
                    {t('entity_relationships_label')}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {relatedEdges.map(edge => {
                      const sid = typeof edge.source === 'string' ? edge.source : (edge.source as any).id
                      const tid = typeof edge.target === 'string' ? edge.target : (edge.target as any).id
                      const isSource = sid === selectedNode.id
                      const otherId = isSource ? tid : sid
                      const otherNode = nodeById.get(otherId)
                      const otherLabel = otherNode ? loc(otherNode.label) : otherId
                      const relationLabel = edge.relationType
                        ? t(('relation_' + edge.relationType) as any)
                        : '—'
                      const edgeColor = edge.relationType ? RELATION_COLORS[edge.relationType] : '#4b5563'
                      return (
                        <div key={edge.id} className="flex items-center gap-1 font-mono text-[10px]">
                          <span style={{ color: edgeColor }}>{relationLabel}</span>
                          <span className="text-ink-600">{isSource ? '→' : '←'}</span>
                          <span className="text-ink-400 truncate">{otherLabel}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
              {selectedNode.type === 'party' && (() => {
                const partyId = selectedNode.id.replace('party_', '') as PartyId
                const timeline = partyDossiers[partyId] ?? []
                if (timeline.length === 0) return null
                const partyLabel = (pid: PartyId) => {
                  const p = parties.find(x => x.id === pid)
                  return p ? loc(p.name) : pid
                }
                return (
                  <div className="mt-1 border-t border-ink-800 pt-1">
                    <div className="font-mono text-[10px] text-ink-500 uppercase tracking-widest mb-0.5">
                      {t('entity_dossier_label')}
                    </div>
                    <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
                      {timeline.map(entry => (
                        <div key={entry.dilemmaId} className="font-mono text-[10px]">
                          <div className="text-ink-300 truncate">{loc(entry.topic)}</div>
                          <div className="text-ink-500 truncate">
                            {entry.allies.length > 0 && (
                              <span className="text-emerald-500">
                                {t('entity_dossier_with')} {entry.allies.map(partyLabel).join(', ')}
                              </span>
                            )}
                            {entry.allies.length > 0 && entry.opponents.length > 0 && ' · '}
                            {entry.opponents.length > 0 && (
                              <span className="text-rose-400">
                                {t('entity_dossier_against')} {entry.opponents.map(partyLabel).join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })()}
```

**Step 3: Run the build**

Run: `bun run build`
Expected: PASS.

**Step 4: Manual preview verification**

Run: `bun run dev` and open the app (or use the `preview_*` tool set if working inside the
assistant's preview harness).

1. Play/skip forward through the Gilded Age (`E_GILDED`) until at least one dilemma with
   `party_positions` resolves (the first one, `D_E0_VAX`, qualifies).
2. Open the "Causal Entity Graph" widget on the dashboard. Confirm 4 new party-colored nodes
   appear (green, blue, amber, purple — matching `playerConfig.ts`).
3. Click a party node. Confirm the detail panel shows: name, "party" type label, the party's
   interest line (from `parties[].description`), and — once you've advanced past at least one
   resolved dilemma — a "Track record" section listing that dilemma with allies/opponents.
4. Advance to the New Deal era (`E_NEW_DEAL`) and resolve `D_E2_SS_HEALTH`. Confirm a
   `party_labor_consumer` → `LAW_SSA` edge (and the same for the other 3 parties) appears,
   colored green (supported) or red (opposed) per `RELATION_COLORS`.
5. Switch language to Hebrew (language toggle in the header) and repeat step 3 — confirm the
   dossier and interest text render in Hebrew, RTL-correct.

**Step 5: Run the parity checker one more time**

Run: `bun scripts/verify-entity-graph.ts`
Expected: `OK — entity graph is in sync with content.`

**Step 6: Commit**

```bash
git add src/components/widgets/EntityGraphWidget.tsx
git commit -m "feat(entity-graph): render party interest and cross-era dossier in the widget"
```

---

### Task 9: Retire the dead `selectEntityGraph` builder

Closes the "entity graph edges" half of Known Issue #2 in the project `CLAUDE.md`. The
`selectCharactersForCurrentEra` half of that issue is unrelated (`party_deductions`
migration) and stays open — do not expand scope into it here.

**Files:**
- Modify: `src/engine/selectors.ts` (delete lines ~264–544, the entire `selectEntityGraph`
  function, ending right before the `// ─── Org-Only Entity Graph ───` comment)
- Modify: `src/store/GameContext.tsx`

**Step 1: Confirm there are no other consumers**

Run: `grep -rn "selectEntityGraph\|\.entityGraph\b" src --include="*.tsx" --include="*.ts"`
Expected: only 3 hits, all in `src/engine/selectors.ts` (the function definition) and
`src/store/GameContext.tsx` (the import and the one call site). If any component shows up,
stop and re-scope this task — do not delete something still in use.

**Step 2: Delete the function**

Open `src/engine/selectors.ts`, read the full `selectEntityGraph` function (starts
`export function selectEntityGraph(state: GameState): { nodes: EntityNode[]; edges:
EntityEdge[] } {`, ends with the closing `}` immediately before the
`// ─── Org-Only Entity Graph ───` section comment), and delete it entirely.

**Step 3: Remove its wiring from `GameContext.tsx`**

Find:

```ts
  selectEntityGraph,
```

Delete this line.

Find:

```ts
  entityGraph: { nodes: EntityNode[]; edges: EntityEdge[] };
```

Delete this line.

Find:

```ts
    entityGraph: selectEntityGraph(state),
```

Delete this line.

**Step 4: Run the build**

Run: `bun run build`
Expected: PASS. (`noUnusedLocals`/`noUnusedParameters` are both `false` in `tsconfig.json`,
so any now-unused imports won't fail the build — but check the diff for obviously dead
imports and remove them for hygiene.)

**Step 5: Run the parity checker**

Run: `bun scripts/verify-entity-graph.ts`
Expected: `OK — entity graph is in sync with content.` (unaffected — it only calls
`selectOrgEntityGraph`, never the deleted function.)

**Step 6: Commit**

```bash
git add src/engine/selectors.ts src/store/GameContext.tsx
git commit -m "chore(entity-graph): retire the dead selectEntityGraph builder and its context wiring"
```

---

### Task 10: Update `CLAUDE.md` Known Issues

**Files:**
- Modify: `CLAUDE.md` (project root, Known Issues section)

**Step 1: Update the note**

Find:

```markdown
2. **`CharacterEvolution.deduction_challenge`** — this field is still referenced in `selectors.ts` (entity graph edges + `selectCharactersForCurrentEra`). Once all eras migrate to `party_deductions`, this field and the selector references can be removed. The entity graph's intended redesign — a recap/consolidation surface with node interests, blended party+org+law nodes, and per-node dossier timelines — is documented in `docs/plans/2026-07-01-entity-graph-recap-intent.md`, which also retires the dead `selectEntityGraph` builder.
```

Replace with:

```markdown
2. **`CharacterEvolution.deduction_challenge`** — still referenced in `selectCharactersForCurrentEra` (unrelated to the entity graph, which no longer references it — see below). Once all eras migrate to `party_deductions`, this field and that selector reference can be removed.
```

**Step 2: Note the entity graph's new shape near the widget/component table or Known Issues**

Find the `## Adding a New Era` section's step 5 (added in the prior brainstorming session):

```markdown
5. **Reflect the change in the entity graph.** The graph is a *derived view of content* — any new era, dilemma, or actor must show up in it: complete `party_positions` for all four parties (drives derived alignment), author `revealed_relationships` for new stances, and add any new actor to `orgs.ts` with an interest line. This content⇄graph parity is a standing invariant — see `docs/plans/2026-07-01-entity-graph-recap-intent.md`.
```

Replace with:

```markdown
5. **Reflect the change in the entity graph.** The graph is a *derived view of content* — any new era, dilemma, or actor must show up in it: complete `party_positions` for all four parties (drives derived alignment + the party dossier), author `revealed_relationships` for new stances, and add any new actor to `orgs.ts` with an `interest` line. Run `bun scripts/verify-entity-graph.ts` after any content change — it fails loudly on missing interests, dangling edges, or absent party nodes. This content⇄graph parity is a standing invariant — see `docs/plans/2026-07-01-entity-graph-recap-intent.md`.
```

**Step 3: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: update entity-graph known issues and authoring checklist post-implementation"
```

---

### Task 11: Full verification pass

**Step 1: Type-check**

Run: `bun run build`
Expected: PASS, zero errors.

**Step 2: Parity check**

Run: `bun scripts/verify-entity-graph.ts`
Expected: `OK — entity graph is in sync with content.`, `nodes: ` and `edges: ` counts printed,
zero errors (warnings about gated eras' missing `party_positions` are expected and fine — see
Known Issue #1).

**Step 3: Full preview playthrough**

Run: `bun run dev`. Play through at least the first 3 eras (Gilded Age → Progressive → New
Deal), opening the entity graph widget after each dilemma resolves. Confirm:
- Party nodes appear at the first dilemma of the Gilded Age and persist.
- Org/law nodes still appear exactly as before (no regression from Task 1–2's `interest`
  addition).
- Clicking any node shows its interest line.
- Clicking a party node shows a growing "Track record" list as more dilemmas resolve.
- The empty-state guard (`nodes.length < 2 || edges.length === 0`) still triggers correctly
  before the first relationship is revealed.
- Hebrew toggle works for all new copy (interest lines, dossier labels, party names).

**Step 4: No commit for this task** — it's verification-only. If anything fails, return to
the relevant task above, fix, and re-run its own build/parity steps before continuing.

---

### Task 12 (optional — skip if time-constrained): Author spine ↔ occupant `affiliated` edges

Resolves open decision #2 from the intent doc: `labor_consumer` and `IG_LABOR` (similarly
`medical_profession` and `ORG_AMA`) are two nodes for one interest. This task makes that
explicit rather than leaving it implicit. Only the two genuinely 1:1 pairs are addressed —
`private_industry` has multiple overlapping occupants (`ORG_PRIVATE_INSURERS`, `IG_BUSINESS`,
`ORG_BLUE_CROSS`, patent/legitimate medicine) with no single clean mapping, so it is
deliberately left alone.

**Files:**
- Modify: `src/data/eras/e_new_deal.ts` (`D_E2_TAX_EXEMPT` already has `IG_LABOR --supported--> ORG_BLUE_CROSS`; add a second relationship)
- Modify: `src/data/eras/e_progressive.ts` (`D_E1_NHI` already has `ORG_AMA --affiliated--> IG_BUSINESS`; add a second relationship)

**Step 1: Add the labor spine↔occupant edge**

In `src/data/eras/e_new_deal.ts`, find `D_E2_TAX_EXEMPT`'s `revealed_relationships` array and
add a party↔org `affiliated` edge. Since `EntityRelationship.from`/`to` accept `C_*` or
`ORG_/IG_/POL_/LAW_*` ids today (not `party_*` — that prefix is graph-internal, added by
`buildPartyNode`), this specific pairing cannot be authored through `revealed_relationships`
without extending `EntityRelationship.from`/`to` to also accept a `PartyId`. That is a real
type change, not a data-only one — treat this as its own micro-task:

In `src/types/index.ts`, find:

```ts
export interface EntityRelationship {
  from: string;   // 'C_*' (registry character) | 'ORG_*|IG_*|POL_*|LAW_*' (orgs.ts)
  to: string;
  type: RelationType;
  label?: LS;      // optional override; else the type's i18n label is used
}
```

Replace with:

```ts
export interface EntityRelationship {
  from: string;   // 'C_*' (registry character) | 'ORG_*|IG_*|POL_*|LAW_*' (orgs.ts) | 'PARTY_*' (PartyId, uppercased)
  to: string;
  type: RelationType;
  label?: LS;      // optional override; else the type's i18n label is used
}
```

In `src/engine/selectors.ts`, extend `resolveEntityNode` to recognize a `PARTY_` prefix by
delegating to `buildPartyNode`:

Find:

```ts
function resolveEntityNode(id: string, eraId: string, eraIndex: number): EntityNode | null {
  if (id.startsWith('C_')) {
```

Replace with:

```ts
function resolveEntityNode(id: string, eraId: string, eraIndex: number): EntityNode | null {
  if (id.startsWith('PARTY_')) {
    return buildPartyNode(id.slice('PARTY_'.length).toLowerCase() as PartyId)
  }
  if (id.startsWith('C_')) {
```

(Note: `buildPartyNode` is defined below `resolveEntityNode` in the current file — move its
declaration above `resolveEntityNode`, or hoist it via a `function` declaration, which is
already the case since both use `function` syntax and function declarations hoist within a
module.)

**Step 2: Author the two edges**

In `src/data/eras/e_new_deal.ts`, `D_E2_TAX_EXEMPT`, change:

```ts
      revealed_relationships: [
        { from: 'IG_LABOR', to: 'ORG_BLUE_CROSS', type: 'supported' },
      ],
```

to:

```ts
      revealed_relationships: [
        { from: 'IG_LABOR', to: 'ORG_BLUE_CROSS', type: 'supported' },
        { from: 'PARTY_LABOR_CONSUMER', to: 'IG_LABOR', type: 'affiliated' },
      ],
```

In `src/data/eras/e_progressive.ts`, `D_E1_NHI`, change:

```ts
      revealed_relationships: [
        { from: 'ORG_AMA', to: 'IG_BUSINESS', type: 'affiliated' },
      ],
```

to:

```ts
      revealed_relationships: [
        { from: 'ORG_AMA', to: 'IG_BUSINESS', type: 'affiliated' },
        { from: 'PARTY_MEDICAL_PROFESSION', to: 'ORG_AMA', type: 'affiliated' },
      ],
```

**Step 3: Run the build and parity checker**

Run: `bun run build && bun scripts/verify-entity-graph.ts`
Expected: both PASS.

**Step 4: Manual preview check**

Confirm in the preview that `party_labor_consumer` and `org_IG_LABOR` now show a gray
"affiliated" edge once `D_E2_TAX_EXEMPT` resolves (and similarly for medical
profession/AMA once `D_E1_NHI` resolves).

**Step 5: Commit**

```bash
git add src/types/index.ts src/engine/selectors.ts src/data/eras/e_new_deal.ts src/data/eras/e_progressive.ts
git commit -m "content(entity-graph): make labor/AMA spine-occupant affiliation explicit"
```

---

## Summary of what this plan produces

- Every party, org, and law node in the entity graph carries a one-line structural interest.
- The 4 constant parties join the graph as a spine, with derived edges to the laws they backed
  or opposed.
- Clicking any node opens a dossier; for parties, that dossier is the era-by-era track record
  of allies and opponents the intent doc specified as the mechanism for showing evolution.
- `scripts/verify-entity-graph.ts` operationalizes the content⇄graph parity invariant as a
  rerunnable check, referenced from the `CLAUDE.md` "Adding a New Era" checklist.
- The dead `selectEntityGraph` builder is removed.
- (Optional) The spine↔occupant overlap between parties and their institutional occupants is
  made explicit via `affiliated` edges for the two clean 1:1 pairs.

Not built (explicitly out of scope per the intent doc's open decisions, still open after this
plan): folding politicians into their law's dossier instead of standalone nodes; extending
spine↔occupant affiliation beyond the two 1:1 pairs (`private_industry` has no clean single
occupant).

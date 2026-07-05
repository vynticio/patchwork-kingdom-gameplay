// scripts/verify-entity-graph.ts
// Checks the content <-> entity-graph parity invariant (docs/plans/2026-07-01-entity-graph-recap-intent.md).
// Run: bun scripts/verify-entity-graph.ts
import { gameData, eraOrder } from '../src/data/gameData'
import { selectOrgEntityGraph, selectAllPartyDossiers } from '../src/engine/selectors'
import { institutionalEntities } from '../src/data/orgs'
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

// 1. Every node must carry an interest (sublabel) — organizations via `interest`, characters
//    via `meta_vibe`. No type exemption: all node types now have a sublabel source.
for (const n of nodes) {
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
//    PARTY_* ids resolve via buildPartyNode instead, so they're checked against PARTY_IDS.
for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
  for (const dilemma of Object.values(era.dilemmas)) {
    for (const rel of dilemma.revealed_relationships ?? []) {
      for (const id of [rel.from, rel.to]) {
        if (id.startsWith('C_')) continue
        if (id.startsWith('PARTY_')) {
          const pid = id.slice('PARTY_'.length).toLowerCase()
          if (!PARTY_IDS.includes(pid)) {
            errors.push(`${eraId}/${dilemma.id} revealed_relationships references unknown party id ${id}`)
          }
          continue
        }
        if (!(id in institutionalEntities)) {
          errors.push(`${eraId}/${dilemma.id} revealed_relationships references unknown entity id ${id}`)
        }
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

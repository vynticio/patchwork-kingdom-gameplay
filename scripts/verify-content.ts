// scripts/verify-content.ts
// Content invariants beyond entity-graph parity. Run: bun scripts/verify-content.ts
import { gameData } from '../src/data/gameData'
import { PATCH_DEPENDENCIES, ERA_ORDER_ALL } from '../src/data/patches'

const errors: string[] = []
const eraIndex = (eraId: string) => ERA_ORDER_ALL.indexOf(eraId as (typeof ERA_ORDER_ALL)[number])

for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
  const thisEraIdx = eraIndex(eraId)

  for (const [dilemmaId, dilemma] of Object.entries(era.dilemmas)) {
    // 1. Every dilemma must reveal at least one relationship (entity graph fills from dilemma #1).
    if (!dilemma.revealed_relationships || dilemma.revealed_relationships.length === 0) {
      errors.push(`${eraId}/${dilemmaId}: revealed_relationships is empty`)
    }

    // 2. Every is_correct_if_patch_present must reference an existing patch from an EARLIER era.
    // NOTE: this only checks dilemma.party_deductions (the live scoring path for party votes).
    // It intentionally does NOT check characters.ts's legacy evolution_history[].deduction_challenge
    // field (also is_correct_if_patch_present-based, also live via selectCharactersForCurrentEra) —
    // that system's fate (wire it up vs. delete it, including its known same-era violations and a
    // dangling P_LABOR_VOID reference) is a deferred decision, tracked separately from this plan.
    for (const [partyId, ded] of Object.entries(dilemma.party_deductions ?? {})) {
      for (const opt of Object.values(ded.options)) {
        const pid = opt.is_correct_if_patch_present

        // 2a. An option must not set BOTH trap_patch_id and is_correct_if_patch_present —
        // scoreDeduction() silently prefers trap_patch_id and ignores the other field,
        // which would hide an authoring mistake rather than surface it.
        if (opt.trap_patch_id != null && pid != null) {
          errors.push(`${eraId}/${dilemmaId}/${partyId}: option ${opt.thesis_id} sets both trap_patch_id and is_correct_if_patch_present — scoreDeduction() would silently ignore is_correct_if_patch_present`)
        }

        if (pid != null) {
          const patch = PATCH_DEPENDENCIES[pid]
          if (!patch) {
            errors.push(`${eraId}/${dilemmaId}/${partyId}: references nonexistent patch ${pid}`)
          } else if (eraIndex(patch.era) >= thisEraIdx) {
            errors.push(`${eraId}/${dilemmaId}/${partyId}: patch ${pid} is from ${patch.era} — must be an earlier era than ${eraId}`)
          }
        }

        // 2b. Every trap_patch_id must reference an existing patch from a SAME-OR-LATER
        // era — a trap gated on an earlier (always-active) patch would never score wrong,
        // defeating the point of the trap (see trap_patch_id doc in types/index.ts).
        const trapPid = opt.trap_patch_id
        if (trapPid != null) {
          const trapPatch = PATCH_DEPENDENCIES[trapPid]
          if (!trapPatch) {
            errors.push(`${eraId}/${dilemmaId}/${partyId}: trap_patch_id references nonexistent patch ${trapPid}`)
          } else if (eraIndex(trapPatch.era) < thisEraIdx) {
            errors.push(`${eraId}/${dilemmaId}/${partyId}: trap_patch_id ${trapPid} is from EARLIER era ${trapPatch.era} — must be same-era or later than ${eraId} to function as a trap`)
          }
        }
      }
    }
  }

  // 3. Chart series must not carry two conflicting values for the same year
  //    (base data + all catalyst graph_progression_updates merged).
  const chartYears: Record<string, Map<number, number>> = {}
  for (const [chartId, chart] of Object.entries(era.era_dashboard?.historical_charts ?? {})) {
    const m = new Map<number, number>()
    for (const [year, point] of Object.entries(chart.historical_data_up_to_now ?? {})) {
      m.set(Number(year), point.us_value)
    }
    chartYears[chartId] = m
  }
  for (const cat of Object.values(era.catalyst_events ?? {})) {
    const upd = cat.graph_progression_update
    if (!upd) continue
    const m = chartYears[upd.target_chart_id]
    if (!m) continue
    for (const p of upd.new_data_points ?? []) {
      if (m.has(p.year) && m.get(p.year) !== p.us_value) {
        errors.push(`${eraId}/${upd.target_chart_id}: year ${p.year} has conflicting values ${m.get(p.year)} vs ${p.us_value}`)
      }
      m.set(p.year, p.us_value)
    }
  }
}

// 4. Patch graph integrity: requires/enables reference existing patches; requires come from same-or-earlier eras.
for (const [pid, node] of Object.entries(PATCH_DEPENDENCIES)) {
  for (const req of node.requires ?? []) {
    if (!PATCH_DEPENDENCIES[req]) errors.push(`patches.ts: ${pid} requires nonexistent ${req}`)
    else if (eraIndex(PATCH_DEPENDENCIES[req].era) > eraIndex(node.era)) {
      errors.push(`patches.ts: ${pid} (${node.era}) requires ${req} from LATER era ${PATCH_DEPENDENCIES[req].era}`)
    }
  }
  for (const en of node.enables ?? []) {
    if (!PATCH_DEPENDENCIES[en]) errors.push(`patches.ts: ${pid} enables nonexistent ${en}`)
  }
}

if (errors.length) {
  console.error(`FAIL — ${errors.length} content invariant violation(s):`)
  errors.forEach(e => console.error('  ✗ ' + e))
  process.exit(1)
}
console.log('OK — content invariants hold.')

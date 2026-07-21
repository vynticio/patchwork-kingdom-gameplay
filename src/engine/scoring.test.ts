import { describe, test, expect } from 'bun:test'
import { scorePartyVote, masteryMultiplier, STAKE_TABLE, scoreDeduction } from './scoring'
import type { PartyPosition, StructuralDebt, PlayerVote, DeductionOption } from '../types'

const debt: StructuralDebt = { patch_id: 'P_X', patch_name: { en: 'X', he: 'X' }, penalty_points: 12, metrics_modifiers: {} }
const pos: PartyPosition = { advocated_option_id: 'O_RIGHT' } as PartyPosition
const vote = (choiceId: string, confidence: PlayerVote['confidence']): PlayerVote =>
  ({ playerId: 'p1', choiceId, confidence } as PlayerVote)

describe('stake multipliers are concave (reward) and convex (penalty)', () => {
  test('reward multipliers are concave increasing', () => {
    expect(STAKE_TABLE.hedge.reward).toBeLessThan(STAKE_TABLE.commit.reward)
    expect(STAKE_TABLE.commit.reward).toBeLessThan(STAKE_TABLE.allin.reward)
    // concavity: gain from commit→allin is smaller than hedge→commit
    expect(STAKE_TABLE.allin.reward - STAKE_TABLE.commit.reward)
      .toBeLessThan(STAKE_TABLE.commit.reward - STAKE_TABLE.hedge.reward)
  })
  test('penalty multipliers are convex increasing', () => {
    expect(STAKE_TABLE.hedge.penalty).toBeLessThan(STAKE_TABLE.commit.penalty)
    expect(STAKE_TABLE.commit.penalty).toBeLessThan(STAKE_TABLE.allin.penalty)
    // convexity: jump from commit→allin is larger than hedge→commit
    expect(STAKE_TABLE.allin.penalty - STAKE_TABLE.commit.penalty)
      .toBeGreaterThan(STAKE_TABLE.commit.penalty - STAKE_TABLE.hedge.penalty)
  })
})

describe('mastery scales BOTH reward and penalty', () => {
  test('a wrong all-in in era 5 costs more than in era 0', () => {
    const era0 = scorePartyVote(vote('O_WRONG', 'allin'), pos, debt, 0)
    const era5 = scorePartyVote(vote('O_WRONG', 'allin'), pos, debt, 5)
    expect(era5).toBeLessThan(era0) // more negative
  })
  test('a correct vote in era 5 rewards more than in era 0', () => {
    const era0 = scorePartyVote(vote('O_RIGHT', 'allin'), pos, debt, 0)
    const era5 = scorePartyVote(vote('O_RIGHT', 'allin'), pos, debt, 5)
    expect(era5).toBeGreaterThan(era0)
  })
})

describe('blind late-era all-in is NOT EV-positive on a 3-option dilemma (p=1/3)', () => {
  test('EV(all-in) at p=1/3 in era 5 is <= 0', () => {
    const p = 1 / 3
    const win = scorePartyVote(vote('O_RIGHT', 'allin'), pos, debt, 5)
    const lose = scorePartyVote(vote('O_WRONG', 'allin'), pos, debt, 5)
    const ev = p * win + (1 - p) * lose
    expect(ev).toBeLessThanOrEqual(0)
  })
})

describe('the three stake levels each have a confidence band where they are optimal', () => {
  const evAt = (p: number, conf: PlayerVote['confidence'], eraIndex: number) => {
    const win = scorePartyVote(vote('O_RIGHT', conf), pos, debt, eraIndex)
    const lose = scorePartyVote(vote('O_WRONG', conf), pos, debt, eraIndex)
    return p * win + (1 - p) * lose
  }
  test('hedge wins at low confidence (p=0.30)', () => {
    const p = 0.30
    expect(evAt(p, 'hedge', 3)).toBeGreaterThanOrEqual(evAt(p, 'commit', 3))
    expect(evAt(p, 'hedge', 3)).toBeGreaterThanOrEqual(evAt(p, 'allin', 3))
  })
  test('commit wins at mid confidence (p=0.55)', () => {
    const p = 0.55
    expect(evAt(p, 'commit', 3)).toBeGreaterThanOrEqual(evAt(p, 'hedge', 3))
    expect(evAt(p, 'commit', 3)).toBeGreaterThanOrEqual(evAt(p, 'allin', 3))
  })
  test('all-in wins at high confidence (p=0.80)', () => {
    const p = 0.80
    expect(evAt(p, 'allin', 3)).toBeGreaterThanOrEqual(evAt(p, 'hedge', 3))
    expect(evAt(p, 'allin', 3)).toBeGreaterThanOrEqual(evAt(p, 'commit', 3))
  })
})

describe('scoreDeduction: trap distractors bind on chain knowledge', () => {
  const correct: DeductionOption = { thesis_id: 't1', is_correct_if_patch_present: 'P_EARLY' } as DeductionOption
  const trap: DeductionOption = { thesis_id: 't2', trap_patch_id: 'P_FUTURE' } as DeductionOption

  test('correct option scores true when its earlier patch is active', () => {
    expect(scoreDeduction(correct, ['P_EARLY'])).toBe(true)
  })
  test('trap option scores false when its cited patch is NOT yet active', () => {
    expect(scoreDeduction(trap, ['P_EARLY'])).toBe(false)
  })
  test('trap option would only score true if its patch were present (proves it is a live gate)', () => {
    expect(scoreDeduction(trap, ['P_EARLY', 'P_FUTURE'])).toBe(true)
  })
})

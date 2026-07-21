import type { PlayerVote, DeductionOption, HistoricalTruthNode, PartyPosition, StructuralDebt, StakeLevel } from '../types';

export const glossaryAnswerPoints = 10;

/** Base credibility awarded for a correct prediction before stake/mastery scaling. */
export const BASE_VOTE_REWARD = 20;

// ─── Engagement Layer · Instrument 1 (predictions are bets) ─────────────────────
/** Stake table. A confident-and-right bet pays most; a confident-and-wrong bet costs most.
 *  reward/penalty are multipliers applied to the base reward and the patch's penalty.
 *
 *  The spacing is deliberately non-linear: reward multipliers are CONCAVE (each step up
 *  in stake buys a smaller marginal gain — hedge→commit is +0.4, commit→allin is only
 *  +0.3), while penalty multipliers are CONVEX (each step up costs a larger marginal
 *  amount — hedge→commit is +0.6, commit→allin is +1.0). This asymmetry is what breaks
 *  all-in dominance: a purely linear table would make all-in weakly (or strictly)
 *  EV-superior at every confidence level, collapsing the three stake levels into a
 *  single dominant strategy. Rebalancing the table back toward even spacing would
 *  reintroduce that dominance — see scoring.test.ts for the EV-break-even assertions
 *  this shape is required to satisfy. */
export const STAKE_TABLE: Record<StakeLevel, { reward: number; penalty: number }> = {
  hedge:  { reward: 0.6, penalty: 0.4 },
  commit: { reward: 1.0, penalty: 1.0 },
  allin:  { reward: 1.3, penalty: 2.0 },
};

// ─── Engagement Layer · Instrument 2 (the mastery curve) ────────────────────────
/** Correct structural predictions are worth more in later eras — by then the patch
 *  chain is visible and a right call is *earned mastery*, not a lucky guess. Applies
 *  to both reward and penalty (eraIndex is 0-based): Era 0 → ×1.0, Era 5 → ×2.0.
 *  Scaling the penalty too keeps the break-even probability above the random-guess
 *  rate late-game — otherwise inflated rewards alone would make blind all-in bets
 *  EV-positive. */
export function masteryMultiplier(eraIndex: number): number {
  return 1 + 0.2 * Math.max(0, eraIndex);
}

function stakeOf(vote: PlayerVote): StakeLevel {
  return vote.confidence ?? 'commit';
}

/** Credibility delta for a correct call, scaled by stake and the era's mastery curve. */
function rewardFor(vote: PlayerVote, eraIndex: number): number {
  return Math.round(BASE_VOTE_REWARD * STAKE_TABLE[stakeOf(vote)].reward * masteryMultiplier(eraIndex));
}

/** Credibility lost on a wrong call, scaled by stake AND the era's mastery curve —
 *  being confidently wrong in a late era, when the patch chain is visible, is the
 *  costly event. Scaling penalty with mastery (like reward) keeps the break-even
 *  probability above the random-guess rate, so blind all-in is never EV-positive. */
function penaltyFor(vote: PlayerVote, basePenalty: number, eraIndex: number): number {
  return Math.round(basePenalty * STAKE_TABLE[stakeOf(vote)].penalty * masteryMultiplier(eraIndex));
}

export function scoreVote(vote: PlayerVote, truth: HistoricalTruthNode, eraIndex = 0): number {
  const isCorrect = vote.choiceId === truth.historical_choice_id;
  if (isCorrect) return rewardFor(vote, eraIndex);
  return -penaltyFor(vote, truth.structural_debt_generated.penalty_points, eraIndex);
}

/** Score a party-based vote: matches the player's party's historically advocated option. */
export function scorePartyVote(
  vote: PlayerVote,
  partyPosition: PartyPosition | undefined,
  debt: StructuralDebt,
  eraIndex = 0
): number {
  if (vote.choiceId === '__SKIP__') return 0;
  if (!partyPosition) return 0;
  return vote.choiceId === partyPosition.advocated_option_id
    ? rewardFor(vote, eraIndex)
    : -penaltyFor(vote, debt.penalty_points, eraIndex);
}

export function scoreDeduction(
  option: DeductionOption | undefined,
  activePatchIds: string[]
): boolean {
  if (!option) return false;
  // Trap distractor: correct only if its cited patch is present. Traps are authored
  // to cite a SAME-ERA or LATER patch, so at deduction time the patch is always
  // absent and the trap correctly scores wrong — this is what makes the patch
  // chain mechanically load-bearing (see trap_patch_id doc in types/index.ts).
  if (option.trap_patch_id != null) {
    return activePatchIds.includes(option.trap_patch_id);
  }
  if (option.is_correct_if_patch_present != null) {
    return activePatchIds.includes(option.is_correct_if_patch_present);
  }
  // No patch condition: only explicitly-marked options are correct.
  // (Previously every unconditioned option scored correct — distractors included.)
  return option.is_correct === true;
}

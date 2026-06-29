import type { PlayerVote, DeductionOption, HistoricalTruthNode, PartyPosition, StructuralDebt, StakeLevel } from '../types';

export const glossaryAnswerPoints = 10;

/** Base credibility awarded for a correct prediction before stake/mastery scaling. */
export const BASE_VOTE_REWARD = 20;

// ─── Engagement Layer · Instrument 1 (predictions are bets) ─────────────────────
/** Stake table. A confident-and-right bet pays most; a confident-and-wrong bet costs most.
 *  reward/penalty are multipliers applied to the base reward and the patch's penalty. */
export const STAKE_TABLE: Record<StakeLevel, { reward: number; penalty: number }> = {
  hedge:  { reward: 0.5,  penalty: 0.5  },
  commit: { reward: 1.0,  penalty: 1.0  },
  allin:  { reward: 1.75, penalty: 1.75 },
};

// ─── Engagement Layer · Instrument 2 (the mastery curve) ────────────────────────
/** Correct structural predictions are worth more in later eras — by then the patch
 *  chain is visible and a right call is *earned mastery*, not a lucky guess. Applies
 *  to rewards only (eraIndex is 0-based). Era 0 → ×1.0, Era 5 → ×2.0. */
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

/** Credibility lost on a wrong call, scaled by stake (no mastery relief — being confidently
 *  wrong about the structure is the costly event). */
function penaltyFor(vote: PlayerVote, basePenalty: number): number {
  return Math.round(basePenalty * STAKE_TABLE[stakeOf(vote)].penalty);
}

export function scoreVote(vote: PlayerVote, truth: HistoricalTruthNode, eraIndex = 0): number {
  const isCorrect = vote.choiceId === truth.historical_choice_id;
  if (isCorrect) return rewardFor(vote, eraIndex);
  return -penaltyFor(vote, truth.structural_debt_generated.penalty_points);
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
    : -penaltyFor(vote, debt.penalty_points);
}

export function scoreDeduction(
  option: DeductionOption | undefined,
  activePatchIds: string[]
): boolean {
  if (!option) return false;
  if (option.is_correct_if_patch_present != null) {
    return activePatchIds.includes(option.is_correct_if_patch_present);
  }
  // No patch condition: only explicitly-marked options are correct.
  // (Previously every unconditioned option scored correct — distractors included.)
  return option.is_correct === true;
}

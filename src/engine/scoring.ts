import type { PlayerVote, DeductionOption, HistoricalTruthNode, PartyPosition, StructuralDebt } from '../types';

export const glossaryAnswerPoints = 10;

export function scoreVote(vote: PlayerVote, truth: HistoricalTruthNode): number {
  const isCorrect = vote.choiceId === truth.historical_choice_id;
  if (isCorrect) return 20;
  return -truth.structural_debt_generated.penalty_points;
}

/** Score a party-based vote: +20 if player's choice matches their party's advocated option. */
export function scorePartyVote(
  vote: PlayerVote,
  partyPosition: PartyPosition | undefined,
  debt: StructuralDebt
): number {
  if (vote.choiceId === '__SKIP__') return 0;
  if (!partyPosition) return 0;
  return vote.choiceId === partyPosition.advocated_option_id ? 20 : -debt.penalty_points;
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

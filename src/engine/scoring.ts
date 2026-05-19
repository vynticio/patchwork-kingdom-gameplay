import type { PlayerVote, DeductionOption, HistoricalTruthNode } from '../types';

export const glossaryAnswerPoints = 10;

export function scoreVote(vote: PlayerVote, truth: HistoricalTruthNode): number {
  const isCorrect = vote.choiceId === truth.historical_choice_id;
  if (isCorrect) return 20;
  return -truth.structural_debt_generated.penalty_points;
}

export function scoreDeduction(
  option: DeductionOption | undefined,
  activePatchIds: string[]
): boolean {
  if (!option) return false;
  if (option.is_correct_if_patch_present == null) return true;
  return activePatchIds.includes(option.is_correct_if_patch_present);
}

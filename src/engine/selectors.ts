import type { GameState, LS } from '../types';
import type { Era, Dilemma, Player, Character, CharacterEvolution, CatalystEvent } from '../types';
import { gameData } from '../data/gameData';
import { scoreDeduction } from './scoring';

export function selectCurrentEra(state: GameState): Era {
  const eraId = state.eraOrder[state.currentEraIndex];
  return gameData.timeline.eras[eraId];
}

export function selectCurrentEraId(state: GameState): string {
  return state.eraOrder[state.currentEraIndex];
}

export function selectCurrentDilemma(state: GameState): Dilemma | null {
  const era = selectCurrentEra(state);
  const key = state.currentDilemmaKeys[state.currentDilemmaIndex];
  return key ? (era.dilemmas[key] ?? null) : null;
}

export function selectCurrentCatalyst(state: GameState): CatalystEvent | null {
  const era = selectCurrentEra(state);
  const key = state.currentCatalystKeys[state.currentCatalystIndex];
  return key ? (era.catalyst_events[key] ?? null) : null;
}

export function selectCurrentVoter(state: GameState): Player | null {
  return state.players[state.votingPlayerIndex] ?? null;
}

export function selectNextVoter(state: GameState): Player | null {
  return state.players[state.votingPlayerIndex + 1] ?? null;
}

export function selectSortedPlayers(state: GameState): Player[] {
  return [...state.players].sort((a, b) => b.score - a.score);
}

export interface PatchDetail {
  id: string;
  name: LS;
  eraId: string;
  modifiers: Record<string, number>;
}

export function selectActivePatchDetails(state: GameState): PatchDetail[] {
  const details: PatchDetail[] = [];
  for (const patchId of state.activePatchIds) {
    outer: for (const [eraId, era] of Object.entries(gameData.timeline.eras)) {
      for (const dilemma of Object.values(era.dilemmas)) {
        const debt = dilemma.historical_truth_node.structural_debt_generated;
        if (debt.patch_id === patchId) {
          details.push({
            id: patchId,
            name: debt.patch_name,
            eraId,
            modifiers: debt.metrics_modifiers as Record<string, number>,
          });
          break outer;
        }
      }
    }
  }
  return details;
}

export interface CharacterWithEvolution {
  character: Character;
  evolution: CharacterEvolution;
  hasAnswered: boolean;
  answeredCorrectly: boolean | null;
}

export function selectCharactersForCurrentEra(state: GameState): CharacterWithEvolution[] {
  const era = selectCurrentEra(state);
  const eraId = selectCurrentEraId(state);

  // Characters are scoped to the current dilemma, not all era dilemmas
  const currentDilemma = selectCurrentDilemma(state);
  const involvedIds = currentDilemma
    ? [...new Set(currentDilemma.characters_involved)]
    : [];

  return involvedIds.flatMap(charId => {
    const character = gameData.registry.characters[charId];
    const evolution = character?.evolution_history[eraId];
    if (!character || !evolution) return [];

    const answeredOptionId = state.characterAnswers[charId];
    let answeredCorrectly: boolean | null = null;
    if (answeredOptionId) {
      const option = evolution.deduction_challenge.options.find(
        o => o.thesis_id === answeredOptionId
      );
      answeredCorrectly = scoreDeduction(option, state.activePatchIds);
    }

    return [{ character, evolution, hasAnswered: !!answeredOptionId, answeredCorrectly }];
  });
}

export function selectIsLastDilemma(state: GameState): boolean {
  return state.currentDilemmaIndex + 1 >= state.currentDilemmaKeys.length;
}

export function selectIsLastEra(state: GameState): boolean {
  return state.currentEraIndex + 1 >= state.eraOrder.length;
}

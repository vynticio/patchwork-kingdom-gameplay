import type { Player } from '../types';

export function addPoints(players: Player[], playerId: string, delta: number): Player[] {
  return players.map(p =>
    p.id === playerId ? { ...p, score: p.score + delta } : p
  );
}

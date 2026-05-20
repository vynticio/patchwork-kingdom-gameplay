import type { MacroMetrics, MetricModifiers, Player } from '../types';

export function applyMetrics(current: MacroMetrics, mods: MetricModifiers): MacroMetrics {
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const out: MacroMetrics = { ...current };
  for (const [key, delta] of Object.entries(mods)) {
    if (delta === undefined) continue;
    out[key] = clamp((out[key] ?? 0) + delta);
  }
  return out;
}

export function addPoints(players: Player[], playerId: string, delta: number): Player[] {
  return players.map(p =>
    p.id === playerId ? { ...p, score: Math.max(0, p.score + delta) } : p
  );
}

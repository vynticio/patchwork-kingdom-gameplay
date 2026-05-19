import React, { createContext, useContext, useReducer } from 'react';
import type { GameState } from '../types';
import { gameReducer, INITIAL_STATE } from './gameReducer';
import type { GameAction } from './gameReducer';
import { useT } from '../i18n';
import type { TranslationKey } from '../i18n';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const t = useT(state.language);

  return (
    <GameContext.Provider value={{ state, dispatch, t }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

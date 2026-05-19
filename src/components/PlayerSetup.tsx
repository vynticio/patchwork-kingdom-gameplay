import { useState } from 'react';
import { useGame } from '../store/GameContext';
import { playerColors } from '../data/playerConfig';

export function PlayerSetup() {
  const { state, dispatch, t } = useGame();
  const [count, setCount] = useState(2);
  const [names, setNames] = useState(['', '', '', '']);
  const dir = state.language === 'he' ? 'rtl' : 'ltr';

  const handleStart = () => {
    const players = names
      .slice(0, count)
      .map((name, i) => ({ name: name.trim() || `Player ${i + 1}` }));
    dispatch({ type: 'SETUP_PLAYERS', players });
    // Kick off era
    setTimeout(() => dispatch({ type: 'START_ERA' }), 0);
  };

  return (
    <div dir={dir} className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      {/* Language Toggle */}
      <button
        onClick={() => dispatch({ type: 'SET_LANGUAGE', lang: state.language === 'en' ? 'he' : 'en' })}
        className="fixed top-4 right-4 font-mono text-xs text-ink-400 border border-ink-700 px-3 py-1 hover:border-amber-500 hover:text-amber-400 transition-colors"
      >
        {t('lang_toggle')}
      </button>

      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-3">
            ◈ CLASSIFIED DOCUMENT ◈
          </div>
          <h1 className="font-mono text-4xl font-bold text-white mb-2">{t('game_title')}</h1>
          <p className="text-ink-400 text-sm font-mono">{t('game_subtitle')}</p>
        </div>

        {/* Card */}
        <div className="border border-ink-700 bg-ink-900 p-8">
          <h2 className="font-mono text-amber-400 text-lg font-semibold mb-1">{t('setup_title')}</h2>
          <p className="text-ink-400 text-sm mb-6 font-mono">{t('setup_subtitle')}</p>

          {/* Player count */}
          <label className="block mb-4">
            <span className="font-mono text-xs text-ink-400 uppercase tracking-widest block mb-2">
              {t('player_count_label')}
            </span>
            <div className="flex gap-2">
              {[2, 3, 4].map(n => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={`flex-1 py-2 font-mono font-bold border transition-colors ${
                    count === n
                      ? 'border-amber-500 bg-amber-500 text-ink-950'
                      : 'border-ink-600 text-ink-400 hover:border-ink-400'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </label>

          {/* Player names */}
          <div className="space-y-3 mb-8">
            {Array.from({ length: count }, (_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className="w-3 h-3 flex-shrink-0"
                  style={{ backgroundColor: playerColors[i] }}
                />
                <input
                  type="text"
                  value={names[i]}
                  onChange={e => {
                    const next = [...names];
                    next[i] = e.target.value;
                    setNames(next);
                  }}
                  placeholder={`${t('player_name_label')} ${i + 1}`}
                  className="flex-1 bg-ink-800 border border-ink-600 px-3 py-2 font-mono text-sm text-white placeholder-ink-600 focus:outline-none focus:border-amber-500"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-3 tracking-wider uppercase transition-colors"
          >
            {t('start_game')} →
          </button>
        </div>

        {/* Footer note */}
        <p className="text-center font-mono text-ink-600 text-xs mt-4">
          {state.language === 'en'
            ? 'Based on actual US healthcare history. All patches represent real policy decisions.'
            : 'מבוסס על היסטוריית הבריאות האמריקאית האמיתית. כל הטלאים מייצגים החלטות מדיניות אמיתיות.'}
        </p>
      </div>
    </div>
  );
}

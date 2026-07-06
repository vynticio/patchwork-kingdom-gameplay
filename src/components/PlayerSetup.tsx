import { useState } from 'react'
import { useGame } from '../store/GameContext'
import { maxPlayers, minPlayers, playerColors } from '../data/playerConfig'
import { ReelFrame } from './cinematic/ReelFrame'

/**
 * PlayerSetup — cinematic title card + hot-seat player entry (phase SETUP).
 *
 * Restyled to the "steel-engraving film plate" treatment from the design
 * handoff (Cinematic Screens v2, #start): darkened gilded-era hero with Ken
 * Burns drift, film grain + reel chrome via ReelFrame, Playfair title block,
 * "How A Round Works" steps, and the "Who's Playing?" card.
 */
export function PlayerSetup() {
  const { state, dispatch, t } = useGame()
  const dir = state.language === 'he' ? 'rtl' : 'ltr'

  const defaultNames = ['Player 1', 'Player 2', 'Player 3']
  const [names, setNames] = useState<string[]>(['', '', ''])
  const [count, setCount] = useState(1)

  const activePlayers = names.slice(0, count)

  const handleChange = (i: number, value: string) => {
    setNames(prev => { const n = [...prev]; n[i] = value; return n })
  }

  const addPlayer = () => {
    if (count < maxPlayers) setCount(c => c + 1)
  }

  const removePlayerAt = (i: number) => {
    if (count <= minPlayers) return
    setNames(prev => {
      const n = [...prev]
      n.splice(i, 1)
      n.push('')
      return n
    })
    setCount(c => c - 1)
  }

  const handleStart = () => {
    const playerNames = activePlayers.map(
      (name, i) => name.trim() || defaultNames[i] || `Player ${i + 1}`
    )
    dispatch({ type: 'CONFIRM_SETUP', playerNames, playerCount: count })
  }

  const setLang = (lang: 'en' | 'he') => {
    if (state.language !== lang) dispatch({ type: 'SET_LANGUAGE', lang })
  }

  const steps = [
    { n: '1', title: t('setup_step_1_title'), body: t('setup_step_1_body') },
    { n: '2', title: t('setup_step_2_title'), body: t('setup_step_2_body') },
    { n: '3', title: t('setup_step_3_title'), body: t('setup_step_3_body') },
  ]

  return (
    <div dir={dir} className="min-h-screen bg-[#08080a] flex justify-center font-mono text-film-paper">
      <ReelFrame
        reelNumeral="I"
        barLabel="TITLE REEL"
        meta={
          <span style={{ display: 'flex', alignItems: 'center', gap: 12, pointerEvents: 'auto' }}>
            {/* Language toggle — segmented EN / עב */}
            <span className="inline-flex border border-film-border" role="group" aria-label="Language">
              <button
                onClick={() => setLang('en')}
                className={`text-[10px] tracking-[.14em] px-2.5 py-1 transition-colors ${
                  state.language === 'en'
                    ? 'bg-film-amber text-[#1a1206]'
                    : 'text-film-gold hover:text-film-goldlight'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('he')}
                className={`text-[10px] tracking-[.14em] px-2.5 py-1 transition-colors ${
                  state.language === 'he'
                    ? 'bg-film-amber text-[#1a1206]'
                    : 'text-film-gold hover:text-film-goldlight'
                }`}
              >
                עב
              </button>
            </span>
            <span className="hidden sm:inline text-[10px] tracking-[.28em] text-[#8a6f3f]">
              24fps / SEPIA
            </span>
          </span>
        }
        className="w-full max-w-[1200px] overflow-hidden bg-film-bg"
        style={{ boxShadow: '0 40px 90px -30px rgba(0,0,0,.9), 0 0 0 1px #2a2013' }}
      >
        {/* ── Hero band ─────────────────────────────────────────────── */}
        <div className="relative h-[360px] sm:h-[420px] lg:h-[470px] overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 animate-pk-ken"
            style={{
              background: "url('/images/eras/e_gilded_hero.jpg') center 32%/cover",
              filter: 'sepia(.6) saturate(1.05) contrast(1.08) brightness(.44)',
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 40%, rgba(10,6,3,.1) 0%, rgba(8,5,2,.55) 48%, rgba(4,2,1,.95) 100%)',
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,3,1,.7) 0%, transparent 30%, transparent 55%, #0b0805 100%)',
            }}
          />

          {/* Title block */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 sm:px-14">
            <div
              className="animate-pk-up text-[11px] sm:text-[12px] uppercase text-film-goldlight"
              style={{ letterSpacing: '.5em', textShadow: '0 1px 8px rgba(0,0,0,.9)' }}
            >
              {t('setup_tagline')}
            </div>
            <h1
              className="animate-pk-up font-display font-black text-film-head mt-5 mb-0"
              style={{
                fontSize: 'clamp(48px, 9vw, 96px)',
                lineHeight: 0.96,
                textShadow: '0 3px 20px rgba(0,0,0,.95), 0 0 70px rgba(0,0,0,.5)',
                animationDelay: '.12s',
              }}
            >
              {t('game_title').split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </h1>
            <div
              className="animate-pk-up flex items-center gap-3.5 mt-6"
              style={{ animationDelay: '.24s' }}
              aria-hidden
            >
              <span className="h-px w-[70px] bg-film-gold opacity-70" />
              <span className="text-film-amber text-[12px]">◆</span>
              <span className="h-px w-[70px] bg-film-gold opacity-70" />
            </div>
            <div
              className="animate-pk-up font-display italic text-[16px] sm:text-[19px] text-[#eadcc0] mt-5"
              style={{ animationDelay: '.3s', textShadow: '0 2px 10px rgba(0,0,0,.95)' }}
            >
              {t('setup_pitch_1')}
            </div>
          </div>
        </div>

        {/* ── Lower panel ───────────────────────────────────────────── */}
        <div className="relative flex flex-col lg:flex-row gap-8 px-6 sm:px-11 pt-2 pb-12">
          {/* Left — How A Round Works */}
          <div className="w-full lg:w-[560px] shrink-0">
            <div className="text-[11px] uppercase text-film-gold mb-4" style={{ letterSpacing: '.28em' }}>
              ◈ {t('setup_how_title')}
            </div>
            <div className="flex flex-col gap-3.5">
              {steps.map(step => (
                <div key={step.n} className="flex gap-4 items-start">
                  <span className="font-display font-extrabold text-[30px] text-film-amber leading-none w-[34px] shrink-0">
                    {step.n}
                  </span>
                  <div>
                    <div className="font-display font-bold text-[17px] text-film-head">{step.title}</div>
                    <div className="text-[12.5px] leading-[1.6] text-film-body mt-0.5">{step.body}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-s-2 border-film-border ps-4 py-1 mt-6">
              <p className="font-display italic text-[14px] leading-[1.7] text-film-warm m-0">
                {t('setup_pitch_3')}
              </p>
            </div>
          </div>

          {/* Right — Who's Playing? */}
          <div className="flex-1 min-w-0">
            <div
              className="border border-film-border px-6 py-6"
              style={{ background: 'linear-gradient(160deg, rgba(26,18,8,.85), rgba(14,10,6,.9))' }}
            >
              <div className="flex items-center justify-between border-b border-[#2e2415] pb-3 mb-4 gap-3">
                <span className="text-[11px] uppercase text-film-gold" style={{ letterSpacing: '.28em' }}>
                  {t('setup_players_label')}
                </span>
                <span className="text-[10px] text-[#8a734a] whitespace-nowrap" style={{ letterSpacing: '.14em' }}>
                  {t('setup_hotseat_label')}
                </span>
              </div>

              <div className="flex flex-col gap-[11px]">
                {activePlayers.map((name, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: playerColors[i], boxShadow: `0 0 10px ${playerColors[i]}` }}
                    />
                    <input
                      type="text"
                      value={name}
                      onChange={e => handleChange(i, e.target.value)}
                      placeholder={defaultNames[i]}
                      maxLength={24}
                      className="flex-1 min-w-0 border border-film-border text-[#f5efe0] text-sm px-3.5 py-[11px] placeholder:text-film-dim focus:outline-none focus:border-film-amber transition-colors"
                      style={{ background: 'rgba(8,5,3,.6)' }}
                    />
                    {count > minPlayers && (
                      <button
                        onClick={() => removePlayerAt(i)}
                        aria-label={t('setup_remove_player')}
                        title={t('setup_remove_player')}
                        className="text-[13px] text-[#8a734a] hover:text-rose-400 transition-colors px-2 py-2"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {count < maxPlayers && (
                <button
                  onClick={addPlayer}
                  className="w-full border border-dashed border-[#3a2c18] text-[#8a734a] hover:text-film-amber hover:border-film-border transition-colors text-[12px] py-[11px] mt-[11px]"
                  style={{ letterSpacing: '.14em' }}
                >
                  {t('setup_add_player')}
                </button>
              )}

              {count > 1 && (
                <div className="text-[11px] text-film-dim leading-[1.6] mt-4">
                  {t('setup_pass_hint')}
                </div>
              )}

              <button
                onClick={handleStart}
                className="w-full mt-5 bg-film-amber hover:bg-amber-400 text-[#1a1206] font-semibold text-sm uppercase py-4 transition-colors"
                style={{ letterSpacing: '.2em' }}
              >
                {t('start_game')}
              </button>
            </div>

            <div
              className="text-center text-[10px] uppercase text-[#5a4626] mt-3.5"
              style={{ letterSpacing: '.24em' }}
            >
              {t('setup_reel_footnote')}
            </div>
          </div>
        </div>
      </ReelFrame>
    </div>
  )
}

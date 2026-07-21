import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import { useGame } from '../store/GameContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { eraThemeVars } from '../data/eraThemes'

type View = 'guess' | 'gloss' | 'inference'

const READ_THE_ROOM_POINTS = 2   // rung 2 — flat, for engaging in reading-inference
const INFERENCE_POINTS = 10      // rung 4 — the dominant, structural-reasoning reward

/**
 * TermCard — the Lexicon comprehension ladder modal.
 * Routes one term through: Read the Room (guess from context) → Understood (free gloss)
 * → Mastered (structural inference). Comprehension is free; only reasoning is scored.
 */
export function GlossaryQuiz() {
  const { state, t, loc, activeGlossaryTermData, actions, eraList } = useGame()
  const term = activeGlossaryTermData
  const termId = state.activeGlossaryTerm

  // Same fix as GlossaryPanel.tsx/TimelineFooter.tsx: this modal is a globally-mounted
  // overlay (App.tsx), reachable from any era/medium, but was hardcoded dark
  // (bg-black/80, bg-ink-900, border-ink-700, text-ink-*) regardless of the active
  // era's theme, which clashed with light mediums (e.g. ACA's "modern" theme).
  // Follow whichever era's dashboard is currently being viewed (viewingEraIndex),
  // same era the header/footer/panel reflect when reviewing a past era.
  const viewingIdx = state.viewingEraIndex ?? state.currentEraIndex
  const themeVars = eraThemeVars(eraList[viewingIdx]?.id ?? eraList[0].id)

  const [playerId, setPlayerId] = useState<string>(state.players[0]?.id ?? '')
  const player = state.players.find(p => p.id === playerId) ?? state.players[0]
  const playerState = player ? player.termStates[termId ?? ''] : undefined
  const hasGuess = !!term?.context_guess?.options?.length

  const startView = (): View =>
    playerState ? 'gloss' : (hasGuess ? 'guess' : 'gloss')

  const [view, setView] = useState<View>(startView)
  const [guessIdx, setGuessIdx] = useState<number | null>(null)
  const [quizIdx, setQuizIdx] = useState<number | null>(null)
  const [quizResult, setQuizResult] = useState<'correct' | 'wrong' | null>(null)
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false)

  // Re-derive the entry view whenever the term or the answering player changes.
  useEffect(() => {
    setView(startView())
    setGuessIdx(null); setQuizIdx(null); setQuizResult(null); setHadWrongAttempt(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [termId, playerId])

  // A brand-new term with no guess step is understood for free the moment it's opened.
  useEffect(() => {
    if (term && termId && player && !playerState && !hasGuess) {
      actions.advanceTerm(player.id, termId, 'understood', 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [termId, playerId])

  const plausibleGuessIdx = useMemo(
    () => term?.context_guess?.options.findIndex(o => o.is_plausible_reading) ?? -1,
    [term],
  )

  // Freeze the page behind — the quiz overlay is the only thing that scrolls.
  useScrollLock(!!termId && !!term && !!player)

  if (!termId || !term || !player) return null

  const submitGuess = () => {
    if (guessIdx === null) return
    actions.advanceTerm(player.id, termId, 'understood', READ_THE_ROOM_POINTS)
    setView('gloss')
  }

  // A wrong attempt kills the first-try reward. Local state alone is not enough: closing and
  // reopening the modal remounts this component and resets `hadWrongAttempt`, while a wrong
  // answer never advances `termStates` (the term stays 'understood'), so the reducer's
  // forward-only guard would still pay out +10 on the later correct answer. We therefore treat
  // the term as "already attempted wrong" if EITHER the local flag is set OR it was durably
  // recorded in a prior modal session.
  const wrongBefore = hadWrongAttempt || (player.lexiconWrongTermIds?.includes(termId) ?? false)

  const submitInference = () => {
    if (quizIdx === null || quizResult) return
    const correct = term.quiz.options[quizIdx]?.is_correct === true
    setQuizResult(correct ? 'correct' : 'wrong')
    if (!correct) {
      setHadWrongAttempt(true)
      actions.recordLexiconWrong(player.id, termId)   // durable — survives close/reopen
    }
    if (correct) actions.advanceTerm(player.id, termId, 'mastered', wrongBefore ? 0 : INFERENCE_POINTS)
  }

  const close = () => actions.closeGlossary()

  // Player state may have advanced this render; recompute for the gloss footer.
  const liveState = player.termStates[termId]

  return (
    <div
      // The overlay itself is the ONE scroll container (overflow-y-auto) so tall
      // content on short/zoomed viewports scrolls in place instead of clipping while
      // the page behind silently scrolls too. overscroll-contain stops that scroll
      // from chaining into the page behind once it hits the top/bottom edge.
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/80 px-4"
      dir={state.language === 'he' ? 'rtl' : 'ltr'}
      onClick={close}
    >
      <div className="min-h-full flex items-center justify-center py-8">
      <div
        className="w-full max-w-md border border-amber-700 p-6"
        style={{ ...themeVars, background: 'var(--pk-surface)', color: 'var(--pk-ink)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Rung 2: Read the Room — guess meaning from context ───────────── */}
        {view === 'guess' && (
          <>
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
              📖 {t('lexicon_read_room')}
            </div>
            <div className="h-px mb-4" style={{ background: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)' }} />
            <div className="font-mono font-bold text-lg mb-1" style={{ color: 'var(--pk-ink)' }}>
              &ldquo;{loc(term.term)}&rdquo;
            </div>
            <p className="font-mono text-sm mb-4" style={{ color: 'color-mix(in srgb, var(--pk-ink) 65%, transparent)' }}>{t('lexicon_guess_prompt')}</p>

            <div className="space-y-2 mb-5">
              {term.context_guess!.options.map((opt, i) => (
                <label
                  key={i}
                  className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                    guessIdx === i ? 'border-amber-500 bg-amber-950' : 'hover:opacity-80'
                  }`}
                  style={guessIdx === i ? undefined : { borderColor: 'color-mix(in srgb, var(--pk-ink) 25%, transparent)' }}
                >
                  <input type="radio" name="lex-guess" checked={guessIdx === i}
                    onChange={() => setGuessIdx(i)} className="mt-0.5 flex-shrink-0 accent-amber-500" />
                  <span className="font-mono text-sm" style={{ color: 'color-mix(in srgb, var(--pk-ink) 85%, transparent)' }}>{loc(opt.text)}</span>
                </label>
              ))}
            </div>

            <PlayerSelect state={state} t={t} playerId={playerId} setPlayerId={setPlayerId} themeVars={themeVars} />

            <button onClick={submitGuess} disabled={guessIdx === null}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-2 tracking-wider uppercase transition-colors">
              {t('lexicon_reveal_meaning')}
            </button>
          </>
        )}

        {/* ── Rung 3: Understood — free gloss + structural role ────────────── */}
        {view === 'gloss' && (
          <>
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
              📖 {t('lexicon_title')}
            </div>
            <div className="h-px mb-4" style={{ background: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)' }} />
            <div className="font-mono font-bold text-lg mb-3" style={{ color: 'var(--pk-ink)' }}>
              &ldquo;{loc(term.term)}&rdquo;
            </div>

            {/* Did the reading hold up? — teaching note after a guess, never punitive */}
            {guessIdx !== null && (
              <div className={`font-mono text-xs mb-3 ${guessIdx === plausibleGuessIdx ? 'text-emerald-400' : ''}`}
                style={guessIdx === plausibleGuessIdx ? undefined : { color: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)' }}>
                {guessIdx === plausibleGuessIdx ? t('lexicon_good_read') : t('lexicon_here_is_meaning')}
              </div>
            )}

            <p className="font-mono text-sm leading-relaxed mb-4" style={{ color: 'color-mix(in srgb, var(--pk-ink) 90%, transparent)' }}>{loc(term.gloss ?? term.term)}</p>

            {term.structural_role && (
              <div className="border-s-2 border-amber-700 ps-3 mb-5">
                <div className="font-mono text-[10px] text-amber-600 uppercase tracking-widest mb-1">
                  {t('lexicon_why_here')}
                </div>
                <p className="font-mono text-xs leading-relaxed" style={{ color: 'color-mix(in srgb, var(--pk-ink) 65%, transparent)' }}>{loc(term.structural_role)}</p>
              </div>
            )}

            <PlayerSelect state={state} t={t} playerId={playerId} setPlayerId={setPlayerId} themeVars={themeVars} />

            <div className="flex gap-2">
              {liveState === 'mastered' ? (
                <div className="flex-1 text-center font-mono text-sm font-bold text-emerald-400 py-2">
                  ◆ {t('lexicon_mastered')}
                </div>
              ) : (
                <button onClick={() => { setView('inference'); setQuizIdx(null); setQuizResult(null) }}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-2 tracking-wider uppercase transition-colors">
                  {t('lexicon_reason_about')}
                </button>
              )}
              <button onClick={close}
                className="px-4 font-mono text-xs border transition-colors uppercase hover:opacity-70"
                style={{ color: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)', borderColor: 'color-mix(in srgb, var(--pk-ink) 25%, transparent)' }}>
                {t('glossary_close')}
              </button>
            </div>
          </>
        )}

        {/* ── Rung 4: Mastered — structural inference (scored) ─────────────── */}
        {view === 'inference' && (
          <>
            <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
              ◆ {t('glossary_quiz_title')}
            </div>
            <div className="h-px mb-4" style={{ background: 'color-mix(in srgb, var(--pk-ink) 20%, transparent)' }} />
            <div className="font-mono font-bold text-base mb-1" style={{ color: 'var(--pk-ink)' }}>
              &ldquo;{loc(term.term)}&rdquo;
            </div>
            <p className="font-mono text-sm mb-4" style={{ color: 'color-mix(in srgb, var(--pk-ink) 65%, transparent)' }}>{loc(term.quiz.question)}</p>

            <div className="space-y-2 mb-4">
              {term.quiz.options.map((opt, i) => (
                <label key={i}
                  className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                    quizIdx === i ? 'border-amber-500 bg-amber-950' : 'hover:opacity-80'
                  }`}
                  style={quizIdx === i ? undefined : { borderColor: 'color-mix(in srgb, var(--pk-ink) 25%, transparent)' }}>
                  <input type="radio" name="lex-quiz" checked={quizIdx === i}
                    onChange={() => quizResult === null && setQuizIdx(i)} className="mt-0.5 flex-shrink-0 accent-amber-500" />
                  <span className="font-mono text-sm" style={{ color: 'color-mix(in srgb, var(--pk-ink) 85%, transparent)' }}>{loc(opt.text)}</span>
                </label>
              ))}
            </div>

            {quizResult && (
              <div className={`font-mono text-sm font-bold text-center py-2 mb-3 ${quizResult === 'correct' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {quizResult === 'correct' ? t(wrongBefore ? 'lexicon_mastered_no_points' : 'glossary_correct') : t('glossary_wrong')}
              </div>
            )}

            {quizResult === 'correct' ? (
              <button onClick={close}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold py-2 tracking-wider uppercase transition-colors">
                {t('glossary_close')}
              </button>
            ) : quizResult === 'wrong' ? (
              <button onClick={() => { setQuizResult(null); setQuizIdx(null) }}
                className="w-full bg-amber-500 hover:bg-amber-400 text-ink-950 font-mono font-bold py-2 tracking-wider uppercase transition-colors">
                {t('lexicon_try_again')}
              </button>
            ) : (
              <button onClick={submitInference} disabled={quizIdx === null}
                className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-2 tracking-wider uppercase transition-colors">
                {t('deduction_confirm')}
              </button>
            )}
          </>
        )}
      </div>
      </div>
    </div>
  )
}

function PlayerSelect({ state, t, playerId, setPlayerId, themeVars }: {
  state: ReturnType<typeof useGame>['state']; t: ReturnType<typeof useGame>['t']
  playerId: string; setPlayerId: (id: string) => void
  themeVars: CSSProperties
}) {
  if (state.players.length <= 1) return null
  return (
    <div className="mb-4">
      <div className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: 'color-mix(in srgb, var(--pk-ink) 55%, transparent)' }}>{t('lexicon_who')}</div>
      <select value={playerId} onChange={e => setPlayerId(e.target.value)}
        className="w-full px-3 py-2 font-mono text-sm focus:outline-none focus:border-amber-500 border"
        style={{
          ...themeVars,
          background: 'color-mix(in srgb, var(--pk-ink) 8%, var(--pk-surface))',
          borderColor: 'color-mix(in srgb, var(--pk-ink) 30%, transparent)',
          color: 'var(--pk-ink)',
        }}>
        {state.players.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
    </div>
  )
}

import { useState } from 'react'
import { useGame } from '../store/GameContext'

export function GlossaryQuiz() {
  const { state, t, loc, activeGlossaryTermData, actions } = useGame()
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [selectedPlayerId, setSelectedPlayerId] = useState<string>(state.players[0]?.id ?? '')
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null)
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false)

  if (!state.activeGlossaryTerm || !activeGlossaryTermData) return null
  const term = activeGlossaryTermData
  const termId = state.activeGlossaryTerm

  const handleSubmit = () => {
    if (selectedOption === null) return
    const option = term.quiz.options[selectedOption]
    const correct = option.is_correct
    setAnsweredCorrectly(correct)
    setResult(correct ? 'correct' : 'wrong')
    setTimeout(() => {
      actions.closeGlossaryWithCollection(termId, correct, selectedPlayerId)
      setSelectedOption(null)
      setResult(null)
      setAnsweredCorrectly(false)
    }, 1500)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
      dir={state.language === 'he' ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-md bg-ink-900 border border-amber-700 p-6">
        <div className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-1">
          📖 {t('glossary_quiz_title')}
        </div>
        <div className="h-px bg-ink-700 mb-4" />

        <div className="font-mono text-white font-bold text-lg mb-1">
          &ldquo;{loc(term.term)}&rdquo;
        </div>
        <p className="font-mono text-sm text-ink-300 mb-5">{loc(term.quiz.question)}</p>

        <div className="space-y-2 mb-5">
          {term.quiz.options.map((opt, i) => (
            <label
              key={i}
              className={`flex items-start gap-3 p-3 border cursor-pointer transition-colors ${
                selectedOption === i
                  ? 'border-amber-500 bg-amber-950'
                  : 'border-ink-700 hover:border-ink-500'
              }`}
            >
              <input
                type="radio"
                name="glossary-option"
                checked={selectedOption === i}
                onChange={() => setSelectedOption(i)}
                className="mt-0.5 flex-shrink-0 accent-amber-500"
              />
              <span className="font-mono text-sm text-ink-200">{loc(opt.text)}</span>
            </label>
          ))}
        </div>

        <div className="mb-4">
          <div className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-2">
            Who's answering?
          </div>
          <select
            value={selectedPlayerId}
            onChange={e => setSelectedPlayerId(e.target.value)}
            className="w-full bg-ink-800 border border-ink-600 px-3 py-2 font-mono text-sm text-white focus:outline-none focus:border-amber-500"
          >
            {state.players.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        {result && (
          <div className={`font-mono text-sm font-bold text-center py-2 mb-3 ${
            result === 'correct' ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {result === 'correct' ? t('glossary_correct') : t('glossary_wrong')}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={selectedOption === null || result !== null}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-ink-950 font-mono font-bold py-2 tracking-wider uppercase transition-colors"
        >
          {t('deduction_confirm')}
        </button>
      </div>
    </div>
  )
}
